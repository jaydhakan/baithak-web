import { expect, request, type Browser, type Page } from '@playwright/test';
import type { Action, Seat, SpView } from '../src/games/spades/domain/types';
import { ACCOUNTS, REAL, signIn } from './backend';

/** Spades' online specs: new accounts in one host's circle, and a signed-in phone per account. */

const letters = () =>
  Array.from({ length: 5 }, () => 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)])
    .join('')
    .replace(/^./, (c) => c.toUpperCase());

export interface Account {
  email: string;
  password: string;
  name: string;
}

/**
 * The host, a new account; three more whose players the host made, so they're in the host's circle (the server's
 * definition) and can be invited. The last one joins by code instead. Each account signs in once here (registering
 * signs in): a real backend rate-limits sign-ins per address.
 */
export async function accounts(baseURL: string): Promise<Account[]> {
  const headers = { 'X-Requested-With': 'fetch', Origin: new URL(baseURL).origin };
  const ctx = () => request.newContext({ baseURL, extraHTTPHeaders: headers });
  const mock = await ctx();
  // On a real backend the demo admin makes the invites, signed in once for all of them.
  let admin: Awaited<ReturnType<typeof ctx>> | null = null;
  const invite = async (email: string, playerId?: string): Promise<string> => {
    if (!REAL)
      return (await (await mock.post('/api/__mock/invite', { data: { email, playerId } })).json())
        .token;
    if (!admin) {
      admin = await ctx();
      await admin.post('/api/auth/login', { data: ACCOUNTS.admin });
    }
    const r = await admin.post('/api/admin/invites', { data: { email, playerId } });
    expect(r.ok(), await r.text()).toBe(true);
    const { inviteUrl } = (await r.json()) as { inviteUrl: string };
    return new URL(inviteUrl).searchParams.get('invite')!;
  };
  /** Registers on its own client, which stays signed in as the new account. */
  const register = async (name: string, player: object) => {
    const email = `${name.toLowerCase()}@baithak.test`;
    const pid = 'displayName' in player ? undefined : (player as { id: string }).id;
    const token = await invite(email, pid);
    const api = await ctx();
    const r = await api.post(`/api/auth/invites/${token}`, {
      data: { password: 'spades-demo-1', player },
    });
    expect(r.ok(), await r.text()).toBe(true);
    return { account: { email, password: 'spades-demo-1', name }, api };
  };
  const hostName = `Host${letters()}`;
  const { account: host, api: hostApi } = await register(hostName, {
    id: crypto.randomUUID(),
    displayName: hostName,
    emoji: '🦊',
    color: '#ff8a65',
  });
  // Signed in as the host, make the others' players.
  const others: Account[] = [];
  for (const [i, n] of ['Ria', 'Kai', 'Zed'].entries()) {
    const name = `${n}${letters()}`;
    const id = crypto.randomUUID();
    const made = await hostApi.post('/api/players', {
      data: {
        id,
        displayName: name,
        email: `${name.toLowerCase()}@baithak.test`,
        emoji: ['🐯', '🐼', '🦉'][i],
        color: '#60a5fa',
      },
    });
    expect(made.status(), await made.text()).toBe(201);
    const { account, api } = await register(name, { id });
    others.push(account);
    await api.dispose();
  }
  await hostApi.dispose();
  await mock.dispose();
  await (admin as Awaited<ReturnType<typeof ctx>> | null)?.dispose();
  return [host, ...others];
}

export async function phone(
  browser: Browser,
  who: Account,
  path: string,
  { motion = false, viewport = { width: 390, height: 844 } } = {},
) {
  const ctx = await browser.newContext({
    viewport,
    isMobile: Math.min(viewport.width, viewport.height) < 500,
    hasTouch: true,
    reducedMotion: motion ? 'no-preference' : 'reduce',
  });
  const page = await ctx.newPage();
  await page.goto('/kachuful');
  await signIn(page, who, { userStream: true });
  await expect(page.getByRole('button', { name: 'Me', exact: true })).toBeVisible();
  await page.goto(path);
  return page;
}

const HEADERS = { 'X-Requested-With': 'fetch' };

/** The table as this phone's account sees it. */
export async function viewOf(page: Page, id: string): Promise<SpView> {
  const r = await page.request.get(`/api/spades/tables/${id}`);
  expect(r.ok(), await r.text()).toBe(true);
  return (await r.json()) as SpView;
}

/** Sends one action as this phone's account, at the rev it reads first. */
export async function act(page: Page, id: string, action: Action) {
  const { table } = await viewOf(page, id);
  return page.request.post(`/api/spades/tables/${id}/actions`, {
    headers: { ...HEADERS, Origin: new URL(page.url()).origin },
    data: { ...action, actionId: crypto.randomUUID(), rev: table.rev },
  });
}

/**
 * The first phone starts a table from Spades' home, the others join and everyone is ready through the API, and the
 * host draws for deal; every phone then opens the table. Returns the table and each phone by its seat.
 */
export async function seatedTable(phones: Page[], { draw = true } = {}) {
  const [host] = phones;
  await host.getByRole('button', { name: 'Start a table' }).click();
  await expect(host).toHaveURL(/\?table=[0-9a-f-]{36}$/);
  const id = new URL(host.url()).searchParams.get('table')!;
  const origin = new URL(host.url()).origin;
  for (const p of phones.slice(1)) {
    const r = await p.request.post(`/api/spades/tables/${id}/join`, {
      headers: { ...HEADERS, Origin: origin },
      data: {},
    });
    expect(r.ok(), await r.text()).toBe(true);
  }
  if (draw) {
    for (const p of phones) expect((await act(p, id, { type: 'ready' })).ok()).toBe(true);
    expect((await act(host, id, { type: 'drawForDeal' })).ok()).toBe(true);
  }
  const bySeat: Page[] = [];
  for (const p of phones) {
    if (p !== host) await p.goto(`/spades?table=${id}`);
    bySeat[(await viewOf(p, id)).me.seat as Seat] = p;
  }
  return { id, bySeat };
}
