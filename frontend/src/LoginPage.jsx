import { useState } from 'react';
import { apiLogin, apiRegister } from './api.js';

// Dynamic base URL: set VITE_API_URL on Vercel to your Render backend URL.
// Falls back to '' so Vite's dev-proxy (/api → localhost:5000) still works locally.
const API_BASE = import.meta.env.VITE_API_URL || '';
import {
  Globe, Eye, EyeOff, AlertCircle, CheckCircle2,
  UserCircle, Building2, ShieldCheck, X, Upload,
  ArrowLeft, KeyRound, Sparkles, LogIn,
} from 'lucide-react';

// ─── Role meta ────────────────────────────────────────────────────────────────
const ROLE_META = {
  attendee: {
    label: 'Attendee', Icon: UserCircle,
    color: '#DC2626', color2: '#EF5350', glow: 'rgba(220,38,38,0.1)',
    canRegister: true,
    hint: 'Browse expos, register for sessions, and connect with exhibitors.',
    demoEmail: 'user@gmail.com', // Update this to match your DB
    demoPass: '1234',               // Update this to match your DB
  },
  exhibitor: {
    label: 'Exhibitor', Icon: Building2,
    color: '#0F766E', color2: '#14B8A6', glow: 'rgba(15,118,110,0.1)',
    canRegister: true,
    hint: 'Apply for booths, manage your profile, and communicate with admins.',
    demoEmail: 'exhibitor@gmail.com', // Update this to match your DB
    demoPass: '1234',                // Update this to match your DB
  },
  admin: {
    label: 'Admin', Icon: ShieldCheck,
    color: '#6D28D9', color2: '#8B5CF6', glow: 'rgba(109,40,217,0.1)',
    canRegister: false,
    hint: 'Admin accounts are created directly in the database by the system owner.',
    demoEmail: 'admin@gmail.com',     // Update this to match your DB
    demoPass: '1234',                // Update this to match your DB
  },
};

// ─── Field ────────────────────────────────────────────────────────────────────
function Field({ label, type = 'text', value, onChange, placeholder, suffix }) {
  return (
    <div className="form-row">
      {label && <label className="field-label">{label}</label>}
      <div style={{ position: 'relative' }}>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={suffix ? { paddingRight: 44 } : {}}
        />
        {suffix && (
          <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center' }}>
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────
function Alert({ msg, type = 'error' }) {
  if (!msg) return null;
  const isOk = type === 'success';
  return (
    <div className={`alert ${isOk ? 'alert--success' : 'alert--error'}`} style={{ marginBottom: 16 }}>
      {isOk
        ? <CheckCircle2 size={14} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 1 }} />
        : <AlertCircle  size={14} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 1 }} />
      }
      <span>{msg}</span>
    </div>
  );
}

// ─── Main LoginPage ───────────────────────────────────────────────────────────
export default function LoginPage({ onLogin, initialScreen = 'login', initialResetToken = '' }) {
  const [screen,      setScreen]      = useState(initialScreen);
  const [role,        setRole]        = useState('attendee');
  const [mode,        setMode]        = useState('login');
  const [name,        setName]        = useState('');
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [showPw,      setShowPw]      = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [logoFile,    setLogoFile]    = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [fpEmail,     setFpEmail]     = useState('');
  const [resetToken,  setResetToken]  = useState(initialResetToken);
  const [resetInput,  setResetInput]  = useState(initialResetToken);
  const [newPw,       setNewPw]       = useState('');
  const [newPwShow,   setNewPwShow]   = useState(false);
  const [success,     setSuccess]     = useState('');

  const meta = ROLE_META[role];
  const accentColor = meta.color;

  const clearAll = () => { setError(''); setSuccess(''); setName(''); setEmail(''); setPassword(''); setLogoFile(null); setLogoPreview(''); };
  const handleRoleSwitch = (r) => { setRole(r); clearAll(); if (r === 'admin') setMode('login'); };

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!email || !password) { setError('Email and password are required.'); return; }
    if (mode === 'register' && !name) { setError('Name is required.'); return; }
    setLoading(true);
    try {
      let result;
      if (mode === 'register') {
        if (role === 'exhibitor' && !logoFile) { setError('A company logo image is required to register as an exhibitor.'); setLoading(false); return; }
        if (role === 'exhibitor') {
          const fd = new FormData();
          fd.append('name', name); fd.append('email', email); fd.append('password', password); fd.append('role', role); fd.append('logo', logoFile);
          const res  = await fetch(`${API_BASE}/api/auth/register`, { method: 'POST', body: fd });
          const json = await res.json();
          if (!res.ok) throw new Error(json.message || 'Registration failed');
          localStorage.setItem('eventsphere_token', json.token);
          localStorage.setItem('eventsphere_user',  JSON.stringify(json.user));
          result = json;
        } else {
          result = await apiRegister(name, email, password, role);
        }
      } else {
        result = await apiLogin(email, password, role);
      }
      onLogin(result.user);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  // ── Forgot password ─────────────────────────────────────────────────────────
  const handleForgot = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!fpEmail) { setError('Please enter your email.'); return; }
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/auth/forgot-password`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: fpEmail }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      if (json.resetToken) { setResetToken(json.resetToken); setResetInput(json.resetToken); setSuccess('Reset token generated! Set your new password below.'); setScreen('reset'); }
      else setSuccess(json.message);
    } catch (err) { setError(err.message || 'Could not generate reset token.'); }
    finally { setLoading(false); }
  };

  // ── Reset password ──────────────────────────────────────────────────────────
  const handleReset = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!resetInput)        { setError('Reset token is required.'); return; }
    if (!newPw || newPw.length < 4) { setError('Password must be at least 4 characters.'); return; }
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/auth/reset-password/${resetInput.trim()}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ newPassword: newPw }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setSuccess('Password reset successfully! Logging you in…');
      setTimeout(() => { if (window.location.pathname.startsWith('/reset-password/')) window.history.replaceState({}, document.title, '/'); onLogin(json.user); }, 1400);
    } catch (err) { setError(err.message || 'Reset failed.'); }
    finally { setLoading(false); }
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: '100vh', background: '#06060d',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, position: 'relative', overflow: 'hidden',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', width: 480, height: 480, borderRadius: '50%', background: meta.glow, top: -150, right: -100, filter: 'blur(100px)', animation: 'float 7s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 340, height: 340, borderRadius: '50%', background: 'rgba(109,40,217,0.06)', bottom: -100, left: -80, filter: 'blur(80px)', animation: 'float 9s ease-in-out infinite .5s', pointerEvents: 'none' }} />

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 460,
        background: '#101020', borderRadius: 22,
        border: `1px solid ${accentColor}28`,
        boxShadow: `0 0 70px ${meta.glow}, 0 28px 90px rgba(0,0,0,0.6)`,
        padding: '36px 36px 30px',
        position: 'relative', zIndex: 1,
        animation: 'fadeup .35s ease',
      }}>

        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: accentColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Globe size={18} color="#fff" strokeWidth={2} />
            </div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 21, color: '#fff' }}>EventSphere</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(195,195,225,0.45)' }}>
            {screen === 'login'  ? 'Sign in to your portal' :
             screen === 'forgot' ? 'Reset your password'    : 'Set a new password'}
          </div>
        </div>

        {/* ══ LOGIN SCREEN ══ */}
        {screen === 'login' && (
          <>
            {/* Role selector */}
            <div style={{ marginBottom: 20 }}>
              <div className="text-label" style={{ marginBottom: 8 }}>Sign in as</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {Object.entries(ROLE_META).map(([key, m]) => {
                  const RoleIcon = m.Icon;
                  const isActive = role === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleRoleSwitch(key)}
                      className="role-btn"
                      style={{
                        background: isActive ? `${m.color}14` : '#181830',
                        borderColor: isActive ? m.color : 'rgba(255,255,255,0.07)',
                      }}
                    >
                      <RoleIcon size={20} color={isActive ? m.color2 : 'rgba(195,195,225,0.4)'} strokeWidth={1.75} />
                      <span style={{ fontSize: 11, fontWeight: isActive ? 700 : 500, color: isActive ? m.color2 : 'rgba(195,195,225,0.45)' }}>
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {/* Role hint */}
              <div style={{
                marginTop: 10, padding: '8px 12px',
                background: `${accentColor}07`, border: `1px solid ${accentColor}18`,
                borderRadius: 8, fontSize: 11, color: 'rgba(195,195,225,0.45)', lineHeight: 1.55,
              }}>
                {meta.hint}
              </div>
            </div>

            {/* Login / Register tabs */}
            {meta.canRegister && (
              <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#181830', borderRadius: 11, padding: 3 }}>
                {['login', 'register'].map(m => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setError(''); }}
                    style={{
                      flex: 1, padding: '8px 0', borderRadius: 9, border: 'none',
                      cursor: 'pointer', fontSize: 12, fontWeight: 700,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      background: mode === m ? accentColor : 'transparent',
                      color: mode === m ? '#fff' : 'rgba(195,195,225,0.45)',
                      transition: 'all .2s',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}
                  >
                    {m === 'login'
                      ? <><KeyRound size={12} strokeWidth={2} /> Sign In</>
                      : <><Sparkles size={12} strokeWidth={2} /> Register</>
                    }
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              
              {/* 🚀 THE DEMO CREDENTIALS BANNER 🚀 */}
              {mode === 'login' && (
                <div style={{
                  marginBottom: 16, padding: '10px 14px', background: `${accentColor}12`,
                  border: `1px dashed ${accentColor}40`, borderRadius: 10,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: accentColor, marginBottom: 4 }}>Demo {meta.label} Account</div>
                    <div style={{ fontSize: 12, color: '#fff', fontFamily: "monospace" }}>{meta.demoEmail}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setEmail(meta.demoEmail); setPassword(meta.demoPass); setError(''); }}
                    style={{ 
                      background: accentColor, color: '#fff', border: 'none', 
                      padding: '6px 12px', borderRadius: 6, fontSize: 11, fontWeight: 700, 
                      cursor: 'pointer', transition: 'opacity 0.2s' 
                    }}
                    onMouseOver={(e) => e.target.style.opacity = '0.8'}
                    onMouseOut={(e) => e.target.style.opacity = '1'}
                  >
                    Auto-fill
                  </button>
                </div>
              )}

              {mode === 'register' && (
                <Field label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
              )}

              {/* Exhibitor logo upload */}
              {mode === 'register' && role === 'exhibitor' && (
                <div className="form-row">
                  <label className="field-label">
                    Company Logo <span style={{ color: accentColor }}>*</span>
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {logoPreview && (
                      <img src={logoPreview} alt="Logo preview" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: `1px solid ${accentColor}40` }} />
                    )}
                    <label style={{
                      padding: '9px 16px', borderRadius: 9, cursor: 'pointer',
                      background: '#181830', border: `1px solid ${logoFile ? accentColor : 'rgba(255,255,255,0.07)'}`,
                      color: '#eeeef8', fontSize: 12, transition: 'border-color .2s',
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                    }}>
                      <Upload size={13} strokeWidth={2} />
                      {logoFile ? logoFile.name : 'Upload Company Logo'}
                      <input type="file" accept="image/*" style={{ display: 'none' }}
                        onChange={e => { const f = e.target.files[0]; setLogoFile(f || null); setLogoPreview(f ? URL.createObjectURL(f) : ''); }}
                      />
                    </label>
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(195,195,225,0.35)', marginTop: 5 }}>PNG, JPG, or WEBP — appears on your public exhibitor profile.</div>
                </div>
              )}

              <Field label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={`${meta.label.toLowerCase()}@example.com`} />
              <Field
                label="Password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                suffix={
                  <button type="button" onClick={() => setShowPw(p => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(195,195,225,0.45)', display: 'flex', padding: 2 }}>
                    {showPw ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                  </button>
                }
              />

              {/* Forgot link */}
              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginTop: -6, marginBottom: 14 }}>
                  <button type="button" onClick={() => { setScreen('forgot'); setFpEmail(email); setError(''); setSuccess(''); }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: accentColor, fontSize: 11, fontWeight: 600, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Forgot password?
                  </button>
                </div>
              )}

              <Alert msg={error} />

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-md"
                style={{ width: '100%', justifyContent: 'center', gap: 8, marginBottom: 14, background: loading ? `${accentColor}60` : accentColor }}
              >
                {loading ? (
                  <span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,0.35)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                ) : mode === 'register' ? (
                  <Sparkles size={14} strokeWidth={2} />
                ) : (
                  <LogIn size={14} strokeWidth={2} />
                )}
                {loading ? 'Please wait…' : mode === 'register' ? `Create ${meta.label} Account` : `Sign In as ${meta.label}`}
              </button>
            </form>

            {/* Guest link */}
            <div style={{ textAlign: 'center' }}>
              <button onClick={() => onLogin(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(195,195,225,0.38)', fontSize: 11, textDecoration: 'underline', fontFamily: "'Plus Jakarta Sans', sans-serif' " }}>
                Continue as Guest (Attendee view)
              </button>
            </div>

            {/* Admin notice */}
            {role === 'admin' && (
              <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(109,40,217,0.08)', border: '1px solid rgba(109,40,217,0.2)', borderRadius: 9, fontSize: 11, color: 'rgba(139,92,246,0.8)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <ShieldCheck size={13} strokeWidth={2} />
                Admin accounts are managed directly in the database
              </div>
            )}
          </>
        )}

        {/* ══ FORGOT PASSWORD SCREEN ══ */}
        {screen === 'forgot' && (
          <>
            <div className="alert alert--info" style={{ lineHeight: 1.6, marginBottom: 20 }}>
              Enter your email and we'll generate a reset token for you.
            </div>
            <form onSubmit={handleForgot}>
              <Field label="Your Email Address" type="email" value={fpEmail} onChange={e => setFpEmail(e.target.value)} placeholder="your@email.com" />
              <Alert msg={error} />
              <Alert msg={success} type="success" />
              <button type="submit" disabled={loading} className="btn btn-primary btn-md"
                style={{ width: '100%', justifyContent: 'center', gap: 8, marginBottom: 14, background: '#F59E0B', color: '#000' }}>
                {loading
                  ? <span style={{ width: 13, height: 13, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                  : <KeyRound size={14} strokeWidth={2} />
                }
                {loading ? 'Generating…' : 'Generate Reset Token'}
              </button>
            </form>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => { setScreen('reset'); setError(''); setSuccess(''); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F59E0B', fontSize: 11, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                I already have a token →
              </button>
              <button onClick={() => { setScreen('login'); setError(''); setSuccess(''); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(195,195,225,0.38)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <ArrowLeft size={11} strokeWidth={2} /> Back to Login
              </button>
            </div>
          </>
        )}

        {/* ══ RESET PASSWORD SCREEN ══ */}
        {screen === 'reset' && (
          <>
            {resetToken && (
              <div className="alert alert--success" style={{ marginBottom: 18 }}>
                <CheckCircle2 size={14} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>Secure Reset Link Verified</div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>You can now safely choose a new password.</div>
                </div>
              </div>
            )}
            <form onSubmit={handleReset}>
              <Field label="Reset Token" value={resetInput} onChange={e => setResetInput(e.target.value)} placeholder="Paste reset token here" />
              <Field
                label="New Password"
                type={newPwShow ? 'text' : 'password'}
                value={newPw}
                onChange={e => setNewPw(e.target.value)}
                placeholder="Min 4 characters"
                suffix={
                  <button type="button" onClick={() => setNewPwShow(p => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(195,195,225,0.45)', display: 'flex', padding: 2 }}>
                    {newPwShow ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                  </button>
                }
              />
              <Alert msg={error} />
              <Alert msg={success} type="success" />
              <button type="submit" disabled={loading} className="btn btn-primary btn-md"
                style={{ width: '100%', justifyContent: 'center', gap: 8, marginBottom: 14, background: '#10B981' }}>
                {loading
                  ? <span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                  : <KeyRound size={14} strokeWidth={2} />
                }
                {loading ? 'Resetting…' : 'Reset Password & Login'}
              </button>
            </form>
            <div style={{ textAlign: 'center' }}>
              <button onClick={() => { setScreen('forgot'); setError(''); setSuccess(''); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(195,195,225,0.38)', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <ArrowLeft size={11} strokeWidth={2} /> Request a new token
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}