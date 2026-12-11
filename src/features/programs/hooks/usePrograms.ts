import { useQuery } from '@tanstack/react-query';
import { programService } from '../services/programService';

export function usePrograms() {
  return useQuery({
    queryKey: ['programs'],
    queryFn: async () => (await programService.list()).data,
  });
}
