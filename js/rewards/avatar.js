// Avatar art and the unlockable look catalog.
// Avatars are pure inline SVG, so they work offline and store as tiny objects.

export const AVATAR_COLORS = {
  coral: { name: 'Coral', main: '#FF8A5C', dark: '#D35A30', light: '#FFD9C7', bg: '#FFF0E8' },
  sun: { name: 'Sunny', main: '#FFB52E', dark: '#CE8700', light: '#FFE8B5', bg: '#FFF7DC' },
  mint: { name: 'Mint', main: '#2ECFA8', dark: '#128C73', light: '#C9F6EC', bg: '#E6FBF5' },
  sky: { name: 'Sky', main: '#3B9EFF', dark: '#1C63C9', light: '#CDE7FF', bg: '#E8F4FF' },
  grape: { name: 'Grape', main: '#8B6CFF', dark: '#5D43C7', light: '#DDD3FF', bg: '#F0EBFF' },
  berry: { name: 'Berry', main: '#F25F9E', dark: '#BE3B75', light: '#FFD3E5', bg: '#FFECF5' },
};

export const AVATAR_CHARACTERS = {
  fox: { key: 'fox', name: 'Fizz the Fox' },
  robo: { key: 'robo', name: 'Bolt the Robot' },
  cat: { key: 'cat', name: 'Pip the Cat' },
};

export const AVATAR_HATS = {
  none: { key: 'none', name: 'No hat' },
  explorer: { key: 'explorer', name: 'Explorer Hat' },
  hardhat: { key: 'hardhat', name: 'Hard Hat' },
  crown: { key: 'crown', name: 'Star Crown' },
  propeller: { key: 'propeller', name: 'Propeller Cap' },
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

/**
 * Draw a full avatar. avatar = { character, color, hat }.
 * bg adds a soft colored circle behind the head.
 */
export function avatarSVG(avatar = {}, { size = 72, bg = false, className = '' } = {}) {
  const character = AVATAR_CHARACTERS[avatar.character] ? avatar.character : 'fox';
  const colorKey = AVATAR_COLORS[avatar.color] ? avatar.color : 'coral';
  const hat = avatar.hat in AVATAR_HATS ? avatar.hat : 'explorer';
  const c = AVATAR_COLORS[colorKey];
  return `<svg class="avatar-svg ${className}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${AVATAR_CHARACTERS[character].name} with a ${AVATAR_HATS[hat].name}" focusable="false">
    ${bg ? `<circle cx="60" cy="60" r="58" fill="${c.bg}"/>` : ''}
    ${characterArt(character, c)}
    ${hatArt(hat)}
  </svg>`;
}

/** Small preview for an item card in the Avatar Studio. */
export function avatarItemPreview(item, size = 54) {
  const base = { character: 'fox', color: 'coral', hat: 'none' };
  if (item.slot === 'character') base.character = item.value;
  if (item.slot === 'color') base.color = item.value;
  if (item.slot === 'hat') base.hat = item.value;
  return avatarSVG(base, { size, bg: true });
}
