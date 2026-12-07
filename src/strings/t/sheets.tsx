import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icons';

export const sheets = {
  menu: {
    title: 'Menu',
    rules: 'Rules',
    board: 'Scoreboard',
    upcoming: 'Upcoming rounds',
    undo: 'Undo last action',
    end: 'End game',
    quit: 'Quit to home',
    sectionGame: 'This game',
    sectionApp: 'App',
    sectionAccount: 'Account',
  },
  rulesTitle: 'How to play',
  boardTitle: 'Scoreboard',
  boardEmpty: 'No finished rounds yet. Scores appear here after each round.',
  boardHint: 'Tap a round to edit it.',
  boardRound: 'Round',
  editRow: (n: number) => `Edit round ${n}`,
  editTitle: (n: number) => `Edit round ${n}`,
  editBidsEqual: (cards: number) =>
    `Bids can’t add up to ${cards} — that’s the total the dealer can’t reach.`,
  editInfo: (cards: number, trump: string, dealer: string) =>
    `${cards} cards · ${trump} · dealt by ${dealer}`,
  lowerBid: (name: string) => `Lower bid for ${name}`,
  raiseBid: (name: string) => `Raise bid for ${name}`,
  upcomingTitle: 'Upcoming rounds',
  upcomingNow: 'NOW · ',
  upcomingNext: 'NEXT · ',
  upcomingRound: (n: number) => `ROUND ${n}`,
  upcomingPeak: 'Peak round',
  upcomingBack: 'Back to 3',
  upcomingDeals: (dealer: string, first: string): ReactNode => (
    <>
      {Icon.crownInline} {dealer} deals → {first} first
    </>
  ),
  upcomingFoot: 'Cards, trump and dealer come straight from the seating order.',
  rename: 'Rename',
  changeAvatar: 'Change avatar',
  clearSeat: 'Clear seat',
  seatTitle: 'Seat',
  avatarTitle: 'Choose avatar',
  avatar: (e: string) => `Avatar ${e}`,
  colour: 'Colour',
  shareTitle: 'Share',
  shareDirect: 'Share',
  shareSave: 'Save image',
  copyText: 'Copy text',
  imageAlt: 'Final scores card',
} as const;
