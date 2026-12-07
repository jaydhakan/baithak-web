export const table = {
  dealerMark: 'D',
  deals: 'DEALS',
  first: '1st',
  seat: (k: number, name?: string) => (name ? `Seat ${k}: ${name}` : `Seat ${k}`),
  made: '✓',
  missed: '✗',
} as const;
