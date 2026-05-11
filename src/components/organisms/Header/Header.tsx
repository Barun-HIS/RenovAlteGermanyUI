import type { DocumentMetadata, DocumentPageInfo } from '../../../types';

interface HeaderProps {
  metadata: DocumentMetadata;
  pageInfo?: DocumentPageInfo;
  hidePagination?: boolean;
  isEditorOpen?: boolean;
  onToggleEditor?: () => void;
}

export function Header({
  metadata,
  pageInfo,
  hidePagination = false,
  isEditorOpen = false,
  onToggleEditor,
}: HeaderProps) {
  return (
    <header className="doc-header sticky top-0 z-50">
      <div
        className="border-b"
        style={{
          backgroundColor: 'var(--ui-surface)',
          borderColor: 'var(--ui-border)',
        }}
      >
        <div className="px-5 sm:px-8 py-3 flex items-center justify-between gap-4">

          {/* Left: document title */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[10px] font-bold shrink-0 select-none"
              style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
            >
              R
            </div>
            <span
              className="text-xs truncate"
              style={{ color: 'var(--ui-text-2)' }}
            >
              {metadata.title}
            </span>
          </div>

          {/* Right: edit + print + page number */}
          <div className="flex items-center gap-2 shrink-0">

            {onToggleEditor && (
              <button
                onClick={onToggleEditor}
                className="print-hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150"
                style={
                  isEditorOpen
                    ? {
                        background: 'rgba(124,58,237,0.15)',
                        borderColor: 'rgba(124,58,237,0.40)',
                        color: '#a78bfa',
                      }
                    : {
                        background: 'var(--ui-hover)',
                        borderColor: 'var(--ui-border)',
                        color: 'var(--ui-text-2)',
                      }
                }
              >
                <span>&#9998;</span>
                <span className="hidden sm:inline">
                  {isEditorOpen ? 'Schließen' : 'Bearbeiten'}
                </span>
              </button>
            )}

            <button
              onClick={() => window.print()}
              className="print-hidden text-xs transition-colors duration-150 hidden md:block"
              style={{ color: 'var(--ui-text-3)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ui-text-2)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ui-text-3)')}
            >
              Drucken / PDF
            </button>

            {!hidePagination && pageInfo && (
              <div
                className="print-hidden text-xs font-mono tabular-nums"
                style={{ color: 'var(--ui-text-3)' }}
              >
                {pageInfo.currentPage} / {pageInfo.totalPages}
              </div>
            )}

            {!hidePagination && (
              <div
                className="print-only doc-page-counter text-xs"
                style={{ color: 'var(--ui-text-3)' }}
              />
            )}
          </div>

        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-violet-600/40 to-transparent" />
    </header>
  );
}
