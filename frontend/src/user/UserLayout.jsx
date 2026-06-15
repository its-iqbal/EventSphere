import React, { useState, useEffect, useCallback } from 'react';
import { G, globalCss } from '@utils/theme.js';
import { EXPOS, SESSIONS, EXHIBITORS } from '@data/mockData.js';
import { fetchMyRegistrations } from '../api.js';

// Dynamic base URL: set VITE_API_URL on Vercel to your Render backend URL.
const API_BASE = import.meta.env.VITE_API_URL || '';
import {
  Globe, Map, Bookmark, Search,
  CalendarDays, MessageSquare, LogIn, LogOut, User,
} from 'lucide-react';

// Page components
import Discover   from './Discover.jsx';
import Schedule   from './Schedule.jsx';
import Bookmarks  from './Bookmarks.jsx';
import Exhibitors from './Exhibitors.jsx';
import FloorPlan  from './FloorPlan.jsx';
import Messages   from './Messages.jsx';
import Footer     from '../Components/Footer.jsx';

const NAV = [
  { id: 'discover',   label: 'Discover',   Icon: Globe },
  { id: 'schedule',   label: 'Schedule',   Icon: CalendarDays },
  { id: 'bookmarks',  label: 'Saved',      Icon: Bookmark },
  { id: 'exhibitors', label: 'Exhibitors', Icon: Search },
  { id: 'floorplan',  label: 'Floor Plan', Icon: Map },
  { id: 'messages',   label: 'Messages',   Icon: MessageSquare },
];

// ── Loading skeleton ──────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div style={{ padding: '32px' }}>
      {/* Hero skeleton */}
      <div className="skeleton" style={{ height: 480, borderRadius: 18, marginBottom: 32 }} />
      {/* Cards grid skeleton */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 22 }}>
        {[1, 2, 3].map(i => (
          <div key={i} className="skeleton-card">
            <div className="skeleton" style={{ height: 200 }} />
            <div style={{ padding: '16px 18px' }}>
              <div className="skeleton" style={{ height: 14, width: '70%', marginBottom: 10, borderRadius: 6 }} />
              <div className="skeleton" style={{ height: 11, width: '50%', marginBottom: 6, borderRadius: 6 }} />
              <div className="skeleton" style={{ height: 11, width: '60%', borderRadius: 6 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AttendeeLayout ────────────────────────────────────────────────────────────
export default function AttendeeLayout({ user = null, onLoginClick, onLogout }) {
  const [tab, setTab] = useState('discover');

  // Live data state — falls back to mock data if API is empty/fails
  const [exposData,      setExposData]      = useState(EXPOS);
  const [sessionsData,   setSessionsData]   = useState(SESSIONS);
  const [exhibitorsData, setExhibitorsData] = useState(EXHIBITORS);
  const [statsData,      setStatsData]      = useState({ exhibitorCount: 0, attendeeCount: 0, totalRegistered: 0 });
  const [loading,        setLoading]        = useState(true);

  const [bookmarks, setBk]   = useState(new Set());
  const [regs,      setRegs] = useState(new Set());

  const fetchLiveData = useCallback(async () => {
    try {
      const [exposRes, sessionsRes, appsRes, usersRes] = await Promise.all([
        fetch(`${API_BASE}/api/expos`).then(r => r.json()),
        fetch(`${API_BASE}/api/sessions`).then(r => r.json()),
        fetch(`${API_BASE}/api/applications?status=approved`).then(r => r.json()),
        fetch(`${API_BASE}/api/users`).then(r => r.json()).catch(() => []),
      ]);

      if (Array.isArray(usersRes) && usersRes.length > 0) {
        setStatsData({
          exhibitorCount:  usersRes.filter(u => u.role === 'exhibitor').length,
          attendeeCount:   usersRes.filter(u => u.role === 'attendee').length,
          totalRegistered: usersRes.length,
        });
      }

      if (Array.isArray(exposRes) && exposRes.length > 0) {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        setExposData(exposRes.map(e => {
          const expoDate = e.date ? new Date(e.date) : null;
          let status = e.status;
          if (expoDate && expoDate < today) status = 'completed';
          return { id: e._id, title: e.title, date: e.date, loc: e.location, booths: e.booths, reg: e.registered, status, img: e.img, theme: e.theme, desc: e.description };
        }));
      }

      if (Array.isArray(sessionsRes) && sessionsRes.length > 0) {
        const expoLookup = {};
        (Array.isArray(exposRes) ? exposRes : []).forEach(e => { if (e.title) expoLookup[e.title] = e; });
        setSessionsData(sessionsRes.map(s => {
          const [time, ampm] = (s.time || '').split(' ');
          const matchedExpo = s.expo ? expoLookup[s.expo] : null;
          return { id: s._id, title: s.title, speaker: s.speaker, spImg: s.spImg, time: time || s.time, ampm: ampm || '', hall: s.hall, reg: s.registered, cap: s.capacity, expo: s.expo || '', expoDate: matchedExpo?.date || null };
        }));
      }

      if (Array.isArray(appsRes) && appsRes.length > 0) {
        const seen = new Set();
        const unique = [];
        for (const ex of appsRes) {
          const key = (ex.company || ex.appliedBy?.name || 'unknown').toLowerCase().trim();
          if (seen.has(key)) continue;
          seen.add(key);
          unique.push(ex);
        }
        setExhibitorsData(unique.map(ex => ({
          id: ex._id,
          co: ex.company || ex.appliedBy?.name || 'Unknown Company',
          cat: ex.category || ex.appliedBy?.exhibitorProfile?.category || 'Uncategorized',
          booth: ex.booth,
          prods: ex.products || [],
          ic: '🏢',
          img: ex.appliedBy?.exhibitorProfile?.logo || ex.img || '',
        })));
      }

      if (user) {
        try {
          const myRegs = await fetchMyRegistrations();
          if (myRegs.sessionIds?.length > 0) setRegs(new Set(myRegs.sessionIds));
        } catch { /* not critical */ }
      }
    } catch (err) {
      console.warn('API unavailable — using mock data:', err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchLiveData(); }, [fetchLiveData]);

  const renderView = () => {
    if (loading) return <LoadingSkeleton />;
    switch (tab) {
      case 'discover':   return <Discover   setTab={setTab} expos={exposData} sessions={sessionsData} exhibitors={exhibitorsData} stats={statsData} />;
      case 'schedule':   return <Schedule   bookmarks={bookmarks} setBk={setBk} regs={regs} setRegs={setRegs} sessions={sessionsData} expos={exposData} user={user} onLoginClick={onLoginClick} />;
      case 'bookmarks':  return <Bookmarks  bookmarks={bookmarks} setBookmarks={setBk} regs={regs} setRegs={setRegs} sessions={sessionsData} />;
      case 'exhibitors': return <Exhibitors setTab={setTab} exhibitors={exhibitorsData} />;
      case 'floorplan':  return <FloorPlan  setTab={setTab} expos={exposData} />;
      case 'messages':   return <Messages   user={user} />;
      default:           return <Discover   setTab={setTab} expos={exposData} sessions={sessionsData} exhibitors={exhibitorsData} stats={statsData} />;
    }
  };

  return (
    <div style={{ background: G.bg, color: G.text, minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", display: 'flex', flexDirection: 'column' }}>

      {/* ── TOP NAVIGATION ── */}
      <nav className="top-nav">
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 24, flexShrink: 0 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: G.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Globe size={15} color="#fff" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, color: '#fff' }}>EventSphere</span>
          <span style={{ fontSize: 9, color: G.muted, textTransform: 'uppercase', letterSpacing: 1.2, marginLeft: 2 }}>Attendee</span>
        </div>

        {/* Nav tabs — underline indicator style */}
        <div style={{ display: 'flex', flex: 1, overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`top-nav__tab${tab === id ? ' top-nav__tab--active' : ''}`}
            >
              <Icon size={13} strokeWidth={tab === id ? 2.5 : 2} />
              {label}
            </button>
          ))}
        </div>

        {/* Auth section */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          {user ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: `${G.accent}20`,
                  border: `1.5px solid ${G.accent}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, color: G.accent, fontSize: 13,
                }}>
                  {(user.name || 'U')[0].toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: G.text, lineHeight: 1 }}>{user.name}</div>
                  <div style={{ fontSize: 9, color: G.muted, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 1 }}>Attendee</div>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="btn btn-ghost btn-sm"
                style={{ gap: 6, color: G.muted }}
              >
                <LogOut size={12} strokeWidth={2} />
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={onLoginClick}
              className="btn btn-primary btn-sm"
              style={{ gap: 7 }}
            >
              <LogIn size={13} strokeWidth={2} />
              Login
            </button>
          )}
        </div>
      </nav>

      {/* ── ACTIVE VIEW ── */}
      <div style={{ flex: 1 }}>
        {renderView()}
      </div>

      <Footer theme={G} portalName="Attendee" />
    </div>
  );
}