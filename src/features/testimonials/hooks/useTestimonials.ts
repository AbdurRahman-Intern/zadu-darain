import { useQuery } from '@tanstack/react-query';
import { testimonialService } from '../services/testimonialService';

export function useTestimonials() {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => (await testimonialService.list()).data,
  });
}
