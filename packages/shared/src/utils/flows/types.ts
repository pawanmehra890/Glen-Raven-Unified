/**
 * Flow Type Definitions
 * Shared types used across all flow categories
 */

export interface FlowStep {
  /** Label for breadcrumb - use {param} for dynamic values */
  label: string;
  /** Tab ID - use {tabId} placeholder for dynamic values */
  tabId: string | null;
  /** Content key for component mapping */
  contentKey?: string;
}

export interface FlowDefinition {
  /** Unique flow identifier */
  id: string;
  /** Human-readable flow name */
  name: string;
  /** Content key for this flow */
  contentKey: string;
  /** Breadcrumb steps (use {param} for dynamic values) */
  steps: FlowStep[];
  /** Whether this flow extends a parent flow */
  requiresParent?: boolean;
}
