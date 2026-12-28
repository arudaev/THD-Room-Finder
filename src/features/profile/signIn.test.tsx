import { act } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { IdentityApi } from '../../data/identityApi';
import { ServiceError } from '../../data/identityApi';
import { I18nProvider } from '../../i18n';
import { readPendingCode, writePendingCode } from './pendingCode';
import { SetupSheet } from './SetupSheet';
import { StudyProfileProvider } from './StudyProfileContext';

const NOW = new Date('2027-01-11T10:00:00Z');
let container: HTMLDivElement;
let root: Root;
let sent: string[];

beforeAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});
afterAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false;
});
beforeEach(() => {
  vi.useFakeTimers({ now: NOW });
  localStorage.clear();
  localStorage.setItem('thd_locale', 'en');
  sent = [];
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.useRealTimers();
});

const api: IdentityApi = {
  currentEmail: async () => null,
  onAuthChange: () => () => {},
  sendCode: async (email) => {
    sent.push(email);
  },
  verifyCode: async (_email, code) => {
    if (code !== '123456') throw new ServiceError('code_expired');
  },
  signOut: async () => {},
  programmes: async () => [],
  getIdentity: async () => null,
  saveIdentity: async (input) => ({ ...input, version: 1 }),
  deleteIdentity: async () => {},
};

async function openSheet() {
  await act(async () =>
    root.render(
      <MemoryRouter>
        <I18nProvider>
          <StudyProfileProvider api={api}>
            <SetupSheet open onClose={() => {}} />
          </StudyProfileProvider>
        </I18nProvider>
      </MemoryRouter>,
    ),
  );
}
/** The phone dropped the app: everything in memory is gone. */
async function reload() {
  await act(async () => root.unmount());
  root = createRoot(container);
  await openSheet();
}
const text = () => document.body.textContent ?? '';
const button = (name: string) =>
  [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === name)!;
async function type(label: string, value: string) {
  const el = document.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`)!;
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
const click = (name: string) => act(async () => button(name).click());
const pass = (ms: number) => act(async () => vi.advanceTimersByTime(ms));

async function requestCode() {
  await openSheet();
  await type('Email', 'lena@example.test');
  await click('Send Code');
}

describe('signing in while the email is slow', () => {
  it('opens at the code again after a reload, without a second email', async () => {
    await requestCode();
    await pass(3 * 60_000);
    await reload();
    expect(text()).toContain('Enter the code');
    expect(text()).toContain('Sent to lena@example.test. Works for 7 more min.');
    expect(sent).toEqual(['lena@example.test']);
  });

  it('starts at the address again once the code has expired', async () => {
    await requestCode();
    await pass(10 * 60_000);
    expect(text()).toContain('This code has expired');
    await reload();
    expect(text()).toContain("What's your THD email?");
    expect(localStorage.getItem('thd_pending_code')).toBeNull();
  });

  it('waits a minute before another code can be sent', async () => {
    await requestCode();
    expect(button('Resend Code in 60 s').disabled).toBe(true);
    await pass(60_000);
    await click('Resend Code');
    expect(sent).toHaveLength(2);
    expect(button('Resend Code in 60 s').disabled).toBe(true);
  });

  it('keeps waiting after a wrong code, and forgets the address once one works', async () => {
    await requestCode();
    await type('Code', '999999');
    await click('Continue');
    expect(text()).toContain('Use the code from the newest email');
    expect(readPendingCode()).not.toBeNull();
    await type('Code', '123456');
    await click('Continue');
    expect(text()).toContain('What do you study?');
    expect(readPendingCode()).toBeNull();
  });

  it('lets a wrong address be corrected', async () => {
    await requestCode();
    await click('Back');
    await type('Email', 'max@example.test');
    await click('Send Code');
    await reload();
    expect(text()).toContain('Sent to max@example.test');
  });

  it('ignores a stored value it cannot read, or one from the future', () => {
    localStorage.setItem('thd_pending_code', '{broken');
    expect(readPendingCode()).toBeNull();
    writePendingCode({ email: 'lena@example.test', sentAt: Date.now() + 60_000 });
    expect(readPendingCode()).toBeNull();
  });
});
