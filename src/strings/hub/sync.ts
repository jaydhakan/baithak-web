export const sync = {
  synced: 'Synced',
  syncing: 'Syncing',
  waiting: (n: number) => `${n} waiting to sync`,
  attention: (n: number) => (n === 1 ? '1 thing needs you' : `${n} things need you`),
} as const;
