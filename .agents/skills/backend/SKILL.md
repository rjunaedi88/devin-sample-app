---
name: backend
description: How to build, run, and test the devin-sample-app backend (Spring Boot, Java 24, Maven, PostgreSQL). Use when working in the backend/ directory.
---

# backend

Spring Boot REST API for devin-sample-app.

- Location: `backend/`
- Language/build: Java 24, Maven (use the bundled wrapper `./mvnw`)
- Database: PostgreSQL (see root `docker-compose.yml`)
- Main class: `com.example.devinsampleapp.DevinSampleAppApplication`

## Prerequisites

- Java 24 — install via SDKMAN: `sdk install java 24-tem`
  (binaries also reachable at `~/.sdkman/candidates/java/current/bin`)
- Docker (for local PostgreSQL)

## Commands (run from `backend/`)

```bash
./mvnw spring-boot:run        # run API on http://localhost:8080
./mvnw test                   # run tests (in-memory H2, no DB needed)
./mvnw -q dependency:go-offline  # pre-fetch dependencies
./mvnw clean package          # build the jar
```

## Configuration

Datasource is configurable via environment variables (defaults target the
local docker-compose Postgres):

- `SPRING_DATASOURCE_URL` (default `jdbc:postgresql://localhost:5432/devin_sample_app`)
- `SPRING_DATASOURCE_USERNAME` (default `postgres`)
- `SPRING_DATASOURCE_PASSWORD` (default `postgres`)
- `SERVER_PORT` (default `8080`)

Tests use H2 configured in `backend/src/test/resources/application.properties`,
so they do NOT require a running PostgreSQL.

## Endpoints

- `GET /api/hello` → `{"message": "...", "timestamp": "..."}`

Smoke check after starting: `curl http://localhost:8080/api/hello`

## Coding standards

- Follow SOLID principles; prefer constructor injection.
- Use records for DTOs where appropriate.
- Write unit tests for service logic (JUnit 5 + Mockito).
- Keep a meaningful package structure under `com.example.devinsampleapp`.
