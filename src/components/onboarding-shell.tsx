'use client';

import Link from 'next/link';
import { Check, Lock } from 'lucide-react';
import { getProgress, workflowSteps, type WorkflowStepId } from '@/src/config/onboarding-workflow';
import { useOnboardingStore } from '@/src/store/onboarding-store';

function SavedStatus() {
  const { hydrated, lastSavedAt } = useOnboardingStore();
  const label = hydrated && lastSavedAt
    ? `Saved ${new Date(lastSavedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' })}`
    : 'Not saved yet';
  return <span className="saved-pill"><i />{label}</span>;
}

export function OnboardingShell({ currentStepId, children }: { currentStepId: WorkflowStepId; children: React.ReactNode }) {
  const { selectedCustomer, completedStepIds, hydrated } = useOnboardingStore();
  const complete = hydrated ? getProgress(completedStepIds) : 0;

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-row">
          <strong className="sysco">Sysco</strong><span className="divider" />
          <span className="product">Event IQ</span><strong className="dashboard">Dashboard</strong>
        </div>
        <div className="user-row"><SavedStatus /><strong>Rachel Ortiz</strong></div>
      </header>
      <div className="workspace">
        <aside className="sidebar">
          <div className="account-summary">
            <strong>{selectedCustomer?.name ?? 'Customer not yet selected'}</strong>
            {selectedCustomer && <span>{selectedCustomer.id}</span>}
            <span className="event-status">Event type not yet chosen</span>
          </div>
          <div className="progress-row"><strong>{complete}%</strong><span>COMPLETE</span></div>
          <div className="progress-track" aria-label={`${complete}% complete`}><span style={{ width: `${complete}%` }} /></div>
          <nav aria-label="Onboarding stages"><ol className="steps">
            {workflowSteps.map((step) => {
              const done = completedStepIds.includes(step.id);
              const accessible = step.prerequisiteStepIds.every((id) => completedStepIds.includes(id));
              const active = step.id === currentStepId;
              const content = <><span className="step-number">{done ? <Check size={12} strokeWidth={3} /> : step.stepNumber}</span><span>{step.label}</span>{!accessible && !active && <Lock className="lock" size={11} />}</>;
              return (
                <li key={step.id} className={active ? 'active' : done ? 'done' : accessible ? 'available' : 'locked'}>
                  {accessible || active ? <Link href={step.route}>{content}</Link> : <span className="locked-label">{content}</span>}
                </li>
              );
            })}
          </ol></nav>
        </aside>
        {children}
      </div>
    </main>
  );
}
