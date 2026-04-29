import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTransacciones, createTransaccion } from './api';

export function useTransacciones() {
  return useQuery({
    queryKey: ['transacciones'],
    queryFn: getTransacciones,
  });
}

export function useCreateTransaccion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTransaccion,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['transacciones'] });
    },
  });
}
