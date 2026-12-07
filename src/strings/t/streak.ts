export const streak = {
  /** One look per step of STREAK_STEPS (3, 5, 8, 12 in a row). */
  hot: [
    { emoji: '🔥', title: 'is on fire!' },
    { emoji: '🚀', title: 'is unstoppable!' },
    { emoji: '🐐', title: 'is the G.O.A.T.!' },
    { emoji: '💎', title: 'is untouchable!' },
  ],
  cold: [
    { emoji: '🥶', title: 'has gone ice cold' },
    { emoji: '💀', title: 'is cursed' },
    { emoji: '🪦', title: 'rest in peace' },
    { emoji: '🧟', title: 'has become a zombie' },
  ],
  count: (kind: 'hot' | 'cold', n: number) =>
    kind === 'hot' ? `${n} bids made in a row` : `${n} bids missed in a row`,
  kicker: (kind: 'hot' | 'cold', n: number) =>
    kind === 'hot' ? `${n} in a row` : `${n} misses in a row`,
  of: (i: number, n: number) => `${i} of ${n}`,
  tapToContinue: 'Tap to continue',
  clickToContinue: 'Click or press Space to continue',
  continue: 'Continue',
} as const;
