# ByteFight Frontend

Web frontend for [bytefight.org](https://bytefight.org), built with Next.js, Tailwind CSS, Radix UI, and Supabase.

## Onboarding & Setup

For full environment variables, credentials, and submodule setup, see the [ByteFight onboarding guide](https://wiki.bytefight.org/doc/onboarding-setup-D58B9bDiN0) (ask Jae on Discord if you need wiki access).

## Local Development

```bash
git submodule update --init --recursive
npm install
npm run dev
```

### Scripts

- `npm run dev` — start the Next.js development server
- `npm run build` — build for production
- `npm run start` — run the production server
- `npm run lint` — run ESLint

### Project Notes

- **Game renderer workspace:** `src/gamerenderer` is included as an npm workspace / git submodule.
- **API client generation:** `orval.config.ts` generates typed fetch clients into `src/api/bytefight.ts` and `src/api/model/` from the local backend OpenAPI spec (`http://localhost:8080/v3/api-docs`).
- **Docker:** `docker compose up --build` runs the Next.js service on `${HOST_PORT}:3000`.
