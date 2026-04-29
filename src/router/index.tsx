import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { LoadingScreen } from '@/shared/components/LoadingScreen'
import { ProtectedRoute } from '@/shared/components/ProtectedRoute'
import { RoleGate } from '@/shared/components/RoleGate'
import { AppShell } from '@/shared/components/AppShell'
import LoginPage from '@/features/auth/pages/LoginPage'
import UnauthorizedPage from '@/shared/pages/UnauthorizedPage'
import { Rol } from '@/shared/domain/roles'

const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const MesasPage = lazy(() => import('@/features/mesas/pages/MesasPage'))
const ZonasPage = lazy(() => import('@/features/zonas/pages/ZonasPage'))
const PedidosPage = lazy(() => import('@/features/pedidos/pages/PedidosPage'))
const PedidoActivoPage = lazy(() => import('@/features/pedidos/pages/PedidoActivoPage'))
const ProductosPage = lazy(() => import('@/features/productos/pages/ProductosPage'))
const CajaPage = lazy(() => import('@/features/caja/pages/CajaPage'))
const FinanzasPage = lazy(() => import('@/features/finanzas/pages/FinanzasPage'))
const ReportesPage = lazy(() => import('@/features/reportes/pages/ReportesPage'))

const wrap = (Page: React.ComponentType) => (
  <Suspense fallback={<LoadingScreen />}>
    <Page />
  </Suspense>
)

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: '/dashboard', element: wrap(DashboardPage) },
          {
            element: <RoleGate allowedRoles={[Rol.ADMIN, Rol.MESERO, Rol.CAJERO]} />,
            children: [{ path: '/mesas', element: wrap(MesasPage) }],
          },
          {
            element: <RoleGate allowedRoles={[Rol.ADMIN]} />,
            children: [
              { path: '/zonas', element: wrap(ZonasPage) },
              { path: '/productos', element: wrap(ProductosPage) },
              { path: '/reportes', element: wrap(ReportesPage) },
            ],
          },
          {
            element: <RoleGate allowedRoles={[Rol.ADMIN, Rol.MESERO, Rol.BARTENDER, Rol.COCINERO]} />,
            children: [
              { path: '/pedidos', element: wrap(PedidosPage) },
              { path: '/pedidos/:id/activo', element: wrap(PedidoActivoPage) },
            ],
          },
          {
            element: <RoleGate allowedRoles={[Rol.ADMIN, Rol.CAJERO]} />,
            children: [
              { path: '/caja', element: wrap(CajaPage) },
              { path: '/finanzas', element: wrap(FinanzasPage) },
            ],
          },
        ],
      },
    ],
  },
])
