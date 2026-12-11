import { apiClient } from '@/services/api/client';
import { keysToCamel, keysToSnake } from '@/services/adapters/caseAdapter';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, InquiryInput, InquiryReceipt } from '@/types';

export interface InquiryService {
  create(input: InquiryInput): Promise<ApiResponse<InquiryReceipt>>;
}

const mockInquiryService: InquiryService = {
  // Nothing is stored or sent in mock mode. The form shows a clear "demo" notice.
  create: () => mockResponse({ id: `demo-${Date.now()}`, receivedAt: new Date().toISOString() }),
};

// POST /api/v1/inquiries (body is converted to snake_case for Laravel)
const httpInquiryService: InquiryService = {
  async create(input) {
    const response = await apiClient.post<unknown>('/inquiries', keysToSnake(input));
    return keysToCamel<ApiResponse<InquiryReceipt>>(response.data);
  },
};

export const inquiryService: InquiryService = env.apiMode === 'http' ? httpInquiryService : mockInquiryService;
