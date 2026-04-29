import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getVentas, cerrarVenta } from './api';

export function useVentas() {
  return useQuery({
    queryKey: ['ventas'],
    queryFn: getVentas,
  });
}

export function useCerrarVenta() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cerrarVenta,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['ventas'] });
      void queryClient.invalidateQueries({ queryKey: ['mesas'] });
      void queryClient.invalidateQueries({ queryKey: ['pedidos'] });
    },
  });
}
