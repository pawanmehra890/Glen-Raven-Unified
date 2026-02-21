// TODO: Uncomment when API is ready
// import { apiClient } from './axios.config';
// import type { ApiResponse } from '../types';
import type { FilterField, FilterFieldOption } from '../types';

/**
 * Get filter fields configuration for a table type.
 * Returns empty array until filter-fields API is ready.
 */
export async function getFilterFields(
  _tableType: string
): Promise<FilterField[]> {
  // TODO: Uncomment when API is ready
  // const { data } = await apiClient.get<ApiResponse<FilterField[]>>(
  //   `/filter-fields/${tableType}`
  // );
  // return data.data;

  return [];
}

/**
 * Get filter options for a specific field
 * Useful for dynamic options (e.g., customer names based on search)
 */
export async function getFilterOptions(
  tableType: string,
  fieldKey: string,
  search?: string
): Promise<FilterFieldOption[]> {
  // TODO: Uncomment when API is ready
  // const params = search ? { search } : {};
  // const { data } = await apiClient.get<ApiResponse<FilterFieldOption[]>>(
  //   `/filter-options/${tableType}/${fieldKey}`,
  //   { params }
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 200));

  // Get filter fields first
  const fields = await getFilterFields(tableType);
  const field = fields.find(f => f.key === fieldKey);

  if (!field || !field.options) {
    return [];
  }

  // Filter options by search if provided
  if (search) {
    const searchLower = search.toLowerCase();
    return field.options.filter(
      opt =>
        opt.label.toLowerCase().includes(searchLower) ||
        opt.value.toLowerCase().includes(searchLower)
    );
  }

  return field.options;
}
