import { env } from '@/services/config/env';
import type { ApiResponse } from '@/types';

/**
 * Developer switch to see the error states: run
 *   localStorage.setItem('noor.simulateError', '1')
 * in the browser console, reload, and every mock request will fail.
 */
function shouldSimulateError(): boolean {
  try {
    return localStorage.getItem('noor.simulateError') === '1';
  } catch {
    return false;
  }
}

/** Resolves mock data after a short delay, like a real network call. */
export async function mockResponse<T>(data: T): Promise<ApiResponse<T>> {
  await new Promise((resolve) => setTimeout(resolve, env.mockDelayMs));
  if (shouldSimulateError()) throw new Error('Simulated network error');
  return { data, meta: Array.isArray(data) ? { total: data.length } : undefined };
}
