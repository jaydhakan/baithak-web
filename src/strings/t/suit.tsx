import type { ReactNode } from 'react';
import { b } from './shared';

export const suit = {
  cards: (n: number) => `${n} cards`,
  big: (name: string, n: number): ReactNode => (
    <>
      {b(name)} · {n} cards
    </>
  ),
} as const;
