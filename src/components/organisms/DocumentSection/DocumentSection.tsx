import { SectionGroup } from '../../atoms/SectionGroup/SectionGroup';
import { Card } from '../../molecules/Card/Card';
import type { DocumentSection as DocumentSectionType } from '../../../types';

interface DocumentSectionProps {
  section: DocumentSectionType;
}

export function DocumentSection({ section }: DocumentSectionProps) {
  const { title, level, items, note } = section;

  const TitleTag = level === 2 ? 'h2' : 'h3';

  const heading = (
    <div className="flex items-center gap-3 mt-10 mb-4">
      <span className="w-0.5 h-4 bg-violet-500 rounded-full shrink-0" />
      <TitleTag
        className="doc-section-title break-after-avoid text-[10px] font-bold text-gray-400 tracking-[0.12em] uppercase whitespace-nowrap"
      >
        {title}
      </TitleTag>
      <span className="flex-1 h-px bg-gray-100" />
    </div>
  );

  // First 2 items stay with the heading as the unbreakable guard block.
  const guardItems = items
    .slice(0, 2)
    .map((item) => <Card key={item.id} item={item} />);

  const remainingItems = items
    .slice(2)
    .map((item) => <Card key={item.id} item={item} />);

  return (
    <>
      <SectionGroup
        heading={heading}
        guardItems={guardItems}
        remainingItems={remainingItems}
        className="mb-2"
      />
      {note && (
        <div className="flex items-start gap-2 mt-1 mb-6 ml-1">
          <span className="text-violet-400 text-xs leading-none mt-0.5 shrink-0">&#9432;</span>
          <p className="text-xs text-gray-400 italic leading-relaxed">{note}</p>
        </div>
      )}
    </>
  );
}
