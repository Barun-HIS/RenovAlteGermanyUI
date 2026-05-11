import { type ReactNode } from 'react';

interface SectionGroupProps {
  /** The heading element */
  heading: ReactNode;
  /**
   * The first 2 items that must stay with the heading.
   * Wrapped together in a break-inside:avoid container so the print engine
   * never orphans the title at the bottom of a page without these items.
   */
  guardItems: ReactNode[];
  /** All remaining items — can flow freely across pages */
  remainingItems?: ReactNode[];
  className?: string;
}

export function SectionGroup({
  heading,
  guardItems,
  remainingItems = [],
  className = '',
}: SectionGroupProps) {
  return (
    <section className={className}>
      {/*
        This div is the unbreakable unit (CSS orphan control Layer 3).
        break-inside:avoid on .section-group prevents the print engine from
        splitting the heading + first 2 items across a page break. If they
        don't fit, the entire block is pushed to the next page.
      */}
      <div className="section-group break-inside-avoid">
        {heading}
        {guardItems.map((item, i) => (
          <div key={i}>{item}</div>
        ))}
      </div>

      {/* Items 3+ flow freely across pages */}
      {remainingItems.map((item, i) => (
        <div key={i}>{item}</div>
      ))}
    </section>
  );
}
