# Simple Machines Quest

A phone-first STEM adventure for ages 6–10. Kids learn the six simple machines, solve a puzzle with each one, and build their own contraptions in an open sandbox.

**Play live:** https://zac-afk1.github.io/simple-machines-quest/

No build tools, no frameworks, no npm in the game, and no network calls at runtime. It is plain HTML, CSS and JavaScript, and it works offline after the first visit.

## What is in the game

- **6 lessons, one per machine:** Lever, Pulley, Wheel and Axle, Inclined Plane, Wedge, Screw. Each has 3 short teaching slides with a real-life example and inline SVG art, then a 3-question quiz with coaching for wrong answers.
- **6 puzzles, one per machine:** Log Jam (lever), Well Wishes (pulley), Roll With It (wheel and axle), Ramp Rescue (inclined plane), Campfire Split (wedge), Nailed It (screw). Each puzzle teaches its idea on a concept card before the kid places a machine. Wrong tries give a clue and cost a star; a solve plays a short animation and a science explanation.
- **Contraption Builder:** a sandbox with all six machines. Add up to 3 machines, tune each one, choose a load (10–40 N) and an effort (push, pull or weight; 1–20 N), then apply the effort and watch the crate move (or not). A report explains the boost and how far the effort travels.
- **Rewards:** stars per puzzle (3 for a first-try solve), coins, 8 badges, and an Avatar Studio with unlockable characters, colors and hats. Each kid level starts at 0 coins.
- **Kid profiles and parent view:** up to 5 kids on one device, each with their own progress and avatar. The parent view shows machines learned, quiz best scores, puzzle results, stars, coins, badges, a 7-day activity chart and recent activity.
- **Sound:** all sound effects and gentle background music are made with Web Audio only. A mute button in the top bar turns everything off and remembers the choice.
- **Autosave and offline:** every action is saved to `localStorage` as `smq.save.v1`. A service worker caches the whole game so it keeps working with no connection. The web manifest and icons support Add to Home Screen on iPhone and Android.

## Run locally

From this folder:

```bash
python3 -m http.server 3000
```

Open http://127.0.0.1:3000 in a phone-sized browser window. No install or build step is needed.

To reset the game, clear the site's storage in the browser, or remove the kids in **Kids & Grown-ups → Remove**.

## How to play

1. On first launch, type a name and pick a character.
2. **Learn** → pick a machine → read the 3 slides → take the quiz.
3. **Puzzles** → read the Learn First card → tap a machine → tap the glowing spot in the scene.
4. **Build** → add machines, tune them, pick an effort, tap the big action button.
5. **Awards** → spend coins on avatar looks and see badges.
6. Tap the avatar/name in the top bar (or **Kids & Grown-ups** from the home footer) to add kids, switch players and open **Parent view**.

## File guide and ownership

Edit the file for the area you own. Files are split so several people (or agents) can work in parallel without stepping on each other.

| Area | Owner | Files |
|---|---|---|
| App shell, routing, actions | App / Core | `index.html`, `js/app.js` |
| Save data, profiles, settings | State | `js/core/state.js` |
| Icons and machine registry | Core | `js/core/icons.js`, `js/core/machines.js` |
| UI helpers, modal, toast, confetti | Core UI | `js/core/ui.js` |
| Web Audio sound and music | Audio | `js/core/audio.js` |
| Lesson flow | Lessons player | `js/lessons/lessonPlayer.js` |
| Lesson registry | Lessons | `js/lessons/index.js` |
| One lesson each (slides, quiz, art) | Lesson author for that machine | `js/lessons/lever.js`, `pulley.js`, `wheel-axle.js`, `inclined-plane.js`, `wedge.js`, `screw.js` |
| Puzzle data, answers, scene art | Puzzles | `js/puzzles/puzzleData.js` |
| Puzzle flow, placement, hint, animation | Puzzles player | `js/puzzles/puzzlePlayer.js` |
| Physics model (pure, no DOM) | Builder physics | `js/builder/physics.js` |
| Builder screen, controls, report | Builder UI | `js/builder/builderScreen.js` |
| Avatar art and shop catalog | Rewards | `js/rewards/avatar.js` |
| Badge definitions and checks | Rewards | `js/rewards/badges.js` |
| Coin, star and unlock rules | Rewards | `js/rewards/rewards.js` |
| Avatar Studio and badge grid | Rewards UI | `js/rewards/rewardsScreen.js` |
| Profiles screen | Profiles | `js/profiles/profiles.js` |
| Parent dashboard | Parent view | `js/profiles/parent.js` |
| Welcome, Home, Learn map, Puzzle map | Screens | `js/screens/welcome.js`, `home.js`, `learn.js`, `puzzles.js` |
| Design tokens, shell, buttons, cards, modal, toast | Base styles | `css/base.css` |
| Welcome, home, lesson and puzzle maps | Home styles | `css/home.css` |
| Lesson slides, quiz, result | Lesson styles | `css/lessons.css` |
| Puzzle stage, slots, tray, animations, result | Puzzle styles | `css/puzzles.css` |
| Builder stage, tray, controls, report | Builder styles | `css/builder.css` |
| Avatar Studio and badges | Rewards styles | `css/rewards.css` |
| Profiles and parent view | Profiles styles | `css/profiles.css` |
| PWA manifest, service worker, icons | Offline / PWA | `manifest.webmanifest`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png` |
| Tests and docs | QA / Docs | `tests/unit-tests.mjs`, `tests/run-tests.mjs`, `tests/README.md`, `README.md` |

`tests/screens/` holds local verification screenshots. They are test artifacts and are not needed by the game.

### Rules for parallel work

- **Lessons:** a lesson author only edits `js/lessons/<machine>.js`. Keep 3 slides, 3 quiz questions, 3 options per question with one valid `answer` index, and SVG art with `viewBox="0 0 320 200"`. The player shows 6 steps (3 slides + 3 quiz questions).
- **Puzzles:** each puzzle needs `id`, `machineId`, `title`, `sceneTitle`, `conceptTitle`, `conceptText`, `remember`, `mission`, `hint`, `explanation`, `slot {x,y}` inside 360×240, and a `scene()` SVG. The scene must include the animation class for its machine (`anim-lever`, `anim-pulley`, `anim-wheels`, `anim-ramp`, `anim-wedge`, `anim-screw`). Since all puzzle entries live in `puzzleData.js`, edit that file one author at a time, or move new entries into their own files before parallel puzzle work.
- **Physics:** `js/builder/physics.js` stays pure (no DOM, state or audio). Change the model there, then update `tests/unit-tests.mjs` and the numbers in this README.
- **Rewards:** coin amounts, star rules and badge checks live in `js/rewards/rewards.js` and `badges.js`. `tests/unit-tests.mjs` covers the expected payouts.
- **Styles:** area CSS files are separate. Shared colors, spacing and shell rules are in `css/base.css`.
- **Shipped files:** when you add or rename a shipped file, add it to `ASSETS` in `sw.js` and bump `CACHE_VERSION`.

## Physics model

Every machine trades force for distance. The crate moves 1 m. Machines are applied from the effort side to the load side; mechanical advantages multiply in a chain. `effort needed = load ÷ total MA`, and `effort distance = total MA × 1 m`.

| Machine | Setting | Mechanical advantage | Effort needed for a 20 N crate |
|---|---|---|---|
| Lever | Middle | 1× | 20 N |
| Lever | Fulcrum near load | 2× | 10 N |
| Lever | Fulcrum very near load (default) | 3× | 6.7 N |
| Pulley | Fixed (direction only) | 1× | 20 N |
| Pulley | Movable (default) | 2× | 10 N |
| Wheel and axle | Small wheel | 2× | 10 N |
| Wheel and axle | Big wheel (default) | 3× | 6.7 N |
| Inclined plane | Steep, 45° | 1 ÷ sin 45° ≈ 1.4× | 14.2 N |
| Inclined plane | Medium, 30° | 2× | 10 N |
| Inclined plane | Gentle, 20° (default) | 1 ÷ sin 20° ≈ 2.9× | 6.9 N |
| Wedge | Wide | 2× | 10 N |
| Wedge | Sharp (default) | 4× | 5 N |
| Screw | Wide thread | 3× | 6.7 N |
| Screw | Fine thread (default) | 6× | 3.4 N |

- The bench holds at most **3 machines**. Adding a machine to an empty bench with 10 N effort always moves the 20 N crate. With no machine, 20 N is needed and 10 N fails.
- Effort can be a push, pull or weight; load choices are 10, 20, 30 and 40 N; effort is adjusted in 1 N steps from 1 to 20 N.
- "Effort needed" is rounded **up** for display (13.333 → 13.4 N) so the number shown never claims that a smaller effort will work. A 40 N crate with a 3× lever needs 13.4 N: 13 N fails with a clear message, 14 N succeeds.
- Example chain: screw fine thread × wedge sharp × gentle ramp = 6 × 4 × 2.9238 ≈ 70.17× → 0.29 N needed; the effort travels about 70.2 m for each metre the crate moves.

## Saving, rewards and privacy

- Save key: `smq.save.v1` in `localStorage`. It holds `version`, `profiles`, `activeProfileId`, `settings { muted, music }`, `createdAt`, `updatedAt`.
- Each profile holds `id`, `name`, `avatar { character, color, hat }`, `coins`, `lessons`, `puzzles`, `badges`, `unlockedItems`, `builder { runs, successes, bestBoost, lastAt }`, `history` and `createdAt`.
- Lesson: first completion pays **+5 coins**; retries are practice and pay nothing extra.
- Puzzle: stars = 3 − wrong tries, minimum 1 star. Each star pays **10 coins**, only when the best star score improves. Replaying for more stars pays the difference.
- Builder: first successful run pays **+5 coins**; later runs still update runs, successes and best boost.
- Avatar Studio: the three characters, Coral color, No Hat and Explorer Hat are free. Other colors cost 10 coins each; hats cost 15 (Hard Hat), 20 (Star Crown) and 25 (Propeller Cap). Bought items stay unlocked for that kid.
- Everything stays on the device. There are no accounts, ads, analytics or outbound requests. Deleting a kid in **Kids & Grown-ups** removes that kid's data permanently.

## Offline and updates

`sw.js` precaches the app shell, styles, scripts and icons into a cache named by `CACHE_VERSION`. For same-origin requests it tries the network first with `cache: 'no-cache'` so updates arrive immediately when online, then falls back to the cached copy when offline. Page navigations fall back to `index.html`.

When you ship a change, bump `CACHE_VERSION` in `sw.js` (for example `smq-v4`) and keep `ASSETS` in sync with the files in the repo. `tests/README.md` explains how to check offline behavior.

## Tests

No dependencies are needed for the data and physics checks:

```bash
node tests/unit-tests.mjs
```

Browser tests use Playwright as **test tooling only** (not part of the game). See `tests/README.md`:

```bash
node tests/run-tests.mjs http://127.0.0.1:3000
```

The browser script covers onboarding, two lesson paths (wrong and perfect quiz answers), a puzzle failed try and solve, builder success, failure, load/effort threshold and chain, avatar purchase, adding/switching profiles, parent view, mute, reload persistence, and offline loading through the service worker.

### Verification status

- Unit tests: 21 passing.
- Browser flows: verified in a cloud Chromium browser at 390×844 (plus a 360×800 layout check with no page-level horizontal overflow). Flows verified: onboarding, lesson with a wrong answer, lesson with a perfect quiz, puzzles failed then solved and first-try solved, builder success/failure/controls/all six default machine values/three-machine chain, rewards purchase, profiles add/switch, parent dashboard, mute and unmute, reload persistence, and offline home + lesson load.
- Not yet verified on a real iPhone in Safari or via Add to Home Screen. That should be the first device check after deployment.
- GitHub Pages serves `manifest.webmanifest` with HTTP 200 (the preview proxy returned 403 for it during development, which is preview-only).

## What comes next

- Test on a real iPhone (Safari and Add to Home Screen) and an Android phone; tune spacing and safe-area padding if needed.
- Add more puzzles per machine and a daily challenge; split puzzle scenes into one file per puzzle at that point.
- Add grown-up tips and a printable off-screen activity for each machine.
- Add a "how it works" diagram to the builder report for touch devices that reduce motion.
- Optional future work: text-size and dyslexic-friendly font options, more avatar items, and a shareable progress card (still on-device).
