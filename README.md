# devin-sample-app

Sample repository for learning and testing Devin AI.

## Stack

- **Frontend:** React (Vite)
- **Backend:** Java 24 + Spring Boot
- **Database:** PostgreSQL

## Repository structure

```
/
├── frontend/           # React + Vite app
├── backend/            # Spring Boot app (Maven, Java 24)
├── docs/               # Project documentation
├── docker-compose.yml  # Local PostgreSQL
└── .agents/skills/     # Devin skill profiles
```

## Prerequisites

- Java 24 (e.g. via [SDKMAN](https://sdkman.io): `sdk install java 24-tem`)
- Node.js 20+ and npm
- Docker (for local PostgreSQL) or a running PostgreSQL instance

## Getting started

### 1. Start PostgreSQL

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` with database `devin_sample_app`
(user `postgres`, password `postgres`).

### 2. Run the backend

```bash
cd backend
./mvnw spring-boot:run
```

The API is available at http://localhost:8080/api/hello

Datasource settings can be overridden with the `SPRING_DATASOURCE_URL`,
`SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD` environment
variables.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server runs at http://localhost:5173 and proxies `/api` requests to the
backend on port 8080.

## Testing

```bash
# Backend (uses in-memory H2 for tests)
cd backend && ./mvnw test

# Frontend build
cd frontend && npm run build
```
