import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  TableIcon,
  Grid3x3,
  ClipboardList,
  Package,
  DollarSign,
  TrendingUp,
  BarChart3,
  type LucideIcon,
} from 'lucide-react'
import { canAccess } from '@/shared/domain/roles'
import { useAuthStore } from '@/features/auth/store'
import { cn } from '@/shared/lib/cn'

interface NavItem {
  path: string
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/mesas', label: 'Mesas', icon: TableIcon },
  { path: '/zonas', label: 'Zonas', icon: Grid3x3 },
  { path: '/pedidos', label: 'Pedidos', icon: ClipboardList },
  { path: '/productos', label: 'Productos', icon: Package },
  { path: '/caja', label: 'Caja', icon: DollarSign },
  { path: '/finanzas', label: 'Finanzas', icon: TrendingUp },
  { path: '/reportes', label: 'Reportes', icon: BarChart3 },
]

export function Sidebar() {
  const user = useAuthStore((s) => s.user)

  const visibleItems = user
    ? NAV_ITEMS.filter((item) => canAccess(user.rol, item.path))
    : []

  return (
    <aside className="w-60 hidden md:flex flex-col bg-sidebar-background border-r border-sidebar-border">
      <div className="h-14 flex items-center px-5 border-b border-sidebar-border">
        <span className="font-family-display text-xl font-light text-sidebar-foreground tracking-wide">
          BarQuito
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {visibleItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors mb-0.5',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent',
              )
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
