/**
 * Photos asked for by player id (`GET /api/players/photos`), for faces drawn from a seat's `playerId` whose player
 * the registry doesn't know yet: a fresh phone before its first pull, or a signed-out one. Ids asked in the same
 * moment go up together, 200 a request; each id is asked once per page load.
 */
const known = new Map<string, string | null>();
const asked = new Set<string>();
const subs = new Set<() => void>();
let queue: string[] = [];
const BATCH = 200;

async function load(ids: string[]) {
  try {
    // Loaded when first needed: every page draws avatars, and the API client isn't in each first load.
    const { ep } = await import('./endpoints');
    const got = new Map((await ep.playerPhotos(ids)).items.map((x) => [x.playerId, x.photoUrl]));
    for (const id of ids) known.set(id, got.get(id) ?? null);
    subs.forEach((f) => f());
  } catch {
    // Offline or refused: the emoji stays, and the next face to mount asks again.
    for (const id of ids) asked.delete(id);
  }
}

function flush() {
  const ids = queue;
  queue = [];
  for (let i = 0; i < ids.length; i += BATCH) void load(ids.slice(i, i + BATCH));
}

export function askPhoto(id: string) {
  if (asked.has(id)) return;
  asked.add(id);
  if (!queue.length) setTimeout(flush, 0);
  queue.push(id);
}

export const photoOf = (id: string): string | null => known.get(id) ?? null;

export const onPhotos = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};
