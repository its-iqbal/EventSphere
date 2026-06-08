// ─── EventSphere Design System — Single Source of Truth ──────────────────────
// All portals import from here. Theme variants are spread on top of BASE.
//
//  Usage:
//    import { BASE, THEMES, makeTheme } from '@utils/tokens.js';
//    export const G = makeTheme('admin');   // → { ...BASE, ...THEMES.admin }

export const BASE = {
  bg:      '#06060d',
  bg2:     '#0b0b1a',
  card:    '#101020',
  card2:   '#181830',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.14)',
  text:    '#eeeef8',
  muted:   'rgba(195,195,225,0.45)',
};

export const THEMES = {
  attendee: {
    accent:  '#DC2626',
    accent2: '#EF5350',
    glow:    'rgba(220,38,38,0.11)',
  },
  admin: {
    accent:  '#6D28D9',
    accent2: '#8B5CF6',
    glow:    'rgba(109,40,217,0.11)',
    teal:    '#06B6D4',
    green:   '#10B981',
    red:     '#EF4444',
    amber:   '#F59E0B',
  },
  exhibitor: {
    accent:  '#0F766E',
    accent2: '#14B8A6',
    glow:    'rgba(15,118,110,0.11)',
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
