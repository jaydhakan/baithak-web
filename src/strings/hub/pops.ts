export const pops = {
  more: (n: number) => `+${n} more ${n === 1 ? 'streak' : 'streaks'}`,
} as const;
