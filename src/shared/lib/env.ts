import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().min(1),
  VITE_APP_NAME: z.string().min(1),
  VITE_TOKEN_KEY: z.string().min(1),
  VITE_POLLING_MESAS_MS: z.coerce.number().positive(),
  VITE_POLLING_PEDIDO_ACTIVO_MS: z.coerce.number().positive(),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${parsed.error.issues
      .map((i) => `  ${i.path.join('.')}: ${i.message}`)
      .join('\n')}`
  );
}

export const env = parsed.data;
