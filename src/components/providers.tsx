'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useOnboardingStore } from '@/src/store/onboarding-store';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  useEffect(() => {
    const hydrate = async () => {
      await useOnboardingStore.persist.rehydrate();
      useOnboardingStore.getState().setHydrated(true);
    };
    void hydrate();
  }, []);
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
