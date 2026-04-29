import { apiClient } from '@/shared/api/client';
import type { Zona, CreateZonaRequest, UpdateZonaRequest } from './types';

export async function getZonas(): Promise<Zona[]> {
  const response = await apiClient.get<Zona[]>('/zonas');
  return response.data;
}

export async function getZona(id: number): Promise<Zona> {
  const response = await apiClient.get<Zona>(`/zonas/${id}`);
  return response.data;
}

export async function createZona(data: CreateZonaRequest): Promise<Zona> {
  const response = await apiClient.post<Zona>('/zonas', data);
  return response.data;
}

export async function updateZona(id: number, data: UpdateZonaRequest): Promise<Zona> {
  const response = await apiClient.put<Zona>(`/zonas/${id}`, data);
  return response.data;
}

export async function deleteZona(id: number): Promise<void> {
  await apiClient.delete(`/zonas/${id}`);
}
