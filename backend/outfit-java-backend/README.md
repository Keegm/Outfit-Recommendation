# Outfit Java Backend (Spring Boot)

A production-ready skeleton for your outfit website using **Java 17**, **Spring Boot 3**, and a clean layered architecture.
Includes a **rule engine hook** you can implement with your own logic (or integrate Drools later).

## Features
- Spring Boot 3 (Web, Validation, Data JPA)
- H2 in dev; Postgres-ready via profiles
- Entities: `User`, `Item`, `Outfit` (+ junction)
- DTOs + Validation + Global error handling
- Services with business logic
- Rule engine abstraction (`RuleEngine`, `RuleService`)
- OpenAPI via springdoc
- Docker Compose for Postgres

## Quickstart (Dev, H2)
```bash
mvn spring-boot:run
# API at http://localhost:8080
# Swagger UI at http://localhost:8080/swagger-ui/index.html
```

## Switch to Postgres (Docker)
```bash
docker compose up -d
mvn -Dspring-boot.run.profiles=postgres spring-boot:run
```

## API sketch
- `GET /health`
- `POST /api/auth/signup` (body: `email`, `displayName`, `password`)
- `POST /api/auth/signin`
- `POST /api/auth/admin/signup` (body: `email`, `displayName`, `password`)
- `POST /api/auth/admin/signin`
- `GET /api/items?type=&season=&userId=`
- `POST /api/items`
- `GET /api/items/{id}`
- `PATCH /api/items/{id}`
- `DELETE /api/items/{id}`

- `GET /api/outfits?userId=`
- `POST /api/outfits` (body: `title`, `occasion`, `itemIds[]`)
- `GET /api/outfits/{id}`
- `PATCH /api/outfits/{id}`
- `DELETE /api/outfits/{id}`
- `GET /api/recommendations/outfit?userId=&season=&occasion=` (returns four-piece suggestion)

- `GET /api/users`
- `GET /api/users/me` (stubbed for now)
- `POST /api/users`

Admin bootstraps from `application.yml` overrides (defaults to `admin@example.com` / `admin123`). Configure with `admin.email`, `admin.password`, and `admin.display-name`.

## Rule Engine
Add rules in `src/main/resources/rules/` and implement `RuleEngine` accordingly.
A `SimpleRuleEngine` is provided as a placeholder (e.g., "suggest if seasons match").

## Build
```bash
mvn clean package
java -jar target/outfit-java-backend-0.1.0.jar
```
