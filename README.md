# RDK Backend Prototype

A TypeScript version of the content API for Ramadhan di Kampus (RDK) at Universitas Gadjah Mada. It was not the version used in production.

**My role:** sole developer

## What it covers

Articles, gallery, testimonials, events, meals and meal menus, bank accounts, contact persons, drop points, and landing page settings.

## Architecture

```mermaid
flowchart LR
  R[Routes] --> V[Zod validation] --> C[Controllers] --> S[Services] --> P[Repositories] --> DB[(PostgreSQL)]
```

## Tech stack

Node.js, Express, TypeScript, Prisma, PostgreSQL, Zod.

## Run locally

Requires Node.js 22 and PostgreSQL.

```bash
npm install
cp .env.example .env   # set DATABASE_URL
npx prisma generate
npx prisma migrate deploy
npm run dev
```

The API runs at `http://localhost:3000/api/admin`. Endpoint details: [API_README.md](API_README.md).

## Limitations

- No authentication yet.
- No automated tests.
