import { pricingMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, PricingPlan } from '@/types';

export interface PricingService {
  list(): Promise<ApiResponse<PricingPlan[]>>;
}

// GET /api/v1/pricing-plans
export const pricingService: PricingService =
  env.apiMode === 'http'
    ? { list: () => httpGet<PricingPlan[]>('/pricing-plans') }
    : { list: () => mockResponse(pricingMock) };
