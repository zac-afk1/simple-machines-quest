// Kid profiles: switch player, add an explorer (up to 5), remove a profile, and open the parent view.

import * as audio from '../core/audio.js';
import { icon } from '../core/icons.js';
import { pageHeader, esc, openModal, toast } from '../core/ui.js';
import { AVATAR_CHARACTERS, avatarSVG } from '../rewards/avatar.js';
import { countLearned, countSolved, totalStars } from '../rewards/rewards.js';
import { PUZZLES } from '../puzzles/puzzleData.js';
import { LESSONS } from '../lessons/index.js';

const MAX_PROFILES = 5;
const CHARACTERS = ['fox', 'robo', 'cat'];

export function renderProfiles(root, ctx) {
  let newName = '';
  let newChar = 'fox';
  let error = '';

  function draw() {
    const state = ctx.state;
    const profiles = state.profiles;
    const activeId = state.activeProfileId;
    const full = profiles.length >= MAX_PROFILES;

    const cards = profiles
      .map((profile) => {
        const isActive = profile.id === activeId;
        const learned = countLearned(profile);
        const solved = countSolved(profile);
        return `<div class="profile-card card${isActive ? ' is-active' : ''}" data-testid="profile-card-${profile.id}">
          <div class="profile-main">
            <span class="profile-avatar">${avatarSVG(profile.avatar, { size: 66, bg: true })}</span>
            <div class="grow">
              <div class="profile-name-row"><h2>${esc(profile.name)}</h2>${isActive ? '<span class="pill pill-mint">Playing now</span>' : ''}</div>
              <p class="profile-stats">${icon('book', { size: 14 })} ${learned}/${LESSONS.length} learned · ${icon('puzzle', { size: 14 })} ${solved}/${PUZZLES.length} solved · ${icon('star', { size: 14 })} ${totalStars(profile)} stars · ${icon('coin', { size: 14 })} ${profile.coins}</p>
            </div>
          </div>
          <div class="profile-actions">
            ${isActive ? `<span class="profile-current">${icon('check', { size: 17 })} Current explorer</span>` : `<button type="button" class="btn btn-primary btn-sm grow" data-profile-play="${profile.id}" data-testid="profile-play-${profile.id}">Play as ${esc(profile.name)} ${icon('play', { size: 16 })}</button>`}
            <button type="button" class="icon-btn profile-delete" data-profile-delete="${profile.id}" data-testid="profile-delete-${profile.id}" aria-label="Remove ${esc(profile.name)}">${icon('trash', { size: 19 })}</button>
          </div>
        </div>`;
      })
      .join('');

    const charPicker = CHARACTERS.map((key) => {
      const active = newChar === key;
      return `<button type="button" class="char-choice char-choice-small${active ? ' is-active' : ''}" data-new-char="${key}" data-testid="new-profile-char-${key}" aria-pressed="${active}" aria-label="${esc(AVATAR_CHARACTERS[key].name)}">
        <span class="char-avatar">${avatarSVG({ character: key, color: 'coral', hat: 'explorer' }, { size: 48, bg: true })}</span>
      </button>`;
    }).join('');

    root.innerHTML = `<div class="profiles-screen" data-testid="profiles-screen">
      ${pageHeader({ title: 'Kids & Grown-ups', subtitle: 'Profiles', right: `<span class="pill pill-sun" aria-label="${profiles.length} of ${MAX_PROFILES} kids">${profiles.length} of ${MAX_PROFILES}</span>` })}
      <p class="screen-intro">Each kid has their own coins, stars, badges and progress on this device. Pick an explorer to play.</p>

      <div class="profile-list">${cards}</div>

      <section class="card add-kid-card">
        <h2 class="card-heading">${icon('plus', { size: 20 })} Add another explorer</h2>
        ${full
          ? '<p class="panel-empty">This device has five explorers, the maximum. Remove one to add another.</p>'
          : `<label class="field-label" for="new-profile-name">Explorer name</label>
            <input id="new-profile-name" class="text-input${error ? ' has-error' : ''}" data-testid="new-profile-name" type="text" maxlength="14" placeholder="Type a name" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(newName)}">
            <p class="field-error" data-testid="new-profile-error" ${error ? '' : 'hidden'}>${esc(error)}</p>
            <div class="add-kid-row">
              <div class="char-picker char-picker-inline" role="group" aria-label="Pick a character">${charPicker}</div>
              <button type="button" class="btn btn-primary btn-sm grow" data-testid="profile-add">${icon('plus', { size: 18 })} Add explorer</button>
            </div>`}
      </section>

      <button type="button" class="grownups-link parent-link card" data-nav="#/parent" data-testid="profiles-parent-link">
        <span class="grownups-icon">${icon('shield', { size: 25 })}</span>
        <span class="grow"><strong>Parent view</strong><small>See which machines each kid learned and how their puzzles went</small></span>
        ${icon('next', { size: 22 })}
      </button>

      <p class="privacy-note">${icon('lock', { size: 15 })} Everything is saved only on this device. No accounts, no ads, no internet needed.</p>
    </div>`;

    const input = root.querySelector('[data-testid="new-profile-name"]');
    if (input) {
      input.addEventListener('input', () => {
        newName = input.value;
        if (error) {
          error = '';
          input.classList.remove('has-error');
          const err = root.querySelector('[data-testid="new-profile-error"]');
          if (err) err.hidden = true;
        }
      });
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          addKid();
        }
      });
    }

    root.querySelectorAll('[data-new-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        newChar = btn.dataset.newChar;
        audio.playSfx('select');
        const typed = root.querySelector('[data-testid="new-profile-name"]')?.value || newName;
        newName = typed;
        draw();
        root.querySelector('[data-testid="new-profile-name"]')?.focus({ preventScroll: true });
      });
    });

    const addBtn = root.querySelector('[data-testid="profile-add"]');
    if (addBtn) addBtn.addEventListener('click', addKid);

    root.querySelectorAll('[data-profile-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.actions.setActiveProfile(btn.dataset.profilePlay);
        audio.playSfx('correct');
        ctx.navigate('#/home');
      });
    });

    root.querySelectorAll('[data-profile-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.profileDelete;
        const profile = state.profiles.find((p) => p.id === id);
        if (!profile) return;
        audio.playSfx('tap');
        const choice = await openModal({
          title: `Remove ${profile.name}?`,
          body: `<p>This deletes <strong>${esc(profile.name)}</strong>'s stars, coins, badges and progress from this device. It cannot be undone.</p>`,
          actions: [
            { label: 'Keep profile', value: 'keep', variant: 'primary', testId: 'modal-keep' },
            { label: `Remove ${profile.name}`, value: 'remove', variant: 'danger', testId: 'modal-remove' },
          ],
        });
        if (choice !== 'remove') return;
        ctx.actions.removeProfile(id);
        audio.playSfx('tap');
        if (ctx.state.profiles.length === 0) {
          ctx.navigate('#/welcome');
        } else {
          ctx.rerender();
        }
      });
    });
  }

  function addKid() {
    const input = root.querySelector('[data-testid="new-profile-name"]');
    const clean = String(input ? input.value : newName).trim().replace(/\s+/g, ' ').slice(0, 14);
    if (!clean) {
      error = 'Type a name for this explorer first.';
      audio.playSfx('wrong');
      if (input) {
        input.classList.add('has-error');
        input.focus({ preventScroll: true });
      }
      const err = root.querySelector('[data-testid="new-profile-error"]');
      if (err) {
        err.textContent = error;
        err.hidden = false;
      }
      return;
    }
    if (ctx.state.profiles.length >= MAX_PROFILES) {
      toast('This device already has five explorers.', { tone: 'warn' });
      return;
    }
    ctx.actions.addProfile({ name: clean, avatar: { character: newChar, color: 'coral', hat: 'explorer' } });
    newName = '';
    error = '';
    toast(`${clean} is ready to play!`, { tone: 'success' });
    draw();
  }

  draw();
  return null;
}
