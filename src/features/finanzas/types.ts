import type { TipoTransaccion } from '@/shared/domain/enums';

export interface Transaccion {
  id: number;
  tipo: TipoTransaccion;
  monto: number;
  descripcion: string;
  fecha: string;
  creadoPor?: string;
}

export interface CreateTransaccionRequest {
  tipo: TipoTransaccion;
  monto: number;
  descripcion: string;
}
