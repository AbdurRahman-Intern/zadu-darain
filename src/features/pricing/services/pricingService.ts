import { pricingMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type {
  ApiResponse,
  PricingConfiguration,
} from '@/types';

export interface PricingService {
  list(): Promise<ApiResponse<PricingConfiguration>>;
}

// GET /api/v1/pricing-plans
export const pricingService: PricingService =
  env.apiMode === 'http'
    ? {
        list: () => httpGet<PricingConfiguration>('/pricing-plans'),
      }
    : {
        list: () => mockResponse(pricingMock.data),
      };