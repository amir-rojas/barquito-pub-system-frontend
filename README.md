# Barquito POS — Frontend

Frontend del sistema de punto de venta para bares y pubs, construido con React 19, TypeScript y Vite.

## Stack

- **React 19** + **TypeScript**
- **Vite 6** — bundler y dev server
- **Tailwind CSS 4** — estilos
- **shadcn/ui** + **Radix UI** — componentes
- **TanStack Query v5** — server state
- **Zustand** — client state
- **React Hook Form** + **Zod** — formularios y validación
- **React Router v7** — navegación
- **Axios** — HTTP client

## Requisitos

- Node.js 20+
- pnpm 9+

## Instalación

```bash
pnpm install
```

## Variables de entorno

Copiá el archivo de ejemplo y configurá las variables:

```bash
cp .env.example .env.development
```

## Scripts

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build de producción
pnpm preview      # Preview del build
pnpm typecheck    # Verificación de tipos
pnpm lint         # Linter
pnpm format       # Formatear código
```

## Estructura

```
src/
├── assets/       # Recursos estáticos
├── components/   # Componentes compartidos (UI)
├── features/     # Módulos por dominio
├── hooks/        # Custom hooks
├── lib/          # Configuración de librerías (axios, query client)
├── pages/        # Páginas / rutas
├── router/       # Configuración de React Router
├── store/        # Estado global (Zustand)
└── types/        # Tipos globales de TypeScript
```
