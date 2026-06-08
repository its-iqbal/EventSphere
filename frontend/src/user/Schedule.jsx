import React, { useState, useEffect } from 'react';
import { G } from '@utils/theme.js';
import Card from '@components/Card.jsx';
import { registerForSession } from '../api.js';
import {
  X, LogIn, Check, Bookmark, BookmarkCheck,
  Mic2, MapPin, Clock, Users, AlertCircle, CheckCircle2,
} from 'lucide-react';

// ── Animated Toast ─────────────────────────────────────────────────────────────
function Toast({ message, type = 'success', onClose }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!message) return;
    const leaveTimer = setTimeout(() => setLeaving(true), 2800);
    const closeTimer = setTimeout(() => { onClose(); setLeaving(false); }, 3100);
    return () => { clearTimeout(leaveTimer); clearTimeout(closeTimer); };
  }, [message, onClose]);

  if (!message) return null;
  const cls = `toast toast--${type}${leaving ? ' leaving' : ''}`;

  return (
    <div className={cls} style={{ '--toast-duration': '3s' }}>
      {type === 'success'
        ? <CheckCircle2 size={16} strokeWidth={2.5} />
        : <AlertCircle size={16} strokeWidth={2.5} />
      }
      <span style={{ flex: 1 }}>{message}</span>
      <div className="toast__progress" />
      <button className="toast__close" onClick={onClose} aria-label="Dismiss">
        <X size={13} strokeWidth={2.5} />
      </button>
    </div>
  );
}

// ── Registration Modal ─────────────────────────────────────────────────────────
function RegisterModal({ session, user, onClose, onSuccess }) {
  const [contactName,  setContactName]  = useState(user?.name  || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState('');
  const [members,      setMembers]      = useState(1);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');

  const remaining = (session.cap || session.capacity || 100) - (session.reg ?? session.registered ?? 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!contactName.trim() || !contactEmail.trim()) { setError('Name and email are required.'); return; }
    if (members < 1)         { setError('At least 1 member is required.'); return; }
    if (members > remaining) { setError(`Only ${remaining} spots remaining.`); return; }
    setLoading(true);
    try {
      const result = await registerForSession(session.id || session._id, {
        contactName: contactName.trim(),
        contactEmail: contactEmail.trim(),
        contactPhone: contactPhone.trim(),
        members,
      });
      onSuccess(result);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="text-label" style={{ color: G.accent, marginBottom: 4 }}>Register for Session</div>
            <h3 className="modal-title">{session.title}</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={14} strokeWidth={2.5} />
          </button>
        </div>

        {/* Session info strip */}
        <div style={{
          padding: '11px 14px',
          background: `${G.accent}08`, border: `1px solid ${G.accent}18`,
          borderRadius: 10, marginBottom: 22,
          display: 'flex', flexWrap: 'wrap', gap: '6px 18px',
          fontSize: 12, color: G.muted,
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Mic2 size={12} strokeWidth={2} />
            <strong style={{ color: G.text }}>{session.speaker}</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={12} strokeWidth={2} /> {session.hall}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Clock size={12} strokeWidth={2} /> {session.time} {session.ampm || ''}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Users size={12} strokeWidth={2} />
            <span style={{ color: remaining > 10 ? G.accent : '#EF4444', fontWeight: 700 }}>{remaining}</span>
            &nbsp;spots remaining
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-row">
            <label className="field-label">Full Name *</label>
            <input
              value={contactName}
              onChange={e => setContactName(e.target.value)}
              placeholder="Your full name"
            />
          </div>
          {/* Email */}
          <div className="form-row">
            <label className="field-label">Email Address *</label>
            <input
              type="email"
              value={contactEmail}
              onChange={e => setContactEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          {/* Phone */}
          <div className="form-row">
            <label className="field-label">Phone Number <span style={{ color: G.muted, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
            <input
              type="tel"
              value={contactPhone}
              onChange={e => setContactPhone(e.target.value)}
              placeholder="+92 300 1234567"
            />
          </div>
          {/* Members */}
          <div className="form-row">
            <label className="field-label">Number of Members *</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <input
                type="number" min="1" max={remaining}
                value={members}
                onChange={e => setMembers(Math.max(1, parseInt(e.target.value) || 1))}
                style={{ width: 100 }}
              />
              <span style={{ fontSize: 12, color: G.muted }}>Max: {remaining} available</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert--error" style={{ marginBottom: 18 }}>
              <AlertCircle size={14} strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-md"
              style={{ flex: 1, justifyContent: 'center', gap: 8 }}
            >
              {loading ? (
                <span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
              ) : (
                <Check size={15} strokeWidth={2.5} />
              )}
              {loading ? 'Registering…' : `Register (${members} ${members === 1 ? 'person' : 'people'})`}
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary btn-md">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Login Prompt ───────────────────────────────────────────────────────────────
function LoginPrompt({ session, onLoginClick, onClose }) {
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 420, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={14} strokeWidth={2.5} />
          </button>
        </div>
        <div style={{
          width: 64, height: 64, borderRadius: 16,
          background: `${G.accent}14`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
        }}>
          <LogIn size={28} color={G.accent} strokeWidth={1.75} />
        </div>
        <h3 className="modal-title" style={{ marginBottom: 10, textAlign: 'center' }}>Login Required</h3>
        <p style={{ fontSize: 13, color: G.muted, lineHeight: 1.65, marginBottom: 8, textAlign: 'center' }}>
          You need to be logged in to register for
        </p>
        <p style={{ fontSize: 14, fontWeight: 700, color: G.accent, marginBottom: 28, textAlign: 'center' }}>
          "{session.title}"
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button onClick={onLoginClick} className="btn btn-primary btn-md" style={{ gap: 7 }}>
            <LogIn size={14} strokeWidth={2} /> Login / Register
          </button>
          <button onClick={onClose} className="btn btn-secondary btn-md">Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ── Main Schedule ──────────────────────────────────────────────────────────────
export default function Schedule({ bookmarks, setBk, regs, setRegs, sessions = [], expos = [], user = null, onLoginClick }) {
  const toggle = (fn, id) => fn(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const [registerModal, setRegisterModal] = useState(null);
  const [loginPrompt,   setLoginPrompt]   = useState(null);
  const [toast,         setToast]         = useState('');

  const handleRegisterClick = (session) => {
    if (!user) setLoginPrompt(session);
    else setRegisterModal(session);
  };

  const handleRegSuccess = (result) => {
    setRegisterModal(null);
    const sessionId = result.session?._id || registerModal?.id;
    if (sessionId) setRegs(p => { const n = new Set(p); n.add(sessionId); return n; });
    setToast('Successfully registered! See you at the session 🎉');
  };

  return (
    <div className="view" style={{ padding: '28px 36px' }}>
      <div className="text-label" style={{ color: G.accent, marginBottom: 8 }}>Live Event Schedule</div>
      <h2 className="text-h2" style={{ color: G.text, marginBottom: 8 }}>
        Session <span style={{ color: G.accent }}>Schedule</span>
      </h2>
      <p style={{ fontSize: 13, color: G.muted, lineHeight: 1.65, marginBottom: 24 }}>
        <Bookmark size={12} strokeWidth={2} style={{ verticalAlign: 'middle', marginRight: 4 }} />
        Tap to bookmark &nbsp;·&nbsp;{' '}
        <span style={{ color: G.accent, fontWeight: 600 }}>+ tap to register</span>
        {!user && <span style={{ color: 'rgba(239,68,68,0.7)', marginLeft: 10, fontSize: 11 }}>(login required for registration)</span>}
      </p>

      {sessions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: G.muted }}>
          <Mic2 size={44} strokeWidth={1} style={{ opacity: 0.22, marginBottom: 14 }} />
          <div style={{ fontSize: 14 }}>No sessions found.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {sessions.map(s => {
            const sessionId = s.id || s._id;
            const isR = regs.has(sessionId), isBk = bookmarks.has(sessionId);
            const regCount = s.reg ?? s.registered ?? 0;
            const capCount = s.cap ?? s.capacity ?? 100;
            const pct = Math.round((regCount / capCount) * 100);
            const isFull = regCount >= capCount;

            return (
              <Card
                key={sessionId}
                style={{
                  padding: '16px 20px',
                  display: 'grid',
                  gridTemplateColumns: '62px 1fr auto',
                  gap: 16,
                  alignItems: 'start',
                  borderLeft: isR ? `3px solid ${G.accent}` : '3px solid transparent',
                  borderRadius: 14,
                }}
              >
                {/* Time block */}
                <div style={{
                  background: `${G.accent}10`, borderRadius: 10,
                  padding: '10px 8px', textAlign: 'center',
                }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 800, color: G.accent }}>{s.time}</div>
                  <div style={{ fontSize: 8, color: `${G.accent}80`, fontWeight: 700, marginTop: 2, textTransform: 'uppercase' }}>{s.ampm}</div>
                </div>

                {/* Content */}
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: G.text, marginBottom: 5 }}>{s.title}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 11, color: G.muted, marginBottom: 4 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={11} strokeWidth={2} />{s.hall}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Users size={11} strokeWidth={2} />
                      <span style={{ color: pct > 80 ? '#EF4444' : G.accent, fontWeight: 600 }}>{regCount}/{capCount}</span>
                    </span>
                  </div>
                  {(s.expo || s.expoDate) && (
                    <div style={{ fontSize: 10, color: G.accent, fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={10} strokeWidth={2} />
                      {s.expo || 'Event'}
                      {s.expoDate && (
                        <span style={{ color: G.muted, fontWeight: 400 }}>
                          &nbsp;· {new Date(s.expoDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      )}
                    </div>
                  )}
                  {/* Speaker */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 6, marginBottom: 8 }}>
                    {s.spImg ? (
                      <img src={s.spImg} alt={s.speaker} onError={e => { e.target.style.display = 'none'; }} style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{
                        width: 22, height: 22, borderRadius: '50%',
                        background: `${G.accent}35`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 9, fontWeight: 800, color: G.accent,
                      }}>
                        {s.speaker ? s.speaker.charAt(0).toUpperCase() : 'S'}
                      </div>
                    )}
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.42)', fontStyle: 'italic' }}>{s.speaker}</span>
                  </div>
                  {/* Fill bar */}
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct > 80 ? '#EF4444' : G.accent }} />
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <button
                    onClick={() => toggle(setBk, sessionId)}
                    className="btn btn-secondary btn-icon"
                    title={isBk ? 'Remove bookmark' : 'Bookmark session'}
                    style={{ color: isBk ? '#F59E0B' : 'rgba(245,158,11,0.4)', background: isBk ? 'rgba(245,158,11,0.12)' : undefined }}
                  >
                    {isBk ? <BookmarkCheck size={15} strokeWidth={2.5} /> : <Bookmark size={15} strokeWidth={2} />}
                  </button>
                  {isR ? (
                    <button disabled className="btn btn-secondary btn-icon" style={{ color: G.accent, background: `${G.accent}18` }}>
                      <Check size={15} strokeWidth={2.5} />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRegisterClick(s)}
                      disabled={isFull}
                      title={isFull ? 'Session is full' : 'Register'}
                      className={`btn btn-icon ${isFull ? 'btn-danger' : 'btn-primary'}`}
                      style={isFull ? { opacity: 0.55 } : {}}
                    >
                      {isFull
                        ? <X size={14} strokeWidth={2.5} />
                        : <span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>+</span>
                      }
                    </button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {loginPrompt   && <LoginPrompt   session={loginPrompt}   onLoginClick={() => { setLoginPrompt(null); onLoginClick?.(); }} onClose={() => setLoginPrompt(null)} />}
      {registerModal && <RegisterModal session={registerModal} user={user} onClose={() => setRegisterModal(null)} onSuccess={handleRegSuccess} />}

      {/* Toast */}
      <Toast message={toast} type="success" onClose={() => setToast('')} />
    </div>
  );
}