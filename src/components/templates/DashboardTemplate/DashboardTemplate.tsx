import { type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MenuItem } from '../../molecules/MenuItem/MenuItem';
import { Icon } from '../../atoms/Icon/Icon';
import { useAuth } from '../../../hooks/useAuth';
import { useTheme } from '../../../hooks';

interface DashboardTemplateProps {
  children: ReactNode;
}

const NAV = [
  { path: '/projects', label: 'Alle Projekte', icon: 'folder' as const, exact: true },
] as const;

export function DashboardTemplate({ children }: DashboardTemplateProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isProjectView = pathname.startsWith('/projects/');

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--page-bg)' }}>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside
        className="print-hidden fixed top-0 left-0 h-screen flex flex-col z-40 border-r"
        style={{
          width: '220px',
          background: 'var(--ui-surface)',
          borderColor: 'var(--ui-border)',
        }}
      >
        {/* Logo */}
        <div
          className="px-4 py-4 border-b shrink-0"
          style={{ borderColor: 'var(--ui-border)' }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0 select-none"
              style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
            >
              R
            </div>
            <div>
              <div className="text-xs font-bold leading-none" style={{ color: 'var(--ui-text-1)' }}>
                RenovAlte
              </div>
              <div className="text-[9px] mt-0.5" style={{ color: 'var(--ui-text-3)' }}>
                Renovation Manager
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
          <p
            className="text-[9px] font-bold tracking-[0.1em] uppercase mb-2 px-2"
            style={{ color: 'var(--ui-text-3)' }}
          >
            Navigation
          </p>

          {NAV.map((item) => {
            const active = item.exact
              ? pathname === item.path
              : pathname.startsWith(item.path);
            return (
              <MenuItem
                key={item.path}
                value={item.path}
                selected={active}
                onClick={() => navigate(item.path)}
              >
                <span className="flex items-center gap-2">
                  <Icon name={item.icon} size={13} />
                  {item.label}
                </span>
              </MenuItem>
            );
          })}

          {/* Current report — shown only when inside a project */}
          {isProjectView && (
            <MenuItem
              value={pathname}
              selected
              onClick={() => navigate('/projects')}
            >
              <span className="flex items-center gap-2">
                <Icon name="file" size={13} />
                <span className="truncate">Aktueller Bericht</span>
              </span>
            </MenuItem>
          )}
        </nav>

        {/* Bottom actions */}
        <div
          className="border-t px-3 py-3 flex flex-col gap-1 shrink-0"
          style={{ borderColor: 'var(--ui-border)' }}
        >
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs transition-colors duration-100"
            style={{ color: 'var(--ui-text-3)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--ui-hover)';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--ui-text-2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = '';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--ui-text-3)';
            }}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size={13} />
            {isDark ? 'Helles Design' : 'Dunkles Design'}
          </button>

          {/* User info */}
          {user && (
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Icon name="user" size={13} />
              <span
                className="text-xs truncate"
                style={{ color: 'var(--ui-text-2)' }}
              >
                {user.name}
              </span>
            </div>
          )}

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs transition-colors duration-100"
            style={{ color: 'var(--ui-text-3)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.08)';
              (e.currentTarget as HTMLButtonElement).style.color = '#f87171';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = '';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--ui-text-3)';
            }}
          >
            <Icon name="logout" size={13} />
            Abmelden
          </button>
        </div>
      </aside>

      {/* ── Main content ─────────────────────────────────────────── */}
      <main
        className="dashboard-main flex-1 overflow-y-auto"
        style={{ marginLeft: '220px', minHeight: '100vh' }}
      >
        {children}
      </main>
    </div>
  );
}
