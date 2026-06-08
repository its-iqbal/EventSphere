import { useState } from 'react';
import { makeTheme } from '../Utils/tokens.js';

// ─── Exhibitor design tokens ──────────────────────────────────────────────────
export const G = makeTheme('exhibitor');
export const ACCENT = G.accent;

// Legacy — kept empty; all CSS lives in index.css
export const exhCss = '';

export const FontStyle = () => null;  // no-op — styles are in index.css

// ── Badge ─────────────────────────────────────────────────────────────────────
export const Badge = ({ children }) => {
  const key = (children || '').toLowerCase();
  const classes = {
    pending: 'badge badge-pending', approved: 'badge badge-approved',
    rejected: 'badge badge-rejected', upcoming: 'badge badge-upcoming',
    completed: 'badge badge-completed', ongoing: 'badge badge-ongoing',
    available: 'badge badge-available', occupied: 'badge badge-occupied',
    reserved: 'badge badge-pending', exhibitor: 'badge badge-ongoing',
  };
  return <span className={classes[key] || 'badge badge-default'}>{children}</span>;
};

// ── Card ──────────────────────────────────────────────────────────────────────
export const Card = ({ children, style = {}, padding = 'md' }) => (
  <div className={`card card-${padding}`} style={style}>
    {children}
  </div>
);

// ── Btn ───────────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, variant = 'primary', size = 'sm', color, style = {}, disabled = false }) => {
  // If a custom color is supplied (e.g. the exhibitor accent), apply it inline on primary variant
  const extraStyle = variant === 'primary' && color
    ? { background: color, boxShadow: `0 2px 14px ${color}30` }
    : {};
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`btn btn-${variant} btn-${size}`}
      style={{ ...extraStyle, ...style }}
    >
      {children}
    </button>
  );
};

// ── Input ─────────────────────────────────────────────────────────────────────
export const Input = ({ placeholder, value, onChange, type = 'text', label, icon, style = {} }) => (
  <div className={label ? 'form-row' : ''} style={style}>
    {label && <label className="field-label">{label}</label>}
    <div style={{ position: 'relative' }}>
      {icon && (
        <span style={{
          position: 'absolute', left: 10, top: '50%',
          transform: 'translateY(-50%)', color: G.muted,
          display: 'flex', alignItems: 'center',
        }}>
          {icon}
        </span>
      )}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={icon ? { paddingLeft: 34 } : {}}
      />
    </div>
  </div>
);

// ── StatCard ──────────────────────────────────────────────────────────────────
export const StatCard = ({ icon, label, value, sub, accent }) => {
  const a = accent || G.accent;
  return (
    <div className="card card-md" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div style={{
        width: 50, height: 50, borderRadius: 13,
        background: `${a}18`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 800, color: G.text, fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 12, color: G.muted, marginTop: 3 }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: a, marginTop: 2, fontWeight: 600 }}>{sub}</div>}
      </div>
    </div>
  );
};

// ── SectionTitle ──────────────────────────────────────────────────────────────
export const SectionTitle = ({ children, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
    <h3 style={{ fontSize: 14, fontWeight: 700, color: G.text, fontFamily: "'Syne', sans-serif" }}>{children}</h3>
    {action}
  </div>
);

// ── EmptyState ────────────────────────────────────────────────────────────────
export const EmptyState = ({ icon, text }) => (
  <div style={{ textAlign: 'center', padding: '44px 20px', color: G.muted }}>
    <div style={{ marginBottom: 12, opacity: 0.5 }}>{icon}</div>
    <div style={{ fontSize: 13 }}>{text}</div>
  </div>
);

// ── Alert ─────────────────────────────────────────────────────────────────────
export const Alert = ({ msg, type = 'error' }) => {
  if (!msg) return null;
  const cls = { error: 'alert alert--error', success: 'alert alert--success', info: 'alert alert--info' };
  return <div className={cls[type] || cls.error}>{msg}</div>;
};

// ── Shared API helpers ────────────────────────────────────────────────────────
export const BASE = '/api';
export const exhTok = () => localStorage.getItem('exhibitor_token');
export const exhHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${exhTok()}`,
});

// ── useToast ──────────────────────────────────────────────────────────────────
export const useToast = () => {
  const [toast, setToast] = useState({ msg: '', type: '' });
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 3200);
  };
  return [toast, showToast];
};

// ── Toast ─────────────────────────────────────────────────────────────────────
export const Toast = ({ msg, type }) => {
  if (!msg) return null;
  const cls = type === 'error' ? 'toast toast--error' : 'toast toast--success';
  return (
    <div className={cls}>
      {type === 'error' ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      )}
      {msg}
    </div>
  );
};

// ── Spinner ───────────────────────────────────────────────────────────────────
export const Spinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: 48 }}>
    <div className="spinner" />
  </div>
);
