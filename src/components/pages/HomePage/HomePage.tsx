import { useState } from 'react';
import { useDocument } from '../../../hooks/useDocument';
import { DashboardTemplate } from '../../templates/DashboardTemplate/DashboardTemplate';
import { Header } from '../../organisms/Header/Header';
import { EditorTemplate } from '../../templates/EditorTemplate/EditorTemplate';
import { DocumentTemplate } from '../../templates/DocumentTemplate/DocumentTemplate';
import { DocumentSection } from '../../organisms/DocumentSection/DocumentSection';
import { EditorPanel } from '../../organisms/EditorPanel/EditorPanel';

export function HomePage() {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const doc = useDocument();

  return (
    <DashboardTemplate>
      {/* Document-specific sticky header */}
      <Header
        metadata={doc.metadata}
        pageInfo={{ currentPage: 1, totalPages: 1 }}
        isEditorOpen={isEditorOpen}
        onToggleEditor={() => setIsEditorOpen((v) => !v)}
      />

      {/* Collapsible editor + document */}
      <EditorTemplate
        isEditorOpen={isEditorOpen}
        editor={
          <EditorPanel
            metadata={doc.metadata}
            sections={doc.sections}
            onMetadataChange={doc.updateMetadata}
            onAddSection={doc.addSection}
            onRemoveSection={doc.removeSection}
            onUpdateSection={doc.updateSection}
            onMoveSection={doc.moveSection}
            onAddItem={doc.addItem}
            onRemoveItem={doc.removeItem}
            onUpdateItem={doc.updateItem}
            onReset={doc.resetDocument}
            onClose={() => setIsEditorOpen(false)}
          />
        }
        document={
          <DocumentTemplate metadata={doc.metadata}>
            {doc.sections.map((section) => (
              <DocumentSection key={section.id} section={section} />
            ))}
          </DocumentTemplate>
        }
      />
    </DashboardTemplate>
  );
}
