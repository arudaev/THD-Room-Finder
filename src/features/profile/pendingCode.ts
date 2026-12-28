/**
 * A sign-in code that is on its way. Students leave the app to read the
 * email, and a phone may drop the app meanwhile; the sheet then opens at the
 * code instead of asking for the address (and a second email) again. Kept on
 * the device only until the code is used or has expired.
 */
const KEY = 'thd_pending_code';

/** The code's lifetime: `otp_expiry` in supabase/config.toml. */
export const CODE_LIFETIME_MS = 10 * 60_000;
/** The service sends at most one code a minute to an address. */
export const RESEND_AFTER_MS = 60_000;
/** The From address of the code email (docs/development/environments.md). */
export const CODE_SENDER = 'codes@pripev.com';

export interface PendingCode {
  email: string;
  sentAt: number;
}

export function readPendingCode(now = Date.now()): PendingCode | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<PendingCode> | null;
    const age = now - Number(p?.sentAt);
    if (typeof p?.email === 'string' && p.email && age >= 0 && age < CODE_LIFETIME_MS) {
      return { email: p.email, sentAt: Number(p.sentAt) };
    }
    localStorage.removeItem(KEY);
  } catch {
    /* storage blocked or unreadable: start at the address */
  }
  return null;
}

export function writePendingCode(pending: PendingCode | null) {
  try {
    if (pending) localStorage.setItem(KEY, JSON.stringify(pending));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage blocked: the sheet still works while it stays open */
  }
}
