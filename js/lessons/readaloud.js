// Read-aloud for lesson slides. Uses the phone's built-in voice through the
// Web Speech API (window.speechSynthesis). No network calls, no audio files,
// and nothing leaves the phone. The game's music/SFX mute is separate and
// never blocks this button.

const CALM_RATE = 0.85; // Slower than the default rate of 1. A kid is listening.
const FALLBACK_LANG = 'en-US';

export const VOICE_STORAGE_KEY = 'smq.voice.v1';
export const SAMPLE_VOICE_LINE = "Hi, I'm a simple machine. Let's see how I work!";

function speechSynth() {
  if (typeof window === 'undefined') return null;
  try {
    if (!('speechSynthesis' in window)) return null;
    return window.speechSynthesis || null;
  } catch (err) {
    return null;
  }
}

/** True when this browser has the Web Speech API (speechSynthesis). */
export function speechSupported() {
  return !!speechSynth() && typeof window.SpeechSynthesisUtterance === 'function';
}

/** Voices the phone currently reports. Can be empty before voices finish loading. */
export function speechVoices() {
  const synth = speechSynth();
  if (!synth || typeof synth.getVoices !== 'function') return [];
  try {
    const voices = synth.getVoices();
    return Array.isArray(voices) ? voices : [];
  } catch (err) {
    return [];
  }
}

/** True when this browser can speak: the speech API exists. An empty voice list is OK; the phone uses its default voice. */
export function hasSpeechVoice() {
  return speechSupported();
}

/** Keep for compatibility: pick a friendly English voice when one exists. */
export function pickFriendlyVoice(voices) {
  const list = (Array.isArray(voices) ? voices : []).filter(Boolean);
  if (!list.length) return null;
  const english = list.filter((voice) => /^en(-|$)/i.test(String(voice.lang || '').replace('_', '-')));
  const pool = english.length ? english : list;
  const natural = pool.find((voice) => /natural|neural|female/i.test(String(voice.name || '')));
  if (natural) return natural;
  const local = pool.find((voice) => voice.localService);
  if (local) return local;
  return pool.find((voice) => voice.default) || pool[0];
}

/** Filter a voice list to English voices. */
export function englishVoices(voices) {
  const list = Array.isArray(voices) ? voices : speechVoices();
  return (list || []).filter((voice) => {
    if (!voice) return false;
    return /^en(-|$)/i.test(String(voice.lang || '').replace('_', '-'));
  });
}

/** Read the saved voice choice from localStorage. Returns {name, lang} or null. */
export function loadSavedVoice() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(VOICE_STORAGE_KEY);
    if (!raw) return null;
    // Support a plain string value too.
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      parsed = null;
    }
    if (parsed && typeof parsed === 'object' && parsed.name) {
      return { name: String(parsed.name), lang: parsed.lang ? String(parsed.lang) : '' };
    }
    if (typeof parsed === 'string' && parsed && parsed !== 'default' && parsed !== 'null') {
      return { name: parsed, lang: '' };
    }
    if (typeof raw === 'string' && raw && !raw.startsWith('{') && raw !== 'default' && raw !== 'null') {
      return { name: raw, lang: '' };
    }
    return null;
  } catch (err) {
    return null;
  }
}

/** Save a voice choice. Pass null (or a voice with no name) for the phone default. */
export function saveVoiceChoice(voice) {
  if (typeof window === 'undefined') return;
  try {
    if (!voice || !voice.name) {
      window.localStorage.removeItem(VOICE_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(VOICE_STORAGE_KEY, JSON.stringify({ name: String(voice.name), lang: voice.lang ? String(voice.lang) : '' }));
  } catch (err) {
    // Never break the lesson over a storage error.
  }
}

// Aliases used by callers that prefer a different name.
export const setSavedVoice = saveVoiceChoice;
export const getSavedVoice = loadSavedVoice;

/** Find the saved voice in a list (or the phone's current list). Returns the voice object or null. */
export function findSavedVoice(voices) {
  const saved = loadSavedVoice();
  if (!saved) return null;
  const list = Array.isArray(voices) ? voices : speechVoices();
  return (list || []).find((voice) => voice && voice.name === saved.name && (!saved.lang || voice.lang === saved.lang)) || null;
}

/** Resolve the voice to use for reading: the saved one if available, else null (phone default). */
export function chosenVoice() {
  const saved = loadSavedVoice();
  if (!saved) return null;
  const voice = findSavedVoice(speechVoices());
  return voice || null;
}

/** Cancel any in-progress speech. */
export function cancelSpeech() {
  const synth = speechSynth();
  if (!synth) return;
  try {
    if (synth.speaking || synth.pending) synth.cancel();
  } catch (err) {
    // A failed cancel must never break the app.
  }
}

/** Speak a sample line in the given voice (or the phone default when null). */
export function speakSample(voice) {
  const synth = speechSynth();
  if (!synth || !speechSupported()) return;
  cancelSpeech();
  try {
    const utter = new window.SpeechSynthesisUtterance(SAMPLE_VOICE_LINE);
    if (voice) {
      utter.voice = voice;
      if (voice.lang) utter.lang = voice.lang;
    } else {
      utter.lang = FALLBACK_LANG;
    }
    utter.rate = CALM_RATE;
    utter.volume = 1;
    synth.speak(utter);
  } catch (err) {
    // Never break the picker over a speak error.
  }
}

/**
 * The words a child reads on one lesson slide: the title, the tip sentence
 * (caption), and the lesson text. Never badges, hints, quiz text, buttons or SVG labels.
 */
export function buildSlideSpeechText(slide) {
  if (!slide) return '';
  const parts = [slide.title, slide.caption, slide.text]
    .map((part) => String(part == null ? '' : part).replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return parts
    .map((part, index) => (index < parts.length - 1 && !/[.!?]$/.test(part) ? `${part}.` : part))
    .join(' ');
}

/** Speaker icon drawn in code, with two sound waves that animate while reading. */
export function readAloudIcon() {
  return `<span class="read-aloud-icon" aria-hidden="true">
    <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      <path d="M5 12.5h5L16.5 7v18L10 19.5H5z" fill="currentColor"/>
      <path class="read-aloud-wave wave-1" d="M20.5 11.5a6 6 0 0 1 0 9"/>
      <path class="read-aloud-wave wave-2" d="M23.5 8.5a10 10 0 0 1 0 15"/>
    </svg>
  </span>`;
}

/** Button markup for a lesson slide. Empty string when the browser has no speechSynthesis. */
export function readAloudButtonHTML() {
  if (!speechSupported()) return '';
  return `<button type="button" class="read-aloud-btn" data-testid="lesson-readaloud" aria-pressed="false" aria-label="Read this slide out loud">
    ${readAloudIcon()}
    <span class="read-aloud-label" data-readaloud-label>Read to me</span>
  </button>`;
}

/**
 * One reader per lesson view. Mount it on each new slide button, and call
 * stop() or destroy() when the slide changes or the lesson closes.
 */
export function createReadAloud() {
  let button = null;
  let text = '';
  let speaking = false;
  let utterance = null;
  let voicesBound = null;

  function updateButton() {
    if (!button) return;
    button.classList.toggle('is-reading', speaking);
    button.setAttribute('aria-pressed', speaking ? 'true' : 'false');
    button.setAttribute('aria-label', speaking ? 'Stop reading this slide' : 'Read this slide out loud');
    const label = button.querySelector('[data-readaloud-label]');
    if (label) label.textContent = speaking ? 'Reading… Tap to stop' : 'Read to me';
  }

  function refreshAvailability() {
    if (!button) return;
    // Only hide the button when the browser has no speech API at all.
    button.hidden = !speechSupported();
  }

  function handleVoicesChanged() {
    refreshAvailability();
  }

  function bindVoices(synth) {
    if (voicesBound || !synth) return;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
      voicesBound = 'event';
    } else if ('onvoiceschanged' in synth) {
      synth.onvoiceschanged = handleVoicesChanged;
      voicesBound = 'property';
    }
  }

  function unbindVoices(synth) {
    if (!voicesBound || !synth) return;
    if (voicesBound === 'event' && typeof synth.removeEventListener === 'function') {
      synth.removeEventListener('voiceschanged', handleVoicesChanged);
    } else if (voicesBound === 'property' && synth.onvoiceschanged === handleVoicesChanged) {
      synth.onvoiceschanged = null;
    }
    voicesBound = null;
  }

  function detachUtterance() {
    if (!utterance) return null;
    const old = utterance;
    old.onstart = null;
    old.onend = null;
    old.onerror = null;
    utterance = null;
    return old;
  }

  function cancelSynth() {
    const synth = speechSynth();
    if (!synth) return;
    try {
      if (synth.speaking || synth.pending) synth.cancel();
    } catch (err) {
      // A failed cancel must never break the lesson.
    }
  }

  function stop() {
    detachUtterance();
    cancelSynth();
    speaking = false;
    updateButton();
  }

  function speak(textToRead) {
    const synth = speechSynth();
    if (!synth || !speechSupported() || !textToRead) return;
    const utter = new window.SpeechSynthesisUtterance(textToRead);
    // Use the saved voice if the user picked one; otherwise leave voice unset
    // so the phone uses its own default voice (only set the language).
    const voice = chosenVoice();
    if (voice) {
      utter.voice = voice;
      if (voice.lang) utter.lang = voice.lang;
    } else {
      utter.lang = FALLBACK_LANG;
    }
    utter.rate = CALM_RATE;
    utter.volume = 1;
    utter.onstart = () => {
      if (utterance !== utter) return;
      speaking = true;
      updateButton();
    };
    utter.onend = () => {
      if (utterance !== utter) return;
      utterance = null;
      speaking = false;
      updateButton();
    };
    utter.onerror = () => {
      if (utterance !== utter) return;
      utterance = null;
      speaking = false;
      updateButton();
    };

    if (synth.speaking || synth.pending) {
      try {
        synth.cancel();
      } catch (err) {
        // Keep going: speak() below can still work.
      }
    }
    utterance = utter;
    speaking = true;
    updateButton();
    try {
      synth.speak(utter);
    } catch (err) {
      utterance = null;
      speaking = false;
      updateButton();
    }
  }

  function toggle() {
    if (speaking) {
      stop();
      return;
    }
    speak(text);
  }

  function mount(btn, nextText) {
    stop();
    if (button && button !== btn) {
      button.onclick = null;
    }
    button = btn || null;
    text = String(nextText || '');
    if (!button) return;
    const synth = speechSynth();
    if (!synth) {
      button.hidden = true;
      return;
    }
    bindVoices(synth);
    refreshAvailability();
    updateButton();
    button.onclick = toggle;
  }

  function destroy() {
    stop();
    const synth = speechSynth();
    unbindVoices(synth);
    if (button) button.onclick = null;
    button = null;
    text = '';
  }

  return { mount, toggle, stop, destroy };
}
