export const home = {
  yourRank: (r: number, of: number) => `You’re #${r} of ${of} all time`,
  notRanked: 'Not on the leaderboard yet',
  awardsToday: "Today's awards",
  seeAwards: 'All awards',
  almost: 'Almost there',
} as const;
