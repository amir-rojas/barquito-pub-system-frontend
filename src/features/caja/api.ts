import { apiClient } from '@/shared/api/client';
import type { Venta, CierreRequest } from './types';

export async function getVentas(): Promise<Venta[]> {
  const response = await apiClient.get<Venta[]>('/ventas');
  return response.data;
}

export async function getVenta(id: number): Promise<Venta> {
  const response = await apiClient.get<Venta>(`/ventas/${id}`);
  return response.data;
}

export async function cerrarVenta(data: CierreRequest): Promise<Venta> {
  const response = await apiClient.post<Venta>('/caja/cerrar', data);
  return response.data;
}
