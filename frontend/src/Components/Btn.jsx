import React from 'react';

/**
 * Unified Button component — used across all portals.
 *
 * Props:
 *   variant  — 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
 *   size     — 'sm' | 'md' | 'lg' | 'xl'
 *   icon     — optional icon (JSX) to show before children
 *   loading  — shows spinner, disables button
 *   disabled — disables button
 *   onClick  — click handler
 *   style    — inline style overrides
 *   className — additional CSS classes
 */
export default function Btn({
  children,
  onClick,
  variant   = 'primary',
  size      = 'sm',
  icon      = null,
  loading   = false,
  disabled  = false,
  type      = 'button',
  style     = {},
  className = '',
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`btn btn-${variant} btn-${size} ${className}`}
      style={style}
      {...rest}
    >
      {loading ? (
        <span
          style={{
            width: 13, height: 13,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'spin 0.7s linear infinite',
          }}
        />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </button>
  );
}