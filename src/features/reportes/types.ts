export interface ReporteVentas {
  fecha: string;
  totalVentas: number;
  totalMonto: number;
  ventasPorMetodo: Record<string, number>;
}

export interface ReporteParams {
  fechaInicio: string;
  fechaFin: string;
}
