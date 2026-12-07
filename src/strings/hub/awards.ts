import { plural, nth } from './shared';

export const awards = {
  title: 'Awards',
  tabs: 'Awards or season',
  today: 'Day',
  season: 'Season',
  prevDay: 'Previous day',
  nextDay: 'Next day',
  provisional: 'Provisional · the day is not over',
  noneTitle: 'No games that day',
  noneBody: 'Awards appear once rounds are played.',
  standings: 'Standings',
  noSeason: 'No season rounds yet',
  champions: 'Past champions',
  noChampion: 'No champion',
  mostTitles: (name: string, n: number) => `Most titles: ${name} ×${n}`,
  live: 'Live · the month is not over',
  wrapped: (y: number) => `Your ${y} Wrapped`,
  explore: 'Explore',
  exploreAch: 'Achievements',
  exploreAchMine: 'What you’ve earned, and what’s left to earn',
  exploreAchAll: 'Everything there is to earn',
  exploreWrapped: 'Your year at the table, in numbers',
  exploreActivity: 'What everyone has been up to',
  pickPlayer: 'Wrapped for',
  chase: {
    label: 'Where you stand',
    top: (ahead: string) => `You're top of the month · ${ahead} ahead on bid accuracy`,
    topLevel: "You're top of the month · level on bid accuracy, ahead on points per round",
    tied: (rank: number) => `You're tied for ${nth(rank)}`,
    behind: (rank: number, target: number, gap: string) =>
      `You're ${nth(rank)} · ${gap} behind ${nth(target)} on bid accuracy`,
    behindLevel: (rank: number, target: number) =>
      `You're ${nth(rank)} · level with ${nth(target)} on bid accuracy, behind on points per round`,
    unranked: (n: number) => `${plural(n, 'more round')} to get ranked`,
    absent: 'Play a round to join this season',
  },
} as const;
