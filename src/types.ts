export type DatasetType = 'video' | 'audio' | 'text' | 'image' | '3D / Multimodal';

export interface Dataset {
  id: string;
  title: string;
  description: string;
  domains: string[];
  type: DatasetType;
  locale: string;
  amount: string;
  // Details for interactive modal
  sampleData?: string[];
  totalRecords?: string;
  fileFormat?: string;
  languages?: string[];
  isNew?: boolean;
  isHot?: boolean;
}

export interface FilterState {
  searchQuery: string;
  datasetType: string | null;
  language: string | null;
  domain: string | null;
}
