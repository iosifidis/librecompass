export interface Topic {
  id: string;
  title: string;
  description: string;
  url?: string;
  commercial_equivalent?: string;
  subcategories?: Topic[];
}

export interface CategoryEntry {
  id: string;
  title: string;
  description: string;
  file: string;
}

export interface NavigationFrame {
  topIndex: number;
  subPath: number[];
}

export type Theme = 'light' | 'dark';
