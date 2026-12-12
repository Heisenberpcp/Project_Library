# Campus Library API

A NestJS REST API for managing library users, books, and loans. PostgreSQL runs
locally through Docker Compose, and Prisma manages the schema and migrations.

## Run with Docker

Docker Compose starts PostgreSQL and the API. On first startup, the API
container applies Prisma migrations, seeds the sample users/books/loans from
`prisma/seed-data.ts`, and then starts the server.

```sh
docker compose up --build
```

The API listens at `http://localhost:3000`. To stop it, press `Ctrl+C` and run
`docker compose down`. The database volume is preserved when containers stop.
To view logs use `docker compose logs -f api`.

For local development without a containerized API, copy `.env.example` to
`.env`, run `docker compose up -d db`, then run `npm install`,
`npm run db:generate`, `npm run db:migrate`, `npm run db:seed`, and
`npm run start:dev`.

Endpoint definitions and the relationship diagram are in
[Appendix B](docs/appendix-b-api-contract.md) and [the ERD](docs/erd.md).

## Checks

```sh
npm run build
npm test
npm run lint
```
