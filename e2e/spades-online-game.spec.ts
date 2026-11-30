import { expect, test, type Locator, type Page } from '@playwright/test';
import { cardId } from '../src/games/spades/domain/cards';
import { legalPlays } from '../src/games/spades/domain/legal';
import type { Seat, SpView } from '../src/games/spades/domain/types';
import { freshBackend } from './backend';
import { accounts, act, phone, seatedTable, viewOf } from './spades-helpers';

/**
 * Two whole online hands on four phones, every action from a phone's own screen, with motion on, through the things
 * that froze tables: a phone dropping off the network on its turn, a phone frozen like a locked screen, a reload
 * mid-hand, and a phone that misses frames while away. Every action must reach the server within `STUCK_MS` of its
 * turn; anything slower is a freeze, listed at the end. Runs on the mock API and on a real backend (E2E_API=local).
 */
// A tap that can't land in 10 s says why (what covers the card) instead of waiting out the test.
test.use({ reducedMotion: 'no-preference', actionTimeout: 10_000 });
freshBackend();

const STUCK_MS = 20_000;
const HANDS = 2;
/**
 * Taps a hand card where a finger would: a point inside its box that is really on it. The fan tilts the cards, so a
 * fixed offset from the box's corner can land on the neighbour that covers most of it.
 */
async function tap(card: Locator) {
  await card.scrollIntoViewIfNeeded();
  const at = await card.evaluate((el) => {
    const r = el.getBoundingClientRect();
    for (let y = r.top + 12; y < r.bottom - 4; y += 6)
      for (let x = r.left + 3; x < r.right - 3; x += 3)
        if (document.elementFromPoint(x, y)?.closest('button') === el) return { x, y };
    return null;
  });
  if (!at) throw new Error(`${await card.getAttribute('data-card-id')} is covered all over`);
  await card.page().mouse.click(at.x, at.y);
}

type Chaos = 'offline' | 'frozen' | 'reload' | 'away';
/** Which trouble hits on which play (counted over the whole game), and whom: the phone to act, or one that waits. */
const CHAOS: Record<number, Chaos> = {
  6: 'offline',
  14: 'frozen',
  23: 'reload',
  31: 'away',
  58: 'frozen',
};

async function setFrozen(p: Page, frozen: boolean) {
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Page.setWebLifecycleState', { state: frozen ? 'frozen' : 'active' });
  await cdp.detach();
}

test('two whole hands on four phones, through drops, a locked phone and a reload', async ({
  browser,
  baseURL,
}) => {
  test.setTimeout(900_000);
  const accs = await accounts(baseURL!);
  const phones = await Promise.all(accs.map((a) => phone(browser, a, '/spades', { motion: true })));
  const [host] = phones;
  const { id, bySeat } = await seatedTable(phones);
  const freezes: string[] = [];
  const view = () => viewOf(host, id);

  /** Waits until the server's rev moves past `rev`; false if it doesn't within `STUCK_MS`. */
  const moved = (rev: number) =>
    expect
      .poll(async () => (await view()).table.rev, { timeout: STUCK_MS, intervals: [200] })
      .toBeGreaterThan(rev)
      .then(
        () => true,
        (e: unknown) => {
          console.log(`  (rev check: ${String(e).split('\n')[0]})`);
          return false;
        },
      );

  /** One action on the phone whose turn it is, from its screen. */
  async function step(v: SpView): Promise<string> {
    const t = v.table;
    if (t.phase === 'deal' || t.phase === 'handEnd') {
      const p = bySeat[t.dealer as Seat];
      const hold = p.getByRole('button', { name: 'Hold to shuffle & deal' });
      await expect(hold).toBeEnabled({ timeout: STUCK_MS });
      await hold.focus();
      await p.keyboard.down('Enter');
      await expect
        .poll(async () => (await view()).table.phase, { timeout: STUCK_MS })
        .toBe('bidding');
      await p.keyboard.up('Enter');
      return `deal by seat ${t.dealer}`;
    }
    const seat = t.turn as Seat;
    const p = bySeat[seat];
    if (t.phase === 'bidding') {
      const pad = p.getByRole('region', { name: 'Your bid' });
      await expect(pad).toBeVisible({ timeout: STUCK_MS });
      const picks = pad.getByRole('group', { name: 'Pick your bid' }).getByRole('button');
      const n = await picks.count();
      for (let i = 0; i < n; i++) {
        const b = picks.nth(i);
        const label = (await b.textContent())?.trim() ?? '';
        if (/^[1-4]$/.test(label) && (await b.isEnabled())) {
          await b.click();
          await pad.getByRole('button', { name: `Bid ${label}` }).click();
          return `bid ${label} by seat ${seat}`;
        }
      }
      throw new Error(`seat ${seat}: no bid to pick`);
    }
    const { me } = await viewOf(p, id);
    const legal = legalPlays(me.hand!, t.trick, t.broken).map(cardId);
    await expect(p.getByText(/^YOUR TURN/)).toBeVisible({ timeout: STUCK_MS });
    const card = p.locator(`[data-hand] button[data-card-id="${legal[0]}"]`);
    try {
      await expect(card).toBeVisible();
      await tap(card);
      await expect(card).toHaveAttribute('aria-pressed', 'true');
      await tap(card);
    } catch (e) {
      // What the hand looked like: each card's box and stacking, and the screen, for the report.
      const boxes = await p.locator('[data-hand] button[data-card-id]').evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return `${el.getAttribute('data-card-id')}@${Math.round(r.x)},${Math.round(r.y)} z${getComputedStyle(el).zIndex} t=${(el as HTMLElement).style.transform}`;
        }),
      );
      console.log(`  target ${legal[0]} of [${legal.join(' ')}]\n  ${boxes.join('\n  ')}`);
      if (process.env.SPADES_SHOTS)
        await p.screenshot({ path: `${process.env.SPADES_SHOTS}/stuck-${Date.now()}.png` });
      throw e;
    }
    return `play ${legal[0]} by seat ${seat}`;
  }

  let plays = 0;
  for (let guard = 0; guard < 200; guard++) {
    const v = await view();
    if (v.table.history.length >= HANDS && v.table.phase !== 'playing') break;
    const turn = v.table.turn as Seat | null;
    const chaos = v.table.phase === 'playing' ? CHAOS[plays] : undefined;
    const victim = chaos === 'away' ? bySeat[(((turn ?? 0) + 2) % 4) as Seat] : bySeat[turn ?? 0];
    if (chaos === 'offline' || chaos === 'away') await victim.context().setOffline(true);
    if (chaos === 'frozen') await setFrozen(victim, true);
    if (chaos === 'reload') await victim.reload();
    if (chaos === 'offline' || chaos === 'frozen') {
      // Away long enough for the server to have moved on without this phone hearing it.
      await victim.waitForTimeout(8000);
      if (chaos === 'offline') await victim.context().setOffline(false);
      else await setFrozen(victim, false);
    }
    let what = '';
    const t0 = Date.now();
    try {
      what = await step(v);
    } catch (e) {
      what = `UI could not act: ${String(e)
        .split('\n')
        .filter((l) => /intercepts|waiting for|not (visible|enabled|stable)|Error/.test(l))
        .slice(-3)
        .join(' | ')}`;
    }
    const ok = await moved(v.table.rev);
    // The run's log: each action, how long it took to land, and any trouble before it.
    console.log(`${ok ? 'ok ' : 'STUCK'} ${Date.now() - t0}ms ${chaos ?? ''} ${what}`);
    if (!ok) {
      freezes.push(`rev ${v.table.rev}, ${v.table.phase}, after ${chaos ?? 'nothing'}: ${what}`);
      // Push the table on through the API so the rest of the game is still checked.
      const t = (await view()).table;
      const p =
        bySeat[(t.phase === 'playing' || t.phase === 'bidding' ? t.turn : t.dealer) as Seat];
      const { me, table } = await viewOf(p, id);
      if (table.phase === 'playing')
        await act(p, id, {
          type: 'play',
          card: legalPlays(me.hand!, table.trick, table.broken)[0],
        });
      else if (table.phase === 'bidding') await act(p, id, { type: 'bid', bid: 3 });
      else await act(p, id, { type: 'deal' });
    }
    if (chaos === 'away') {
      await victim.waitForTimeout(6000);
      await victim.context().setOffline(false);
    }
    if (v.table.phase === 'playing') plays++;
  }
  expect(plays).toBeGreaterThanOrEqual(52 * HANDS - 4);

  // Every phone caught up, the reloaded and the frozen ones too: each has the last hand's summary open, or the winner
  // screen if that hand reached the target. A game still going is ended by the host.
  if ((await view()).table.status !== 'finished') {
    for (const p of phones)
      await expect(p.getByRole('dialog', { name: `Hand ${HANDS}` })).toBeVisible({
        timeout: 20_000,
      });
    for (const p of phones) await p.keyboard.press('Escape');
    await host.getByRole('button', { name: 'Table menu' }).click();
    await host.getByRole('button', { name: 'End game' }).click();
    await host.getByRole('alertdialog').getByRole('button', { name: 'End the game' }).click();
  }
  // The winner screen on every phone: the host offers the rematch, the others wait for it.
  for (const p of phones)
    await expect(p.getByRole('button', { name: 'Back to Spades' })).toBeVisible({
      timeout: 20_000,
    });
  await expect(host.getByRole('button', { name: /^Rematch/ }).first()).toBeVisible();

  expect(freezes, freezes.join('\n')).toEqual([]);
  for (const p of phones) await p.context().close();
});
