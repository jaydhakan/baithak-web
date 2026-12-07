export const claims = {
  ask: (who: string, seat: string) =>
    `${who} says they were “${seat}” at your table. Yes moves that seat's games to them.`,
  approve: 'Yes, that’s them',
  reject: 'No',
  approved: (who: string) => `Linked. Those games are now ${who}'s.`,
  rejected: 'Turned down',
} as const;
