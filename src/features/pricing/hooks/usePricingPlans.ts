
import { useQuery } from '@tanstack/react-query';
import { pricingService } from '../services/pricingService';

export function usePricingPlans() {
  return useQuery({
    queryKey: ['pricing-configuration'],
    queryFn: async () => {
      const response = await pricingService.list();
      return response.data;
    },
  });
}
