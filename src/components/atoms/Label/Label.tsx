import { type LabelHTMLAttributes, type ReactNode } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export function Label({ className = '', children, ...props }: LabelProps) {
  return (
    <label
      className={[
        'block text-[9px] font-bold tracking-[0.12em] uppercase text-[var(--ui-text-3)] mb-1.5',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </label>
  );
}
