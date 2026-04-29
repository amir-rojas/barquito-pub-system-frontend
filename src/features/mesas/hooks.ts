import { useQuery } from '@tanstack/react-query';
import { env } from '@/shared/lib/env';
import { getMesas, getMesa } from './api';

export function useMesas(zonaId?: number) {
  return useQuery({
    queryKey: ['mesas', zonaId],
    queryFn: () => getMesas(zonaId),
    refetchInterval: env.VITE_POLLING_MESAS_MS,
    refetchIntervalInBackground: false,
  });
}

export function useMesa(id: number) {
  return useQuery({
    queryKey: ['mesas', id],
    queryFn: () => getMesa(id),
    enabled: id > 0,
  });
}
