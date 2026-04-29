import type { MetodoPago, EstadoVenta } from '@/shared/domain/enums';

export interface Venta {
  id: number;
  pedidoId: number;
  mesaNombre?: string;
  total: number;
  metodoPago: MetodoPago;
  estado: EstadoVenta;
  creadoEn: string;
}

export interface CierreRequest {
  pedidoId: number;
  metodoPago: MetodoPago;
}
