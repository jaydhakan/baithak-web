export const h2h = {
  title: (a: string, b: string) => `${a} vs ${b}`,
  vs: 'VS',
  never: 'Never finished a game together',
  games: 'Games together',
  ahead: (n: string) => `${n} finished higher`,
  ties: 'Tied',
  points: 'Points in those games',
  biggest: (who: string, by: number) => `Biggest win: ${who} by ${by}`,
  last: 'Last games',
} as const;
