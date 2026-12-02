# Smart Service Desk API

A RESTful customer support API built with Node.js, TypeScript, Express 5, Prisma and PostgreSQL.

Developed to explore backend engineering concepts through a practical complaint management system.

## Features

- JWT authentication and role-based authorization.
- Customer and agent access control.
- Complaint creation and management.
- Resource ownership and access restrictions.
- Filtering, sorting and pagination.
- Complaint status transitions and business rules.
- Optimistic locking for concurrent updates.
- Request validation and centralized error handling.
- Automated integration tests.

## Tech Stack

- Node.js & TypeScript
- Express 5
- PostgreSQL & Prisma ORM
- Zod
- JWT & bcrypt
- Vitest & Supertest
- Docker

## Getting Started

### Prerequisites

Node.js, pnpm and Docker.

### Installation

```bash
git clone https://github.com/manuelbento19/smart-service-desk.git
cd smart-service-desk
pnpm install
```

Configure your environment variables in `.env`, then start PostgreSQL:

```bash
docker compose up -d
```

Run migrations:

```bash
pnpm exec prisma migrate dev
```

Start the development server:

```bash
pnpm dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | List complaints |
| GET | `/api/complaints/:id` | Get complaint |
| PATCH | `/api/complaints/:id/status` | Update complaint status |
| GET | `/health` | Health check |

Complaint endpoints require JWT authentication. Status updates are restricted to agents.

## Testing

```bash
pnpm exec dotenv run -f .env.test -- pnpm test
```

Type-check:

```bash
pnpm exec tsc --noEmit
```

## Author

**Manuel Bento** — Software Developer & Product Builder

[GitHub](https://github.com/manuelbento19) · [Portfolio](https://bentooo.vercel.app) · [LinkedIn](https://linkedin.com/in/manuel-bento/)