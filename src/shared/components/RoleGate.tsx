import { Navigate, Outlet } from 'react-router-dom'
import type { Rol } from '@/shared/domain/roles'
import { useAuthStore } from '@/features/auth/store'

interface RoleGateProps {
  allowedRoles: Rol[]
}

export function RoleGate({ allowedRoles }: RoleGateProps) {
  const user = useAuthStore((s) => s.user)

  if (!user?.rol || !allowedRoles.includes(user.rol)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <Outlet />
}
