export interface Zona {
  id: number;
  nombre: string;
  descripcion?: string;
  color?: string;
  activa: boolean;
}

export interface CreateZonaRequest {
  nombre: string;
  descripcion?: string;
  color?: string;
}

export type UpdateZonaRequest = Partial<CreateZonaRequest> & { activa?: boolean };
