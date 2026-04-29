export interface Categoria {
  id: number;
  nombre: string;
  orden?: number;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  categoriaId: number;
  categoriaNombre?: string;
  activo: boolean;
  imagen?: string;
}

export interface CreateProductoRequest {
  nombre: string;
  descripcion?: string;
  precio: number;
  categoriaId: number;
  imagen?: string;
}

export type UpdateProductoRequest = Partial<CreateProductoRequest> & { activo?: boolean };
