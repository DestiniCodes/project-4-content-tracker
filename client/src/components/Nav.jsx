import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { to: '/',         label: 'Dashboard' },
  { to: '/settings', label: 'Settings'  },
];

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'var(--surface)', borderBottom: '1px solid var(--border)',
      boxShadow: '0 2px 12px var(--shadow)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect width="28" height="28" rx="8" fill="var(--primary)"/>
            <rect x="7" y="8" width="14" height="2" rx="1" fill="white"/>
            <rect x="7" y="13" width="10" height="2" rx="1" fill="white" opacity="0.75"/>
            <rect x="7" y="18" width="12" height="2" rx="1" fill="white" opacity="0.5"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)' }}>
            Content Tracker
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '4px' }}>
          {LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{
                padding: '7px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: pathname === to ? 'var(--primary)' : 'var(--text-muted)',
                background: pathname === to ? 'var(--primary-dim)' : 'transparent',
                transition: 'all var(--transition)',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
