import { type InputHTMLAttributes } from 'react';
import { Icon } from '../../atoms/Icon/Icon';

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
}

export function SearchBar({ className = '', onClear, value, ...props }: SearchBarProps) {
  return (
    <div className="relative">
      <div
        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: 'var(--ui-text-3)' }}
      >
        <Icon name="search" size={14} />
      </div>

      <input
        value={value}
        className={[
          'w-full pl-9 pr-8 py-2.5 text-sm rounded-xl border',
          'bg-[var(--ui-input-bg)] border-[var(--ui-input-border)]',
          'text-[var(--ui-text-1)] placeholder:text-[var(--ui-text-3)]',
          'outline-none focus:ring-1 focus:ring-violet-500/50 focus:border-violet-500/50',
          'transition-colors duration-150',
          className,
        ].join(' ')}
        {...props}
      />

      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
          style={{ color: 'var(--ui-text-3)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ui-text-1)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ui-text-3)')}
          aria-label="Clear search"
        >
          <Icon name="close" size={12} />
        </button>
      )}
    </div>
  );
}
