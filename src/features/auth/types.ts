import type { Rol } from '@/shared/domain/roles';

export interface AuthUser {
  id: number;
  nombre: string;
  rol: Rol;
}

export interface LoginRequest {
  nombre: string;
  pin: string;
}

export interface LoginResponse {
  token: string;
  expiresAt: string;
  usuario: AuthUser;
}
