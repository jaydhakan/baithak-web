import { messages } from '../messages';

export const results = {
  title: 'Who made their bid?',
  confirm: 'Confirm round',
  navSub: 'Bids in order',
  dealer: 'dealer',
  bid: (n: number) => `Bid ${n}`,
  resultFor: (name: string) => `Result for ${name}`,
  made: 'Made',
  missed: 'Missed',
  tricksMismatch: messages.tricksMismatch,
  allMade: messages.allMade,
  allMadeEdit: 'Someone has to miss — the bids can’t all be right. Check again.',
  tricksLeft: 'Tricks left',
  tricksOf: (cards: number) => ` of ${cards}`,
  onlyOption: 'Only option',
  onlyLeft: (n: number) => `Only ${n} ${n === 1 ? 'trick' : 'tricks'} left`,
  noFit: 'Doesn’t add up with the other results',
} as const;
