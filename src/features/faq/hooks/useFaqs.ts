import { useQuery } from '@tanstack/react-query';
import { faqService } from '../services/faqService';

export function useFaqs() {
  return useQuery({
    queryKey: ['faqs'],
    queryFn: async () => (await faqService.list()).data,
  });
}
