import axios from 'axios';
import { env } from '@/shared/lib/env';
import { ApiError } from './errors';
import type { ApiErrorResponse } from './types';

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const { useAuthStore } = await import('@/features/auth/store');
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 0;
      const data = error.response?.data as ApiErrorResponse | undefined;

      if (status === 401 && !error.config?.url?.includes('/auth/login')) {
        const { useAuthStore } = await import('@/features/auth/store');
        useAuthStore.getState().logout();
        window.location.href = '/login';
      }

      throw new ApiError(
        data?.message ?? error.message,
        status,
        data?.errors
      );
    }
    throw error;
  }
);
