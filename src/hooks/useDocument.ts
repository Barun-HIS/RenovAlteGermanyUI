import { useState, useEffect, useCallback } from 'react';
import type { DocumentMetadata, DocumentSection, DocumentSectionItem } from '../types';
import { defaultDocument, type DocumentState } from '../store/documentStore';
import { DOCUMENT_STORAGE_KEY } from '../utils/constants';
import { generateId } from '../utils/helpers';

export function useDocument() {
  const [state, setState] = useState<DocumentState>(() => {
    try {
      const raw = localStorage.getItem(DOCUMENT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DocumentState) : defaultDocument;
    } catch {
      return defaultDocument;
    }
  });

  // Phase 2: persist every change to localStorage
  useEffect(() => {
    localStorage.setItem(DOCUMENT_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // ── Metadata ──────────────────────────────────────────────────────
  const updateMetadata = useCallback((updates: Partial<DocumentMetadata>) => {
    setState((prev) => ({
      ...prev,
      metadata: { ...prev.metadata, ...updates },
    }));
  }, []);

  // ── Sections ──────────────────────────────────────────────────────
  const addSection = useCallback(() => {
    const section: DocumentSection = {
      id: generateId(),
      title: 'New Section',
      level: 2,
      items: [
        { id: generateId(), label: 'First item', status: 'pending' },
        { id: generateId(), label: 'Second item', status: 'pending' },
      ],
    };
    setState((prev) => ({ ...prev, sections: [...prev.sections, section] }));
  }, []);

  const removeSection = useCallback((sectionId: string) => {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.filter((s) => s.id !== sectionId),
    }));
  }, []);

  const updateSection = useCallback(
    (sectionId: string, updates: Partial<Pick<DocumentSection, 'title' | 'level' | 'note'>>) => {
      setState((prev) => ({
        ...prev,
        sections: prev.sections.map((s) =>
          s.id === sectionId ? { ...s, ...updates } : s
        ),
      }));
    },
    []
  );

  const moveSection = useCallback((sectionId: string, direction: 'up' | 'down') => {
    setState((prev) => {
      const idx = prev.sections.findIndex((s) => s.id === sectionId);
      if (idx === -1) return prev;
      const next = direction === 'up' ? idx - 1 : idx + 1;
      if (next < 0 || next >= prev.sections.length) return prev;
      const sections = [...prev.sections];
      [sections[idx], sections[next]] = [sections[next], sections[idx]];
      return { ...prev, sections };
    });
  }, []);

  // ── Items ─────────────────────────────────────────────────────────
  const addItem = useCallback((sectionId: string) => {
    const item: DocumentSectionItem = {
      id: generateId(),
      label: 'New item',
      status: 'pending',
    };
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId ? { ...s, items: [...s.items, item] } : s
      ),
    }));
  }, []);

  const removeItem = useCallback((sectionId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId
          ? { ...s, items: s.items.filter((i) => i.id !== itemId) }
          : s
      ),
    }));
  }, []);

  const updateItem = useCallback(
    (
      sectionId: string,
      itemId: string,
      updates: Partial<Omit<DocumentSectionItem, 'id'>>
    ) => {
      setState((prev) => ({
        ...prev,
        sections: prev.sections.map((s) =>
          s.id === sectionId
            ? {
                ...s,
                items: s.items.map((i) =>
                  i.id === itemId ? { ...i, ...updates } : i
                ),
              }
            : s
        ),
      }));
    },
    []
  );

  // ── Reset ─────────────────────────────────────────────────────────
  const resetDocument = useCallback(() => {
    setState(defaultDocument);
  }, []);

  return {
    metadata: state.metadata,
    sections: state.sections,
    updateMetadata,
    addSection,
    removeSection,
    updateSection,
    moveSection,
    addItem,
    removeItem,
    updateItem,
    resetDocument,
  };
}
