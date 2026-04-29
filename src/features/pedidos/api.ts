import { apiClient } from '@/shared/api/client';
import type { Pedido, CreatePedidoRequest, AddLineaRequest, UpdateLineaRequest } from './types';

export async function getPedidos(): Promise<Pedido[]> {
  const response = await apiClient.get<Pedido[]>('/pedidos');
  return response.data;
}

export async function getPedido(id: number): Promise<Pedido> {
  const response = await apiClient.get<Pedido>(`/pedidos/${id}`);
  return response.data;
}

export async function getPedidoActivoPorMesa(mesaId: number): Promise<Pedido> {
  const response = await apiClient.get<Pedido>(`/pedidos/mesa/${mesaId}/activo`);
  return response.data;
}

export async function createPedido(data: CreatePedidoRequest): Promise<Pedido> {
  const response = await apiClient.post<Pedido>('/pedidos', data);
  return response.data;
}

export async function addLinea(pedidoId: number, data: AddLineaRequest): Promise<Pedido> {
  const response = await apiClient.post<Pedido>(`/pedidos/${pedidoId}/lineas`, data);
  return response.data;
}

export async function updateLinea(
  pedidoId: number,
  lineaId: number,
  data: UpdateLineaRequest
): Promise<Pedido> {
  const response = await apiClient.put<Pedido>(
    `/pedidos/${pedidoId}/lineas/${lineaId}`,
    data
  );
  return response.data;
}
