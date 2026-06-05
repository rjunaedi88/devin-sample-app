---
name: devin-sample-app
description: How to build, run, and test the devin-sample-app full-stack project (React frontend, Spring Boot Java 24 backend, PostgreSQL). Use when working anywhere in this repo.
---

# devin-sample-app

Minimal full-stack reference app for learning and testing Devin AI.

## Stack

- Frontend: React + Vite (`frontend/`)
- Backend: Java 24 + Spring Boot, built with Maven wrapper (`backend/`)
- Database: PostgreSQL (`docker-compose.yml`)

## Prerequisites

- Java 24 — install via SDKMAN: `sdk install java 24-tem`
- Node.js 20+ and npm
- Docker (for local PostgreSQL)

## Commands

### Database
```bash
docker compose up -d        # start PostgreSQL on localhost:5432
```

### Backend (`backend/`)
```bash
./mvnw spring-boot:run      # run API on http://localhost:8080
./mvnw test                 # run tests (uses in-memory H2, no DB needed)
./mvnw clean package        # build the jar
```
Datasource is configurable via `SPRING_DATASOURCE_URL`,
`SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`.

### Frontend (`frontend/`)
```bash
npm install
npm run dev                 # dev server on http://localhost:5173, proxies /api -> :8080
npm run build               # production build
npm run lint                # eslint
```

## Notes

- The frontend dev server proxies `/api` to the backend (see `frontend/vite.config.js`).
- Backend tests do NOT require PostgreSQL — they use H2 configured in
  `backend/src/test/resources/application.properties`.
- Smoke check after starting the backend: `curl http://localhost:8080/api/hello`.

## Coding standards

### Java / Spring Boot
- Follow SOLID principles; prefer constructor injection.
- Use records for DTOs where appropriate.
- Write unit tests for service logic (JUnit 5 + Mockito).
- Use meaningful package structure under `com.example.devinsampleapp`.

### React
- Keep components focused and reusable.
- Keep business logic out of presentational components.
- Follow accessibility best practices.

### PostgreSQL
- Use migrations for schema changes; avoid `SELECT *`.
- Design normalized schemas unless denormalization is justified.
