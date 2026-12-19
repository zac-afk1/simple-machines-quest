// Web Audio sound effects and background music. No audio files, no network calls.
// This module is a leaf: it imports nothing, so every screen can play sounds safely.

let ctx = null;
let master = null;
let sfxBus = null;
let musicBus = null;
let muted = false;
let musicEnabled = true;
let unlocked = false;
let musicTimer = null;
let nextNoteTime = 0;
let step = 0;
let noiseBuffer = null;

const STEP_TIME = 0.24;

// A gentle C-major pentatonic loop. Rests are written as 0.
const MELODY = [
  523.25, 659.25, 783.99, 659.25,
  880.0, 783.99, 659.25, 587.33,
  523.25, 587.33, 659.25, 783.99,
  880.0, 783.99, 659.25, 0,
];
const BASS = [130.81, 98.0, 110.0, 87.31];

function audioSupported() {
  return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
}

function ensureContext() {
  if (ctx) return ctx;
  if (!audioSupported()) return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.8;
    musicBus.connect(master);
  } catch (err) {
    ctx = null;
  }
  return ctx;
}

function makeNoise() {
  if (noiseBuffer || !ctx) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.35);
  noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

function tone(freq, start, dur, { type = 'triangle', vol = 0.12, bus = sfxBus, endFreq = null } = {}) {
  if (!ctx || !bus) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + dur);
  }
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), start + Math.min(0.018, dur * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain);
  gain.connect(bus);
  osc.start(start);
  osc.stop(start + dur + 0.04);
}

function noise(start, dur, { vol = 0.05, from = 400, to = 1800, bus = sfxBus } = {}) {
  if (!ctx || !bus) return;
  const buffer = makeNoise();
  if (!buffer) return;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.9;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), start + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(bus);
  src.start(start);
  src.stop(start + dur + 0.03);
}

const SFX = {
  tap(t) {
    tone(620, t, 0.055, { type: 'sine', vol: 0.07, endFreq: 720 });
  },
  select(t) {
    tone(520, t, 0.07, { type: 'triangle', vol: 0.09 });
    tone(780, t + 0.055, 0.09, { type: 'triangle', vol: 0.08 });
  },
  place(t) {
    tone(392, t, 0.08, { type: 'triangle', vol: 0.11, endFreq: 520 });
    tone(659.25, t + 0.07, 0.12, { type: 'sine', vol: 0.09 });
  },
  correct(t) {
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, t + i * 0.085, 0.2, { type: 'triangle', vol: 0.12 }));
  },
  wrong(t) {
    tone(277.18, t, 0.16, { type: 'sine', vol: 0.1, endFreq: 233.08 });
    tone(220, t + 0.13, 0.22, { type: 'sine', vol: 0.09, endFreq: 174.61 });
  },
  star(t) {
    tone(1046.5, t, 0.16, { type: 'triangle', vol: 0.1, endFreq: 1568 });
  },
  coin(t) {
    tone(987.77, t, 0.09, { type: 'triangle', vol: 0.1 });
    tone(1318.51, t + 0.075, 0.2, { type: 'triangle', vol: 0.1 });
  },
  badge(t) {
    [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, t + i * 0.1, 0.28, { type: 'triangle', vol: 0.1 }));
    noise(t + 0.3, 0.35, { vol: 0.025, from: 2400, to: 5200 });
  },
  win(t) {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
      tone(f, t + [0, 0.1, 0.2, 0.32, 0.46][i], 0.38, { type: 'triangle', vol: 0.13 });
      tone(f / 2, t + [0, 0.1, 0.2, 0.32, 0.46][i], 0.3, { type: 'sine', vol: 0.06 });
    });
    noise(t + 0.44, 0.5, { vol: 0.03, from: 2600, to: 6000 });
  },
  whoosh(t) {
    noise(t, 0.35, { vol: 0.09, from: 300, to: 2200 });
  },
  pop(t) {
    tone(330, t, 0.1, { type: 'triangle', vol: 0.11, endFreq: 660 });
    noise(t, 0.08, { vol: 0.04, from: 900, to: 2400 });
  },
};

export function initAudio(options = {}) {
  if (typeof options.muted === 'boolean') muted = options.muted;
  if (typeof options.music === 'boolean') musicEnabled = options.music;
  if (master && ctx) {
    master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.015);
  }
  if (muted) stopMusic();
}

/** Call from a real user gesture (tap, click, key press) so iOS lets audio play. */
export function unlockAudio() {
  const c = ensureContext();
  if (!c) return;
  unlocked = true;
  if (c.state === 'suspended') {
    c.resume().catch(() => {});
  }
  if (!muted && musicEnabled) startMusic();
}

export function setMuted(value) {
  muted = !!value;
  if (ctx && master) {
    master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.012);
  }
  if (muted) {
    stopMusic();
  } else if (unlocked && musicEnabled) {
    const c = ensureContext();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
    startMusic();
  }
}

export function isMuted() {
  return muted;
}

export function setMusicEnabled(value) {
  musicEnabled = !!value;
  if (!musicEnabled) stopMusic();
  else if (unlocked && !muted) startMusic();
}

export function playSfx(name) {
  if (muted) return;
  const c = ensureContext();
  if (!c) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  const fn = SFX[name] || SFX.tap;
  try {
    fn(c.currentTime + 0.012);
  } catch (err) {
    // Audio can fail on locked-down browsers. The game must keep working.
  }
}

export function startMusic() {
  if (musicTimer || muted || !musicEnabled) return;
  const c = ensureContext();
  if (!c) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  step = 0;
  nextNoteTime = c.currentTime + 0.08;
  musicTimer = window.setInterval(scheduleMusic, 90);
  scheduleMusic();
}

export function stopMusic() {
  if (musicTimer) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

function scheduleMusic() {
  if (!ctx || !musicTimer) return;
  try {
    while (nextNoteTime < ctx.currentTime + 0.3) {
      const i = step % 16;
      const note = MELODY[i];
      if (note) {
        tone(note, nextNoteTime, 0.22, { type: 'triangle', vol: 0.034, bus: musicBus });
        tone(note * 2, nextNoteTime, 0.1, { type: 'sine', vol: 0.011, bus: musicBus });
      }
      if (i % 4 === 0) {
        const bass = BASS[Math.floor(i / 4) % BASS.length];
        tone(bass, nextNoteTime, 0.62, { type: 'sine', vol: 0.055, bus: musicBus });
      }
      if (i % 2 === 1) {
        noise(nextNoteTime, 0.045, { vol: 0.012, from: 5200, to: 7000, bus: musicBus });
      }
      nextNoteTime += STEP_TIME;
      step += 1;
    }
  } catch (err) {
    stopMusic();
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopMusic();
    else if (unlocked && !muted && musicEnabled) startMusic();
  });
}

/** Read-only details for tests and debugging. */
export function getAudioState() {
  return {
    supported: audioSupported(),
    contextState: ctx ? ctx.state : 'none',
    muted,
    musicEnabled,
    musicPlaying: musicTimer !== null,
  };
}
