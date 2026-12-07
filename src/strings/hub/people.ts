import { plural } from './shared';

export const people = {
  sort: 'Sort players',
  sorts: { recent: 'Recent', games: 'Most games', az: 'A–Z' },
  title: 'Players',
  search: 'Search players',
  none: 'No players yet',
  noneBody: 'Everyone you add to a game shows up here.',
  noMatch: 'No player by that name',
  meta: (games: number, last: string) => `${plural(games, 'game')} · last ${last}`,
  never: 'never played',
  edit: (name: string) => `Edit ${name}`,
  editTitle: (name: string) => `Edit ${name}`,
  otherNames: 'Other names',
  otherNamesHint:
    'Names this person was added under. Tap one to make it the main name, which leaderboards show.',
  makeMain: (name: string) => `Make “${name}” the main name`,
  madeMain: (name: string) => `${name} is now the main name.`,
  nameTaken: 'Another player already has that name.',
} as const;
