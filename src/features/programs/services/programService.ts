import { programsMock } from '@/mocks';
import { httpGet } from '@/services/api/client';
import { mockResponse } from '@/services/api/mockApi';
import { env } from '@/services/config/env';
import type { ApiResponse, Program } from '@/types';

export interface ProgramService {
  list(): Promise<ApiResponse<Program[]>>;
}

// GET /api/v1/programs
export const programService: ProgramService =
  env.apiMode === 'http'
    ? { list: () => httpGet<Program[]>('/programs') }
    : { list: () => mockResponse(programsMock) };
