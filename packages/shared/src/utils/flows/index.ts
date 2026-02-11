/**
 * Flow System
 * 
 * Configuration-driven breadcrumb flow system organized by categories.
 * 
 * Structure:
 * - base.ts              → Common breadcrumb items
 * - types.ts             → Flow type definitions
 * - flow-config.ts       → Central registry (combines all categories)
 * - flow-builder.ts      → buildFlow() utility
 * - business-flows/      → Business & customer flows
 * - order-flows/         → Order related flows
 * - return-flows/        → Return related flows
 * 
 * @example
 * import { buildFlow } from '@glen-raven/shared/utils';
 * 
 * // Use any flow from any category
 * const breadcrumb = buildFlow('business-details', {
 *   companyName: 'Acme Corp',
 *   tabId: 'tab-123'
 * });
 */

export * from './base';
export * from './types';
export * from './flow-config';
export * from './flow-builder';

// Export individual categories for specific imports if needed
export * from './business-flows';
export * from './order-flows';
