import type { EstadoMesa, FormaMesa } from '@/shared/domain/enums';

export interface Mesa {
  id: number;
  numero: number;
  nombre?: string;
  capacidad: number;
  estado: EstadoMesa;
  forma: FormaMesa;
  zonaId: number;
  zonaName?: string;
}

export interface CreateMesaRequest {
  numero: number;
  nombre?: string;
  capacidad: number;
  forma: FormaMesa;
  zonaId: number;
}

export type UpdateMesaRequest = Partial<CreateMesaRequest>;
