# StockPilot Backend

Spring Boot 3.5 / Java 21 API. Modular monolith — see `docs/architecture.md` at the repo root.

## Local setup
1. Copy `.env.example` to `.env` and fill in a local Postgres URL, username, password,
   and a JWT secret (`openssl rand -base64 48`).
2. Export those variables into your shell (Spring Boot doesn't read `.env` files natively —
   use `export $(cat .env | xargs)` on macOS/Linux, or your IDE's run-config env vars).
3. `mvn spring-boot:run`
4. Confirm it's up: `GET http://localhost:8080/api/health`

## Build
```
mvn clean package
```
Produces `target/stockpilot-backend.jar`.

## Docker
```
docker build -t stockpilot-backend .
docker run -p 8080:8080 --env-file .env stockpilot-backend
```

## Tests
```
mvn test
```
