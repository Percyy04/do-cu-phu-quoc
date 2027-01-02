const SESSION_COOKIE = "pqAdmin";
const SESSION_TTL_MS = 8 * 3600_000;
const SESSION_TTL_SEC = 8 * 3600;
const LOGIN_WINDOW_MS = 600_000;
const MAX_LOGIN_FAILURES = 8;

const encoder = new TextEncoder();

function toHex(bytes: Uint8Array): string {
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return hex;
}

export async function sha256Bytes(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}

export async function sha256Hex(value: string): Promise<string> {
  return toHex(await sha256Bytes(value));
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.byteLength !== b.byteLength) return false;
  if (typeof crypto.subtle.timingSafeEqual === "function") {
    return crypto.subtle.timingSafeEqual(a, b);
  }
  let diff = 0;
  for (let i = 0; i < a.byteLength; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function passwordMatches(
  expected: string,
  candidate: string,
): Promise<boolean> {
  const [a, b] = await Promise.all([
    sha256Bytes(expected),
    sha256Bytes(candidate),
  ]);
  return constantTimeEqual(a, b);
}

export function parseSessionToken(cookieHeader: string | null): string {
  if (!cookieHeader) return "";
  return (
    cookieHeader.match(/(?:^|;\s*)pqAdmin=([a-f0-9]{64})(?:;|$)/)?.[1] ?? ""
  );
}

function buildCookieHeader(
  value: string,
  maxAge: number,
  secure: boolean,
): string {
  const parts = [
    `${SESSION_COOKIE}=${value}`,
    "HttpOnly",
    "SameSite=Strict",
    "Path=/api/admin",
    `Max-Age=${maxAge}`,
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export async function consumeLoginAttempt(
  db: D1Database,
  ipHash: string,
  now = Date.now(),
): Promise<boolean> {
  const nextReset = now + LOGIN_WINDOW_MS;
  const row = await db
    .prepare(
      `INSERT INTO login_attempts (ip_hash, count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(ip_hash) DO UPDATE SET
         count = CASE WHEN login_attempts.reset_at <= ? THEN 1 ELSE login_attempts.count + 1 END,
         reset_at = CASE WHEN login_attempts.reset_at <= ? THEN ? ELSE login_attempts.reset_at END
       RETURNING count`,
    )
    .bind(ipHash, nextReset, now, now, nextReset)
    .first<{ count: number }>();
  return (row?.count ?? 0) <= MAX_LOGIN_FAILURES;
}

export async function clearLoginFailures(
  db: D1Database,
  ipHash: string,
): Promise<void> {
  await db
    .prepare("DELETE FROM login_attempts WHERE ip_hash = ?")
    .bind(ipHash)
    .run();
}

export async function createSession(
  db: D1Database,
  secure: boolean,
  now = Date.now(),
): Promise<string> {
  const raw = new Uint8Array(32);
  crypto.getRandomValues(raw);
  const token = toHex(raw);
  const tokenHash = await sha256Hex(token);
  await db
    .prepare("INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)")
    .bind(tokenHash, now + SESSION_TTL_MS)
    .run();
  return buildCookieHeader(token, SESSION_TTL_SEC, secure);
}

export async function verifySession(
  db: D1Database,
  cookieHeader: string | null,
  now = Date.now(),
): Promise<string | null> {
  const token = parseSessionToken(cookieHeader);
  if (!token) return null;
  const tokenHash = await sha256Hex(token);
  const row = await db
    .prepare("SELECT expires_at FROM sessions WHERE token_hash = ?")
    .bind(tokenHash)
    .first<{ expires_at: number }>();
  if (!row || row.expires_at <= now) return null;
  return tokenHash;
}

export async function deleteSession(
  db: D1Database,
  tokenHash: string,
): Promise<void> {
  await db
    .prepare("DELETE FROM sessions WHERE token_hash = ?")
    .bind(tokenHash)
    .run();
}

export function clearSessionCookie(secure: boolean): string {
  return buildCookieHeader("", 0, secure);
}

export async function cleanupAuthTables(
  db: D1Database,
  now = Date.now(),
): Promise<void> {
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(now),
    db.prepare("DELETE FROM login_attempts WHERE reset_at <= ?").bind(now),
  ]);
}
