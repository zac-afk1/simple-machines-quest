// Offline cache for Simple Machines Quest. No network calls are needed after the first load.
// Bump CACHE_VERSION whenever any shipped file changes so phones fetch the new version.

const CACHE_VERSION = 'smq-v11';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/home.css',
  './css/lessons.css',
  './css/lessons-readaloud.css',
  './css/puzzles.css',
  './css/puzzles-extra.css',
  './css/builder.css',
  './css/builder-extra.css',
  './css/rewards.css',
  './css/rewards-extra.css',
  './css/profiles.css',
  './css/profiles-extra.css',
  './js/app.js',
  './js/core/audio.js',
  './js/core/icons.js',
  './js/core/machines.js',
  './js/core/state.js',
  './js/core/ui.js',
  './js/lessons/index.js',
  './js/lessons/lever.js',
  './js/lessons/pulley.js',
  './js/lessons/wheel-axle.js',
  './js/lessons/inclined-plane.js',
  './js/lessons/wedge.js',
  './js/lessons/screw.js',
  './js/lessons/lever-classes.js',
  './js/lessons/pulley-types.js',
  './js/lessons/wheel-gears.js',
  './js/lessons/ramp-slopes.js',
  './js/lessons/wedge-hold.js',
  './js/lessons/screw-threads.js',
  './js/lessons/lessonPlayer.js',
  './js/lessons/readaloud.js',
  './js/puzzles/puzzleData.js',
  './js/puzzles/puzzlePlayer.js',
  './js/puzzles/setupRules.js',
  './js/puzzles/extraKit.js',
  './js/puzzles/levels-lever-2.js',
  './js/puzzles/levels-lever-3.js',
  './js/puzzles/levels-pulley-2.js',
  './js/puzzles/levels-pulley-3.js',
  './js/puzzles/levels-wheel-axle-2.js',
  './js/puzzles/levels-wheel-axle-3.js',
  './js/puzzles/levels-inclined-plane-2.js',
  './js/puzzles/levels-inclined-plane-3.js',
  './js/puzzles/levels-wedge-2.js',
  './js/puzzles/levels-wedge-3.js',
  './js/puzzles/levels-screw-2.js',
  './js/puzzles/levels-screw-3.js',
  './js/builder/physics.js',
  './js/builder/builderScreen.js',
  './js/builder/parts.js',
  './js/builder/challenges.js',
  './js/builder/sim.js',
  './js/builder/store.js',
  './js/builder/contraption.js',
  './js/rewards/avatar.js',
  './js/rewards/badges.js',
  './js/rewards/badgeArt.js',
  './js/rewards/badgeCelebration.js',
  './js/rewards/unlockables.js',
  './js/rewards/shop.js',
  './js/rewards/rewards.js',
  './js/rewards/rewardsScreen.js',
  './js/profiles/gate.js',
  './js/profiles/profiles.js',
  './js/profiles/parent.js',
  './js/profiles/report.js',
  './js/screens/welcome.js',
  './js/screens/home.js',
  './js/screens/learn.js',
  './js/screens/puzzles.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      try {
        // Online: always try the network first so updates show up right away.
        // `no-cache` asks the host to revalidate, so old files never stick.
        const response = await fetch(request, { cache: 'no-cache' });
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      } catch (err) {
        // Offline: serve the precached copy. Page loads fall back to index.html.
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const fallback = await cache.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })(),
  );
});
