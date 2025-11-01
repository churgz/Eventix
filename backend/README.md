# evenTix Backend

TypeScript + Express backend scaffold with secure defaults and developer tooling.

## Getting Started

1. Copy `.env.example` to `.env` and adjust values.
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`
4. Health check: `GET http://localhost:5000/api/v1/health`

## Scripts

- `npm run dev` – Run in watch mode with ts-node-dev
- `npm run build` – Compile TypeScript to `dist`
- `npm run start` – Start compiled server from `dist`
- `npm run lint` – Lint TypeScript sources
- `npm run format` – Format sources with Prettier

## Structure

- `src/server.ts` – Entrypoint
- `src/app.ts` – App wiring and middlewares
- `src/routes/` – API routes (includes `/health`)
- `src/middlewares/` – Error handling and 404
- `src/config/env.ts` – Environment config
- `src/utils/logger.ts` – Request logging