import { plural } from './shared';

export const leaderboard = {
  title: 'Leaderboard',
  scope: 'Which leaderboard',
  global: 'Global',
  device: 'This device',
  you: 'You',
  sub: (games: number, rounds: number) => `${plural(games, 'game')} · ${plural(rounds, 'round')}`,
  subBids: (made: number, rounds: number) => `${made} of ${plural(rounds, 'bid')} made`,
  unranked: (n: number) => `Not ranked yet · more than ${n} rounds needed`,
  progress: (n: number, of: number) => `${n} / ${of} rounds`,
  showAllUnranked: (n: number) => `Show all ${n}`,
  nobodyRanked: (n: number) =>
    `Nobody has played more than ${n} rounds in this range yet, so nobody is ranked. Everyone is listed below.`,
  emptyTitle: 'No rounds in this range',
  emptyBody: 'Pick a longer range, or play a round.',
  showAll: 'Show all time',
  signedOutTitle: 'Sign in for the global leaderboard',
  signedOutBody:
    'Everyone your friends have played with, ranked. Your games on this device still count here.',
  signIn: 'Sign in',
  row: (rank: string, name: string, value: string) => `${rank} ${name}, ${value}`,
  unrankedShort: 'Not ranked',
  // Every game's board: the podium, the line on your own row, and what a screen reader hears when you lead.
  podium: 'Top three',
  behind: (gap: string, name: string) => `${gap} behind ${name}`,
  justBehind: (name: string) => `Just behind ${name}`,
  tookTop: 'You are in first place.',
} as const;
