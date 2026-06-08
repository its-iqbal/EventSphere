import React from 'react';

// ── SVG Social Icons ─────────────────────────────────────────────────────────
const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const IconLinkedIn = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const IconFacebook = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const IconYoutube = () => (
  <svg width="15" height="11" viewBox="0 0 24 17" fill="currentColor">
    <path d="M23.495 2.205a3.02 3.02 0 00-2.127-2.138C19.332 0 12 0 12 0S4.668 0 2.632.067a3.02 3.02 0 00-2.127 2.138C0 4.241 0 8.5 0 8.5s0 4.259.505 6.295A3.02 3.02 0 002.632 16.933C4.668 17 12 17 12 17s7.332 0 9.368-.067a3.02 3.02 0 002.127-2.138C24 12.759 24 8.5 24 8.5s0-4.259-.505-6.295zM9.545 12.091V4.909L15.818 8.5l-6.273 3.591z"/>
  </svg>
);

const SOCIALS = [
  { icon: <IconX />,        label: 'Twitter/X',  href: 'https://twitter.com' },
  { icon: <IconLinkedIn />, label: 'LinkedIn',   href: 'https://linkedin.com' },
  { icon: <IconFacebook />, label: 'Facebook',   href: 'https://facebook.com' },
  { icon: <IconYoutube />,  label: 'YouTube',    href: 'https://youtube.com' },
];

const FOOTER_LINKS = {
  Platform: [
    { label: 'Browse Expos',    href: '#' },
    { label: 'Session Schedule', href: '#' },
    { label: 'Find Exhibitors', href: '#' },
    { label: 'Floor Plans',     href: '#' },
  ],
  Company: [
    { label: 'About EventSphere', href: '#' },
    { label: 'Contact Us',        href: '#' },
    { label: 'Privacy Policy',    href: '#' },
    { label: 'Terms of Use',      href: '#' },
  ],
};

// ── Globe SVG logo mark ───────────────────────────────────────────────────────
const GlobeMark = ({ accent }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);

export default function Footer({ theme, portalName = 'Attendee' }) {
  const G = theme;
  const linkStyle = {
    fontSize: 12,
    color: 'rgba(195,195,225,0.38)',
    textDecoration: 'none',
    lineHeight: 1,
    transition: 'color 0.18s ease',
    display: 'block',
    marginBottom: 10,
  };

  return (
    <footer style={{
      borderTop: `1px solid ${G.border}`,
      background: 'rgba(6,6,13,0.75)',
      padding: '44px 32px 24px',
      color: G.muted,
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      marginTop: 'auto',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Main row: brand + nav columns + socials */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr',
          gap: '40px 32px',
          marginBottom: 36,
          flexWrap: 'wrap',
        }}>

          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: G.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <GlobeMark accent={G.accent} />
              </div>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: '#fff', lineHeight: 1 }}>EventSphere</div>
                <div style={{ fontSize: 10, letterSpacing: 0.4, color: G.muted, marginTop: 2 }}>
                  Next-Gen Exhibition · <span style={{ color: G.accent }}>{portalName}</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, lineHeight: 1.75, color: 'rgba(195,195,225,0.38)', maxWidth: 240 }}>
              Connecting innovators, businesses, and thought leaders at world-class expo events across Pakistan.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="social-link"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <div style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.1em', color: G.muted,
                marginBottom: 16,
              }}>
                {section}
              </div>
              {links.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(195,195,225,0.38)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: 20,
          fontSize: 11,
          gap: 12,
        }}>
          <div style={{ color: 'rgba(195,195,225,0.35)' }}>
            © {new Date().getFullYear()} EventSphere Inc. All rights reserved.
          </div>
          <div style={{ color: 'rgba(195,195,225,0.25)', fontSize: 10 }}>
            Designed & built with care for the future of events
          </div>
        </div>
      </div>
    </footer>
  );
}
