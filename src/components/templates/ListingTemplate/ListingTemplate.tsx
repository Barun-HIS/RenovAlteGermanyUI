import { type ReactNode } from 'react';

interface ListingTemplateProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  search?: ReactNode;
  children: ReactNode;
}

export function ListingTemplate({
  title,
  subtitle,
  actions,
  search,
  children,
}: ListingTemplateProps) {
  return (
    <div className="px-5 sm:px-10 lg:px-[5cm] py-6 sm:py-10 lg:py-[5cm] min-h-full">

      {/* Page header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1
            className="text-xl font-bold leading-tight"
            style={{ color: 'var(--ui-text-1)', letterSpacing: '-0.02em' }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm mt-1" style={{ color: 'var(--ui-text-3)' }}>
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      {/* Search */}
      {search && <div className="mb-5">{search}</div>}

      {/* Content */}
      {children}
    </div>
  );
}
