import * as chunks from '@/games/kachuful/chunks';

// Kachuful's lazy chunks, for tests that render the app: fetched before the test as prepare() and the idle warm-up do
// in the app, so no screen suspends on its first render and outlasts a findBy.
await Promise.all(
  Object.values(chunks)
    .filter((c): c is typeof c & { preload: () => Promise<unknown> } => 'preload' in c)
    .map((c) => c.preload()),
);
