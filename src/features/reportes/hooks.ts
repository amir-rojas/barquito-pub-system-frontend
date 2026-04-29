import { useQuery } from '@tanstack/react-query';
import { getReporteVentas } from './api';
import type { ReporteParams } from './types';

export function useReporteVentas(params: ReporteParams) {
  return useQuery({
    queryKey: ['reporte-ventas', params],
    queryFn: () => getReporteVentas(params),
    enabled: params.fechaInicio !== '' && params.fechaFin !== '',
  });
}
