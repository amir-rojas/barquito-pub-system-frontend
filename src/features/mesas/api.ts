import { apiClient } from '@/shared/api/client';
import type { Mesa, CreateMesaRequest, UpdateMesaRequest } from './types';

export async function getMesas(zonaId?: number): Promise<Mesa[]> {
  const params = zonaId !== undefined ? { zonaId } : undefined;
  const response = await apiClient.get<Mesa[]>('/mesas', { params });
  return response.data;
}

export async function getMesa(id: number): Promise<Mesa> {
  const response = await apiClient.get<Mesa>(`/mesas/${id}`);
  return response.data;
}

export async function createMesa(data: CreateMesaRequest): Promise<Mesa> {
  const response = await apiClient.post<Mesa>('/mesas', data);
  return response.data;
}

export async function updateMesa(id: number, data: UpdateMesaRequest): Promise<Mesa> {
  const response = await apiClient.put<Mesa>(`/mesas/${id}`, data);
  return response.data;
}

export async function deleteMesa(id: number): Promise<void> {
  await apiClient.delete(`/mesas/${id}`);
}
