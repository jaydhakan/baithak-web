import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icons';
import { plural } from './shared';

export const player = {
  title: 'Player',
  rank: (r: number, of: number) => `#${r} of ${of} all time`,
  alsoPlaysAs: (names: string[]) => `Also plays as ${names.join(', ')}`,
  notFound: 'No games for this player',
  stats: 'Stats',
  points: 'Points',
  avg: 'Points per round',
  avgShort: 'Pts / round',
  accuracy: 'Bid accuracy',
  games: 'Games',
  wins: 'Wins',
  winRate: 'Win rate',
  rounds: 'Rounds',
  best: 'Best round',
  worst: 'Worst round',
  hot: 'Best streak',
  cold: 'Longest miss run',
  hooked: 'Hooked',
  dealer: 'As dealer',
  places: (a: number, b: number, c: number): ReactNode => (
    <>
      <span className="text-[var(--gold-tx)]">{Icon.medalInline}</span> {a} ·{' '}
      <span className="text-rank-silver">{Icon.medalInline}</span> {b} ·{' '}
      <span className="text-rank-bronze">{Icon.medalInline}</span> {c}
    </>
  ),
  overTime: 'Points over time',
  byCards: 'Bid accuracy by cards',
  byTrump: 'Bid accuracy by trump',
  bids: 'Bids made, by bid',
  calendar: 'Calendar',
  breakdown: 'Breakdown',
  tabs: { cards: 'Cards', bids: 'Bids', trump: 'Trump', calendar: 'Calendar' },
  fewRounds: (n: number) => `Faded: fewer than ${n} rounds, so it could still be luck.`,
  moreStats: 'More stats',
  fewerStats: 'Fewer stats',
  shelf: 'Achievements',
  recent: 'Recent games',
  rivals: 'Played most with',
  vs: 'Head to head',
  cardsN: (n: string) => `${n} cards`,
  bidN: (n: string) => `Bid ${n}`,
  games_: (n: number) => plural(n, 'game'),
  noShelf: 'Nothing earned yet',
  merge: 'Merge into another player',
  mergeTitle: 'Merge into…',
  mergeAsk: (a: string, b: string) =>
    `Count every game of ${a} as ${b}? This can't be undone on this device.`,
  merged: 'Players merged',
} as const;
