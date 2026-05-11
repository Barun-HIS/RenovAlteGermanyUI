import type { DocumentMetadata } from '../../../types';

interface FooterProps {
  metadata: DocumentMetadata;
  year?: number;
}

export function Footer({ metadata, year }: FooterProps) {
  const displayYear = year ?? new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-gray-50/60 px-10 py-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className="w-5 h-5 rounded-md flex items-center justify-center text-white text-[10px] font-bold shrink-0"
          style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
        >
          R
        </div>
        <span className="text-gray-400 text-xs truncate">{metadata.title}</span>
        {metadata.referenceNumber && (
          <span className="text-gray-300 text-xs shrink-0">
            · {metadata.referenceNumber}
          </span>
        )}
      </div>

      <span className="text-gray-400 text-xs shrink-0">
        {metadata.preparedFor ? `${metadata.preparedFor} · ` : ''}
        &copy; {displayYear} RenovAlte Germany
      </span>
    </footer>
  );
}
