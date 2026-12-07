export const keypad = {
  amount: 'Bid amount',
  quick: 'Change the bid',
  change: (d: number) => (d > 0 ? `Up ${d}` : `Down ${-d}`),
} as const;
