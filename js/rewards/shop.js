// Extra avatar looks for the shop. All art is drawn in code in avatar.js.
// Free items cost 0. Paid looks are saved to the child's profile as unlocked item ids.

export const SHOP_CHARACTERS = {
  owl: { key: 'owl', name: 'Hoot the Owl' },
};

export const SHOP_COLORS = {
  ocean: { name: 'Ocean', main: '#1F8FA8', dark: '#126677', light: '#C4EEF5', bg: '#E4F8FB' },
  lime: { name: 'Lime', main: '#7BC62D', dark: '#4E8A12', light: '#E2F8C4', bg: '#F2FCE2' },
};

export const SHOP_HATS = {
  beanie: { key: 'beanie', name: 'Cozy Beanie' },
  party: { key: 'party', name: 'Party Hat' },
  flower: { key: 'flower', name: 'Flower Crown' },
  wizard: { key: 'wizard', name: 'Wizard Hat' },
};

export const SHOP_ITEMS = [
  { id: 'char:owl', slot: 'character', value: 'owl', name: 'Hoot the Owl', cost: 30, blurb: 'Wise and wide-eyed.' },

  { id: 'color:ocean', slot: 'color', value: 'ocean', name: 'Ocean', cost: 15, blurb: 'Deep sea blue.' },
  { id: 'color:lime', slot: 'color', value: 'lime', name: 'Lime', cost: 10, blurb: 'Zingy and bright.' },

  { id: 'hat:beanie', slot: 'hat', value: 'beanie', name: 'Cozy Beanie', cost: 15, blurb: 'Warm and woolly.' },
  { id: 'hat:party', slot: 'hat', value: 'party', name: 'Party Hat', cost: 20, blurb: 'Time to celebrate!' },
  { id: 'hat:flower', slot: 'hat', value: 'flower', name: 'Flower Crown', cost: 25, blurb: 'A garden on your head.' },
  { id: 'hat:wizard', slot: 'hat', value: 'wizard', name: 'Wizard Hat', cost: 30, blurb: 'For magical machines.' },
];
