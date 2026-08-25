'use client';

import { notFound, usePathname } from 'next/navigation';
import { StagePlaceholder } from '@/src/components/stage-placeholder';
import { workflowSteps } from '@/src/config/onboarding-workflow';

export default function StageRoutePage() {
  const pathname = usePathname();
  const step = workflowSteps.find((candidate) => candidate.route === pathname);
  if (!step || step.id === 'customer-selection') notFound();
  return <StagePlaceholder step={step} />;
}
