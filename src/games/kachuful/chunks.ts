import type { ComponentProps } from 'react';
import type { ConfirmModal as ConfirmModalT } from './components/ConfirmModal';
import { savingData } from '@/lib/idle';
import { preloadable, preloadAll } from '@/lib/preloadable';
import { KEYS, storage } from '@/state/persistence';
import { isBig } from '@/theme/breakpoints';

// Kachuful's chunks, each made once and shared by both UIs, so a chunk warmed ahead renders without a fallback.
export const PhoneShell = preloadable(() => import('./components/PhoneShell'));
export const DeskShell = preloadable(() => import('@/games/kachuful/screens/desk/DeskShell'));
export const Pages = preloadable(() => import('@/games/kachuful/screens/pages/Pages'));
export const Winner = preloadable(() => import('@/games/kachuful/screens/Winner'));
// A named export goes through .then(), which TypeScript can't infer the props through: typed here.
export const Setup = preloadable<object>(() =>
  import('@/games/kachuful/screens/setup/Setup').then((m) => ({ default: m.Setup })),
);
export const DeskSetup = preloadable<object>(() =>
  import('@/games/kachuful/screens/desk/DeskSetup').then((m) => ({ default: m.DeskSetup })),
);
// The round's phone screens, and what opens over either UI only after a tap: out of the first load, warmed when idle.
export const PhoneRound = preloadable(() => import('./screens/round/PhoneRound'));
export const RoundStart = preloadable<object>(() =>
  import('./screens/round/RoundStart').then((m) => ({ default: m.RoundStart })),
);
export const SheetHost = preloadable<object>(() =>
  import('./sheets/SheetHost').then((m) => ({ default: m.SheetHost })),
);
export const ConfirmModal = preloadable<ComponentProps<typeof ConfirmModalT>>(() =>
  import('./components/ConfirmModal').then((m) => ({ default: m.ConfirmModal })),
);
export const RepairSaveModal = preloadable<object>(() =>
  import('./components/RepairSaveModal').then((m) => ({ default: m.RepairSaveModal })),
);
// Home's account strips: lazy, each behind its own Suspense (nothing shows while it loads).
type Strip = { className?: string };
const strips = () => import('./components/homeStrips');
export const AlmostThere = preloadable<Strip>(() =>
  strips().then((m) => ({ default: m.AlmostThere })),
);
export const HomeOnline = preloadable<Strip>(() =>
  strips().then((m) => ({ default: m.HomeOnline })),
);
export const HomeOnlineStrip = preloadable<Strip>(() =>
  strips().then((m) => ({ default: m.HomeOnlineStrip })),
);
export const TodayStrip = preloadable<Strip>(() =>
  strips().then((m) => ({ default: m.TodayStrip })),
);
// The rules that compute the table's medals (state/medalsContext.tsx), needed only at the table.
export const MedalsLive = preloadable(() => import('./state/MedalsLive'));
// The large screen's round, summary and winner in one chunk, and its scoreboard and upcoming drawers.
export const DeskRound = preloadable(() => import('./screens/desk/DeskRound'));
export const DeskScoreboard = preloadable<object>(() =>
  import('./screens/desk/DeskScoreboard').then((m) => ({ default: m.DeskScoreboard })),
);
export const UpcomingDrawer = preloadable<object>(() =>
  import('./screens/desk/UpcomingDrawer').then((m) => ({ default: m.UpcomingDrawer })),
);

// Addresses that open a page over the game (src/lib/entry.ts).
const PAGE_KEYS = ['open', 'invite', 'reset', 'live', 'recap'];

/** Everything the first screen at `search` needs, fetched together, before the platform shows the game. */
export function prepare(search: string) {
  const big = isBig();
  const q = new URLSearchParams(search);
  const saved = storage.get<string>(KEYS.screen, 'home');
  return preloadAll(
    big ? DeskShell : PhoneShell,
    ...(PAGE_KEYS.some((k) => q.has(k)) ? [Pages] : []),
    ...(saved === 'setup' ? [big ? DeskSetup : Setup] : []),
    ...(saved === 'round' ? [big ? DeskRound : PhoneRound, MedalsLive] : []),
    ...(saved === 'winner' ? [big ? DeskRound : Winner, MedalsLive] : []),
  );
}

/** What a player opens next, warmed once the game is idle so the first tap never waits. */
export const warmNext = (big: boolean) =>
  savingData()
    ? Promise.resolve()
    : preloadAll(
        Pages,
        MedalsLive,
        RoundStart,
        SheetHost,
        ConfirmModal,
        ...(big
          ? [DeskSetup, DeskRound, DeskScoreboard, UpcomingDrawer]
          : [Setup, Winner, PhoneRound]),
      );
