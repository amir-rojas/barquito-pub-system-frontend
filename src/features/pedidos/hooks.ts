import { useQuery } from '@tanstack/react-query';
import { env } from '@/shared/lib/env';
import { getPedidos, getPedidoActivoPorMesa } from './api';

export function usePedidos() {
  return useQuery({
    queryKey: ['pedidos'],
    queryFn: getPedidos,
  });
}

export function usePedidoActivo(mesaId: number | undefined) {
  return useQuery({
    queryKey: ['pedido-activo', mesaId],
    queryFn: () => getPedidoActivoPorMesa(mesaId!),
    enabled: mesaId !== undefined && mesaId > 0,
    refetchInterval: env.VITE_POLLING_PEDIDO_ACTIVO_MS,
    refetchIntervalInBackground: false,
  });
}
