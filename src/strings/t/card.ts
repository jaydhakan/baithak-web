import type { Rank, Suit } from '@/lib/cards';
import { RANK_NAME } from './shared';

export const card = {
  name: (rank: Rank, suit: Suit) => `${RANK_NAME[rank]} of ${suit}`,
  faceDown: 'Face-down card',
} as const;
