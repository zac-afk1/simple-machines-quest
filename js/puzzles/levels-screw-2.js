// Screw, level 2: Fine Thread. The child picks a wide-thread screw or a fine-thread screw.
import { sky, sparkle, grassBase } from './extraKit.js';

export const fineThreadScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A loose wooden fence board lies across the bottom. Two dashed screws float above it: one with a few wide ridges and one with many close ridges. Two glowing spots let you pick a screw.">
  ${sky(306, 34)}
  ${grassBase(170, 188, 172)}
  <!-- fence rails behind -->
  <rect x="20" y="120" width="320" height="22" rx="8" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M60 132c22-4 38 4 58 0M220 130c20 4 36-2 54 2" stroke="#B27A3F" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  <!-- loose board on the ground -->
  <rect x="14" y="164" width="332" height="44" rx="10" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M40 178c26-6 44 8 70 2M148 192c26-6 42 6 66 0M258 176c18-4 30 2 44-2" stroke="#B27A3F" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>
  <text class="art-label" x="180" y="190" text-anchor="middle" style="font-size:9px">loose board</text>
  <!-- dashed screw choices -->
  <g class="ghost">
    <!-- wide thread: few big ridges -->
    <rect x="94" y="34" width="32" height="14" rx="5" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="3.5" stroke-dasharray="5 5"/>
    <path d="M101 48H119L116 94H104Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="6" stroke-dasharray="5 6" stroke-linejoin="round"/>
    <!-- fine thread: many close ridges -->
    <rect x="234" y="34" width="32" height="14" rx="5" fill="#FFFFFF" fill-opacity=".5" stroke="#7C5CE6" stroke-width="3.5" stroke-dasharray="5 5"/>
    <path d="M241 48H259L256 98H244Z" fill="#FFFFFF" fill-opacity=".5" stroke="#7C5CE6" stroke-width="3" stroke-dasharray="4 4" stroke-linejoin="round"/>
    <path d="M242 56 258 60M242 64 258 68M242 72 258 76M242 80 258 84M243 88 257 92" stroke="#7C5CE6" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>
  </g>
  <!-- the fine screw drives in on solve -->
  <g class="anim-screw">
    <rect x="234" y="34" width="32" height="14" rx="5" fill="#7C5CE6" stroke="#1E2B4F" stroke-width="4"/>
    <path d="M244 41h12" stroke="#E9E1FF" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M240 48H260L256 108H244Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M241 58 259 63M241 67 259 72M241 76 259 81M241 85 259 90M242 94 258 99M243 102 257 105" stroke="#7C5CE6" stroke-width="3.6" stroke-linecap="round"/>
  </g>
  ${sparkle(290, 116)}
</svg>`;

const screw2 = {
  id: 'fine-thread',
  order: 17,
  machineId: 'screw',
  title: 'Fine Thread',
  sceneTitle: 'Loose fence board',
  mission: 'Hold the loose fence board tight. Pick the screw that turns in with less force.',
  conceptTitle: 'A fine thread is a gentle ramp',
  conceptText:
    'A screw is a ramp wrapped around a post. The thread is the ramp. A wide thread winds around only a few times, so it is like a short, steep ramp: it goes in fast, but it takes more force to turn. A fine thread winds around many times, so it is a long, gentle ramp. It goes in slowly, but it turns with less force.',
  remember: 'More threads = easier to turn.',
  hint:
    'Count the ridges on each screw. Few wide ridges make a steep, short ramp. Many close ridges make a long, gentle ramp, and a gentle ramp needs less force.',
  explanation:
    'The fine thread made a long, gentle ramp around the screw. It turned in slowly, with less force, and held the board tight!',
  slot: { x: 250, y: 128, label: 'Pick the fine-thread screw' },
  slots: [
    {
      x: 110,
      y: 128,
      caption: 'Wide thread',
      label: 'Pick the wide-thread screw',
      correct: false,
      fail: 'A wide thread is a short, steep ramp. It goes in fast, but it takes more force to turn. Try the fine thread.',
    },
    {
      x: 250,
      y: 128,
      caption: 'Fine thread',
      label: 'Pick the fine-thread screw',
      correct: true,
    },
  ],
  scene: fineThreadScene,
  resultDelay: 1800,
};

export default screw2;
