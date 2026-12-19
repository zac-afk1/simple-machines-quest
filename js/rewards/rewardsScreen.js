// Reward screen: avatar preview, Avatar Studio (unlockable looks), and the badge collection.

import * as audio from '../core/audio.js';
import { icon } from '../core/icons.js';
import { esc, pageHeader, confetti, toast } from '../core/ui.js';
import {
  AVATAR_ITEMS,
  avatarItemPreview,
  avatarItemTestId,
  avatarSVG,
  ownsAvatarItem,
} from './avatar.js';
import { BADGES, earnedBadgeList, getBadge } from './badges.js';
import { totalStars } from './rewards.js';

const TABS = [
  { slot: 'character', label: 'Characters', icon: 'users' },
  { slot: 'color', label: 'Colors', icon: 'palette' },
  { slot: 'hat', label: 'Hats', icon: 'sparkle' },
];

export function renderRewardsScreen(root, ctx) {
  let activeTab = 'character';

  function draw() {
    const profile = ctx.profile;
    const ownedBadges = earnedBadgeList(profile);
    const ownedIds = new Set(ownedBadges.map((b) => b.id));
    const stars = totalStars(profile);
    const coins = profile.coins || 0;

    const tabs = TABS.map(
      (tab) => `<button type="button" class="studio-tab${activeTab === tab.slot ? ' is-active' : ''}" role="tab" aria-selected="${activeTab === tab.slot}" data-tab="${tab.slot}" data-testid="avatar-tab-${tab.slot}">
        ${icon(tab.icon, { size: 17 })}<span>${tab.label}</span>
      </button>`,
    ).join('');

    const items = AVATAR_ITEMS.filter((item) => item.slot === activeTab)
      .map((item) => {
        const owned = ownsAvatarItem(profile, item);
        const equipped = profile.avatar?.[item.slot] === item.value;
        const affordable = coins >= item.cost;
        let btnLabel;
        let btnClass;
        if (equipped) {
          btnLabel = `${icon('check', { size: 15 })} Wearing`;
          btnClass = 'is-wearing';
        } else if (owned) {
          btnLabel = 'Wear';
          btnClass = 'is-wear';
        } else {
          btnLabel = `${icon('coin', { size: 16 })} ${item.cost}`;
          btnClass = affordable ? 'is-buy' : 'is-locked';
        }
        return `<button type="button" class="avatar-item${equipped ? ' is-equipped' : ''}${!owned && !affordable ? ' is-unaffordable' : ''}" data-avatar-item="${esc(item.id)}" data-testid="${avatarItemTestId(item.id)}" aria-label="${esc(item.name)}: ${equipped ? 'wearing' : owned ? 'wear' : `${item.cost} coins`}" ${equipped ? 'disabled' : ''}>
          <span class="avatar-item-art">${avatarItemPreview(item, 62)}</span>
          <strong>${esc(item.name)}</strong>
          <small>${esc(item.blurb)}</small>
          <span class="avatar-item-btn ${btnClass}">${btnLabel}</span>
        </button>`;
      })
      .join('');

    const badges = BADGES.map((badge) => {
      const earned = ownedIds.has(badge.id);
      return `<div class="badge-card${earned ? ' is-earned' : ' is-locked'}" data-testid="badge-card-${badge.id}">
        <span class="badge-icon" style="background:${earned ? badge.bg : '#eef1f6'};color:${earned ? badge.color : '#9aa5ba'}">${icon(earned ? badge.icon : 'lock', { size: 26 })}</span>
        <strong>${esc(badge.name)}</strong>
        <span>${esc(badge.description)}</span>
        ${earned ? `<span class="badge-earned-tag">${icon('check', { size: 13 })} Earned</span>` : ''}
      </div>`;
    }).join('');

    root.innerHTML = `<div class="rewards-screen" data-testid="rewards-screen">
      ${pageHeader({ title: 'Rewards', subtitle: 'Avatar Studio & badges' })}

      <section class="avatar-hero card">
        <div class="avatar-hero-art">${avatarSVG(profile.avatar, { size: 124, bg: true })}</div>
        <div class="avatar-hero-info">
          <p class="eyebrow">Looking good!</p>
          <h2>${esc(profile.name)}</h2>
          <p>Collect coins, unlock new looks, and earn every badge.</p>
          <div class="avatar-hero-stats">
            <span class="mini-stat">${icon('star', { size: 16 })} ${stars} stars</span>
            <span class="mini-stat">${icon('trophy', { size: 16 })} ${ownedBadges.length}/${BADGES.length} badges</span>
          </div>
        </div>
      </section>

      <section class="card studio-card">
        <div class="studio-head">
          <h2>Avatar Studio</h2>
          <span class="studio-coins">${icon('coin', { size: 20 })} <strong>${coins}</strong> coins</span>
        </div>
        <div class="studio-tabs" role="tablist" aria-label="Avatar looks">${tabs}</div>
        <div class="avatar-items" role="tabpanel">${items}</div>
        <p class="studio-note">${icon('bulb', { size: 16 })} Finish a lesson for 5 coins. Solve puzzles for up to 30 coins each.</p>
      </section>

      <h2 class="section-title">Badges <span class="count">${ownedBadges.length} of ${BADGES.length} earned</span></h2>
      <div class="badge-grid">${badges}</div>
    </div>`;

    root.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        audio.playSfx('tap');
        draw();
      });
    });

    root.querySelectorAll('[data-avatar-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const itemId = btn.dataset.avatarItem;
        const result = ctx.actions.buyAvatarItem(itemId);
        if (!result.ok) {
          audio.playSfx('wrong');
          if (result.reason === 'coins') {
            const short = Math.max(0, result.short || 0);
            toast(`You need ${short} more coin${short === 1 ? '' : 's'} for this look. Try a lesson or puzzle!`, { tone: 'warn' });
          }
          return;
        }
        if (result.purchased) {
          audio.playSfx('coin');
          confetti({ count: 22 });
          if (result.newBadges && result.newBadges.length) {
            const first = getBadge(result.newBadges[0]);
            if (first) window.setTimeout(() => audio.playSfx('badge'), 350);
            toast(`New look unlocked: ${result.item.name}!`, { tone: 'success' });
          }
        } else {
          audio.playSfx('select');
        }
        draw();
      });
    });
  }

  draw();
  return null;
}
