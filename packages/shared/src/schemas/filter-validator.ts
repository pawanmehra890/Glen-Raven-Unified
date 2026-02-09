import { z } from 'zod';
import type { FilterField, FilterValues } from '../types';

/**
 * Dynamically create a Zod schema from filter fields
 */
export function createFilterSchema(filterFields: FilterField[]) {
  const schemaShape: Record<string, z.ZodTypeAny> = {};

  for (const field of filterFields) {
    switch (field.type) {
      case 'multiselect':
        // Multiselect fields should be arrays of strings
        schemaShape[field.key] = z
          .union([z.array(z.string()), z.string()])
          .transform(val => (Array.isArray(val) ? val : val ? [val] : []))
          .optional();
        break;

      case 'date':
        // Date fields should be valid ISO date strings (YYYY-MM-DD)
        schemaShape[field.key] = z
          .string()
          .regex(
            /^\d{4}-\d{2}-\d{2}$/,
            'Invalid date format. Expected YYYY-MM-DD'
          )
          .optional()
          .or(z.literal(''));
        break;

      case 'number':
        // Number fields should be valid number strings
        schemaShape[field.key] = z
          .string()
          .regex(/^-?\d+(\.\d+)?$/, 'Invalid number format')
          .optional()
          .or(z.literal(''));
        break;

      case 'select':
      case 'select-component':
      case 'text':
      case 'input':
      default:
        // All other fields are strings
        schemaShape[field.key] = z.string().optional().or(z.literal(''));
        break;
    }
  }

  return z.object(schemaShape).strip(); // strip() removes unknown keys
}

/**
 * Validate filter values against filter fields schema
 */
export function validateFilters(
  filters: FilterValues,
  filterFields: FilterField[]
): { valid: boolean; errors: string[] } {
  if (filterFields.length === 0) {
    return { valid: true, errors: [] };
  }

  const schema = createFilterSchema(filterFields);
  const result = schema.safeParse(filters);

  if (result.success) {
    return { valid: true, errors: [] };
  }

  const errors = result.error.issues.map(
    (err: z.ZodIssue) => `${err.path.join('.')}: ${err.message}`
  );

  return {
    valid: false,
    errors,
  };
}

/**
 * Sanitize filter values by removing invalid keys and normalizing values
 */
export function sanitizeFilters(
  filters: FilterValues,
  filterFields: FilterField[]
): FilterValues {
  if (filterFields.length === 0) {
    return {};
  }

  const schema = createFilterSchema(filterFields);
  const result = schema.safeParse(filters);

  if (result.success) {
    // Remove empty values
    const cleaned: FilterValues = {};
    for (const [key, value] of Object.entries(result.data)) {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value) && value.length > 0) {
          cleaned[key] = value as string[];
        } else if (!Array.isArray(value) && String(value).trim() !== '') {
          cleaned[key] = value as string;
        }
      }
    }
    return cleaned;
  }

  // If validation fails, return empty object or try to salvage valid fields
  return {} as FilterValues;
}

/**
 * Check if a filter name already exists for a given table type
 */
export function isDuplicateName(
  name: string,
  tableType: string,
  searches: Array<{ name: string; tableType: string; id?: string }>,
  excludeId?: string
): boolean {
  return searches.some(
    search =>
      search.name.toLowerCase().trim() === name.toLowerCase().trim() &&
      search.tableType === tableType &&
      search.id !== excludeId
  );
}
