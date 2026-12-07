import type { Trump } from '@/games/kachuful/domain/types';
import { SuitGlyph } from '@/components/ui/SuitGlyph';
import { TR } from '@/theme/trumps';

export const home = {
  resume: 'Resume game',
  demoBadge: 'Demo',
  demoTitle: 'Try the demo',
  demoBody: 'A 5-player game, 6 rounds in. Tap around — your own games start with New Game.',
  finished: 'Game finished',
  wonWith: (name: string, pts: string) => `${name} won with ${pts}`,
  roundsPlayed: (n: number) => `${n} rounds played`,
  roundLine: (round: number, cards: number, trump: Trump) => (
    <>
      Round {round} · {cards} cards ·{' '}
      <span className="whitespace-nowrap">
        <SuitGlyph trump={trump} /> {TR[trump].name}
      </span>
    </>
  ),
  dealing: (name: string) => `${name} is dealing`,
  leads: (name: string, pts: string) => `${name} leads · ${pts}`,
  saved: (ago: string) => `Saved ${ago}`,
  howToPlay: 'How to play',
  newGame: 'New Game',
} as const;
