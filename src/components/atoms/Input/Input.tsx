import { type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={[
        'w-full text-xs rounded-lg px-3 py-2',
        'bg-[var(--ui-input-bg)] border border-[var(--ui-input-border)]',
        'text-[var(--ui-text-1)] placeholder:text-[var(--ui-text-3)]',
        'outline-none focus:ring-1 focus:ring-violet-500/70 focus:border-violet-500/70',
        'transition-colors duration-150',
        className,
      ].join(' ')}
      {...props}
    />
  );
}
