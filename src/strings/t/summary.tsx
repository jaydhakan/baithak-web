import type { ReactNode } from 'react';
import type { Trump } from '@/games/kachuful/domain/types';
import { SuitGlyph } from '@/components/ui/SuitGlyph';
import { TR } from '@/theme/trumps';
import { Icon } from '@/components/ui/Icons';
import { b } from './shared';

export const summary = {
  title: (n: number) => `After Round ${n}`,
  endGame: 'End game',
  nextRound: 'Next round',
  nextUp: 'Next up',
  peak: 'Peak round!',
  backTo3: 'Back to 3',
  /** The best round the rules allow: the dealer's rule means someone always misses. */
  allButOne: (name: string) => `Everyone but ${name} made it`,
  nextLine: (round: number, cards: number, trump: Trump): ReactNode => (
    <>
      Round {round} · {b(`${cards} cards`)} · <SuitGlyph trump={trump} /> {TR[trump].name}
    </>
  ),
  dealsFirst: (dealer: string, first: string): ReactNode => (
    <>
      {Icon.crownInline} {b(dealer)} deals · first card to {b(first)}
    </>
  ),
  standings: 'Standings',
  /** The Next-up card on a short screen: the two lines above, as one. */
  nextShort: (
    round: number,
    cards: number,
    trump: Trump,
    dealer: string,
    first: string,
  ): ReactNode => (
    <>
      Round {round} · {b(`${cards} cards`)} ·{' '}
      <span role="img" aria-label={TR[trump].name}>
        <SuitGlyph trump={trump} />
      </span>{' '}
      · {b(dealer)} deals, {b(first)} first
    </>
  ),
} as const;
