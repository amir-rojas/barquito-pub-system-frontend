import { useMutation } from '@tanstack/react-query';
import { login } from './api';
import { useAuthStore } from './store';
import type { LoginRequest } from './types';

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: LoginRequest) => login(data),
    onSuccess: (response) => {
      setAuth(response.token, response.usuario, response.expiresAt);
    },
  });
}
