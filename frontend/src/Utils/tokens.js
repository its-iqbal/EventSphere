// ─── EventSphere Design System — Single Source of Truth ──────────────────────
// Anti-AI overhaul: warm near-black base, electric-coral attendee accent,
// deep indigo admin, teal exhibitor. All portals import from here.
//
//  Usage:
//    import { BASE, THEMES, makeTheme } from '@utils/tokens.js';
//    export const G = makeTheme('admin');   // → { ...BASE, ...THEMES.admin }

export const BASE = {
  bg:      '#0A0A0B',           // warm near-black (not cold navy)
  bg2:     '#101013',           // slightly lifted surface
  card:    '#111116',           // card background
  card2:   '#19191F',           // input / elevated card
  border:  'rgba(255,255,255,0.06)',   // ultra-soft border
  border2: 'rgba(255,255,255,0.12)',   // slightly visible
  text:    '#EBEBEB',           // warm off-white (not blue-tinted)
  muted:   'rgba(210,210,230,0.42)',
};

export const THEMES = {
  attendee: {
    accent:  '#FF4D6D',         // electric coral — vibrant, warm, unexpected
    accent2: '#FF7096',         // lighter tint
    glow:    'rgba(255,77,109,0.12)',
  },
  admin: {
    accent:  '#7C3AED',         // deep electric indigo
    accent2: '#9B65F0',
    glow:    'rgba(124,58,237,0.12)',
    teal:    '#06B6D4',
    green:   '#10B981',
    red:     '#EF4444',
    amber:   '#F59E0B',
  },
  exhibitor: {
    accent:  '#0D9488',         // deepened teal
    accent2: '#14B8A6',
    glow:    'rgba(13,148,136,0.12)',
    red:     '#EF4444',
    amber:   '#F59E0B',
    purple:  '#7C3AED',
    green:   '#10B981',
  },
};

export const makeTheme = (portal) => ({
  ...BASE,
  ...THEMES[portal],
});
