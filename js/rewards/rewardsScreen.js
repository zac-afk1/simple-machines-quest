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
import { BADGES, earnedBadgeList } from './badges.js';
import { badgeArt } from './badgeArt.js';
import { totalStars } from './rewards.js';
import { UNLOCKABLES, earnedUnlockableList, evaluateUnlockables } from './unlockables.js';

const TABS = [
  { slot: 'character', label: 'Characters', icon: 'users' },
  { slot: 'color', label: 'Colors', icon: 'palette' },
  { slot: 'hat', label: 'Hats', icon: 'sparkle' },
  { slot: 'gear', label: 'Gear', icon: 'wrench' },
];

function robotBuddySVG() {
  return `<svg width="74" height="74" viewBox="0 0 74 74" aria-hidden="true" focusable="false">
    <rect x="18" y="24" width="38" height="34" rx="12" fill="#3B9EFF" stroke="#1C63C9" stroke-width="2.4"/>
    <rect x="24" y="30" width="26" height="16" rx="6" fill="#F2FBFF"/>
    <circle cx="32" cy="38" r="3" fill="#1E2B4F"/>
    <circle cx="42" cy="38" r="3" fill="#1E2B4F"/>
    <path d="M34 44 Q37 47 40 44" fill="none" stroke="#1E2B4F" stroke-width="2" stroke-linecap="round"/>
    <path d="M37 24 V16" stroke="#1C63C9" stroke-width="3" stroke-linecap="round"/>
    <circle cx="37" cy="13" r="4" fill="#FFD447" stroke="#BA8500" stroke-width="1.6"/>
    <rect x="8" y="34" width="8" height="14" rx="4" fill="#1C63C9"/>
    <rect x="58" y="34" width="8" height="14" rx="4" fill="#1C63C9"/>
  </svg>`;
}

function trophyShelfSVG(stars) {
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    const filled = i < Math.min(6, Math.floor(stars / 3));
    out += `<span class="trophy${filled ? ' is-filled' : ''}">${filled ? '🏆' : '·'}</span>`;
  }
  return out;
}

function nextUnlockHint(profile) {
  const coins = profile.coins || 0;
  const unowned = AVATAR_ITEMS.filter((item) => !ownsAvatarItem(profile, item));
  const affordable = unowned.filter((item) => coins >= item.cost);
  if (affordable.length) {
    return `Next unlock: ${affordable[0].name} — you can buy it now!`;
  }
  if (unowned.length) {
    const sorted = [...unowned].sort((a, b) => a.cost - coins - (b.cost - coins));
    const item = sorted[0];
    const need = Math.max(0, item.cost - coins);
    return `Next unlock: ${item.name} — ${need} more coin${need === 1 ? '' : 's'} needed.`;
  }
  const nextBadge = BADGES.find((b) => !profile.badges?.[b.id]);
  if (nextBadge) return `Next unlock: ${nextBadge.name} badge — ${nextBadge.hint}`;
  const nextUnlock = UNLOCKABLES.find((u) => !profile.unlockables?.[u.id]);
  if (nextUnlock) return `Next unlock: ${nextUnlock.name} — ${nextUnlock.hint}`;
  return 'You unlocked everything. Amazing work!';
}

export function renderRewardsScreen(root, ctx) {
  let activeTab = 'character';

  function draw() {
    const profile = ctx.profile;
    evaluateUnlockables(profile);
    const ownedBadges = earnedBadgeList(profile);
    const ownedIds = new Set(ownedBadges.map((b) => b.id));
    const ownedUnlocks = earnedUnlockableList(profile);
    const ownedUnlockIds = new Set(ownedUnlocks.map((u) => u.id));
    const hasBuddy = ownedUnlockIds.has('robot-buddy');
    const hasShelf = ownedUnlockIds.has('golden-trophy-shelf');
    const hasFrame = ownedUnlockIds.has('champion-frame');
    const stars = totalStars(profile);
    const coins = profile.coins || 0;

    const tabs = TABS.map(
      (tab) => `<button type="button" class="studio-tab${activeTab === tab.slot ? ' is-active' : ''}" role="tab" aria-selected="${activeTab === tab.slot}" data-tab="${tab.slot}" data-testid="avatar-tab-${tab.slot}">
        ${icon(tab.icon, { size: 17 })}<span>${tab.label}</span>
      </button>`,
    ).join('');

    const gearSlots = new Set(['face', 'body', 'back', 'held', 'feet']);
    const items = AVATAR_ITEMS.filter((item) =>
      activeTab === 'gear' ? gearSlots.has(item.slot) : item.slot === activeTab,
    )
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
        <span class="badge-icon">${badgeArt(badge, { size: 64, locked: !earned })}</span>
        <strong>${esc(badge.name)}</strong>
        <span class="badge-desc">${esc(badge.description)}</span>
        ${earned
          ? `<span class="badge-earned-tag">${icon('check', { size: 13 })} Earned</span>`
          : `<span class="badge-hint">${icon('lock', { size: 12 })} Hint: ${esc(badge.hint || badge.description)}</span>`}
      </div>`;
    }).join('');

    root.innerHTML = `<div class="rewards-screen" data-testid="rewards-screen">
      ${pageHeader({ title: 'Rewards', subtitle: 'Avatar Studio & badges' })}

      <section class="avatar-hero card">
        <div class="avatar-hero-wrap">
          <div class="avatar-hero-art${hasFrame ? ' is-framed' : ''}">${avatarSVG(profile.avatar, { size: 124, bg: true, frame: hasFrame })}</div>
          ${hasBuddy ? `<div class="robot-buddy" data-testid="robot-buddy" aria-hidden="true">${robotBuddySVG()}</div>` : ''}
        </div>
        <div class="avatar-hero-info">
          <p class="eyebrow">Looking good!</p>
          <h2>${esc(profile.name)}${hasFrame ? ' <span class="champion-title">Champion</span>' : ''}</h2>
          <p>Collect coins, unlock new looks, and earn every badge.</p>
          <div class="avatar-hero-stats">
            <span class="mini-stat">${icon('star', { size: 16 })} ${stars} stars</span>
            <span class="mini-stat">${icon('trophy', { size: 16 })} ${ownedBadges.length}/${BADGES.length} badges</span>
            <span class="mini-stat">${icon('sparkle', { size: 16 })} ${ownedUnlocks.length}/${UNLOCKABLES.length} unlocks</span>
          </div>
        </div>
      </section>
      ${hasShelf ? `<section class="card trophy-shelf" data-testid="trophy-shelf"><h2>Golden Trophy Shelf</h2><div class="trophy-shelf-row">${trophyShelfSVG(stars)}</div></section>` : ''}

      <section class="card studio-card">
        <div class="studio-head">
          <h2>Avatar Studio <span class="shop-tag">Shop</span></h2>
          <span class="studio-coins">${icon('coin', { size: 20 })} <strong>${coins}</strong> coins</span>
        </div>
        <div class="studio-tabs" role="tablist" aria-label="Avatar looks">${tabs}</div>
        <div class="avatar-items" role="tabpanel">${items}</div>
        <p class="studio-note">${icon('bulb', { size: 16 })} Finish a lesson for 5 coins. Solve puzzles for up to 30 coins each.</p>
      </section>

      <h2 class="section-title">Badges <span class="count">${ownedBadges.length} of ${BADGES.length} earned</span></h2>
      <div class="badge-grid">${badges}</div>

      <h2 class="section-title">Big Unlocks <span class="count">${ownedUnlocks.length} of ${UNLOCKABLES.length} earned</span></h2>
      <div class="badge-grid unlock-grid" data-testid="unlockables">
        ${UNLOCKABLES.map((unlockable) => {
          const earned = ownedUnlockIds.has(unlockable.id);
          return `<div class="badge-card${earned ? ' is-earned' : ' is-locked'}" data-testid="unlockable-${unlockable.id}">
            <span class="badge-icon">${badgeArt({ id: 'first-discovery', color: unlockable.color, bg: unlockable.bg }, { size: 64, locked: !earned })}</span>
            <strong>${esc(unlockable.name)}</strong>
            <span class="badge-desc">${esc(unlockable.description)}</span>
            ${earned
              ? `<span class="badge-earned-tag">${icon('check', { size: 13 })} Earned</span>`
              : `<span class="badge-hint">${icon('lock', { size: 12 })} Hint: ${esc(unlockable.hint)}</span>`}
          </div>`;
        }).join('')}
      </div>

      <section class="card next-unlock-card" data-testid="next-unlock">
        <span>${icon('sparkle', { size: 18 })}</span>
        <p>${esc(nextUnlockHint(profile))}</p>
      </section>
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
          toast(`New look unlocked: ${result.item.name}!`, { tone: 'success' });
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
