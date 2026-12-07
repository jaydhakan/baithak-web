import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icons';
import { b } from './shared';

export const deal = {
  /** The line read from across the table. The count is marked so each screen can size it up. */
  head: (dealer: string, cards: number): ReactNode => (
    <>
      {Icon.crownInline} {b(dealer)} deals <b data-n>{cards}</b> cards each
    </>
  ),
} as const;
