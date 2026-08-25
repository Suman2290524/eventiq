export type WorkflowStepId =
  | 'customer-selection' | 'event-type' | 'site-selection' | 'timeline-milestones'
  | 'item-selection' | 'training-requirements' | 'demand-planning' | 'auto-shipment'
  | 'inventory-disposition' | 'attachments-exceptions' | 'event-summary';

export interface WorkflowStepDefinition {
  id: WorkflowStepId;
  stepNumber: number;
  label: string;
  route: string;
  progressWeight: number;
  prerequisiteStepIds: WorkflowStepId[];
  completionRuleId: string;
  visibilityRuleId?: string;
}

export const workflowSteps: readonly WorkflowStepDefinition[] = [
  { id: 'customer-selection', stepNumber: 1, label: 'Customer Selection', route: '/', progressWeight: 1, prerequisiteStepIds: [], completionRuleId: 'customer-selected' },
  { id: 'event-type', stepNumber: 2, label: 'Event Type', route: '/event-type', progressWeight: 1, prerequisiteStepIds: ['customer-selection'], completionRuleId: 'event-type-selected' },
  { id: 'site-selection', stepNumber: 3, label: 'Site Selection', route: '/site-selection', progressWeight: 1, prerequisiteStepIds: ['event-type'], completionRuleId: 'sites-selected' },
  { id: 'timeline-milestones', stepNumber: 4, label: 'Timeline and Milestones', route: '/timeline-milestones', progressWeight: 1, prerequisiteStepIds: ['site-selection'], completionRuleId: 'timeline-complete' },
  { id: 'item-selection', stepNumber: 5, label: 'Item Selection', route: '/item-selection', progressWeight: 1, prerequisiteStepIds: ['timeline-milestones'], completionRuleId: 'items-selected' },
  { id: 'training-requirements', stepNumber: 6, label: 'Training Requirements', route: '/training-requirements', progressWeight: 1, prerequisiteStepIds: ['item-selection'], completionRuleId: 'training-complete' },
  { id: 'demand-planning', stepNumber: 7, label: 'Demand Planning', route: '/demand-planning', progressWeight: 1, prerequisiteStepIds: ['training-requirements'], completionRuleId: 'demand-plan-complete' },
  { id: 'auto-shipment', stepNumber: 8, label: 'Auto-shipment / Order Placement', route: '/auto-shipment', progressWeight: 1, prerequisiteStepIds: ['demand-planning'], completionRuleId: 'order-plan-complete' },
  { id: 'inventory-disposition', stepNumber: 9, label: 'Inventory Disposition', route: '/inventory-disposition', progressWeight: 1, prerequisiteStepIds: ['auto-shipment'], completionRuleId: 'inventory-complete' },
  { id: 'attachments-exceptions', stepNumber: 10, label: 'Attachments & Exceptions', route: '/attachments-exceptions', progressWeight: 1, prerequisiteStepIds: ['inventory-disposition'], completionRuleId: 'attachments-complete' },
  { id: 'event-summary', stepNumber: 11, label: 'Event Summary', route: '/event-summary', progressWeight: 1, prerequisiteStepIds: ['attachments-exceptions'], completionRuleId: 'summary-approved' },
] as const;

export function getProgress(completed: WorkflowStepId[]) {
  const total = workflowSteps.reduce((sum, step) => sum + step.progressWeight, 0);
  const done = workflowSteps.filter((step) => completed.includes(step.id)).reduce((sum, step) => sum + step.progressWeight, 0);
  return Math.round((done / total) * 100);
}
