import type { BreadcrumbItem } from '../../stores/tabs.store';
import { FLOWS } from './flow-config';

/**
 * Flow Builder
 * 
 * Simple utility to build breadcrumb trails from flow definitions.
 * Just pass the flow ID and dynamic params, get back the complete breadcrumb.
 */

type FlowParams = Record<string, string>;

/**
 * Replace placeholders in a string with actual values
 * Example: "Order #{orderNumber}" with {orderNumber: "123"} => "Order #123"
 */
function replacePlaceholders(template: string, params: FlowParams): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => params[key] || `{${key}}`);
}

/**
 * Build breadcrumb trail from flow definition
 * 
 * @param flowId - The flow ID from FLOWS config
 * @param params - Dynamic parameters to replace placeholders
 * @param parentBreadcrumb - Optional parent breadcrumb (for nested flows)
 * @returns Complete breadcrumb trail
 * 
 * @example
 * // Simple flow
 * buildFlow('business-details', { companyName: 'Acme Corp', tabId: 'tab-123' })
 * // Returns: [Home, Customers, Acme Corp]
 * 
 * @example
 * // Nested flow
 * buildFlow('business-contact', { contactName: 'John Doe', tabId: 'tab-123' }, parentBreadcrumb)
 * // Returns: [Home, Customers, Acme Corp, John Doe]
 */
export function buildFlow(
  flowId: string,
  params: FlowParams,
  parentBreadcrumb?: BreadcrumbItem[]
): BreadcrumbItem[] {
  const flow = FLOWS[flowId];

  if (!flow) {
    console.warn(`[Flow Builder] Unknown flow: ${flowId}`);
    return [{ label: 'Home', tabId: null }];
  }

  // Build breadcrumb steps
  const steps: BreadcrumbItem[] = flow.steps.map(step => ({
    label: replacePlaceholders(step.label, params),
    tabId: step.tabId === '{tabId}' ? params.tabId : step.tabId,
    contentKey: step.contentKey,
  }));

  // If flow requires parent and parent is provided, prepend parent breadcrumb
  if (flow.requiresParent && parentBreadcrumb) {
    return [...parentBreadcrumb, ...steps];
  }

  return steps;
}

/**
 * Get flow definition by ID
 */
export function getFlow(flowId: string) {
  return FLOWS[flowId];
}

/**
 * Get all available flows
 */
export function getAllFlows() {
  return Object.values(FLOWS);
}

/**
 * Check if a flow exists
 */
export function hasFlow(flowId: string): boolean {
  return flowId in FLOWS;
}
