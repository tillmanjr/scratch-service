# scratch-service

Throwaway sandbox API for experimentation

## Stack

- Node 20 + TypeScript
- Fastify + OpenAPI (Swagger UI at `/docs`)
- Validation: zod
- Database: postgres via prisma
- Auth: jwt
- Tests: vitest
- Docker + docker-compose
- GitHub Actions CI

## Getting started

```bash
cp .env.example .env
npm install
npm run db:generate
docker compose up -d db
npm run db:migrate
npm run dev
```

Then open http://localhost:3000/docs for the API explorer.

## Scripts

- `npm run dev` — run with hot reload
- `npm run build` — compile to `dist/`
- `npm start` — run compiled build
- `npm test` — run tests
- `npm run lint` / `npm run format`

## License

MIT
