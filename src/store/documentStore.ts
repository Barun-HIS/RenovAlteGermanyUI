import type { DocumentMetadata, DocumentSection } from '../types';

export interface DocumentState {
  metadata: DocumentMetadata;
  sections: DocumentSection[];
}

export const defaultDocument: DocumentState = {
  metadata: {
    title: 'Renovation Assessment Report',
    subtitle:
      'AI-generated assessment for the renovation and energy-efficient financing of a heritage building in Germany',
    date: '10 May 2026',
    referenceNumber: 'RAG-2026-0042',
    preparedBy: 'RenovAlte AI Companion',
    preparedFor: 'Eigentümer: Mustermann GbR',
  },
  sections: [
    {
      id: 'property-assessment',
      title: 'Property Assessment',
      level: 2,
      items: [
        { id: 'pa-1', label: 'Year of construction', value: '1912', status: 'complete' },
        {
          id: 'pa-2',
          label: 'Listed building status',
          value: 'Denkmalschutz – Teilschutz',
          description: 'Facade alterations require municipal approval',
          status: 'warning',
        },
        { id: 'pa-3', label: 'Total living area', value: '342 m²', status: 'complete' },
        { id: 'pa-4', label: 'Energy performance class', value: 'G (before renovation)', status: 'pending' },
        { id: 'pa-5', label: 'Structural integrity', value: 'Sound – minor remediation needed', status: 'approved' },
        { id: 'pa-6', label: 'Asbestos survey', value: 'Required before work begins', status: 'pending' },
      ],
    },
    {
      id: 'renovation-plan',
      title: 'Renovation Plan',
      level: 2,
      items: [
        { id: 'rp-1', label: 'Roof insulation (WLG 035)', description: 'Blown mineral wool, 240 mm', status: 'approved' },
        { id: 'rp-2', label: 'Facade insulation – ETICS', description: 'External thermal composite system, 160 mm', status: 'pending' },
        { id: 'rp-3', label: 'Window replacement', description: 'Triple-glazed heritage-profile units', status: 'pending' },
        { id: 'rp-4', label: 'Heating system upgrade', description: 'Air-to-water heat pump (COP 4.2)', status: 'approved' },
        { id: 'rp-5', label: 'Ventilation system', description: 'Mechanical ventilation with heat recovery (MVHR)', status: 'pending' },
      ],
      note: 'All measures are designed to achieve KfW Effizienzhaus 85 EE certification post-renovation.',
    },
    {
      id: 'cost-breakdown',
      title: 'Cost Breakdown',
      level: 2,
      items: [
        { id: 'cb-1', label: 'Roof insulation works', value: '€ 28,400', status: 'approved' },
        { id: 'cb-2', label: 'Facade ETICS system', value: '€ 54,800', status: 'pending' },
        { id: 'cb-3', label: 'Window replacement (14 units)', value: '€ 38,600', status: 'pending' },
        { id: 'cb-4', label: 'Heat pump supply & installation', value: '€ 22,500', status: 'approved' },
        { id: 'cb-5', label: 'MVHR system & ducting', value: '€ 16,200', status: 'pending' },
        { id: 'cb-6', label: 'Total estimated cost (excl. VAT)', value: '€ 160,500', status: 'complete' },
      ],
    },
    {
      id: 'financing-options',
      title: 'Financing Options',
      level: 2,
      items: [
        { id: 'fo-1', label: 'KfW BEG – Einzelmaßnahmen (Prog. 458)', value: 'up to 30% grant', description: 'BAFA-approved energy consultant required', status: 'approved' },
        { id: 'fo-2', label: 'KfW Kredit EH 85 EE (Prog. 261)', value: 'up to €150,000 loan', description: '1.98% effective annual rate (Feb 2026)', status: 'pending' },
        { id: 'fo-3', label: 'BAFA Bundesförderung (BAFA BEG)', value: 'up to 20% subsidy', description: 'Combinable with KfW under cumulation rules', status: 'pending' },
        { id: 'fo-4', label: 'Private bank bridging loan', value: '€ 45,000 recommended', description: 'Required while KfW application is processed', status: 'warning' },
      ],
    },
    {
      id: 'timeline',
      title: 'Timeline & Milestones',
      level: 2,
      items: [
        { id: 'tm-1', label: 'Energy consultant appointment', value: 'June 2026', status: 'pending' },
        { id: 'tm-2', label: 'KfW application submission', value: 'July 2026', status: 'pending' },
        { id: 'tm-3', label: 'Building permit (Baugenehmigung)', value: 'August 2026', status: 'pending' },
        { id: 'tm-4', label: 'Construction start', value: 'October 2026', status: 'pending' },
        { id: 'tm-5', label: 'Final inspection & KfW certification', value: 'April 2027', status: 'pending' },
      ],
    },
  ],
};
