import type { FlowDefinition } from './types';
import { BUSINESS_FLOWS } from './business-flows';
import { ORDER_FLOWS } from './order-flows';

/**
 * Flow Configuration Registry
 * 
 * All flows are organized by category in separate folders:
 * - business-flows/  → Customer & business related flows
 * - order-flows/     → Order related flows
 * - return-flows/    → Return related flows
 * 
 * This is the central registry that combines all flows.
 */

/**
 * All Application Flows
 * Combined registry of all flow categories
 */
export const FLOWS: Record<string, FlowDefinition> = {
  ...BUSINESS_FLOWS,
  ...ORDER_FLOWS,
};

/**
 * Export flow categories for direct access if needed
 */
export { BUSINESS_FLOWS, ORDER_FLOWS };
