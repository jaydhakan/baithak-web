import type { ReactNode } from 'react';
import type { Trump } from '@/games/kachuful/domain/types';
import { messages } from '../messages';
import { SuitGlyph } from '@/components/ui/SuitGlyph';
import { TR } from '@/theme/trumps';
import { b } from './shared';

export const round = {
  menu: 'Menu',
  scoreboard: 'Scoreboard',
  title: (n: number) => `Round ${n}`,
  /** The hero header (DESIGN-SYSTEM.md, Hero layout): round and cards on top, who deals and who leads under it. */
  heroCards: (cards: number) => `· ${cards} cards`,
  heroSub: (dealer: string, first: string) => `${dealer} deals · ${first} leads`,
  /** The ticker repeats the header for the room; it is decorative and hidden from assistive tech. */
  ticker: (n: number, cards: number, trump: Trump, dealer: string, first: string, bids: number) => [
    `Round ${String(n).padStart(2, '0')}`,
    `${cards} cards`,
    `${TR[trump].name} trump`,
    `${dealer} deals`,
    `${first} leads`,
    `Bids ${bids}/${cards}`,
  ],
  banner: messages.banner,
  dealSub: (first: string, trump: Trump, arrow: string): ReactNode => (
    <>
      First card to {b(first)} ·{' '}
      <b data-t>
        <SuitGlyph trump={trump} /> {TR[trump].name}
      </b>{' '}
      trump <b className="text-[var(--accent-tx)]">{arrow}</b>
    </>
  ),
} as const;
