import { isAxiosError } from 'axios';
import { teachersMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, Teacher } from '@/types';

export interface TeacherService {
  list(): Promise<ApiResponse<Teacher[]>>;
  getBySlug(slug: string): Promise<ApiResponse<Teacher | null>>;
}

const mockTeacherService: TeacherService = {
  list: () => mockResponse(teachersMock),
  getBySlug: (slug) => mockResponse(teachersMock.find((teacher) => teacher.slug === slug) ?? null),
};

// GET /api/v1/teachers and GET /api/v1/teachers/{slug}
const httpTeacherService: TeacherService = {
  list: () => httpGet<Teacher[]>('/teachers'),
  async getBySlug(slug) {
    try {
      return await httpGet<Teacher>(`/teachers/${encodeURIComponent(slug)}`);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return { data: null };
      throw error;
    }
  },
};

export const teacherService: TeacherService = env.apiMode === 'http' ? httpTeacherService : mockTeacherService;
