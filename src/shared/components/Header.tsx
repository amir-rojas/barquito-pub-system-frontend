import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'

export function Header() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-background border-b border-border h-14 px-4 flex items-center justify-between">
      <div />
      <div className="flex items-center gap-3">
        {user && (
          <>
            <span className="text-sm text-foreground">{user.nombre}</span>
            <Badge variant="secondary" className="text-xs">
              {user.rol}
            </Badge>
          </>
        )}
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          Salir
        </Button>
      </div>
    </header>
  )
}
