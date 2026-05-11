import { type ReactNode, type ElementType } from 'react';
import type { TypographyVariant } from '../../../styles/tokens/typography';

interface TypographyProps {
  variant: TypographyVariant;
  as?: ElementType;
  /** Applies document orphan-control classes when true */
  documentTitle?: boolean;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: 'text-5xl font-medium tracking-[-1.68px] text-[var(--text-h)]',
  h2: 'text-2xl font-medium leading-[118%] tracking-[-0.24px] text-[var(--text-h)]',
  h3: 'text-xl font-medium text-[var(--text-h)]',
  h4: 'text-lg font-medium text-[var(--text-h)]',
  body: 'text-base text-[var(--text)]',
  small: 'text-sm text-[var(--text)]',
  caption: 'text-xs text-[var(--text)]',
  label: 'text-sm font-medium text-[var(--text-h)]',
};

const defaultTagMap: Record<TypographyVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  small: 'small',
  caption: 'span',
  label: 'label',
};

export function Typography({
  variant,
  as,
  documentTitle = false,
  className = '',
  children,
}: TypographyProps) {
  const Tag = as ?? defaultTagMap[variant];

  const classes = [
    variantClasses[variant],
    documentTitle ? 'doc-section-title break-after-avoid' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classes}>{children}</Tag>;
}
