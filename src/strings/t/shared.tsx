import type { ReactNode } from 'react';
import type { Direction } from '@/people';
import type { Rank } from '@/lib/cards';

// Helpers the sections share.
export const RANK_NAME: Record<Rank, string> = {
  A: 'Ace',
  K: 'King',
  Q: 'Queen',
  J: 'Jack',
  '10': 'Ten',
  '9': 'Nine',
  '8': 'Eight',
  '7': 'Seven',
  '6': 'Six',
  '5': 'Five',
  '4': 'Four',
  '3': 'Three',
  '2': 'Two',
};
export const side = (dir: Direction) => (dir === 'cw' ? 'left' : 'right');
export const b = (s: ReactNode) => <b>{s}</b>;
// A two-line segmented option, so "2 cycles / 14 rounds" never has to wrap mid-label.
export const stacked = (title: string, rounds: number) => (
  <span className="flex flex-col items-center leading-[1.15]">
    {title}
    <span className="text-13 font-medium">{rounds} rounds</span>
  </span>
);
