# BookReviews — Frontend

Interfaz web de la aplicación de reseñas de libros. Consume la API REST del backend.

## Stack

React + TypeScript · Vite · Tailwind CSS · React Query · React Router · Axios.

## Estructura

```
src/
  components/   ui/ (Button, Card, Field…), layout/, books/, reviews/
  hooks/        useBooks, useReviews (React Query)
  services/     cliente axios + llamadas a la API
  pages/        catálogo, detalle, login, registro
  auth/         contexto de autenticación (JWT en localStorage)
  utils/        helpers (formato, almacenamiento)
```

## Puesta en marcha local

Requisitos: Node.js 20+ y el backend corriendo.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. En desarrollo, Vite hace **proxy** de `/api` al backend
(`https://localhost:7274`, configurable en `vite.config.ts`), evitando problemas de CORS.

### Variables de entorno
- **Desarrollo**: no hace falta configurar nada (se usa el proxy).
- **Producción**: define `VITE_API_BASE_URL` con la URL pública del backend. Ver `.env.example`.

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (`dist/`) |
| `npm run lint` | Linter (oxlint) |
| `npm run format` | Formateo (Prettier) |

## Despliegue (Vercel)

1. Importa el repositorio en Vercel (Root Directory: la raíz de este repo).
2. Framework: Vite (autodetectado). Build `npm run build`, salida `dist`.
3. Variable de entorno: `VITE_API_BASE_URL` = URL del backend.
4. El `vercel.json` incluye el rewrite para el enrutado del SPA.
