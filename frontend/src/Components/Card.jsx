import React from 'react';

/**
 * Unified Card component.
 *
 * Props:
 *   padding     — 'none' | 'sm' | 'md' | 'lg'
 *   elevated    — adds drop shadow
 *   interactive — hover lift + border glow; add onClick for clickable cards
 *   style       — inline overrides
 *   className   — additional CSS classes
 */
export default function Card({
  children,
  padding     = 'none',
  elevated    = false,
  interactive = false,
  onClick,
  style       = {},
  className   = '',
}) {
  const classes = [
    'card',
    padding     !== 'none' ? `card-${padding}` : '',
    elevated    ? 'card--elevated'    : '',
    interactive ? 'card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}