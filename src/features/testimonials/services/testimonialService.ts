import { testimonialsMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, Testimonial } from '@/types';

export interface TestimonialService {
  list(): Promise<ApiResponse<Testimonial[]>>;
}

// GET /api/v1/testimonials
export const testimonialService: TestimonialService =
  env.apiMode === 'http'
    ? { list: () => httpGet<Testimonial[]>('/testimonials') }
    : { list: () => mockResponse(testimonialsMock) };
