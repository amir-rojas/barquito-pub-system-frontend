import { apiClient } from '@/shared/api/client';
import type { ReporteVentas, ReporteParams } from './types';

export async function getReporteVentas(params: ReporteParams): Promise<ReporteVentas> {
  const response = await apiClient.get<ReporteVentas>('/reportes/ventas', { params });
  return response.data;
}
