import { type ReactNode } from 'react';

interface MenuItemProps {
  value: string;
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export function MenuItem({ children, selected = false, onClick }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-full text-left px-3 py-2 text-xs rounded-lg transition-all duration-100',
        selected ? 'bg-violet-600/20 text-violet-300' : '',
      ].join(' ')}
      style={selected ? undefined : { color: 'var(--ui-text-2)' }}
      onMouseEnter={!selected ? (e) => {
        (e.currentTarget as HTMLButtonElement).style.background = 'var(--ui-hover)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--ui-text-1)';
      } : undefined}
      onMouseLeave={!selected ? (e) => {
        (e.currentTarget as HTMLButtonElement).style.background = '';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--ui-text-2)';
      } : undefined}
    >
      {children}
    </button>
  );
}
