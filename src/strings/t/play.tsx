import type { ReactNode } from 'react';
import { b } from './shared';

export const play = {
  editBids: 'Edit bids',
  enterResults: 'Enter results',
  leadsFirst: 'Leads first',
  summary: (sum: number, cards: number): ReactNode => (
    <>
      {b(`Bids ${sum}`)} · Cards {cards} —{' '}
      <span className="text-[var(--warn)]">someone will miss!</span>
    </>
  ),
  leadsKicker: 'Leads the first trick',
} as const;
