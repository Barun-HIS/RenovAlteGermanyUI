import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { FormField } from '../../molecules/FormField/FormField';
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import type {
  DocumentMetadata,
  DocumentSection,
  DocumentSectionItem,
} from '../../../types';

type TabId = 'document' | 'sections';

const STATUS_OPTIONS: Array<{ value: NonNullable<DocumentSectionItem['status']> | ''; label: string }> = [
  { value: '', label: '— none —' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'warning', label: 'Warning' },
  { value: 'complete', label: 'Complete' },
];

interface EditorPanelProps {
  metadata: DocumentMetadata;
  sections: DocumentSection[];
  onMetadataChange: (updates: Partial<DocumentMetadata>) => void;
  onAddSection: () => void;
  onRemoveSection: (id: string) => void;
  onUpdateSection: (id: string, updates: Partial<Pick<DocumentSection, 'title' | 'level' | 'note'>>) => void;
  onMoveSection: (id: string, dir: 'up' | 'down') => void;
  onAddItem: (sectionId: string) => void;
  onRemoveItem: (sectionId: string, itemId: string) => void;
  onUpdateItem: (sectionId: string, itemId: string, updates: Partial<Omit<DocumentSectionItem, 'id'>>) => void;
  onReset: () => void;
  onClose: () => void;
}

// ── Metadata grid (Document tab) ──────────────────────────────────
function DocumentTab({
  metadata,
  onMetadataChange,
}: Pick<EditorPanelProps, 'metadata' | 'onMetadataChange'>) {
  return (
    <div className="flex flex-col gap-3">
      {/* Row 1: Title + Subtitle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField
          label="Document title"
          fieldId="meta-title"
          value={metadata.title}
          onChange={(e) => onMetadataChange({ title: e.target.value })}
          placeholder="e.g. Renovation Assessment Report"
        />
        <FormField
          label="Subtitle"
          fieldId="meta-subtitle"
          value={metadata.subtitle ?? ''}
          onChange={(e) => onMetadataChange({ subtitle: e.target.value })}
          placeholder="Brief description of the document"
        />
      </div>
      {/* Row 2: Date + Ref + Prepared For + Prepared By */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <FormField
          label="Date"
          fieldId="meta-date"
          value={metadata.date ?? ''}
          onChange={(e) => onMetadataChange({ date: e.target.value })}
          placeholder="e.g. 10 May 2026"
        />
        <FormField
          label="Reference no."
          fieldId="meta-ref"
          value={metadata.referenceNumber ?? ''}
          onChange={(e) => onMetadataChange({ referenceNumber: e.target.value })}
          placeholder="e.g. RAG-2026-0042"
        />
        <FormField
          label="Prepared for"
          fieldId="meta-for"
          value={metadata.preparedFor ?? ''}
          onChange={(e) => onMetadataChange({ preparedFor: e.target.value })}
          placeholder="Client / owner name"
        />
        <FormField
          label="Prepared by"
          fieldId="meta-by"
          value={metadata.preparedBy ?? ''}
          onChange={(e) => onMetadataChange({ preparedBy: e.target.value })}
          placeholder="Author / company"
        />
      </div>
    </div>
  );
}

// ── Item row (inside a section) ───────────────────────────────────
function ItemRow({
  item,
  sectionId,
  onUpdateItem,
  onRemoveItem,
}: {
  item: DocumentSectionItem;
  sectionId: string;
  onUpdateItem: EditorPanelProps['onUpdateItem'];
  onRemoveItem: EditorPanelProps['onRemoveItem'];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-lg overflow-hidden border"
      style={{ background: 'var(--ui-input-bg)', borderColor: 'var(--ui-border)' }}
    >
      <div className="flex items-center gap-2 px-3 py-1.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-[10px] w-4 shrink-0 transition-colors"
          style={{ color: 'var(--ui-text-3)' }}
        >
          {open ? '▾' : '▸'}
        </button>
        <Input
          value={item.label}
          onChange={(e) => onUpdateItem(sectionId, item.id, { label: e.target.value })}
          placeholder="Item label"
          className="flex-1 !border-transparent !bg-transparent !px-0 !py-0"
        />
        <Button
          variant="ghost"
          size="xs"
          onClick={() => onRemoveItem(sectionId, item.id)}
          className="shrink-0 !text-rose-300/40 hover:!text-rose-400"
        >
          ✕
        </Button>
      </div>

      {open && (
        <div
          className="px-3 pb-3 pt-2 border-t grid grid-cols-1 sm:grid-cols-3 gap-2"
          style={{ borderColor: 'var(--ui-border)' }}
        >
          <div>
            <Label>Value</Label>
            <Input
              value={item.value ?? ''}
              onChange={(e) => onUpdateItem(sectionId, item.id, { value: e.target.value || undefined })}
              placeholder="e.g. € 28,400"
            />
          </div>
          <div>
            <Label>Description</Label>
            <Input
              value={item.description ?? ''}
              onChange={(e) => onUpdateItem(sectionId, item.id, { description: e.target.value || undefined })}
              placeholder="Optional sub-text"
            />
          </div>
          <div>
            <Label>Status</Label>
            <select
              value={item.status ?? ''}
              onChange={(e) => {
                const v = e.target.value;
                onUpdateItem(sectionId, item.id, {
                  status: v === '' ? undefined : (v as NonNullable<DocumentSectionItem['status']>),
                });
              }}
              style={{
                background: 'var(--ui-input-bg)',
                borderColor: 'var(--ui-input-border)',
                color: 'var(--ui-text-2)',
              }}
              className="w-full text-xs border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-violet-500/70"
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Section row ───────────────────────────────────────────────────
function SectionRow({
  section,
  isFirst,
  isLast,
  onUpdateSection,
  onMoveSection,
  onRemoveSection,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
}: {
  section: DocumentSection;
  isFirst: boolean;
  isLast: boolean;
  onUpdateSection: EditorPanelProps['onUpdateSection'];
  onMoveSection: EditorPanelProps['onMoveSection'];
  onRemoveSection: EditorPanelProps['onRemoveSection'];
  onAddItem: EditorPanelProps['onAddItem'];
  onUpdateItem: EditorPanelProps['onUpdateItem'];
  onRemoveItem: EditorPanelProps['onRemoveItem'];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden border"
      style={{ background: 'var(--ui-input-bg)', borderColor: 'var(--ui-border)' }}
    >
      {/* Section header */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderBottom: open ? `1px solid var(--ui-border)` : 'none' }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-[10px] w-4 shrink-0 transition-colors"
          style={{ color: 'var(--ui-text-3)' }}
        >
          {open ? '▾' : '▸'}
        </button>
        <Input
          value={section.title}
          onChange={(e) => onUpdateSection(section.id, { title: e.target.value })}
          className="flex-1 !border-transparent !bg-transparent !px-0 !py-0 font-semibold"
          placeholder="Section title"
        />
        <span className="text-[10px] shrink-0" style={{ color: 'var(--ui-text-3)' }}>
          {section.items.length} items
        </span>
        <div className="flex gap-0.5 shrink-0 ml-1">
          <Button variant="ghost" size="xs" disabled={isFirst} onClick={() => onMoveSection(section.id, 'up')}>↑</Button>
          <Button variant="ghost" size="xs" disabled={isLast} onClick={() => onMoveSection(section.id, 'down')}>↓</Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onRemoveSection(section.id)}
            className="!text-rose-300/40 hover:!text-rose-400"
          >
            ✕
          </Button>
        </div>
      </div>

      {/* Items */}
      {open && (
        <div className="px-3 pt-2 pb-3 flex flex-col gap-1.5">
          <div>
            <Label>Section note</Label>
            <Input
              value={section.note ?? ''}
              onChange={(e) => onUpdateSection(section.id, { note: e.target.value || undefined })}
              placeholder="Optional footnote below the items"
              className="mb-2"
            />
          </div>
          {section.items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              sectionId={section.id}
              onUpdateItem={onUpdateItem}
              onRemoveItem={onRemoveItem}
            />
          ))}
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onAddItem(section.id)}
            className="mt-1 w-full justify-center border border-dashed border-[var(--ui-border)] !text-[var(--ui-text-3)] hover:!text-[var(--ui-text-2)]"
          >
            + Add item
          </Button>
        </div>
      )}
    </div>
  );
}

// ── Sections tab ──────────────────────────────────────────────────
function SectionsTab({
  sections,
  onAddSection,
  onRemoveSection,
  onUpdateSection,
  onMoveSection,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
}: Omit<EditorPanelProps, 'metadata' | 'onMetadataChange' | 'onReset' | 'onClose'>) {
  return (
    <div className="flex flex-col gap-2">
      {sections.map((section, idx) => (
        <SectionRow
          key={section.id}
          section={section}
          isFirst={idx === 0}
          isLast={idx === sections.length - 1}
          onUpdateSection={onUpdateSection}
          onMoveSection={onMoveSection}
          onRemoveSection={onRemoveSection}
          onAddItem={onAddItem}
          onUpdateItem={onUpdateItem}
          onRemoveItem={onRemoveItem}
        />
      ))}
      <Button
        variant="secondary"
        size="sm"
        onClick={onAddSection}
        className="w-full justify-center !border-dashed"
      >
        + Add section
      </Button>
    </div>
  );
}

// ── EditorPanel root ──────────────────────────────────────────────
export function EditorPanel(props: EditorPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('document');

  const tabs: Array<{ id: TabId; label: string }> = [
    { id: 'document', label: 'Document' },
    { id: 'sections', label: 'Sections' },
  ];

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'var(--ui-surface)',
        borderColor: 'var(--ui-border)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
      }}
    >

      {/* ── Panel header bar ──────────────────────────────────── */}
      <div
        className="flex items-center gap-3 px-5 py-3 border-b"
        style={{ borderColor: 'var(--ui-border)' }}
      >
        {/* Title */}
        <span className="text-xs font-bold shrink-0" style={{ color: 'var(--ui-text-1)' }}>
          Customize
        </span>

        {/* Tabs */}
        <div className="flex gap-1 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150"
              style={
                activeTab === tab.id
                  ? { background: 'rgba(124,58,237,0.18)', color: '#a78bfa' }
                  : { background: 'transparent', color: 'var(--ui-text-3)' }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="primary"
            size="xs"
            onClick={() => window.print()}
          >
            Export PDF
          </Button>
          <Button
            variant="danger"
            size="xs"
            onClick={() => {
              if (confirm('Reset to default document? All changes will be lost.')) {
                props.onReset();
              }
            }}
          >
            Reset
          </Button>
          <Button variant="ghost" size="xs" onClick={props.onClose}>
            ✕
          </Button>
        </div>
      </div>

      {/* ── Tab content ──────────────────────────────────────── */}
      <div
        className="px-5 py-4 overflow-y-auto"
        style={{ maxHeight: '380px' }}
      >
        {activeTab === 'document' ? (
          <DocumentTab metadata={props.metadata} onMetadataChange={props.onMetadataChange} />
        ) : (
          <SectionsTab
            sections={props.sections}
            onAddSection={props.onAddSection}
            onRemoveSection={props.onRemoveSection}
            onUpdateSection={props.onUpdateSection}
            onMoveSection={props.onMoveSection}
            onAddItem={props.onAddItem}
            onUpdateItem={props.onUpdateItem}
            onRemoveItem={props.onRemoveItem}
          />
        )}
      </div>

    </div>
  );
}
