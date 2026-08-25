'use client';

import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { workflowSteps, type WorkflowStepDefinition } from '@/src/config/onboarding-workflow';
import { useOnboardingStore } from '@/src/store/onboarding-store';
import { Button } from '@/src/components/ui/button';
import { OnboardingShell } from '@/src/components/onboarding-shell';

export function StagePlaceholder({ step }: { step: WorkflowStepDefinition }) {
  const router = useRouter();
  const completeStep = useOnboardingStore((state) => state.completeStep);
  const index = workflowSteps.findIndex((candidate) => candidate.id === step.id);
  const previous = workflowSteps[index - 1];
  const next = workflowSteps[index + 1];

  const continueWorkflow = () => {
    completeStep(step.id);
    if (next) router.push(next.route);
  };

  return (
    <OnboardingShell currentStepId={step.id}>
      <section className="content-card route-card">
        <p className="eyebrow">STAGE {step.stepNumber} OF {workflowSteps.length}</p>
        <h1>{step.label}</h1>
        <div className="route-placeholder">
          <CheckCircle2 size={24} />
          <div>
            <h2>Route is ready</h2>
            <p>This stage has been wired into the onboarding flow and is ready for its page-specific fields.</p>
          </div>
        </div>
        <footer className="card-footer">
          <Button type="button" className="back-button" onClick={() => router.push(previous.route)}><ArrowLeft size={14} />Back</Button>
          <span />
          {next && <Button type="button" className="continue-button ready" onClick={continueWorkflow}>Continue<ArrowRight size={15} /></Button>}
        </footer>
      </section>
    </OnboardingShell>
  );
}
