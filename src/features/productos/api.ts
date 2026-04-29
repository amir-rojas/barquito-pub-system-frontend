import { apiClient } from '@/shared/api/client';
import type { Producto, Categoria, CreateProductoRequest, UpdateProductoRequest } from './types';

export async function getProductos(): Promise<Producto[]> {
  const response = await apiClient.get<Producto[]>('/productos');
  return response.data;
}

export async function getProducto(id: number): Promise<Producto> {
  const response = await apiClient.get<Producto>(`/productos/${id}`);
  return response.data;
}

export async function getCategorias(): Promise<Categoria[]> {
  const response = await apiClient.get<Categoria[]>('/categorias');
  return response.data;
}

export async function createProducto(data: CreateProductoRequest): Promise<Producto> {
  const response = await apiClient.post<Producto>('/productos', data);
  return response.data;
}

export async function updateProducto(id: number, data: UpdateProductoRequest): Promise<Producto> {
  const response = await apiClient.put<Producto>(`/productos/${id}`, data);
  return response.data;
}

export async function deleteProducto(id: number): Promise<void> {
  await apiClient.delete(`/productos/${id}`);
}
