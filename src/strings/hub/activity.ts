export const activity = {
  title: 'Activity',
  empty: 'Nothing yet',
  more: 'Show more',
  loadingMore: 'Loading…',
  earned: (name: string, ach: string) => `${name} earned ${ach}`,
  finished: (name: string, pts: string) => `${name} won a game${pts ? ` · ${pts}` : ''}`,
  joined: (name: string) => `${name} joined`,
  season: (m: string) => `Season ${m} closed`,
  /** A crown that changed hands (backend-requests §6): a medal, the Sitara, the Legend. */
  crown: {
    medal: (to: string, title: string, n = 1) =>
      n > 1 ? `${to} are the new ${title}s` : `${to} is the new ${title}`,
    sitara: (to: string, n = 1) => `${to} ${n > 1 ? 'are' : 'is'} tonight’s Sitara`,
    legend: (to: string, n = 1) =>
      n > 1 ? `${to} are the new Legends` : `${to} is the new Legend`,
    /** A kind this app doesn't know yet (a newer server). */
    other: (to: string) => `${to} took a crown`,
  },
  /** A night that closed (§7): its Wrapped opens from the row. */
  night: (games: number, winner: string) =>
    `Tonight’s Wrapped is ready: ${games === 1 ? '1 game' : `${games} games`}${winner ? `, ${winner} won` : ''}`,
} as const;
