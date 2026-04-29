import { useQuery } from '@tanstack/react-query';
import { getProductos, getCategorias } from './api';

export function useProductos() {
  return useQuery({
    queryKey: ['productos'],
    queryFn: getProductos,
  });
}

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: getCategorias,
  });
}
