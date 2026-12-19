// Contraption Lab run timeline: smooth requestAnimationFrame motion for the crate and parts.
// The view object supplies the DOM hooks; this file only plans and plays the motion.

import { HOME_CRATE, GOAL_TARGETS } from './parts.js';

const ACTION_MS = {
  ramp: 760,
  lever: 720,
  'pulley-fixed': 760,
  'pulley-double': 760,
  'pulley-movable': 820,
  'wheel-axle': 760,
  wedge: 640,
  screw: 1000,
};

export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Build the motion plan for one test run.
 * view: { setCrate(x,y), partRest(uid), partCrate(uid,p), setPart(uid,p) }
 */
export function buildTimeline({ parts = [], success = false, goalType = 'move', view, reduce = false }) {
  const segments = [];
  let t = 0;
  const add = (dur, fn) => {
    segments.push({ start: t, end: t + dur, fn });
    t += dur;
  };
  const target = GOAL_TARGETS[goalType] || GOAL_TARGETS.move;

  if (reduce) {
    add(80, () => {
      if (success) {
        for (const part of parts) {
          view.setPart(part.uid, 1);
          const c = view.partCrate(part.uid, 1);
          view.setCrate(c.x, c.y);
        }
        view.setCrate(target.x, target.y);
      } else {
        for (const part of parts) view.setPart(part.uid, 0);
        view.setCrate(HOME_CRATE.x, HOME_CRATE.y);
      }
    });
    return { duration: t, segments };
  }

  let cur = { ...HOME_CRATE };
  view.setCrate(cur.x, cur.y);

  const moveTo = (to, dur, arc = 24) => {
    const from = { ...cur };
    add(dur, (k) => {
      const e = easeInOut(k);
      const x = from.x + (to.x - from.x) * e;
      const y = from.y + (to.y - from.y) * e - Math.sin(Math.PI * k) * arc;
      view.setCrate(x, y);
    });
    cur = { ...to };
  };

  for (const part of parts) {
    const rest = view.partRest(part.uid);
    moveTo(rest, 240, 22);
    const dur = ACTION_MS[part.partId] || 720;
    add(dur, (k) => {
      const p = success ? easeInOut(k) : Math.sin(Math.PI * k) * 0.12;
      view.setPart(part.uid, p);
      const c = view.partCrate(part.uid, p);
      view.setCrate(c.x, c.y);
    });
    const end = view.partCrate(part.uid, success ? 1 : 0);
    cur = { ...end };
    add(20, () => view.setCrate(cur.x, cur.y));
  }

  if (success) {
    moveTo(target, 440, goalType === 'over-wall' ? 150 : 30);
    add(40, () => view.setCrate(cur.x, cur.y));
  } else {
    const base = { ...cur };
    add(480, (k) => {
      const amp = Math.sin(k * Math.PI * 5) * (1 - k) * 9;
      view.setCrate(base.x + amp, base.y);
    });
    add(20, () => view.setCrate(base.x, base.y));
  }

  return { duration: t, segments };
}

/** Play a timeline with one rAF loop. Returns a cancel function. */
export function playTimeline(timeline, { onDone } = {}) {
  let raf = 0;
  let cancelled = false;
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

  function frame() {
    if (cancelled) return;
    const elapsed = now() - start;
    for (const seg of timeline.segments) {
      if (elapsed >= seg.start) {
        const span = Math.max(1, seg.end - seg.start);
        seg.fn(Math.min(1, (elapsed - seg.start) / span));
      }
    }
    if (elapsed >= timeline.duration) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
  };
}
