# StockPilot

**Know your stock. Run your business.**

Smart inventory and sales management system for small businesses. Modular monolith:
React (Vite) frontend, Spring Boot backend, PostgreSQL database.

> This README is intentionally minimal during development. It's replaced with full
> documentation (screenshots, API overview, setup, deployment) at the end of the build,
> per the project's own phased plan.

## Build status

| Phase | Scope | Status |
|---|---|---|
| 1 | Project setup, backend/DB connection, frontend shell | ✅ Done |
| 2 | Authentication | ⏳ Not started |
| 3 | Categories, Suppliers, Products | ⏳ Not started |
| 4 | Inventory | ⏳ Not started |
| 5 | Purchases, Sales | ⏳ Not started |
| 6 | Dashboard, Reports | ⏳ Not started |
| 7 | UI polish, responsive, empty/error/loading states | ⏳ Not started |
| 8 | Testing | ⏳ Not started |
| 9 | Documentation | ⏳ Not started |
| 10 | Deployment | 🔧 Config ready, not yet deployed |

## Stack
- Frontend: React, Vite, React Router, Axios, Recharts, Lucide React
- Backend: Java 21, Spring Boot 3.5, Spring Data JPA, Spring Security, JWT
- Database: PostgreSQL (see `docs/architecture.md` for why not MySQL)

## Local development
See `backend/README.md` and `frontend/README.md`.

## Deployment
See the deployment guide provided alongside this project for exact steps
(Render for backend + database, Vercel for frontend).
