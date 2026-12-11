import { isAxiosError } from 'axios';
import { coursesMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, Course } from '@/types';

/** Every data source (mock or Laravel) must implement this contract. */
export interface CourseService {
  list(): Promise<ApiResponse<Course[]>>;
  /** Resolves with data: null when the course does not exist. */
  getBySlug(slug: string): Promise<ApiResponse<Course | null>>;
}

const mockCourseService: CourseService = {
  list: () => mockResponse(coursesMock),
  getBySlug: (slug) => mockResponse(coursesMock.find((course) => course.slug === slug) ?? null),
};

// GET /api/v1/courses and GET /api/v1/courses/{slug}
const httpCourseService: CourseService = {
  list: () => httpGet<Course[]>('/courses'),
  async getBySlug(slug) {
    try {
      return await httpGet<Course>(`/courses/${encodeURIComponent(slug)}`);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return { data: null };
      throw error;
    }
  },
};

export const courseService: CourseService = env.apiMode === 'http' ? httpCourseService : mockCourseService;
