import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'xs' | 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:   'bg-violet-600 hover:bg-violet-700 text-white border-transparent',
  secondary: 'bg-[var(--ui-hover)] hover:bg-[var(--ui-input-bg)] text-[var(--ui-text-1)] border-[var(--ui-border)]',
  ghost:     'bg-transparent hover:bg-[var(--ui-hover)] text-[var(--ui-text-2)] hover:text-[var(--ui-text-1)] border-transparent',
  danger:    'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/20',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'text-[10px] px-2 py-1 rounded-md',
  sm: 'text-xs px-2.5 py-1.5 rounded-lg',
  md: 'text-sm px-4 py-2 rounded-xl',
};

export function Button({
  variant = 'secondary',
  size = 'sm',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-1.5 font-semibold border',
        'transition-all duration-150',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
