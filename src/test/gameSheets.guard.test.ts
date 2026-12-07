import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import site from '../../tailwind.config';

// Each game's utilities build into its own sheet that loads with the game's chunk (tailwind.<game>.config.ts). A
// game component drawn elsewhere (the landing page, another game) would render unstyled there unless the site's
// sheet scans it too, so every such file must be listed in tailwind.config.ts.
const src = path.resolve(import.meta.dirname, '..');
const GAMES = ['kachuful', 'kaali-teeri', 'ishaara', 'spades'];
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
// Not the dev-only moments lab, which imports each game's sheet itself, nor the test helpers.
const files = walk(src).filter(
  (f) =>
    /\.tsx?$/.test(f) &&
    !/\.test\.tsx?$/.test(f) &&
    !f.includes(path.join('fx', 'lab')) &&
    !f.startsWith(path.join(src, 'test')),
);
const resolve = (from: string, spec: string) => {
  const base = spec.startsWith('@/')
    ? path.join(src, spec.slice(2))
    : spec.startsWith('.')
      ? path.resolve(path.dirname(from), spec)
      : null;
  if (!base) return null;
  return (
    ['.tsx', '.ts', '/index.tsx', '/index.ts'].map((e) => base + e).find((f) => existsSync(f)) ??
    null
  );
};
const importsOf = (f: string) =>
  [...readFileSync(f, 'utf8').matchAll(/from\s+['"]([^'"]+)['"]/g)]
    .map((m) => resolve(f, m[1]!))
    .filter((x): x is string => !!x);

it("lists in the site's sheet every game component drawn outside its game", () => {
  const listed = (site.content as string[]).map((c) => path.resolve(src, '..', c));
  const missing = GAMES.flatMap((g) => {
    const dir = path.join(src, 'games', g) + path.sep;
    const inGame = (f: string) => f.startsWith(dir);
    const stack = files.filter((f) => !inGame(f)).flatMap(importsOf);
    const seen = new Set<string>();
    while (stack.length) {
      const f = stack.pop()!;
      if (!inGame(f) || seen.has(f)) continue;
      seen.add(f);
      stack.push(...importsOf(f));
    }
    return [...seen].filter(
      (f) => readFileSync(f, 'utf8').includes('className') && !listed.includes(f),
    );
  });
  expect(missing.map((f) => path.relative(src, f))).toEqual([]);
});
