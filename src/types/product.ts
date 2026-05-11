export type ProjectStatus = 'draft' | 'in-progress' | 'complete' | 'archived';

export interface RenovationProject {
  id: string;
  address: string;
  city: string;
  postalCode: string;
  owner: string;
  status: ProjectStatus;
  yearBuilt: number;
  area: number;
  energyClass: 'A+' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  estimatedCost: number;
  createdAt: string;
  consultantName: string;
  referenceNumber: string;
}
