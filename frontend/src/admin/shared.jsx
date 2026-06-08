import { useState } from 'react';
import { makeTheme } from '../Utils/tokens.js';

// ─── Admin design tokens (derive from unified system) ─────────────────────────
export const G = makeTheme('admin');
export const ACCENT = G.accent;

// Legacy — kept empty; all CSS lives in index.css
export const adminCss = '';

// ── Badge ─────────────────────────────────────────────────────────────────────
export const Badge = ({ children }) => {
  const key = (children || '').toLowerCase();
  const classes = {
    pending: 'badge badge-pending', approved: 'badge badge-approved',
    rejected: 'badge badge-rejected', upcoming: 'badge badge-upcoming',
    completed: 'badge badge-completed', ongoing: 'badge badge-ongoing',
    open: 'badge badge-open', reviewed: 'badge badge-ongoing',
    resolved: 'badge badge-approved', bug: 'badge badge-rejected',
    suggestion: 'badge badge-upcoming', complaint: 'badge badge-pending',
    available: 'badge badge-available', occupied: 'badge badge-occupied',
    reserved: 'badge badge-pending', exhibitor: 'badge badge-ongoing',
  };
  return (
    <span className={classes[key] || 'badge badge-default'}>{children}</span>
  );
};

// ── Card ──────────────────────────────────────────────────────────────────────
export const Card = ({ children, style = {}, padding = 'md' }) => (
  <div className={`card card-${padding}`} style={style}>
    {children}
  </div>
);

// ── Btn ───────────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, variant = 'primary', disabled = false, size = 'sm', style = {} }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`btn btn-${variant} btn-${size}`}
    style={style}
  >
    {children}
  </button>
);

// ── SectionTitle ──────────────────────────────────────────────────────────────
export const SectionTitle = ({ children, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
    <h3 style={{
      fontSize: 14, fontWeight: 700, color: G.text,
      fontFamily: "'Syne', sans-serif", letterSpacing: '-0.01em',
    }}>
      {children}
    </h3>
    {action}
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

// ── Spinner ───────────────────────────────────────────────────────────────────
export const Spinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: 48 }}>
    <div className="spinner" />
  </div>
);

// ── Toast ─────────────────────────────────────────────────────────────────────
export const Toast = ({ msg, type }) => {
  if (!msg) return null;
  const cls = type === 'error' ? 'toast toast--error' : 'toast toast--success';
  return (
    <div className={cls} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999 }}>
      {type === 'error' ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      )}
      {msg}
    </div>
  );
};

// ── Modal ─────────────────────────────────────────────────────────────────────
export const Modal = ({ title, onClose, onSubmit, submitLabel, children }) => (
  <div
    className="modal-backdrop"
    onClick={e => e.target.classList.contains('modal-backdrop') && onClose()}
  >
    <div className="modal-box">
      <div className="modal-header">
        <h3 className="modal-title">{title}</h3>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      {children}
      {onSubmit && (
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <Btn size="md" onClick={onSubmit} style={{ flex: 1, justifyContent: 'center' }}>{submitLabel}</Btn>
          <Btn variant="secondary" size="md" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Cancel</Btn>
        </div>
      )}
    </div>
  </div>
);

// ── FormRow ───────────────────────────────────────────────────────────────────
export const FormRow = ({ label, children }) => (
  <div className="form-row">
    <label className="field-label">{label}</label>
    {children}
  </div>
);

// ── Field ─────────────────────────────────────────────────────────────────────
export const Field = ({ label, value, onChange, placeholder, type = 'text', required = false, as = 'input', disabled = false, options }) => (
  <FormRow label={label}>
    {as === 'select' ? (
      <select value={value} onChange={onChange} disabled={disabled} style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}>
        {placeholder && <option value="">{placeholder}</option>}
        {options ? options.map(o => <option key={o.value} value={o.value}>{o.label}</option>) : (
          <>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </>
        )}
      </select>
    ) : (
      <input
        type={type} value={value} onChange={onChange}
        placeholder={placeholder} disabled={disabled}
        style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
      />
    )}
  </FormRow>
);

// ── useToast ──────────────────────────────────────────────────────────────────
export const useToast = () => {
  const [toast, setToast] = useState({ msg: '', type: '' });
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 3200);
  };
  return [toast, showToast];
};