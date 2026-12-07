export const winner = {
  /** The winner headline under the trophy. */
  headline: (names: string[]) =>
    names.length > 1 ? `${names.join(' & ')} share it` : `${names[0]} wins`,
  finalScores: 'Final scores',
  /** One line under the winner's name saying how the game was won; the rarest that applies. */
  how: {
    comeback: 'from last place',
    perfect: 'every bid made',
    wire: 'led from the first round',
    photo: (by: number) => `by ${by} points`,
    firstWin: 'first win',
  },
  levelUp: 'Level up',
  levels: (from: number, to: number, of: number) => `Level ${from} to ${to} of ${of}`,
  share: 'Share',
  rematch: 'Rematch',
  first: '1st',
  second: '2nd',
  third: '3rd',
  highlights: 'Game highlights',
  rankingRegion: 'Ranking and highlights',
  sharp: 'Sharpshooter',
  big: 'Big round',
  streak: 'Hot streak',
  hook: 'Hook victim',
  ouch: 'Ouch',
  exactBids: (n: number) => `${n} exact bids`,
  inOneRound: (pts: string) => `${pts} in one round`,
  exactInRow: (n: number) => `${n} exact in a row`,
  blocked: (n: number) => (n ? `blocked ${n}× as dealer` : 'nobody got hooked'),
} as const;
