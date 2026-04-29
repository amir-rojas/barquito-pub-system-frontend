import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser } from './types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  expiresAt: string | null;
}

interface AuthActions {
  setAuth: (token: string, user: AuthUser, expiresAt: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      expiresAt: null,

      setAuth: (token, user, expiresAt) => set({ token, user, expiresAt }),

      logout: () => set({ token: null, user: null, expiresAt: null }),

      isAuthenticated: () => {
        const { token, expiresAt } = get();
        if (!token || !expiresAt) return false;
        return new Date(expiresAt).getTime() > Date.now();
      },
    }),
    {
      name: import.meta.env.VITE_TOKEN_KEY,
      onRehydrateStorage: () => (state) => {
        if (state?.expiresAt && new Date(state.expiresAt).getTime() <= Date.now()) {
          state.logout();
        }
      },
    }
  )
);
