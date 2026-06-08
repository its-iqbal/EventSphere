import { G, Btn } from './shared.jsx';
import {
  BarChart2, CalendarDays, ClipboardList, Mic2,
  Map, MessageSquare, LogOut, Globe,
} from 'lucide-react';

const NAV = [
  { id: 'analytics',    icon: BarChart2,     label: 'Analytics' },
  { id: 'expos',        icon: CalendarDays,  label: 'Expo Management' },
  { id: 'applications', icon: ClipboardList, label: 'Applications' },
  { id: 'sessions',     icon: Mic2,          label: 'Sessions' },
  { id: 'floorplan',    icon: Map,           label: 'Floor Plan' },
  { id: 'messages',     icon: MessageSquare, label: 'Messages' },
];

export default function Sidebar({ active, setActive, user, onLogout, pendingCount }) {
  return (
    <div className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="sidebar-brand-logo">
            <Globe size={16} color="#fff" strokeWidth={2} />
          </div>
          <span className="sidebar-brand-name">EventSphere</span>
        </div>
        <div className="sidebar-brand-sub">Admin Panel</div>
      </div>

      {/* Nav */}
      <div className="sidebar-nav">
        {NAV.map(item => {
          const Icon = item.icon;
          const badge = item.id === 'applications' ? pendingCount : 0;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`nav-item${isActive ? ' nav-item--active' : ''}`}
            >
              <span className="nav-item__icon">
                <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {badge > 0 && <span className="nav-badge">{badge}</span>}
            </button>
          );
        })}
      </div>

      {/* User footer */}
      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: `${G.accent}22`,
            border: `1.5px solid ${G.accent}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, color: G.accent, fontWeight: 800, flexShrink: 0,
          }}>
            {(user?.name || 'A')[0].toUpperCase()}
          </div>
          <div>
            <div style={{ color: G.text, fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>
              {user?.name || 'Admin'}
            </div>
            <div style={{ color: G.muted, fontSize: 10, marginTop: 1 }}>Administrator</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="btn btn-ghost btn-sm"
          style={{ width: '100%', justifyContent: 'center', gap: 7, color: G.muted }}
        >
          <LogOut size={13} strokeWidth={2} />
          Logout
        </button>
      </div>
    </div>
  );
}
