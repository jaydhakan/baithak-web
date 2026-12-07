import { plural } from './shared';

export const wrapped = {
  title: (y: number) => `${y} Wrapped`,
  notEnough: 'Not enough games this year',
  notEnoughBody: 'Play a few games and come back.',
  tap: 'Tap for the next card',
  next: 'Next',
  prev: 'Previous',
  slides: {
    totals: (n: number) => `You played ${plural(n, 'round')}`,
    points: 'points scored',
    bestMonth: 'Your best month',
    bestDay: 'Your best day',
    trump: 'Your lucky trump',
    nemesis: 'Your nemesis',
    partner: 'Your partner in crime',
    biggest: 'Your biggest round',
    run: 'Your best streak',
    achievements: 'Achievements earned',
    rank: 'Your rank',
    unranked: 'Not ranked (more than 50 rounds needed)',
    share: 'Share',
  },
} as const;
