# Taskboard: Task Management System
Create, view, edit, delete, search and filter tasks, stored permanently in PostgreSQL.

**Stack:** React + Vite, Axios, CSS, Node.js, Express, Zod, Helmet, CORS, Prisma, PostgreSQL, Vitest + Supertest.

## Structure
- `client/src`: `App.jsx` (screens), `api.js` (Axios), `styles.css`
- `server/src`: routes → controllers → services, plus validators and middleware
- `server/prisma`: schema, migration, seed
- `server/test`: API tests

## Setup (Windows PowerShell)
Needs Node.js 20.19+ or 22.12+, and Docker Desktop or PostgreSQL.

    cd task-manager
    Copy-Item server/.env.example server/.env
    Copy-Item client/.env.example client/.env
    docker compose up -d
    npm run install:all
    npm run db:migrate
    npm run db:seed
    npm run dev

App: http://localhost:5173. API health: http://localhost:5000/api/health

**Without Docker:** skip `docker compose`, run this in `psql` as the postgres user, and change the port in `server/.env` if yours is not 5432:

    CREATE USER taskuser WITH PASSWORD 'localdev';
    CREATE DATABASE taskdb OWNER taskuser;

The password is for local development only. `.env` files are ignored by Git.

## Commands
`npm test` (uses a separate `test` schema, set by `TEST_DATABASE_URL`), `npm run build`, `npm run db:migrate`, `npm run db:seed` (adds samples only if the table is empty).

## API
| Method | Endpoint | Result |
|---|---|---|
| GET | /api/health | 200 |
| GET | /api/tasks?search=api&status=TODO&priority=HIGH | 200, list |
| GET | /api/tasks/:id | 200 or 404 |
| POST | /api/tasks | 201 or 400 |
| PUT | /api/tasks/:id | 200 (send only changed fields) |
| DELETE | /api/tasks/:id | 204 or 404 |

    Invoke-RestMethod http://localhost:5000/api/tasks -Method Post -ContentType application/json -Body '{"title":"Demo","priority":"HIGH","dueDate":"2027-01-10"}'

## How CRUD works
React → Axios → Express route → controller (Zod validates) → service → Prisma → PostgreSQL. The reply travels back and React reloads the list. Create is POST, read is GET, update is PUT, delete is DELETE.

## Troubleshooting
- **Cannot reach the server:** check the API terminal and `client/.env`.
- **Database connection error (P1001):** start Docker or PostgreSQL.
- **Port 5432 busy:** use `"5433:5432"` in `docker-compose.yml` and port 5433 in both database URLs.
- **Client did not initialize:** run `npm run db:migrate`.

## Presenting it
"I built a full-stack task manager. React shows the dashboard, an Express REST API validates each request, and Prisma saves the data in PostgreSQL, so tasks remain after a restart."

## Viva questions
1. **What is a REST API?** URLs plus HTTP methods that let the frontend work with data.
2. **Why Prisma?** It defines the schema, runs migrations and builds safe queries.
3. **Why validate on the server?** Browser checks can be bypassed.
4. **What is CORS?** A browser rule; the API allows only the frontend's address.
5. **What is a migration?** A saved, repeatable change to the database structure.
