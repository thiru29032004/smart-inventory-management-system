# API Overview

_Status: only `/api/health` exists as of Phase 1. Endpoints are documented here as each
module ships, matching the Postman collection._

## Conventions
- Base path: `/api`
- Auth: `Authorization: Bearer <jwt>` (added Phase 2)
- Errors: consistent JSON shape via GlobalExceptionHandler - see backend README

## Endpoints

### Health
`GET /api/health` -> `{ status, service, timestamp }`
