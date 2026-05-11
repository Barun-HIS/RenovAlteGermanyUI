import { type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface AuthTemplateProps {
  children: ReactNode;
}

const AUTH_TABS = [
  { path: '/login',    label: 'Anmelden' },
  { path: '/register', label: 'Registrieren' },
];

export function AuthTemplate({ children }: AuthTemplateProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
      style={{ background: 'var(--page-bg)' }}
    >
      {/* Brand mark */}
      <div className="flex items-center gap-3 mb-7">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm select-none shrink-0"
          style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
        >
          R
        </div>
        <div>
          <div className="font-bold text-sm leading-tight" style={{ color: 'var(--ui-text-1)' }}>
            RenovAlte
          </div>
          <div className="text-[10px] mt-px" style={{ color: 'var(--ui-text-3)' }}>
            Renovation Manager
          </div>
        </div>
      </div>

      <div className="w-full max-w-[400px]">
        {/* Login / Register tab switcher */}
        <div
          className="flex rounded-xl p-1 mb-5 border"
          style={{
            background: 'var(--ui-input-bg)',
            borderColor: 'var(--ui-border)',
          }}
        >
          {AUTH_TABS.map((tab) => {
            const active = pathname === tab.path;
            return (
              <button
                key={tab.path}
                type="button"
                onClick={() => navigate(tab.path)}
                className="flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-150"
                style={
                  active
                    ? {
                        background: 'var(--ui-surface)',
                        color: 'var(--ui-text-1)',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
                      }
                    : { background: 'transparent', color: 'var(--ui-text-3)' }
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Form card */}
        <div
          className="rounded-2xl border p-7"
          style={{
            background: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.22)',
          }}
        >
          {children}
        </div>
      </div>

      {/* Footer note */}
      <p className="mt-6 text-[10px] text-center max-w-xs" style={{ color: 'var(--ui-text-3)' }}>
        KI-gestützte Sanierungsberatung für Altbauten in Deutschland
      </p>
    </div>
  );
}
