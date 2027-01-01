/**
 * Tiny localStorage cache with TTL — replaces the native app's Room DB. Network
 * is the source of truth; the cache lets the app open instantly and survive
 * offline by serving the last good payload. Ported from the old PWA `api.js`.
 */

interface Envelope<T> {
  timestamp: number;
  data: T;
}

function store(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null; // e.g. blocked storage in a private context
  }
}

function readEnvelope<T>(key: string): Envelope<T> | null {
  const s = store();
  if (!s) return null;
  try {
    const raw = s.getItem(key);
    return raw ? (JSON.parse(raw) as Envelope<T>) : null;
  } catch {
    return null;
  }
}

/** Fresh cached value (within `ttlMs`), or null. */
export function readFresh<T>(key: string, ttlMs: number): T | null {
  const env = readEnvelope<T>(key);
  if (env && Date.now() - env.timestamp < ttlMs) return env.data;
  return null;
}

/** Any cached value regardless of age — for offline/error fallback. */
export function readStale<T>(key: string): T | null {
  return readEnvelope<T>(key)?.data ?? null;
}

/** A cached value with when it was saved, or null. */
export function readDated<T>(key: string): { data: T; at: Date } | null {
  const env = readEnvelope<T>(key);
  return env && typeof env.timestamp === 'number' ? { data: env.data, at: new Date(env.timestamp) } : null;
}

/** Keys saved under `prefix`, e.g. every week's teaching set. */
export function keysWith(prefix: string): string[] {
  const s = store();
  if (!s) return [];
  try {
    return Object.keys(s).filter((k) => k.startsWith(prefix));
  } catch {
    return [];
  }
}

/** Deletes the keys under `prefix` that `keep` doesn't want. */
export function dropKeys(prefix: string, keep: (key: string) => boolean): void {
  const s = store();
  if (!s) return;
  for (const key of keysWith(prefix)) {
    try {
      if (!keep(key)) s.removeItem(key);
    } catch {
      return;
    }
  }
}

/** Saves `data`, dated `at` (ms): now, or when a shared copy was made. */
export function write<T>(key: string, data: T, at: number = Date.now()): void {
  const s = store();
  if (!s) return;
  try {
    s.setItem(key, JSON.stringify({ timestamp: at, data } satisfies Envelope<T>));
  } catch {
    // Quota exceeded — ignore; the network value was already returned.
  }
}

/**
 * The signed-in student's last answers (profile, tables, gatherings), kept so
 * Profile still shows them when the service can't be reached. Tied to the
 * email they belong to and wiped on sign-out.
 */
const ACCOUNT = 'thd_account_';

export function readAccount<T>(name: string, email: string): T | null {
  const cached = readStale<{ email: string; value: T }>(ACCOUNT + name);
  return cached && cached.email === email ? cached.value : null;
}

export function writeAccount<T>(name: string, email: string, value: T): void {
  write(ACCOUNT + name, { email, value });
}

export function forgetAccount(): void {
  const s = store();
  if (!s) return;
  try {
    for (const key of Object.keys(s)) if (key.startsWith(ACCOUNT)) s.removeItem(key);
  } catch {
    // Storage blocked; nothing was kept either.
  }
}
