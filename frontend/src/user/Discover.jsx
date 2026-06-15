import React from 'react';
import { G } from '@utils/theme.js';
import Btn from '@components/Btn.jsx';
import {
  CalendarDays, MapPin, Store, Users,
  Map, ArrowRight, CheckCircle2, Clock,
} from 'lucide-react';

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS = {
  upcoming:  { dot: G.accent,    label: 'Upcoming',  bgClass: 'badge-upcoming'  },
  completed: { dot: '#10B981',   label: 'Completed', bgClass: 'badge-approved'  },
  ongoing:   { dot: '#06B6D4',   label: 'Ongoing',   bgClass: 'badge-ongoing'   },
};

// ── Expo Card ─────────────────────────────────────────────────────────────────
function ExpoCard({ expo, onRegister, onSessions, onFloorplan }) {
  const s = STATUS[expo.status] || STATUS.upcoming;
  const isUpcoming = expo.status === 'upcoming';

  return (
    <div className="expo-card">
      {/* Image */}
      <div style={{ height: 200, position: 'relative', overflow: 'hidden', background: '#0e0e1e' }}>
        {expo.img ? (
          <img
            src={expo.img}
            alt={expo.title}
            className="expo-card__img"
            onError={e => { e.target.style.display = 'none'; }}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `linear-gradient(135deg, ${G.accent}18, ${G.accent}05)`,
          }}>
            <Store size={52} color={G.accent} strokeWidth={1} style={{ opacity: 0.22 }} />
          </div>
        )}
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(6,6,13,0.92) 100%)' }} />
        {/* Status badge */}
        <div style={{
          position: 'absolute', top: 12, left: 14,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 11px', borderRadius: 50,
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
          background: 'rgba(6,6,13,0.72)', backdropFilter: 'blur(8px)',
          border: `1px solid ${s.dot}35`, color: s.dot,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot, display: 'inline-block' }} />
          {s.label}
        </div>
        {/* Theme tag */}
        {expo.theme && (
          <div style={{
            position: 'absolute', top: 12, right: 14,
            padding: '4px 10px', borderRadius: 50,
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
            fontSize: 9, color: 'rgba(255,255,255,0.7)', fontWeight: 600,
          }}>
            {expo.theme}
          </div>
        )}
        {/* Title overlay */}
        <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: '#fff', lineHeight: 1.25, textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>
            {expo.title}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px 18px' }}>
        {/* Meta row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px', marginBottom: 14 }}>
          {[
            { Icon: CalendarDays, text: expo.date || 'TBA' },
            { Icon: MapPin,       text: expo.loc  || 'TBA' },
            { Icon: Store,        text: `${expo.booths || 0} booths` },
            { Icon: Users,        text: `${expo.reg || 0} registered` },
          ].map(({ Icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: G.muted }}>
              <Icon size={12} strokeWidth={2} style={{ flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          {isUpcoming && (
            <Btn size="sm" onClick={onRegister} style={{ flex: 1, justifyContent: 'center' }}>
              Register
            </Btn>
          )}
          <Btn size="sm" variant="secondary" onClick={onSessions} style={{ flex: 1, justifyContent: 'center' }}>
            Sessions
          </Btn>
          <Btn size="sm" variant="secondary" onClick={onFloorplan} style={{ padding: '7px 10px' }}>
            <Map size={13} strokeWidth={2} />
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ── Main Discover ─────────────────────────────────────────────────────────────
export default function Discover({ setTab, expos = [], sessions = [], exhibitors = [], stats = {} }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const upcomingExposCount = expos.filter(e => {
    const d = e.date ? new Date(e.date) : null;
    return e.status === 'upcoming' || (d && d >= today);
  }).length;

  const totalSessionReg  = sessions.reduce((acc, s) => acc + (s.reg || s.registered || 0), 0);
  const exhibitorsCount  = stats.exhibitorCount > 0 ? stats.exhibitorCount : exhibitors.length;
  const sessionsCount    = sessions.length;

  const STATS = [
    { n: upcomingExposCount, l: 'Upcoming Expos' },
    { n: totalSessionReg,    l: 'Seats Registered' },
    { n: exhibitorsCount,    l: 'Exhibitors' },
    { n: sessionsCount,      l: 'Total Sessions' },
  ];

  return (
    <div className="view">

      {/* ── HERO ── */}
      <div style={{ position: 'relative', minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80"
          alt="EventSphere"
          onError={e => { e.target.style.display = 'none'; }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
        {/* Gradients */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,6,13,.15) 0%, rgba(6,6,13,.55) 45%, rgba(6,6,13,.97) 90%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(6,6,13,.45) 0%, transparent 65%)' }} />
        {/* Ambient orbs */}
        <div style={{ position: 'absolute', width: 480, height: 480, borderRadius: '50%', background: G.glow, top: -120, right: -80, filter: 'blur(90px)', animation: 'float 7s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(109,40,217,0.07)', bottom: 80, left: -40, filter: 'blur(80px)', animation: 'float 9s ease-in-out infinite .5s', pointerEvents: 'none' }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '40px 36px 56px', width: '100%' }}>
          {/* Live pill */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: `${G.accent}12`, border: `1px solid ${G.accent}28`,
            borderRadius: 50, padding: '5px 14px',
            fontSize: 10, fontWeight: 700, color: G.accent,
            letterSpacing: '0.09em', textTransform: 'uppercase', marginBottom: 20,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: G.accent, animation: 'pulse 2s infinite', display: 'inline-block' }} />
            Live Events — 2026
          </div>

          {/* Headline */}
          <h1 className="text-hero" style={{ marginBottom: 18, color: '#fff' }}>
            Discover the<br />
            <span style={{ color: G.accent }}>Future</span> of<br />
            Innovation
          </h1>

          <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: 'rgba(255,255,255,0.48)', maxWidth: 520, lineHeight: 1.7, marginBottom: 32 }}>
            Explore world-class expos, connect with industry leaders, and register for sessions that shape tomorrow.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 44 }}>
            <Btn size="lg" onClick={() => setTab('schedule')} style={{ gap: 8 }}>
              <CalendarDays size={15} strokeWidth={2} /> Browse Sessions
            </Btn>
            <Btn size="lg" variant="secondary" onClick={() => setTab('exhibitors')} style={{ gap: 8 }}>
              <Users size={15} strokeWidth={2} /> Find Exhibitors
            </Btn>
          </div>

          {/* Stats row */}
          <div style={{
            display: 'flex', gap: 0,
            paddingTop: 28,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            flexWrap: 'wrap',
          }}>
            {STATS.map(({ n, l }, i) => (
              <div key={l} style={{
                paddingLeft: i > 0 ? 32 : 0,
                paddingRight: 32,
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 34, fontWeight: 800, color: '#fff',
                  lineHeight: 1, letterSpacing: '-0.03em',
                }}>
                  {n}<span style={{ fontSize: 20, color: G.accent }}>+</span>
                </div>
                <div style={{
                  fontSize: 10, color: 'rgba(200,200,230,0.38)',
                  textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4,
                }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── EXPOS SECTION ── */}
      <div style={{ padding: '48px 36px 64px' }}>
        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="text-label" style={{ color: G.accent, marginBottom: 8 }}>All Events</div>
            <h2 className="text-h2" style={{ color: G.text, marginBottom: 8 }}>
              Featured <span style={{ color: G.accent }}>Expos</span>
            </h2>
            <p style={{ fontSize: 13, color: G.muted, lineHeight: 1.65, maxWidth: 480 }}>
              World-class exhibitions — register for sessions, explore exhibitors, and navigate floor plans.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="badge badge-default" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Clock size={11} strokeWidth={2} />
              {expos.filter(e => e.status === 'upcoming').length} Upcoming
            </span>
            <span className="badge badge-approved" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={11} strokeWidth={2} />
              {expos.filter(e => e.status === 'completed').length} Completed
            </span>
          </div>
        </div>

        {/* Expo grid */}
        {expos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: G.muted }}>
            <Store size={48} strokeWidth={1} style={{ opacity: 0.25, marginBottom: 14 }} />
            <div style={{ fontSize: 14 }}>No expos found.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {expos.map(expo => (
              <ExpoCard
                key={expo.id}
                expo={expo}
                onRegister={() => setTab('schedule')}
                onSessions={() => setTab('schedule')}
                onFloorplan={() => setTab('floorplan')}
              />
            ))}
          </div>
        )}

        {/* ── ABOUT SECTION ── */}
        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="text-label" style={{ color: G.accent, marginBottom: 12 }}>About EventSphere</div>
            <h2 className="text-h2" style={{ color: G.text, marginBottom: 18 }}>
              Pakistan's Premier <span style={{ color: G.accent }}>Expo Platform</span>
            </h2>
            <p style={{ fontSize: 14, color: G.muted, lineHeight: 1.8, marginBottom: 24 }}>
              EventSphere connects thousands of innovators, businesses, and thought leaders at world-class expo events across Pakistan. From cutting-edge tech showcases to industry exhibitions, we power the experiences that shape tomorrow.
            </p>
            <Btn size="md" onClick={() => setTab('exhibitors')} style={{ gap: 8 }}>
              Explore Exhibitors <ArrowRight size={14} strokeWidth={2} />
            </Btn>
          </div>
          <div style={{ position: 'relative' }}>
            {/* Decorative accent border */}
            <div style={{
              position: 'absolute', top: -10, right: -10,
              width: '100%', height: '100%',
              borderRadius: 18, border: `1px solid ${G.accent}25`,
              pointerEvents: 'none',
            }} />
            <img
              src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=700&q=80"
              alt="EventSphere Exhibition"
              style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 16, border: `1px solid ${G.border}`, display: 'block' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}