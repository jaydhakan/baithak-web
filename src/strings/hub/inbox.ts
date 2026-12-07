export const inbox = {
  rejected: (reason: string) =>
    `A game wasn't accepted by the server (${reason}). It stays on this phone.`,
  conflict: 'A game was changed on two devices. Both copies are in History.',
  nameMatch: (name: string) =>
    `“${name}” is someone else’s name. Pick another one for this player.`,
  emailMatch: (name: string) => `${name}'s email belongs to another player. Check it.`,
  deleted: 'A game was deleted on the server. This phone keeps it, but it no longer syncs.',
  needEmail: (name: string) => `${name} needs an email before their games can sync.`,
} as const;
