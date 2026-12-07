import type { ReactNode } from 'react';
import { b } from './shared';

export const start = {
  skip: 'Skip the deal animation',
  lastRound: 'Last round',
  trumpIs: (name: string) => `${name} are trump`,
  firstCard: (name: string): ReactNode => <>First card to {b(name)}</>,
  tapToSkip: 'Tap to skip',
  clickToSkip: 'Click or press Space to skip',
} as const;
