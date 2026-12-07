export const modals = {
  endGame: { text: 'End the game and crown the winner?', ok: 'End game' },
  discard: { text: 'No rounds were played. Discard this game?', ok: 'Discard game' },
  leaveSetup: { text: 'Leave setup? The players you seated won’t be kept.', ok: 'Leave setup' },
  repair: {
    text: "Saved game couldn't be read. Reset starts fresh. Keep backup starts fresh too, but stores a copy of the unreadable data on this device.",
    keep: 'Keep backup',
    reset: 'Reset',
  },
} as const;
