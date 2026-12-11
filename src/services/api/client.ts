import axios from 'axios';
import { env } from '@/services/config/env';
import { keysToCamel } from '@/services/adapters/caseAdapter';
import type { ApiResponse } from '@/types';

/**
 * Shared axios instance for the Laravel REST API.
 * Only used when VITE_API_MODE=http. No secrets live here: authentication
 * (e.g. Laravel Sanctum cookies) will be added in this one place later.
 */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: { Accept: 'application/json' },
});

/** GET helper that converts the response keys to camelCase. */
export async function httpGet<T>(path: string): Promise<ApiResponse<T>> {
  const response = await apiClient.get<unknown>(path);
  return keysToCamel<ApiResponse<T>>(response.data);
}
