import express from "express";
import { rateLimit } from "express-rate-limit";
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
const digest = (s: string) => createHash("sha256").update(s).digest();
export function protectedRouter(password = process.env.ADMIN_PASSWORD) {
  const router = express.Router();
  const sessions = new Map<string, number>();
  const ttl = 8 * 3600000;
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/api/admin",
  };
  router.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.method !== "GET" && req.get("X-Admin") !== "1")
      return res.sendStatus(403);
    next();
  });
  router.post(
    "/login",
    rateLimit({ windowMs: 600000, limit: 8, skipSuccessfulRequests: true }),
    express.json({ limit: "2kb" }),
    (req, res) => {
      if (!password || password.length < 12)
        return res
          .status(503)
          .json({
            error:
              "Cần cấu hình ADMIN_PASSWORD tối thiểu 12 ký tự trên máy chủ.",
          });
      if (
        typeof req.body?.password !== "string" ||
        !timingSafeEqual(digest(password), digest(req.body.password))
      )
        return res.status(401).json({ error: "Mật khẩu không đúng." });
      const key = randomBytes(32).toString("hex");
      for (const [k, v] of sessions) if (v <= Date.now()) sessions.delete(k);
      sessions.set(key, Date.now() + ttl);
      res.cookie("pqAdmin", key, { ...options, maxAge: ttl }).sendStatus(204);
    },
  );
  router.use((req, res, next) => {
    const key =
      req.headers.cookie?.match(
        /(?:^|;\s*)pqAdmin=([a-f0-9]{64})(?:;|$)/,
      )?.[1] ?? "";
    if ((sessions.get(key) ?? 0) <= Date.now()) return res.sendStatus(401);
    if (req.method === "POST" && req.path === "/logout") {
      sessions.delete(key);
      return res.clearCookie("pqAdmin", options).sendStatus(204);
    }
    next();
  });
  return router;
}
