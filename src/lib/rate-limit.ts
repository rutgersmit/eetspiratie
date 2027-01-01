// In-memory limiter for failed login attempts. Resets when the server restarts,
// which is fine for a single-container, single-user app.
// Off by default; enable with LOGIN_LOCKOUT=true.

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_CLIENT = 5;
// Global cap, so rotating a spoofed X-Forwarded-For header doesn't help.
const MAX_GLOBAL = 30;

const failures = new Map<string, number[]>();
let globalFailures: number[] = [];

function isLockoutEnabled(): boolean {
  return process.env.LOGIN_LOCKOUT === "true";
}

function recent(times: number[], now: number) {
  return times.filter((t) => now - t < WINDOW_MS);
}

export function isLoginBlocked(clientKey: string): boolean {
  if (!isLockoutEnabled()) return false;
  const now = Date.now();
  globalFailures = recent(globalFailures, now);
  const client = recent(failures.get(clientKey) ?? [], now);
  // Only keep clients that still have recent failures, so requests with
  // ever-changing keys can't grow the map
  if (client.length > 0) failures.set(clientKey, client);
  else failures.delete(clientKey);
  return client.length >= MAX_PER_CLIENT || globalFailures.length >= MAX_GLOBAL;
}

export function recordLoginFailure(clientKey: string) {
  if (!isLockoutEnabled()) return;
  const now = Date.now();
  failures.set(clientKey, [...recent(failures.get(clientKey) ?? [], now), now]);
  globalFailures.push(now);
  if (failures.size > 1000) failures.clear();
}

export function resetLoginFailures(clientKey: string) {
  failures.delete(clientKey);
}
