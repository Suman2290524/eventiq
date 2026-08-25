'use client';

import axios, { AxiosError } from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { AlertCircle, ArrowLeft, ArrowRight, LoaderCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Customer } from '@/src/data/customers';
import { useOnboardingStore } from '@/src/store/onboarding-store';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { OnboardingShell } from '@/src/components/onboarding-shell';

const customerSchema = z.object({
  customerId: z.string().trim().regex(/^CK\d{6}$/, 'Enter a valid 8-character Decentralized ID.'),
});
type CustomerForm = z.infer<typeof customerSchema>;

export function CustomerSelectionForm() {
  const router = useRouter();
  const { selectedCustomer, selectCustomer, completeStep, hydrated } = useOnboardingStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CustomerForm>({
    resolver: zodResolver(customerSchema),
    defaultValues: { customerId: '' },
  });

  useEffect(() => {
    if (hydrated && selectedCustomer) reset({ customerId: selectedCustomer.id });
  }, [hydrated, reset, selectedCustomer]);

  const lookup = useMutation({
    mutationFn: async (customerId: string) => (await axios.get<Customer>(`/api/customers/${customerId}`)).data,
    onSuccess: selectCustomer,
  });

  const submit = ({ customerId }: CustomerForm) => {
    if (selectedCustomer?.id === customerId) {
      completeStep('customer-selection');
      router.push('/event-type');
      return;
    }
    lookup.mutate(customerId);
  };

  const lookupMessage = lookup.error instanceof AxiosError
    ? (lookup.error.response?.data as { message?: string } | undefined)?.message
    : undefined;
  const errorMessage = errors.customerId?.message ?? lookupMessage;

  return (
    <OnboardingShell currentStepId="customer-selection">
      <section className="content-card">
        <p className="eyebrow">STAGE 1 OF 11</p>
        <h1>Customer Selection</h1>
        <form onSubmit={handleSubmit(submit)} noValidate>
          <label htmlFor="customer-id">Customer ID *</label>
          <Input
            id="customer-id"
            placeholder="e.g. CK220417"
            maxLength={8}
            autoComplete="off"
            aria-describedby="customer-help customer-error"
            aria-invalid={Boolean(errorMessage)}
            {...register('customerId', {
              onChange: (event) => { event.target.value = event.target.value.toUpperCase(); lookup.reset(); },
            })}
          />
          <p id="customer-help" className="helper">8-character Decentralized ID, e.g. CK220417.</p>

          {errorMessage && (
            <div id="customer-error" className="error-box" role="alert">
              <strong><AlertCircle size={13} /> REQUIRED BEFORE YOU CONTINUE</strong>
              <p>{errorMessage}</p>
            </div>
          )}

          {selectedCustomer && !errorMessage && (
            <div className="customer-card" aria-label={`Selected customer ${selectedCustomer.name}`}>
              <h2>{selectedCustomer.name}</h2><p>— · {selectedCustomer.contractType}</p>
              <dl>
                <div><dt>Relationship Manager</dt><dd>{selectedCustomer.relationshipManager}</dd></div>
                <div><dt>VPNA / RCM</dt><dd>{selectedCustomer.vpnaRcm}</dd></div>
                <div><dt>YTD Sales</dt><dd>{selectedCustomer.ytdSales}</dd></div>
                <div><dt>Mapped Sites</dt><dd>{selectedCustomer.mappedSites}</dd></div>
                <div><dt>Locations</dt><dd>{selectedCustomer.locations}</dd></div>
                <div><dt>National ID</dt><dd>{selectedCustomer.nationalId}</dd></div>
              </dl>
            </div>
          )}

          <footer className="card-footer">
            <Button type="button" className="back-button" disabled><ArrowLeft size={14} />Back</Button>
            {!selectedCustomer && <p><strong>1 required item(s)</strong> remaining on this stage</p>}
            <Button type="submit" className={`continue-button ${selectedCustomer ? 'ready' : ''}`} disabled={lookup.isPending}>
              {lookup.isPending ? <><LoaderCircle className="spin" size={15} />Checking</> : <>Continue<ArrowRight size={15} /></>}
            </Button>
          </footer>
        </form>
      </section>
    </OnboardingShell>
  );
}
