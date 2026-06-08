import { G, Btn } from './shared.jsx';
import {
  LayoutDashboard, Search, FileText,
  Store, MessageSquare, UserCircle, LogOut, Globe,
} from 'lucide-react';

const NAV = [
  { id: 'dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'explore',     icon: Search,          label: 'Explore Expos' },
  { id: 'application', icon: FileText,        label: 'My Application' },
  { id: 'booth',       icon: Store,           label: 'Booth Manager' },
  { id: 'messages',    icon: MessageSquare,   label: 'Messages' },
  { id: 'profile',     icon: UserCircle,      label: 'My Profile' },
];

export default function Sidebar({ active, setActive, user, unread, onLogout }) {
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
        <div className="sidebar-brand-sub">Exhibitor Portal</div>
      </div>

      {/* Nav */}
      <div className="sidebar-nav">
        {NAV.map(item => {
          const Icon = item.icon;
          const badge = item.id === 'messages' ? unread : 0;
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
          {user?.exhibitorProfile?.logo ? (
            <img
              src={user.exhibitorProfile.logo}
              alt="Logo"
              style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
            />
          ) : (
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: `${G.accent}22`,
              border: `1.5px solid ${G.accent}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, color: G.accent, fontWeight: 800, flexShrink: 0,
            }}>
              {(user?.name || 'E')[0].toUpperCase()}
            </div>
          )}
          <div>
            <div style={{ color: G.text, fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{user?.name}</div>
            <div style={{ color: G.muted, fontSize: 10, marginTop: 1 }}>Exhibitor</div>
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
