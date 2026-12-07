import type { ReactNode } from 'react';
import type { Direction } from '@/people';
import type { RoundOrder } from '@/games/kachuful/domain/types';
import { Icon } from '@/components/ui/Icons';
import { side, b, stacked } from './shared';

export const setup = {
  stepOf: (n: number) => `Step ${n} of 3`,
  step1Title: 'Decks and players',
  useLastGroup: (names: string[]) =>
    `↺ Use last group: ${names.slice(0, 3).join(', ')}${names.length > 3 ? ` +${names.length - 3}` : ''}`,
  players: (n: number) => `${n} players`,
  playerCount: 'Number of players',
  advanced: 'Advanced',
  decksLabel: 'Decks of cards',
  deck: (d: number) => `${d} ${d === 1 ? 'deck' : 'decks'}`,
  decksHint: (max: number) => `Seats 3 to ${max} players`,
  directionLabel: 'Seating direction',
  seats: (n: number) => `${n} seats`,
  tapNumber: 'Pick a player count',
  cw: '⟳ Clockwise',
  ccw: '⟲ Anticlockwise',
  info: (n: number | null, max: number, order: RoundOrder = 'up') =>
    n
      ? `Max ${max} cards · ${order === 'down' ? `${max} → 3 → ${max}` : `3 → ${max} → 3`}, repeating`
      : 'Pick the number of players to see the table',
  orderLabel: 'Round order',
  orderDown: 'Down first',
  orderOptions: (max: number | null): { v: RoundOrder; label: string }[] => [
    { v: 'up', label: max ? `3 → ${max} → 3` : 'Up first' },
    { v: 'down', label: max ? `${max} → 3 → ${max}` : 'Down first' },
  ],
  step2Title: 'Seat the table',
  everyoneSeated: 'Everyone is seated',
  dealingFirst: "Who's dealing first?",
  finally: (prev: string, dir: Direction) => `And finally, on ${prev}'s ${side(dir)}?`,
  sittingOn: (prev: string, dir: Direction) => `Who's sitting on ${prev}'s ${side(dir)}?`,
  thePlayerBefore: 'the player before',
  typeName: 'Type a name',
  findOrAdd: 'Search or add a name',
  addPlayer: 'Add player',
  seatOf: (k: number, n: number) => `Seat ${k} of ${n}`,
  peopleYouKnow: 'People you know',
  needsEmail: 'Needs an email',
  alsoAs: (names: string[]) => `also ${names.join(', ')}`,
  seatAs: (name: string) => `Seat ${name} as`,
  noMatch: (name: string) => `Nobody called “${name}” yet. Add seats them as a new player.`,
  recentNames: 'Recent names',
  recentHint: 'Names you add are remembered for next time.',
  playerName: 'Player name',
  add: 'Add',
  addNamed: (name: string) => `Add ${name}`,
  nameLabel: 'Name',
  emailLabel: 'Email',
  knownPlayer: 'Known player',
  firstLabel: 'First',
  lastLabel: 'Last',
  checking: 'Checking…',
  knownHint: (name: string) => `${name} is already in your games, so no email is needed.`,
  alreadySeated: (name: string) => `${name} is already at the table.`,
  seated: (filled: number, n: number) => `${filled} of ${n} seated`,
  step3Title: 'Ready to deal',
  deal: 'Deal!',
  dealsFirst: (name: string): ReactNode => (
    <>
      {Icon.crownInline} {b(name)} deals first
    </>
  ),
  firstCardTo: (name: string): ReactNode => (
    <>
      {Icon.point} First card to {b(name)}
    </>
  ),
  roundOne: <>{Icon.cardsInline} 3 cards each · ♠ Spades are trump</>,
  random: <>{Icon.dice} Random</>,
  dragHint: 'Tap a seat to move the dealer. Press and hold, then drag, to swap seats.',
  dragHintShort: 'Tap a seat to move the dealer. Hold and drag to swap.',
  gameLength: 'Game length',
  lengthOptions: (L: number) => [
    { v: 'endless' as const, label: 'Endless' },
    {
      v: '1cycle' as const,
      label: stacked('1 cycle', L),
    },
    {
      v: '2cycles' as const,
      label: stacked('2 cycles', 2 * L),
    },
  ],
} as const;
