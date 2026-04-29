export const EstadoMesa = {
  LIBRE: 'LIBRE',
  OCUPADA: 'OCUPADA',
  RESERVADA: 'RESERVADA',
  CERRADA: 'CERRADA',
} as const;
export type EstadoMesa = (typeof EstadoMesa)[keyof typeof EstadoMesa];

export const FormaMesa = {
  CUADRADA: 'CUADRADA',
  REDONDA: 'REDONDA',
  RECTANGULAR: 'RECTANGULAR',
} as const;
export type FormaMesa = (typeof FormaMesa)[keyof typeof FormaMesa];

export const EstadoPedido = {
  ABIERTO: 'ABIERTO',
  CERRADO: 'CERRADO',
  CANCELADO: 'CANCELADO',
} as const;
export type EstadoPedido = (typeof EstadoPedido)[keyof typeof EstadoPedido];

export const EstadoLinea = {
  PENDIENTE: 'PENDIENTE',
  ENTREGADO: 'ENTREGADO',
  CANCELADO: 'CANCELADO',
} as const;
export type EstadoLinea = (typeof EstadoLinea)[keyof typeof EstadoLinea];

export const EstadoVenta = {
  COMPLETADA: 'COMPLETADA',
  CANCELADA: 'CANCELADA',
} as const;
export type EstadoVenta = (typeof EstadoVenta)[keyof typeof EstadoVenta];

export const MetodoPago = {
  EFECTIVO: 'EFECTIVO',
  TARJETA: 'TARJETA',
  QR: 'QR',
  CORTESIA: 'CORTESIA',
} as const;
export type MetodoPago = (typeof MetodoPago)[keyof typeof MetodoPago];

export const TipoTransaccion = {
  INGRESO: 'INGRESO',
  EGRESO: 'EGRESO',
} as const;
export type TipoTransaccion = (typeof TipoTransaccion)[keyof typeof TipoTransaccion];
