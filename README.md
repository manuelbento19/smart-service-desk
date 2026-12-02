# Smart Service Desk API

A RESTful customer support API built with Node.js, TypeScript, Express 5, Prisma and PostgreSQL.

Developed to explore backend engineering concepts through a practical complaint management system inspired by real-world customer support operations.

## Features

- JWT authentication and role-based authorization.
- Customer and agent access control.
- Complaint creation and management.
- Resource ownership and access restrictions.
- Filtering, sorting and pagination (offset and cursor-based).
- Complaint status transitions and business rules.
- Optimistic locking for concurrent updates.
- Request validation with Zod.
- Centralized error handling.
- API documentation with OpenAPI 3.1 and Swagger UI.
- Security headers and rate limiting.
- Automated integration tests.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express 5
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** Zod
- **API Documentation:** OpenAPI 3.1, Zod-to-OpenAPI and Swagger UI
- **Authentication:** JWT and bcrypt
- **Testing:** Vitest and Supertest
- **Infrastructure:** Docker

## Architecture

The project follows a modular architecture with separation of concerns:

- **Controllers:** Handle HTTP requests and responses.
- **Services:** Implement business rules and application logic.
- **Repositories:** Encapsulate database operations.
- **Schemas:** Define request validation and API contracts.
- **Middlewares:** Handle authentication, authorization, validation and errors.

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Docker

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

Run database migrations:

```bash
pnpm exec prisma migrate dev
```

Start the development server:

```bash
pnpm dev
```

## API Documentation

Once the development server is running, access the interactive API documentation at:

```text
http://localhost:PORT/api-docs
```

The documentation is generated using OpenAPI 3.1 and Zod-to-OpenAPI, keeping API contracts aligned with request validation schemas.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | List complaints |
| GET | `/api/complaints/cursor` | List complaints using cursor pagination |
| GET | `/api/complaints/:id` | Get complaint by ID |
| PATCH | `/api/complaints/:id/status` | Update complaint status |
| GET | `/health` | Health check |

Complaint endpoints require JWT authentication.

Customers can only access their own complaints, while agents can access complaints across customers. Status updates are restricted to agents.

Public registration creates customer accounts. Agent accounts are provisioned administratively.

## Testing

Run the test suite:

```bash
pnpm exec dotenv run -f .env.test -- pnpm test
```

Run TypeScript type-checking:

```bash
pnpm exec tsc --noEmit
```

## Engineering Concepts

This project explores several backend engineering concepts:

- Modular application architecture.
- RESTful API design.
- Authentication and role-based access control.
- Data ownership and authorization.
- Database transactions.
- Offset and cursor-based pagination.
- Optimistic concurrency control.
- Input validation and API contract documentation.
- Automated testing.

## Author

**Manuel Bento** — Software Developer & Product Builder

[GitHub](https://github.com/manuelbento19) · [Portfolio](https://bentooo.vercel.app) · [LinkedIn](https://linkedin.com/in/manuel-bento/)
