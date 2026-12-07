import { plural } from './shared';

export const history = {
  title: 'History',
  emptyTitle: 'No games yet',
  emptyBody: 'Every game you score is kept here, finished or not.',
  noResults: 'No games match these filters',
  scoredBy: (name: string) => `Scored by ${name}`,
  scope: {
    label: 'Whose games',
    all: 'All',
    scored: 'Scored by me',
    played: 'Played in',
  },
  clear: 'Clear filters',
  newGame: 'New game',
  filterPlayer: 'Filter by player',
  allPlayers: 'Everyone',
  rounds: (n: number) => plural(n, 'round'),
  won: (name: string, pts: string) => `${name} won · ${pts}`,
  tied: (names: string, pts: string) => `${names} tied · ${pts}`,
  tiedMany: (n: number, pts: string) => `${n}-way tie · ${pts}`,
  leads: (name: string, pts: string) => `${name} leads · ${pts}`,
  badge: {
    current: 'Playing now',
    unfinished: 'Unfinished',
    conflict: 'Conflict copy',
    unsynced: 'Not synced yet',
    onlyHere: 'Only on this phone',
  },
  rowLabel: (when: string, who: string) => `Game on ${when}: ${who}`,
} as const;
