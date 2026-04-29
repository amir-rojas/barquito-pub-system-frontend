import { useQuery } from '@tanstack/react-query';
import { getZonas, getZona } from './api';

export function useZonas() {
  return useQuery({
    queryKey: ['zonas'],
    queryFn: getZonas,
  });
}

export function useZona(id: number) {
  return useQuery({
    queryKey: ['zonas', id],
    queryFn: () => getZona(id),
    enabled: id > 0,
  });
}
