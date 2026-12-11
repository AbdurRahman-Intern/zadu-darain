import { useQuery } from '@tanstack/react-query';
import { teacherService } from '../services/teacherService';

export function useTeachers() {
  return useQuery({
    queryKey: ['teachers'],
    queryFn: async () => (await teacherService.list()).data,
  });
}

export function useTeacher(slug: string | undefined) {
  return useQuery({
    queryKey: ['teachers', slug],
    queryFn: async () => (await teacherService.getBySlug(slug ?? '')).data,
    enabled: Boolean(slug),
  });
}
