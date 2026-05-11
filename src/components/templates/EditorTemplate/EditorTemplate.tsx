import { type ReactNode } from 'react';

interface EditorTemplateProps {
  /** The EditorPanel */
  editor: ReactNode;
  /** The DocumentTemplate card */
  document: ReactNode;
  /** Whether the editor panel is currently visible */
  isEditorOpen: boolean;
}

export function EditorTemplate({ editor, document, isEditorOpen }: EditorTemplateProps) {
  return (
    <div>
      {/* Collapsible editor panel — slides down below the header */}
      <div
        className="print-hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out"
        style={{
          maxHeight: isEditorOpen ? '640px' : '0px',
          opacity: isEditorOpen ? 1 : 0,
        }}
      >
        <div className="max-w-[900px] mx-auto px-6 md:px-10 pt-5 pb-2">
          {editor}
        </div>
        <div
          className="max-w-[900px] mx-auto px-6 md:px-10 mt-4"
          style={{ height: '1px', background: 'var(--ui-border)' }}
        />
      </div>

      {/* Document */}
      {document}
    </div>
  );
}
