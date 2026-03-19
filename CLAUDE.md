# Project — applies to this repo

## Tech Stack
- Runtime: Node.js with TypeScript (tsx, no build step)
- Framework: Express.js
- Testing: Vitest
- Auth: JSON Web Tokens (jsonwebtoken)

## Architecture
- `src/api/` — Route handlers (one file per resource)
- `src/auth/` — Authentication logic
- `src/data/` — Data access layer (in-memory store)
- `src/types/` — Shared TypeScript interfaces
- `tests/` — Unit tests mirroring src structure

## Conventions
- Use conventional commits (feat:, fix:, test:, docs:)
- Single quotes, 2-space indent, trailing commas (Prettier)
- Prefer explicit types over `any`
- Export functions, not classes
- Tests go in `tests/` with `.test.ts` suffix

## API Design
- RESTful routes under `/api/`
- JSON request/response bodies
- HTTP status codes: 200 OK, 201 Created, 204 No Content, 401 Unauthorized, 404 Not Found
