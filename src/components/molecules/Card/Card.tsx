import type { DocumentSectionItem } from '../../../types';

const statusConfig: Record<
  NonNullable<DocumentSectionItem['status']>,
  { bar: string; badge: string; dot: string; label: string }
> = {
  pending: {
    bar: 'bg-amber-400',
    badge: 'bg-amber-50 text-amber-600 border-amber-200',
    dot: 'bg-amber-400',
    label: 'Pending',
  },
  approved: {
    bar: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
    label: 'Approved',
  },
  warning: {
    bar: 'bg-rose-400',
    badge: 'bg-rose-50 text-rose-600 border-rose-200',
    dot: 'bg-rose-400',
    label: 'Warning',
  },
  complete: {
    bar: 'bg-violet-500',
    badge: 'bg-violet-50 text-violet-600 border-violet-200',
    dot: 'bg-violet-500',
    label: 'Complete',
  },
};

interface CardProps {
  item: DocumentSectionItem;
  className?: string;
}

export function Card({ item, className = '' }: CardProps) {
  const cfg = item.status ? statusConfig[item.status] : null;

  return (
    <div
      className={[
        'relative flex items-start justify-between',
        'pl-5 pr-4 py-3.5 mb-2',
        'rounded-xl border border-gray-100/80 bg-gray-50/50',
        'hover:bg-white hover:shadow-sm hover:border-gray-200',
        'transition-all duration-150',
        className,
      ].join(' ')}
    >
      {/* Left status stripe */}
      {cfg && (
        <span
          className={[
            'absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full',
            cfg.bar,
          ].join(' ')}
        />
      )}

      {/* Label + description */}
      <div className="flex flex-col gap-0.5 min-w-0 pr-3 flex-1">
        <span className="font-semibold text-gray-800 text-sm leading-snug">
          {item.label}
        </span>
        {item.description && (
          <span className="text-gray-400 text-xs leading-relaxed mt-0.5">
            {item.description}
          </span>
        )}
      </div>

      {/* Value + status badge */}
      <div className="flex items-center gap-2.5 shrink-0">
        {item.value && (
          <span className="font-bold text-gray-700 text-sm tabular-nums whitespace-nowrap">
            {item.value}
          </span>
        )}
        {cfg && (
          <span
            className={[
              'inline-flex items-center gap-1.5',
              'text-[10px] font-bold tracking-wide uppercase',
              'px-2 py-0.5 rounded-md border whitespace-nowrap',
              cfg.badge,
            ].join(' ')}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
        )}
      </div>
    </div>
  );
}
