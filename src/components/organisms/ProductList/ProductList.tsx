import type { RenovationProject, ProjectStatus } from '../../../types/product';
import { Icon } from '../../atoms/Icon/Icon';

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; color: string; bg: string; border: string; icon: 'check' | 'clock' | 'warning' | 'close' }
> = {
  complete:    { label: 'Abgeschlossen', color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.3)', icon: 'check' },
  'in-progress': { label: 'In Bearbeitung', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.3)', icon: 'clock' },
  draft:       { label: 'Entwurf',         color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.3)', icon: 'warning' },
  archived:    { label: 'Archiviert',      color: '#6b7280', bg: 'rgba(107,114,128,0.1)', border: 'rgba(107,114,128,0.3)', icon: 'close' },
};

const ENERGY_COLOR: Record<string, string> = {
  'A+': '#059669', A: '#10b981', B: '#34d399', C: '#fbbf24',
  D: '#f97316', E: '#ef4444', F: '#dc2626', G: '#b91c1c', H: '#7f1d1d',
};

function formatCost(n: number) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

interface ProductListProps {
  projects: RenovationProject[];
  onSelect: (project: RenovationProject) => void;
}

export function ProductList({ projects, onSelect }: ProductListProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: 'var(--ui-input-bg)', color: 'var(--ui-text-3)' }}
        >
          <Icon name="search" size={24} />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold" style={{ color: 'var(--ui-text-2)' }}>
            Keine Projekte gefunden
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--ui-text-3)' }}>
            Suchbegriff anpassen oder Suche zurücksetzen.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {projects.map((project) => {
        const status = STATUS_CONFIG[project.status];
        const energyColor = ENERGY_COLOR[project.energyClass] ?? '#6b7280';

        return (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(project)}
            className="text-left rounded-2xl border p-5 flex flex-col gap-3 transition-all duration-150 group cursor-pointer"
            style={{
              background: 'var(--ui-surface)',
              borderColor: 'var(--ui-border)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(124,58,237,0.4)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 32px rgba(124,58,237,0.12)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--ui-border)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '';
            }}
          >
            {/* Top row: ref + status */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono" style={{ color: 'var(--ui-text-3)' }}>
                {project.referenceNumber}
              </span>
              <span
                className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                style={{ color: status.color, background: status.bg, borderColor: status.border }}
              >
                <Icon name={status.icon} size={10} />
                {status.label}
              </span>
            </div>

            {/* Address */}
            <div>
              <p className="font-semibold text-sm leading-tight" style={{ color: 'var(--ui-text-1)' }}>
                {project.address}
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--ui-text-2)' }}>
                {project.postalCode} {project.city}
              </p>
            </div>

            {/* Owner */}
            <div className="flex items-center gap-1.5" style={{ color: 'var(--ui-text-2)' }}>
              <Icon name="user" size={12} />
              <span className="text-xs truncate">{project.owner}</span>
            </div>

            {/* Stats row */}
            <div
              className="flex items-center gap-3 pt-3 border-t text-xs"
              style={{ borderColor: 'var(--ui-border)', color: 'var(--ui-text-3)' }}
            >
              <span>{project.yearBuilt}</span>
              <span>·</span>
              <span>{project.area} m²</span>
              <span>·</span>
              <span className="font-bold" style={{ color: energyColor }}>
                Kl. {project.energyClass}
              </span>
              <span className="ml-auto font-semibold" style={{ color: 'var(--ui-text-2)' }}>
                {formatCost(project.estimatedCost)}
              </span>
            </div>

            {/* Footer: consultant + date */}
            <div
              className="flex items-center justify-between text-[10px]"
              style={{ color: 'var(--ui-text-3)' }}
            >
              <span>{project.consultantName}</span>
              <span>{formatDate(project.createdAt)}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
