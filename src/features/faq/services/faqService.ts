import { faqsMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, Faq } from '@/types';

export interface FaqService {
  list(): Promise<ApiResponse<Faq[]>>;
}

// GET /api/v1/faqs
export const faqService: FaqService =
  env.apiMode === 'http' ? { list: () => httpGet<Faq[]>('/faqs') } : { list: () => mockResponse(faqsMock) };
