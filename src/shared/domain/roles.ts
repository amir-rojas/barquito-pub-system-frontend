export const Rol = {
  ADMIN: 'ADMIN',
  CAJERO: 'CAJERO',
  MESERO: 'MESERO',
  BARTENDER: 'BARTENDER',
  COCINERO: 'COCINERO',
} as const;
export type Rol = (typeof Rol)[keyof typeof Rol];

export const PERMISSIONS: Record<Rol, string[]> = {
  ADMIN: ['/dashboard', '/mesas', '/zonas', '/pedidos', '/productos', '/caja', '/finanzas', '/reportes'],
  CAJERO: ['/dashboard', '/mesas', '/caja', '/finanzas'],
  MESERO: ['/dashboard', '/mesas', '/pedidos'],
  BARTENDER: ['/dashboard', '/pedidos'],
  COCINERO: ['/dashboard', '/pedidos'],
};

export function canAccess(rol: Rol, path: string): boolean {
  return PERMISSIONS[rol]?.some((allowed) => path.startsWith(allowed)) ?? false;
}
