# Architecture

_Status: Phase 1 skeleton. Expanded as each module is built._

## Overview
StockPilot is a modular monolith: one Spring Boot backend, one React (Vite) frontend,
one PostgreSQL database. No microservices, no message queues — the domain doesn't need them.

## Backend layering
```
controller/  -> thin, request/response mapping only
service/     -> business logic, @Transactional boundaries
repository/  -> Spring Data JPA, data access only
entity/      -> JPA-mapped domain objects
dto/         -> request/response shapes exposed over REST
mapper/      -> entity <-> DTO conversion
security/    -> JWT filter, user details, role checks (Phase 2)
exception/   -> GlobalExceptionHandler and custom exceptions
config/      -> CORS, security, beans
```

## Why PostgreSQL instead of MySQL 8.4
The original spec called for MySQL. Genuinely free, persistent MySQL hosting isn't available
from established providers as of this build (Railway is trial-credit only, PlanetScale dropped
its free tier). Render's free managed Postgres is the reliable free option, and since the app
uses Spring Data JPA/Hibernate, the swap only touched the driver dependency and the JDBC URL —
no entity, service, or query logic changed. Moving back to MySQL later is a config change, not
a rewrite.

## Request flow
`React (Vercel)` → HTTPS → `Spring Boot (Render)` → `PostgreSQL (Render)`

## Deployment topology
- Frontend: static build on Vercel
- Backend: Docker container on Render (free web service, spins down after 15 min idle —
  first request after idle takes 30-60s)
- Database: Render managed Postgres (free tier)
