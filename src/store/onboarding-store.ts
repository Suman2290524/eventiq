'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Customer } from '@/src/data/customers';
import type { WorkflowStepId } from '@/src/config/onboarding-workflow';

interface OnboardingState {
  selectedCustomer: Customer | null;
  completedStepIds: WorkflowStepId[];
  lastSavedAt: string | null;
  hydrated: boolean;
  selectCustomer: (customer: Customer) => void;
  completeStep: (stepId: WorkflowStepId) => void;
  setHydrated: (hydrated: boolean) => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      selectedCustomer: null,
      completedStepIds: [],
      lastSavedAt: null,
      hydrated: false,
      selectCustomer: (customer) => set({ selectedCustomer: customer, lastSavedAt: new Date().toISOString() }),
      completeStep: (stepId) => set((state) => ({
        completedStepIds: state.completedStepIds.includes(stepId)
          ? state.completedStepIds
          : [...state.completedStepIds, stepId],
        lastSavedAt: new Date().toISOString(),
      })),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: 'event-iq-onboarding',
      skipHydration: true,
      partialize: ({ selectedCustomer, completedStepIds, lastSavedAt }) => ({ selectedCustomer, completedStepIds, lastSavedAt }),
    },
  ),
);
