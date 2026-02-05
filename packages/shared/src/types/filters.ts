/**
 * Filter field types and saved search types
 */

export type FilterFieldOption = {
  value: string;
  label: string;
};

export type FilterField = {
  key: string;
  label: string;
  type:
    | 'select'
    | 'multiselect'
    | 'text'
    | 'input'
    | 'date'
    | 'number'
    | 'select-component';
  placeholder?: string;
  options?: FilterFieldOption[];
};

export type FilterValues = Record<string, string | string[]>;

export interface SavedSearch {
  id: string;
  name: string;
  tableType: string;
  filters: FilterValues;
  search?: string;
  createdAt: number;
  updatedAt: number;
}
