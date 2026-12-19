# Tests

Playwright and Node are test tooling only. The game itself is plain HTML/CSS/JS and needs no npm packages to run.

## 1. Data and physics checks (no install)

```bash
node tests/unit-tests.mjs
```

Covers:

- 6 lessons in machine order; 3 slides and a valid 3-question quiz per lesson; lesson SVG art
- 6 puzzles, one per machine; concept fields, slot bounds, and the right animation group in each scene
- Physics values for every machine setting, ramp formula `1 / sin(angle)`, chain multiplication, effort distance, bench cap of 3, formatting (including round-up of "effort needed"), load and effort options
- Rewards: star rules, lesson/puzzle/builder payouts, all six puzzles → Puzzle Pro, all six lessons → Machine Master, avatar purchase / insufficient coins / Style Star
- Avatar catalog ids and badge count

Expected result: `21 passed, 0 failed`.

## 2. Browser flow tests (optional, needs Playwright)

Run the game on a local static server first:

```bash
python3 -m http.server 3000
```

In another terminal, install Playwright test tooling (this creates `node_modules` outside the game and is NOT needed to play or publish):

```bash
npm install --no-save playwright
npx playwright install chromium
node tests/run-tests.mjs http://127.0.0.1:3000
```

The script can also run against a deployed URL:

```bash
node tests/run-tests.mjs https://zac-afk1.github.io/simple-machines-quest
```

It opens a fresh browser context at phone size (390 × 844) and walks through:

1. Onboarding: name + character, empty coin balance, six machine cards on home
2. Lever lesson: 6 progress steps, wrong answer feedback, 2 of 3 score, +5 coins, First Discovery badge
3. Pulley lesson: perfect quiz, Quiz Whiz badge, +5 coins
4. Log Jam puzzle: concept card first, wrong machine costs a star (2 stars), lever solve, +20 coins, Puzzle Pioneer badge
5. Builder: pulley → 2× boost, 10 N moves a 20 N crate, +5 coins, Contraption Captain badge
6. Builder: no machine at 10 N fails with coaching, no reward
7. Builder: 40 N load with 3× lever → "13.4 N" needed; 13 N fails (message names 13.4 N), 14 N succeeds; Pull and effort stepper work
8. Builder: three-machine chain shows 70.2× and 0.29 N; Clear bench resets to 1× and 20 N
9. Rewards: buy the Hardhat hat for 15 coins, equip it, earn Style Star
10. Profiles: add "Leo", switch back, parent view shows per-kid progress for the first kid and zeros for Leo
11. Mute button state, storage, audio state, then reload: active kid, coins, avatar, progress, profiles and muted setting all persist; unmute starts audio again
12. Offline: with the service worker controlling the page, go offline; home and a lesson still load with styles and art; then go back online
13. No page errors and no console errors

The run ends with `N passed, 0 failed` and exit code 0 when everything works. Any failure prints the failing step and exits 1.

If Playwright is missing, the script prints the three install commands and exits 2. To use an existing Playwright install elsewhere, run the script from a folder where `playwright` can be resolved (for example, copy it next to a `node_modules` that has Playwright).

## 3. What was verified by hand during development

The flows above were first run step by step in a cloud Chromium browser at 390 × 844 (and layout-checked at 360 × 800, with no page-level horizontal scroll on home, learn, puzzles, builder, rewards, profiles and parent view). The following extra cases were also checked:

- A second lesson with one wrong answer: 2 of 3, +5 coins, no Quiz Whiz; replaying a completed lesson says "Practice round complete" and pays no extra coins
- A first-try puzzle solve with the hint button: 3 stars, +30 coins, Three-Star Hero badge; hint does not count as a wrong try
- All six builder machines at their default setup: lever 3× (6.7 N), pulley 2× (10 N), wheel and axle 3× (6.7 N), ramp 2.9× (6.9 N), wedge 4× (5 N), screw 6× (3.4 N)
- Offline load at 390 × 844: home, lesson map and a lesson slide sequence work from the service worker cache
- Mute before and after reload; `smq.save.v1` contents; service worker cache `smq-v3` and active registration

`tests/screens/` contains screenshots from these manual runs. They are not part of the game and are not needed to deploy.

## Known limitations

- Real iPhone Safari and Add to Home Screen behavior have not been tested yet. The app uses standard touch buttons, safe-area viewport meta, a web manifest and an apple-touch-icon, but a device check is still needed.
- The browser script depends on the testids listed in `index.html`/components (`data-testid="..."`). If you rename a testid, update the script too.
- The offline test expects the local server or host to support service workers over HTTPS or localhost. `http://127.0.0.1` and `http://localhost` are fine.
