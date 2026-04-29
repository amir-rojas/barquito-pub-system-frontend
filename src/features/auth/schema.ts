import { z } from 'zod';

export const loginSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido'),
  pin: z
    .string()
    .min(4, 'El PIN debe tener al menos 4 dígitos')
    .max(8, 'El PIN no puede tener más de 8 dígitos')
    .regex(/^\d+$/, 'El PIN solo puede contener dígitos'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
