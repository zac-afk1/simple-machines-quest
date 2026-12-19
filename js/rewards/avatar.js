// Avatar art and the unlockable look catalog.
// Avatars are pure inline SVG, so they work offline and store as tiny objects.

import { SHOP_CHARACTERS, SHOP_COLORS, SHOP_HATS, SHOP_ITEMS } from './shop.js';

export const AVATAR_COLORS = {
  coral: { name: 'Coral', main: '#FF8A5C', dark: '#D35A30', light: '#FFD9C7', bg: '#FFF0E8' },
  sun: { name: 'Sunny', main: '#FFB52E', dark: '#CE8700', light: '#FFE8B5', bg: '#FFF7DC' },
  mint: { name: 'Mint', main: '#2ECFA8', dark: '#128C73', light: '#C9F6EC', bg: '#E6FBF5' },
  sky: { name: 'Sky', main: '#3B9EFF', dark: '#1C63C9', light: '#CDE7FF', bg: '#E8F4FF' },
  grape: { name: 'Grape', main: '#8B6CFF', dark: '#5D43C7', light: '#DDD3FF', bg: '#F0EBFF' },
  berry: { name: 'Berry', main: '#F25F9E', dark: '#BE3B75', light: '#FFD3E5', bg: '#FFECF5' },
  ...SHOP_COLORS,
};

export const AVATAR_CHARACTERS = {
  fox: { key: 'fox', name: 'Fizz the Fox' },
  robo: { key: 'robo', name: 'Bolt the Robot' },
  cat: { key: 'cat', name: 'Pip the Cat' },
  ...SHOP_CHARACTERS,
};

export const AVATAR_HATS = {
  none: { key: 'none', name: 'No hat' },
  explorer: { key: 'explorer', name: 'Explorer Hat' },
  hardhat: { key: 'hardhat', name: 'Hard Hat' },
  crown: { key: 'crown', name: 'Star Crown' },
  propeller: { key: 'propeller', name: 'Propeller Cap' },
  ...SHOP_HATS,
};

export const AVATAR_FACES = {
  none: { key: 'none', name: 'No face gear' },
  goggles: { key: 'goggles', name: 'Safety Goggles' },
  monocle: { key: 'monocle', name: 'Gear Monocle' },
  glow: { key: 'glow', name: 'Glowing Goggles' },
  robot: { key: 'robot', name: 'Robot Face' },
};

export const AVATAR_BODIES = {
  none: { key: 'none', name: 'No body gear' },
  toolbelt: { key: 'toolbelt', name: 'Tool Belt' },
  sash: { key: 'sash', name: 'Badge Sash' },
  labcoat: { key: 'labcoat', name: 'Lab Coat' },
};

export const AVATAR_BACKS = {
  none: { key: 'none', name: 'No back gear' },
  cape: { key: 'cape', name: 'Hero Cape' },
  pulley: { key: 'pulley', name: 'Pulley Backpack' },
};

export const AVATAR_HELD = {
  none: { key: 'none', name: 'Nothing held' },
  wrench: { key: 'wrench', name: 'Golden Wrench' },
};

export const AVATAR_FEET = {
  none: { key: 'none', name: 'No shoes' },
  springs: { key: 'springs', name: 'Spring Shoes' },
};

/**
 * Catalog of avatar looks. Free items (cost 0) are always owned.
 * slot maps to a key in profile.avatar: character, color or hat.
 */
export const AVATAR_ITEMS = [
  { id: 'char:fox', slot: 'character', value: 'fox', name: 'Fizz the Fox', cost: 0, blurb: 'Clever and curious.' },
  { id: 'char:robo', slot: 'character', value: 'robo', name: 'Bolt the Robot', cost: 0, blurb: 'Beep boop, let us build!' },
  { id: 'char:cat', slot: 'character', value: 'cat', name: 'Pip the Cat', cost: 0, blurb: 'Always lands on her feet.' },

  { id: 'color:coral', slot: 'color', value: 'coral', name: 'Coral', cost: 0, blurb: 'Bright and bold.' },
  { id: 'color:sun', slot: 'color', value: 'sun', name: 'Sunny', cost: 10, blurb: 'Like warm sunshine.' },
  { id: 'color:mint', slot: 'color', value: 'mint', name: 'Mint', cost: 10, blurb: 'Fresh and cool.' },
  { id: 'color:sky', slot: 'color', value: 'sky', name: 'Sky', cost: 10, blurb: 'Clear blue day.' },
  { id: 'color:grape', slot: 'color', value: 'grape', name: 'Grape', cost: 10, blurb: 'A purple power-up.' },
  { id: 'color:berry', slot: 'color', value: 'berry', name: 'Berry', cost: 10, blurb: 'Sweet and sparkly.' },

  { id: 'hat:none', slot: 'hat', value: 'none', name: 'No Hat', cost: 0, blurb: 'Show your ears!' },
  { id: 'hat:explorer', slot: 'hat', value: 'explorer', name: 'Explorer Hat', cost: 0, blurb: 'Ready for any quest.' },
  { id: 'hat:hardhat', slot: 'hat', value: 'hardhat', name: 'Hard Hat', cost: 15, blurb: 'Safe for big builds.' },
  { id: 'hat:crown', slot: 'hat', value: 'crown', name: 'Star Crown', cost: 20, blurb: 'For machine royalty.' },
  { id: 'hat:propeller', slot: 'hat', value: 'propeller', name: 'Propeller Cap', cost: 25, blurb: 'Spins when you think!' },
  ...SHOP_ITEMS,
];

export function getAvatarItem(itemId) {
  return AVATAR_ITEMS.find((item) => item.id === itemId) || null;
}

export function ownsAvatarItem(profile, item) {
  if (!item) return false;
  if (item.cost === 0) return true;
  return Array.isArray(profile?.unlockedItems) && profile.unlockedItems.includes(item.id);
}

export function avatarItemTestId(itemId) {
  return `avatar-item-${String(itemId).replace(/[^a-z0-9]+/g, '-')}`;
}

function characterArt(character, c) {
  if (character === 'owl') {
    return `
      <path d="M29 42 25 15 45 32Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M91 42 95 15 75 32Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 37 30.5 24 40 32Z" fill="${c.light}"/>
      <path d="M88 37 89.5 24 80 32Z" fill="${c.light}"/>
      <path d="M60 28 C84 28 97 44 97 67 C97 89 81 102 60 102 C39 102 23 89 23 67 C23 44 36 28 60 28Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6"/>
      <ellipse cx="60" cy="86" rx="26" ry="15" fill="${c.light}"/>
      <circle cx="45" cy="61" r="13" fill="#FFF8F0" stroke="${c.dark}" stroke-width="2"/>
      <circle cx="75" cy="61" r="13" fill="#FFF8F0" stroke="${c.dark}" stroke-width="2"/>
      <circle cx="46" cy="62" r="5.4" fill="#1E2B4F"/>
      <circle cx="74" cy="62" r="5.4" fill="#1E2B4F"/>
      <circle cx="47.8" cy="60" r="1.8" fill="#fff"/>
      <circle cx="75.8" cy="60" r="1.8" fill="#fff"/>
      <path d="M60 68 66 76 60 79.5 54 76Z" fill="#FF9E2C" stroke="#C86A00" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M40 84 46 88M44 80 50 84M80 84 74 88M76 80 70 84" fill="none" stroke="${c.dark}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
    `;
  }
  if (character === 'robo') {
    return `
      <path d="M60 30V17" stroke="${c.dark}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="60" cy="14" r="6" fill="#FFD447" stroke="${c.dark}" stroke-width="2.5"/>
      <circle cx="17" cy="66" r="6" fill="${c.light}" stroke="${c.dark}" stroke-width="2.5"/>
      <circle cx="103" cy="66" r="6" fill="${c.light}" stroke="${c.dark}" stroke-width="2.5"/>
      <rect x="21" y="31" width="78" height="70" rx="25" fill="${c.main}" stroke="${c.dark}" stroke-width="3"/>
      <rect x="33" y="47" width="54" height="37" rx="14" fill="#F2FBFF" stroke="${c.dark}" stroke-width="2.5"/>
      <circle cx="47" cy="64" r="5.2" fill="#1E2B4F"/>
      <circle cx="73" cy="64" r="5.2" fill="#1E2B4F"/>
      <circle cx="48.6" cy="62.3" r="1.6" fill="#fff"/>
      <circle cx="74.6" cy="62.3" r="1.6" fill="#fff"/>
      <path d="M52 74 Q60 80 68 74" fill="none" stroke="#1E2B4F" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="88" r="2.4" fill="${c.dark}" opacity=".7"/>
      <circle cx="60" cy="88" r="2.4" fill="${c.dark}" opacity=".7"/>
      <circle cx="80" cy="88" r="2.4" fill="${c.dark}" opacity=".7"/>
    `;
  }
  if (character === 'cat') {
    return `
      <path d="M27 47 28 13 50 32Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M93 47 92 13 70 32Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 41 33 23 43 33Z" fill="${c.light}"/>
      <path d="M88 41 87 23 77 33Z" fill="${c.light}"/>
      <path d="M60 28 C84 28 97 43 97 65 C97 88 82 102 60 102 C38 102 23 88 23 65 C23 43 36 28 60 28Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6"/>
      <path d="M52 33 54 42M60 31v11M68 33l-2 9" stroke="${c.dark}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="60" cy="84" rx="21" ry="13" fill="#FFF8F0"/>
      <circle cx="46" cy="63" r="4.4" fill="#1E2B4F"/>
      <circle cx="74" cy="63" r="4.4" fill="#1E2B4F"/>
      <circle cx="47.5" cy="61.4" r="1.5" fill="#fff"/>
      <circle cx="75.5" cy="61.4" r="1.5" fill="#fff"/>
      <path d="M56.8 77 60 75 63.2 77 60 80.5Z" fill="#FF7A8A"/>
      <path d="M60 80.5Q56 85 52 82.5M60 80.5Q64 85 68 82.5" fill="none" stroke="#1E2B4F" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M30 80h13M30 87l13-3M90 80H77M90 87l-13-3" stroke="#1E2B4F" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    `;
  }
  // Fox (default)
  return `
    <path d="M26 47 28 14 49 33Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M94 47 92 14 71 33Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M32 40 33 23 43 33Z" fill="${c.light}"/>
    <path d="M88 40 87 23 77 33Z" fill="${c.light}"/>
    <path d="M60 27 C83 27 97 43 97 65 C97 88 81 102 60 102 C39 102 23 88 23 65 C23 43 37 27 60 27Z" fill="${c.main}" stroke="${c.dark}" stroke-width="2.6"/>
    <ellipse cx="47" cy="84" rx="18" ry="13" fill="#FFF8F0"/>
    <ellipse cx="73" cy="84" rx="18" ry="13" fill="#FFF8F0"/>
    <ellipse cx="60" cy="88" rx="16" ry="11" fill="#FFF8F0"/>
    <circle cx="46" cy="63" r="4.4" fill="#1E2B4F"/>
    <circle cx="74" cy="63" r="4.4" fill="#1E2B4F"/>
    <circle cx="47.5" cy="61.4" r="1.5" fill="#fff"/>
    <circle cx="75.5" cy="61.4" r="1.5" fill="#fff"/>
    <ellipse cx="60" cy="76" rx="5.6" ry="4.2" fill="#1E2B4F"/>
    <path d="M60 80Q55 86 50.5 82.5M60 80Q65 86 69.5 82.5" fill="none" stroke="#1E2B4F" stroke-width="2.3" stroke-linecap="round"/>
  `;
}

function hatArt(hat) {
  if (hat === 'explorer') {
    return `
      <ellipse cx="60" cy="38" rx="42" ry="9" fill="#D9A15F" stroke="#9A6229" stroke-width="2.6"/>
      <path d="M30 38 C30 23 42 13 60 13 C78 13 90 23 90 38Z" fill="#E9B877" stroke="#9A6229" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M31 32 C45 36 75 36 89 32 L90 38 C75 42 45 42 30 38Z" fill="#FF7A59"/>
      <path d="M46 20 C52 23 68 23 74 20" fill="none" stroke="#C58B4E" stroke-width="2.5" stroke-linecap="round"/>
    `;
  }
  if (hat === 'hardhat') {
    return `
      <rect x="20" y="34.5" width="80" height="9.5" rx="4.7" fill="#F2B21C" stroke="#A97500" stroke-width="2.6"/>
      <path d="M32 36 C32 21 45 12 60 12 C75 12 88 21 88 36Z" fill="#FFD447" stroke="#A97500" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M60 14V35" stroke="#F2B21C" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M42 24 C45 20 48 17 52 16M78 24 C75 20 72 17 68 16" stroke="#FFF1B0" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    `;
  }
  if (hat === 'crown') {
    return `
      <path d="M28 39 26 16 43 29 60 11 77 29 94 16 92 39Z" fill="#FFD447" stroke="#BA8500" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="32" r="4.2" fill="#FF5C7C" stroke="#B12843" stroke-width="1.4"/>
      <circle cx="42" cy="33" r="3.2" fill="#3B9EFF" stroke="#1C63C9" stroke-width="1.4"/>
      <circle cx="78" cy="33" r="3.2" fill="#2ECFA8" stroke="#128C73" stroke-width="1.4"/>
      <circle cx="26" cy="15" r="3.4" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <circle cx="94" cy="15" r="3.4" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <circle cx="60" cy="10" r="3.6" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
    `;
  }
  if (hat === 'beanie') {
    return `
      <path d="M29 39 C29 22 42 11 60 11 C78 11 91 22 91 39Z" fill="#FF7A59" stroke="#B8432A" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M38 21 C32 28 31 33 31 38M50 14 C46 24 45 32 45 38M70 14 C74 24 75 32 75 38M82 21 C88 28 89 33 89 38" fill="none" stroke="#D95B3C" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      <rect x="27" y="34" width="66" height="12.5" rx="6.2" fill="#FFD447" stroke="#B98200" stroke-width="2.6"/>
      <path d="M37 35.5v10M47 35.5v10M57 35.5v10M67 35.5v10M77 35.5v10" stroke="#D99B00" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      <circle cx="60" cy="11.5" r="8" fill="#FFF8F0" stroke="#B8432A" stroke-width="2.4"/>
    `;
  }
  if (hat === 'party') {
    return `
      <path d="M60 4 86 38H34Z" fill="#8B6CFF" stroke="#4E36B8" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M50 17h20l4 6H46Z" fill="#FFD447"/>
      <path d="M44 29h32l4 7H40Z" fill="#FF7A59"/>
      <path d="M60 4 86 38H34Z" fill="none" stroke="#4E36B8" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="60" cy="5" r="6" fill="#FFD447" stroke="#B98200" stroke-width="2"/>
    `;
  }
  if (hat === 'flower') {
    const flower = (cx, cy, petal, middle) => `
      <circle cx="${cx - 5.4}" cy="${cy}" r="4.6" fill="${petal}"/>
      <circle cx="${cx + 5.4}" cy="${cy}" r="4.6" fill="${petal}"/>
      <circle cx="${cx}" cy="${cy - 5.4}" r="4.6" fill="${petal}"/>
      <circle cx="${cx}" cy="${cy + 5.4}" r="4.6" fill="${petal}"/>
      <circle cx="${cx}" cy="${cy}" r="4.2" fill="${middle}" stroke="${petal}" stroke-width="1.6"/>
    `;
    return `
      <path d="M27 36 C39 25 81 25 93 36" fill="none" stroke="#2FA36B" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M39 30 C37 25 42 22 45 26M61 25 C62 20 68 21 67 26M82 30 C85 25 90 28 86 32" fill="#4CC283" stroke="#2FA36B" stroke-width="1.6"/>
      ${flower(31, 35, '#FF7A59', '#FFF3B0')}
      ${flower(45, 29, '#FFD447', '#FF9E2C')}
      ${flower(60, 27, '#FF7EB6', '#FFF3B0')}
      ${flower(75, 29, '#FFD447', '#FF9E2C')}
      ${flower(89, 35, '#8B6CFF', '#FFF3B0')}
    `;
  }
  if (hat === 'wizard') {
    return `
      <path d="M34 38 C36 25 46 12 63 4 C73 17 82 27 86 38Z" fill="#6C5CE7" stroke="#2E2475" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M35.5 33 C48 37.5 72 37.5 84.5 33 L86 39 C72 43.5 48 43.5 34 39Z" fill="#FFD447" stroke="#B98200" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 37 C34 32 86 32 98 37 C88 43.5 32 43.5 22 37Z" fill="#4B3FA8" stroke="#2E2475" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M53 20l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#FFE066"/>
      <path d="M69 27l1.2 2.5 2.8.4-2 2 .5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-2 2.8-.4z" fill="#FFE066"/>
      <circle cx="62" cy="6" r="4.6" fill="#FFD447" stroke="#B98200" stroke-width="2"/>
    `;
  }
  if (hat === 'propeller') {
    return `
      <path d="M32 38 C32 21 46 12 60 12 C74 12 88 21 88 38Z" fill="#3B9EFF" stroke="#1C63C9" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="32" y="31.5" width="56" height="6.5" fill="#FFD447"/>
      <path d="M32 38 C45 41 75 41 88 38" fill="none" stroke="#1C63C9" stroke-width="2.6"/>
      <rect x="57.8" y="5" width="4.4" height="10" rx="2" fill="#1C63C9"/>
      <ellipse cx="42" cy="7" rx="17" ry="4.8" fill="#FF7A59" stroke="#C54326" stroke-width="1.8"/>
      <ellipse cx="78" cy="7" rx="17" ry="4.8" fill="#FF7A59" stroke="#C54326" stroke-width="1.8"/>
      <circle cx="60" cy="7" r="5" fill="#FFD447" stroke="#C54326" stroke-width="2"/>
    `;
  }
  return '';
}

function backArt(back) {
  if (back === 'cape') {
    return `
      <path d="M30 46 Q24 78 34 108 L86 108 Q96 78 90 46 Z" fill="#FF5C7C" opacity="0.85" stroke="#B12843" stroke-width="2" stroke-linejoin="round"/>
      <path d="M44 46 Q40 70 48 108M76 46 Q80 70 72 108" fill="none" stroke="#FF9FB3" stroke-width="2" opacity="0.7"/>
    `;
  }
  if (back === 'pulley') {
    return `
      <rect x="38" y="40" width="44" height="52" rx="10" fill="#3B9EFF" stroke="#1C63C9" stroke-width="2.6"/>
      <circle cx="60" cy="52" r="9" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <path d="M60 61 V86" stroke="#1E2B4F" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="46" y="84" width="28" height="6" rx="3" fill="#1E2B4F" opacity="0.6"/>
    `;
  }
  return '';
}

function feetArt(feet) {
  if (feet === 'springs') {
    return `
      <path d="M34 104 C30 108 30 114 36 114 H46 C52 114 52 108 48 104 Z" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <path d="M72 104 C68 108 68 114 74 114 H84 C90 114 90 108 86 104 Z" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <path d="M40 98 v6M44 98 v6M78 98 v6M82 98 v6" stroke="#BA8500" stroke-width="2" stroke-linecap="round"/>
    `;
  }
  return '';
}

function bodyArt(body) {
  if (body === 'toolbelt') {
    return `
      <rect x="30" y="78" width="60" height="10" rx="5" fill="#8B5A2B" stroke="#5A3714" stroke-width="2"/>
      <rect x="52" y="74" width="16" height="14" rx="3" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <path d="M34 80 v-6M40 80 v-8M82 80 v-6" stroke="#5A3714" stroke-width="2" stroke-linecap="round"/>
    `;
  }
  if (body === 'sash') {
    return `
      <path d="M32 52 L88 86" stroke="#FFD447" stroke-width="12" stroke-linecap="round" opacity="0.95"/>
      <circle cx="46" cy="61" r="4" fill="#FF5C7C" stroke="#B12843" stroke-width="1.5"/>
      <circle cx="60" cy="69" r="4" fill="#3B9EFF" stroke="#1C63C9" stroke-width="1.5"/>
      <circle cx="74" cy="78" r="4" fill="#2ECFA8" stroke="#128C73" stroke-width="1.5"/>
    `;
  }
  if (body === 'labcoat') {
    return `
      <path d="M34 52 L30 102 H90 L86 52 Z" fill="#F2FBFF" stroke="#9AA5BA" stroke-width="2" stroke-linejoin="round" opacity="0.9"/>
      <path d="M60 52 V102" stroke="#C9D3E3" stroke-width="2"/>
      <circle cx="46" cy="70" r="2.4" fill="#9AA5BA"/>
      <circle cx="74" cy="70" r="2.4" fill="#9AA5BA"/>
    `;
  }
  return '';
}

function faceArt(face) {
  if (face === 'goggles') {
    return `
      <rect x="34" y="52" width="22" height="16" rx="6" fill="#CDE7FF" stroke="#1C63C9" stroke-width="2.4"/>
      <rect x="64" y="52" width="22" height="16" rx="6" fill="#CDE7FF" stroke="#1C63C9" stroke-width="2.4"/>
      <path d="M56 60 H64" stroke="#1C63C9" stroke-width="2.4"/>
      <path d="M34 58 H28M86 58 H92" stroke="#1C63C9" stroke-width="2" stroke-linecap="round"/>
    `;
  }
  if (face === 'monocle') {
    return `
      <circle cx="74" cy="60" r="13" fill="none" stroke="#BA8500" stroke-width="2.8"/>
      <circle cx="74" cy="60" r="9" fill="#FFF7DC" opacity="0.5"/>
      <path d="M61 60 C52 66 44 78 40 92" fill="none" stroke="#BA8500" stroke-width="1.8"/>
    `;
  }
  if (face === 'glow') {
    return `
      <rect x="34" y="52" width="22" height="16" rx="6" fill="#FFF7DC" stroke="#FFB52E" stroke-width="2.4"/>
      <rect x="64" y="52" width="22" height="16" rx="6" fill="#FFF7DC" stroke="#FFB52E" stroke-width="2.4"/>
      <path d="M56 60 H64" stroke="#FFB52E" stroke-width="2.4"/>
      <circle cx="45" cy="60" r="4" fill="#FFD447"/>
      <circle cx="75" cy="60" r="4" fill="#FFD447"/>
    `;
  }
  if (face === 'robot') {
    return `
      <rect x="30" y="50" width="60" height="22" rx="8" fill="#1E2B4F" stroke="#0F1B3D" stroke-width="2"/>
      <rect x="36" y="54" width="48" height="14" rx="6" fill="#3B9EFF" opacity="0.9"/>
      <circle cx="48" cy="61" r="3.2" fill="#FFD447"/>
      <circle cx="72" cy="61" r="3.2" fill="#FFD447"/>
    `;
  }
  return '';
}

function heldArt(held) {
  if (held === 'wrench') {
    return `
      <path d="M86 74 L100 60" stroke="#BA8500" stroke-width="4" stroke-linecap="round"/>
      <circle cx="102" cy="58" r="6" fill="#FFD447" stroke="#BA8500" stroke-width="2"/>
      <path d="M99 55 L105 61M99 61 L105 55" stroke="#BA8500" stroke-width="1.8"/>
      <rect x="84" y="72" width="6" height="6" rx="2" fill="#FFD447" stroke="#BA8500" stroke-width="1.6"/>
    `;
  }
  return '';
}

/**
 * Draw a full avatar. avatar = { character, color, hat, face, body, back, held, feet }.
 * bg adds a soft colored circle behind the head. frame draws a champion frame.
 */
export function avatarSVG(avatar = {}, { size = 72, bg = false, className = '', frame = false } = {}) {
  const character = AVATAR_CHARACTERS[avatar.character] ? avatar.character : 'fox';
  const colorKey = AVATAR_COLORS[avatar.color] ? avatar.color : 'coral';
  const hat = avatar.hat in AVATAR_HATS ? avatar.hat : 'explorer';
  const face = avatar.face in AVATAR_FACES ? avatar.face : 'none';
  const body = avatar.body in AVATAR_BODIES ? avatar.body : 'none';
  const back = avatar.back in AVATAR_BACKS ? avatar.back : 'none';
  const held = avatar.held in AVATAR_HELD ? avatar.held : 'none';
  const feet = avatar.feet in AVATAR_FEET ? avatar.feet : 'none';
  const c = AVATAR_COLORS[colorKey];
  const frameRing = frame
    ? `<circle cx="60" cy="60" r="59" fill="none" stroke="#FFD447" stroke-width="4"/><circle cx="60" cy="60" r="55" fill="none" stroke="#BA8500" stroke-width="1.5" stroke-dasharray="4 3"/>`
    : '';
  return `<svg class="avatar-svg ${className}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${AVATAR_CHARACTERS[character].name} with a ${AVATAR_HATS[hat].name}" focusable="false">
    ${bg ? `<circle cx="60" cy="60" r="58" fill="${c.bg}"/>` : ''}
    ${backArt(back)}
    ${feetArt(feet)}
    ${characterArt(character, c)}
    ${bodyArt(body)}
    ${hatArt(hat)}
    ${faceArt(face)}
    ${heldArt(held)}
    ${frameRing}
  </svg>`;
}

/** Small preview for an item card in the Avatar Studio. */
export function avatarItemPreview(item, size = 54) {
  const base = { character: 'fox', color: 'coral', hat: 'none', face: 'none', body: 'none', back: 'none', held: 'none', feet: 'none' };
  if (item.slot === 'character') base.character = item.value;
  if (item.slot === 'color') base.color = item.value;
  if (item.slot === 'hat') base.hat = item.value;
  if (item.slot === 'face') base.face = item.value;
  if (item.slot === 'body') base.body = item.value;
  if (item.slot === 'back') base.back = item.value;
  if (item.slot === 'held') base.held = item.value;
  if (item.slot === 'feet') base.feet = item.value;
  return avatarSVG(base, { size, bg: true });
}
