import { useQuery } from '@tanstack/react-query';
import { courseService } from '../services/courseService';

export function useCourses() {
  return useQuery({
    queryKey: ['courses'],
    queryFn: async () => (await courseService.list()).data,
  });
}

export function useCourse(slug: string | undefined) {
  return useQuery({
    queryKey: ['courses', slug],
    queryFn: async () => (await courseService.getBySlug(slug ?? '')).data,
    enabled: Boolean(slug),
  });
}
