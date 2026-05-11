export interface DocumentMetadata {
  title: string;
  subtitle?: string;
  date?: string;
  referenceNumber?: string;
  preparedBy?: string;
  preparedFor?: string;
}

export interface DocumentPageInfo {
  currentPage: number;
  totalPages: number;
}

export interface DocumentSectionItem {
  id: string;
  label: string;
  value?: string;
  description?: string;
  status?: 'pending' | 'approved' | 'warning' | 'complete';
}

export interface DocumentSection {
  id: string;
  title: string;
  level: 2 | 3;
  items: DocumentSectionItem[];
  note?: string;
}
