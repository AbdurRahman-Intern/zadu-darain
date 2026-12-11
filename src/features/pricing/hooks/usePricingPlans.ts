import { useQuery } from '@tanstack/react-query';
import { pricingService } from '../services/pricingService';

export function usePricingPlans() {
  return useQuery({
    queryKey: ['pricing-plans'],
    queryFn: async () => (await pricingService.list()).data,
  });
}
