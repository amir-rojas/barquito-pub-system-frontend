/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_TOKEN_KEY: string;
  readonly VITE_POLLING_MESAS_MS: string;
  readonly VITE_POLLING_PEDIDO_ACTIVO_MS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
