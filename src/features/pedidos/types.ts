import type { EstadoPedido, EstadoLinea } from '@/shared/domain/enums';

export interface LineaPedido {
  id: number;
  pedidoId: number;
  productoId: number;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  estado: EstadoLinea;
}

export interface Pedido {
  id: number;
  mesaId: number;
  mesaNombre?: string;
  estado: EstadoPedido;
  creadoEn: string;
  lineas: LineaPedido[];
}

export interface CreatePedidoRequest {
  mesaId: number;
}

export interface AddLineaRequest {
  productoId: number;
  cantidad: number;
}

export type UpdateLineaRequest = Partial<AddLineaRequest> & { estado?: EstadoLinea };
