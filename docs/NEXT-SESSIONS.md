# Prompt for the next session

Paste this into a new Claude Code session in the Claude desktop app, opened on this repo. It has the terminal, the
web and the built-in browser. (The Spades session that followed it was done on 2026-11-30; see the Spades section of
docs/codebase/TODO.md.)

---

## First-load performance and player photos

```
Read CLAUDE.md, docs/codebase/ARCHITECTURE.md and docs/codebase/TODO.md first (the "Performance" section). Check that
main matches origin/main, then work on a branch `fix/first-load-and-photos`.

PART A: get first load under budget, properly, with no budget bumps.
- `npm run perf:budget` fails and so does the CI check job. Budgets are in tools/budget.json. TODO.md has the
  history: the landing page loads about 182 KB of JS against 145, and every page is over. Most of the excess is the
  `shell-common` chunk, which holds Kachuful's shared code (medals, moments, banter, night, intel, SeatName) next to
  React and persistence/API code, so the landing page downloads Kachuful's code too.
- Measure first: build, and use a bundle visualiser or `tools/bundle.mjs` to list every chunk the landing page and
  each game's first page load, with the modules in each. Note that `tools/bundle.mjs` doesn't count the dynamic
  `motionMax` chunk (~12 KB) that loads before the first render; make it count it, so the number is honest.
- Then fix the structure: React and vendor code in a chunk of their own (Vite `manualChunks` or the route-level
  imports), keep each game's code out of the landing page, make the heavy reward and moment code lazy where it isn't
  needed for first paint, and check the CSS too (25.4 KB against 22). No new dependency without asking me first.
- Verify with `npm run perf:budget`, Lighthouse on the landing page and on /kachuful (mobile, throttled; use the
  built-in browser or the CLI), and the full e2e (`npm run test:e2e`). Report the before and after for every
  budget line. If a budget still can't be met, explain exactly why and what it would take; don't just raise it.

PART B: profile pictures load slowly, or not at all.
- What we see: a player's photo sometimes takes 5–10 seconds to show, and in some places it never shows (only the
  emoji does).
- Start at src/components/ui/Avatar.tsx: `AvatarFill`, `usePhoto` and `Avatar`. Things to check (hypotheses, not
  conclusions):
  - `loading="lazy"` on small, above-the-fold avatars.
  - No preloading or caching strategy, and how the service worker (vite.config.ts, PWA) treats photo URLs.
  - `usePhoto` falls back to the registry in the archive (IndexedDB), so any face that isn't a registry player and
    has no `photoUrl` (server summaries, online seats, live pages, other users' players, signed-out pages) shows
    only the emoji.
  - The photo's size, format and Cache-Control headers from the backend. In ../backend-kachuful-scorekeeper, look at
    GET /api/players/{id}/photo in app/api/players/route.py and app/render/photo.py; is a thumbnail served at seat
    size, or the full image?
- Audit EVERY place a player's face is drawn: every Avatar, AvatarFill and Dot call site and every custom seat (the
  felt table in components/ui/Table.tsx, the Spades online seats, Ishaara's screens, podiums, boards, the live pages,
  Wrapped, the feed, the Me page, the player pages and the admin pages). Produce a table: place, file, whether the
  photo shows, where its URL comes from, and the fix.
- Fix the root cause in the app. If the API must change (a thumbnail size, cache headers, photoUrl missing from a
  response), write it in backend-requests.md and build the backend side as CLAUDE.md says.
- Verify in the built-in browser against the mock API and the local backend, with throttled network: the photos
  should show on first paint when cached, and fast on a cold load.

Follow the repo rules: the progress % every 5%, parallel subagents for independent parts (e.g. part A and part B's
audit), Conventional Commits, update TODO.md, delete the generated output and working docs, and ask me before
merging or pushing.
```
