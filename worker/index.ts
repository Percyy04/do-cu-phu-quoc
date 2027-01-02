import { ZodError } from "zod";
import { Invalid, manage } from "../src/application/manage.ts";
import { submit } from "../src/application/request.ts";
import {
  clearLoginFailures,
  clearSessionCookie,
  cleanupAuthTables,
  consumeLoginAttempt,
  createSession,
  deleteSession,
  passwordMatches,
  sha256Hex,
  verifySession,
} from "./auth.ts";
import { createD1Repo } from "./d1-repo.ts";
import {
  HttpError,
  clientIp,
  jsonResponse,
  logEvent,
  readBoundedBytes,
  readJson,
} from "./http.ts";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  createR2ImageStore,
  type ImageStore,
} from "./image-store.ts";
import { buildSitemapXml, renderSeoHtml, resolvePageSeo } from "./seo.ts";

const PRODUCTS_CACHE_CONTROL = "no-cache";
const IMAGE_CACHE_CONTROL = "public, max-age=31536000, immutable";
const MAX_REQUEST_JSON_BYTES = 8 * 1024;
const MAX_ADMIN_JSON_BYTES = 32 * 1024;
const MAX_LOGIN_JSON_BYTES = 2 * 1024;

const TURNSTILE_ACTION = "inquiry";
const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export interface WorkerDeps {
  imageStore?: ImageStore;
  turnstileFetch?: typeof fetch;
}

type WorkerEnv = Env & {
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  SITE_INDEXABLE?: string;
};

async function verifyTurnstile(
  secret: string | undefined,
  allowedHostnamesRaw: string | undefined,
  token: unknown,
  ip: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  if (!secret) return false;
  const expectedHostnames = new Set(
    (allowedHostnamesRaw ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean),
  );
  if (
    typeof token !== "string" ||
    token.length === 0 ||
    token.length > 2048 ||
    expectedHostnames.size === 0
  ) {
    return false;
  }
  try {
    const res = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: ip,
      }),
    });
    if (!res.ok) return false;
    const result = (await res.json()) as {
      success?: unknown;
      action?: unknown;
      hostname?: unknown;
    };
    return (
      result.success === true &&
      result.action === TURNSTILE_ACTION &&
      typeof result.hostname === "string" &&
      expectedHostnames.has(result.hostname)
    );
  } catch {
    return false;
  }
}

function adminNoStore(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("cache-control", "no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function withSecurityHeaders(response: Response, isHttps: boolean): Response {
  const headers = new Headers(response.headers);
  headers.set("x-content-type-options", "nosniff");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-frame-options", "DENY");
  if (isHttps) {
    headers.set(
      "strict-transport-security",
      "max-age=31536000; includeSubDomains",
    );
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    throw new HttpError(400, "Đường dẫn không hợp lệ.");
  }
}

async function handleApi(
  request: Request,
  env: WorkerEnv,
  deps: WorkerDeps = {},
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const isHttps = url.protocol === "https:";
  const { repo, inbox, listVisible, findById } = createD1Repo(env.DB);
  const service = manage(repo);
  const imageStore = deps.imageStore ?? createR2ImageStore(env.DB, env.IMAGES);

  if (path === "/healthz" && (method === "GET" || method === "HEAD")) {
    return new Response(null, { status: 200 });
  }

  // Public catalog
  if (path === "/api/products" && method === "GET") {
    const items = await listVisible();
    const payload = JSON.stringify(items);
    const etag = `"${(await sha256Hex(payload)).slice(0, 16)}"`;
    const headers = {
      "content-type": "application/json; charset=utf-8",
      "cache-control": PRODUCTS_CACHE_CONTROL,
      etag,
    };
    if (request.headers.get("if-none-match") === etag) {
      return new Response(null, { status: 304, headers });
    }
    return new Response(payload, { status: 200, headers });
  }

  // Public images from R2
  if (path.startsWith("/api/images/") && (method === "GET" || method === "HEAD")) {
    const image = await imageStore.get(path);
    if (!image) return new Response(null, { status: 404 });
    return new Response(method === "HEAD" ? null : image.body, {
      status: 200,
      headers: {
        "content-type": image.contentType,
        "cache-control": IMAGE_CACHE_CONTROL,
      },
    });
  }

  // Public customer inquiry
  if (path === "/api/requests" && method === "POST") {
    const ip = clientIp(request);
    const { success } = await env.REQUESTS_LIMITER.limit({ key: ip });
    if (!success) {
      return jsonResponse(
        { error: "Bạn gửi hơi nhanh, vui lòng thử lại sau ít phút." },
        { status: 429 },
      );
    }
    const body = await readJson(request, MAX_REQUEST_JSON_BYTES);
    const token =
      body && typeof body === "object"
        ? (body as Record<string, unknown>)["cf-turnstile-response"]
        : undefined;
    const human = await verifyTurnstile(
      env.TURNSTILE_SECRET,
      env.TURNSTILE_HOSTNAMES,
      token,
      ip,
      deps.turnstileFetch,
    );
    if (!human) {
      return jsonResponse(
        { error: "Xác minh bảo mật thất bại. Vui lòng thử lại." },
        { status: 403 },
      );
    }
    const productId =
      body &&
      typeof body === "object" &&
      typeof (body as { product?: unknown }).product === "string"
        ? (body as { product: string }).product
        : null;
    const match = productId !== null ? await findById(productId) : null;
    const inStock = match && match.status === "Còn hàng" ? [match] : [];
    const ok = await submit(body, inStock, inbox);
    return new Response(null, { status: ok ? 201 : 400 });
  }

  // Admin API
  if (path === "/api/admin" || path.startsWith("/api/admin/")) {
    const subPath = path.slice("/api/admin".length) || "/";
    if (method !== "GET" && request.headers.get("x-admin") !== "1") {
      return adminNoStore(new Response(null, { status: 403 }));
    }

    if (subPath === "/login" && method === "POST") {
      const configuredPassword = env.ADMIN_PASSWORD;
      if (!configuredPassword || configuredPassword.length < 12) {
        return adminNoStore(
          jsonResponse(
            {
              error:
                "Cần cấu hình ADMIN_PASSWORD tối thiểu 12 ký tự trên máy chủ.",
            },
            { status: 503 },
          ),
        );
      }
      const ipHash = await sha256Hex(clientIp(request));
      if (!(await consumeLoginAttempt(env.DB, ipHash))) {
        return adminNoStore(
          jsonResponse({ error: "Thử lại sau ít phút." }, { status: 429 }),
        );
      }
      const body = (await readJson(request, MAX_LOGIN_JSON_BYTES)) as
        | { password?: unknown }
        | undefined;
      const candidate =
        typeof body?.password === "string" ? body.password : null;
      if (
        candidate === null ||
        !(await passwordMatches(configuredPassword, candidate))
      ) {
        return adminNoStore(
          jsonResponse({ error: "Mật khẩu không đúng." }, { status: 401 }),
        );
      }
      await clearLoginFailures(env.DB, ipHash);
      const cookie = await createSession(env.DB, isHttps);
      return adminNoStore(
        new Response(null, {
          status: 204,
          headers: { "set-cookie": cookie },
        }),
      );
    }

    const tokenHash = await verifySession(
      env.DB,
      request.headers.get("cookie"),
    );
    if (!tokenHash) {
      return adminNoStore(new Response(null, { status: 401 }));
    }

    if (subPath === "/logout" && method === "POST") {
      await deleteSession(env.DB, tokenHash);
      return adminNoStore(
        new Response(null, {
          status: 204,
          headers: { "set-cookie": clearSessionCookie(isHttps) },
        }),
      );
    }

    if (subPath === "/" && method === "GET") {
      return adminNoStore(jsonResponse(await service.dashboard()));
    }

    if (subPath === "/images" && method === "POST") {
      const contentType =
        request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ??
        "";
      if (!ALLOWED_IMAGE_TYPES.has(contentType)) {
        return adminNoStore(new Response(null, { status: 415 }));
      }
      const bytes = await readBoundedBytes(request, MAX_IMAGE_BYTES);
      const imageUrl = await imageStore.put(bytes, contentType);
      return adminNoStore(jsonResponse({ url: imageUrl }));
    }

    if (subPath === "/products" && method === "POST") {
      const body = await readJson(request, MAX_ADMIN_JSON_BYTES);
      await service.save(body);
      return adminNoStore(new Response(null, { status: 201 }));
    }

    const productMatch = subPath.match(/^\/products\/([^/]+)$/);
    if (productMatch) {
      const id = decodeSegment(productMatch[1]);
      if (method === "PUT") {
        const body = await readJson(request, MAX_ADMIN_JSON_BYTES);
        await service.save(body, id);
        return adminNoStore(new Response(null, { status: 204 }));
      }
      if (method === "DELETE") {
        await service.remove(id);
        return adminNoStore(new Response(null, { status: 204 }));
      }
    }

    if (subPath === "/categories" && method === "POST") {
      const body = await readJson(request, MAX_ADMIN_JSON_BYTES);
      await service.category(body);
      return adminNoStore(new Response(null, { status: 204 }));
    }

    const requestMatch = subPath.match(/^\/requests\/([^/]+)$/);
    if (requestMatch && method === "PUT") {
      const body = await readJson(request, MAX_ADMIN_JSON_BYTES);
      await service.follow(Number(requestMatch[1]), body);
      return adminNoStore(new Response(null, { status: 204 }));
    }

    return adminNoStore(new Response(null, { status: 404 }));
  }

  return new Response(null, { status: 404 });
}

export function createWorkerHandler(deps: WorkerDeps = {}) {
  return {
    async fetch(
      request: Request,
      env: Env,
      _ctx: ExecutionContext,
    ): Promise<Response> {
      const url = new URL(request.url);
      const isHttps = url.protocol === "https:";
      const workerEnv = env as WorkerEnv;

      if (url.pathname === "/sitemap.xml" && (request.method === "GET" || request.method === "HEAD")) {
        try {
          const { listVisible } = createD1Repo(env.DB);
          const xml = buildSitemapXml(url.origin, await listVisible());
          return withSecurityHeaders(
            new Response(request.method === "HEAD" ? null : xml, {
              status: 200,
              headers: {
                "content-type": "application/xml; charset=utf-8",
                "cache-control": "public, max-age=300",
              },
            }),
            isHttps,
          );
        } catch (error) {
          logEvent("error", "sitemap_failed", {
            message: error instanceof Error ? error.message : String(error),
          });
          return withSecurityHeaders(new Response(null, { status: 500 }), isHttps);
        }
      }

      if (url.pathname.startsWith("/api/") || url.pathname === "/healthz") {
        try {
          return withSecurityHeaders(
            await handleApi(request, workerEnv, deps),
            isHttps,
          );
        } catch (error) {
          const isAdmin =
            url.pathname === "/api/admin" ||
            url.pathname.startsWith("/api/admin/");
          const wrap = (res: Response) =>
            withSecurityHeaders(isAdmin ? adminNoStore(res) : res, isHttps);
          if (error instanceof Invalid) {
            return wrap(
              jsonResponse({ error: error.message }, { status: 400 }),
            );
          }
          if (error instanceof ZodError) {
            return wrap(
              jsonResponse(
                { error: "Kiểm tra lại dữ liệu nhập." },
                { status: 400 },
              ),
            );
          }
          if (error instanceof HttpError) {
            return wrap(
              error.message
                ? jsonResponse(
                    { error: error.message },
                    { status: error.status },
                  )
                : new Response(null, { status: error.status }),
            );
          }
          logEvent("error", "worker_unhandled_error", {
            method: request.method,
            path: url.pathname,
            message: error instanceof Error ? error.message : String(error),
          });
          return wrap(new Response(null, { status: 500 }));
        }
      }
      // Static assets fallback for requests with file extensions
      if (/\.[a-z0-9]+$/i.test(url.pathname)) {
        return env.ASSETS.fetch(request);
      }

      // Dynamic edge SEO injection + true HTTP 404 for unknown HTML routes
      if (request.method === "GET" || request.method === "HEAD") {
        const { findById } = createD1Repo(env.DB);
        const siteIndexable = String(workerEnv.SITE_INDEXABLE) === "true";
        const seo = await resolvePageSeo(url, findById, siteIndexable);
        if (request.method === "HEAD") {
          const headers = new Headers({
            "content-type": "text/html; charset=utf-8",
            "cache-control": seo.cacheControl,
          });
          if (seo.robots.includes("noindex")) {
            headers.set("x-robots-tag", seo.robots);
          }
          return withSecurityHeaders(
            new Response(null, { status: seo.status, headers }),
            isHttps,
          );
        }
        const shellRes = await env.ASSETS.fetch(
          new Request(new URL("/", url.origin), { method: "GET" }),
        );
        return withSecurityHeaders(renderSeoHtml(shellRes, seo), isHttps);
      }

      return env.ASSETS.fetch(request);
    },

    async scheduled(
      controller: ScheduledController,
      env: Env,
      ctx: ExecutionContext,
    ): Promise<void> {
      const imageStore =
        deps.imageStore ?? createR2ImageStore(env.DB, env.IMAGES);
      ctx.waitUntil(
        (async () => {
          const removedImages = await imageStore.cleanupOrphans();
          await cleanupAuthTables(env.DB);
          logEvent("info", "scheduled_cleanup_complete", {
            cron: controller.cron,
            removedImages,
          });
        })().catch((error) => {
          logEvent("error", "scheduled_cleanup_failed", {
            cron: controller.cron,
            message: error instanceof Error ? error.message : String(error),
          });
        }),
      );
    },
  };
}

export default createWorkerHandler();
