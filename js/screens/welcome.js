// First-run welcome and kid creator. Shown when no kid profile exists yet.

import * as audio from '../core/audio.js';
import { icon } from '../core/icons.js';
import { esc } from '../core/ui.js';
import { AVATAR_CHARACTERS, avatarSVG } from '../rewards/avatar.js';

const CHARACTERS = ['fox', 'robo', 'cat'];

export function renderWelcome(root, ctx) {
  let name = '';
  let character = 'fox';
  let error = '';

  function draw() {
    const avatar = { character, color: 'coral', hat: 'explorer' };
    const charButtons = CHARACTERS.map((key) => {
      const active = character === key;
      return `<button type="button" class="char-choice${active ? ' is-active' : ''}" data-testid="welcome-char-${key}" data-char="${key}" aria-pressed="${active}" aria-label="${esc(AVATAR_CHARACTERS[key].name)}">
        <span class="char-avatar">${avatarSVG({ ...avatar, character: key }, { size: 60, bg: true })}</span>
        <span class="char-name">${esc(AVATAR_CHARACTERS[key].name.split(' ')[0])}</span>
      </button>`;
    }).join('');

    root.innerHTML = `<div class="welcome-screen" data-testid="welcome-screen">
      <section class="welcome-hero">
        <div class="welcome-sky" aria-hidden="true">
          <span class="welcome-sun"></span>
          <span class="welcome-cloud c1"></span>
          <span class="welcome-cloud c2"></span>
          <span class="welcome-cloud c3"></span>
          <span class="welcome-hill h1"></span>
          <span class="welcome-hill h2"></span>
        </div>
        <div class="welcome-content">
          <div class="welcome-mascot">${avatarSVG(avatar, { size: 134, bg: true })}</div>
          <p class="welcome-kicker">A STEM adventure for ages 6 to 10</p>
          <h1 class="welcome-title">Simple Machines <span>Quest</span></h1>
          <p class="welcome-sub">Learn six big ideas. Solve puzzles. Build wild contraptions!</p>
        </div>
      </section>

      <section class="welcome-card card">
        <h2>Who is exploring today?</h2>
        <label class="field-label" for="profile-name-input">Explorer name</label>
        <input id="profile-name-input" class="text-input${error ? ' has-error' : ''}" data-testid="profile-name-input" type="text" maxlength="14" placeholder="Type your name" autocomplete="off" autocapitalize="words" enterkeyhint="go" value="${esc(name)}" aria-describedby="name-error">
        <p class="field-error" id="name-error" data-testid="name-error" ${error ? '' : 'hidden'}>${esc(error)}</p>

        <p class="field-label mt-10">Pick your explorer</p>
        <div class="char-picker" role="group" aria-label="Pick a character">${charButtons}</div>
        <p class="welcome-note">${icon('palette', { size: 17 })} More colors and hats unlock in the Avatar Studio.</p>

        <button type="button" class="btn btn-primary btn-lg btn-block" data-testid="welcome-start">Start the adventure ${icon('play', { size: 22 })}</button>
        <p class="welcome-trust">${icon('lock', { size: 15 })} No ads. No accounts. Works offline.</p>
      </section>
    </div>`;

    const input = root.querySelector('[data-testid="profile-name-input"]');
    input.addEventListener('input', () => {
      name = input.value;
      if (error) {
        error = '';
        input.classList.remove('has-error');
        root.querySelector('[data-testid="name-error"]').hidden = true;
      }
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        start();
      }
    });
    root.querySelectorAll('[data-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        character = btn.dataset.char;
        audio.playSfx('select');
        const typed = input.value;
        name = typed;
        draw();
        const restored = root.querySelector('[data-testid="profile-name-input"]');
        if (restored) {
          restored.focus({ preventScroll: true });
          restored.setSelectionRange(restored.value.length, restored.value.length);
        }
      });
    });
    root.querySelector('[data-testid="welcome-start"]').addEventListener('click', start);
  }

  function start() {
    const clean = name.trim().replace(/\s+/g, ' ').slice(0, 14);
    if (!clean) {
      error = 'Type your explorer name first.';
      audio.playSfx('wrong');
      const input = root.querySelector('[data-testid="profile-name-input"]');
      const err = root.querySelector('[data-testid="name-error"]');
      if (input) {
        input.classList.add('has-error');
        input.focus({ preventScroll: true });
      }
      if (err) {
        err.textContent = error;
        err.hidden = false;
      }
      return;
    }
    ctx.actions.addProfile({ name: clean, avatar: { character, color: 'coral', hat: 'explorer' } });
    ctx.navigate('#/home');
  }

  draw();
  return null;
}
