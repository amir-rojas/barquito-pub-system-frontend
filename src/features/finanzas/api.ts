import { apiClient } from '@/shared/api/client';
import type { Transaccion, CreateTransaccionRequest } from './types';

export async function getTransacciones(): Promise<Transaccion[]> {
  const response = await apiClient.get<Transaccion[]>('/transacciones');
  return response.data;
}

export async function createTransaccion(data: CreateTransaccionRequest): Promise<Transaccion> {
  const response = await apiClient.post<Transaccion>('/transacciones', data);
  return response.data;
}
