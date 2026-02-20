# devops-mini-prod-stack

Production-style mini stack with a Node.js API behind Nginx, fully containerized and CI-checked.

## Why This Repo

This project demonstrates a realistic baseline for shipping a backend service:
- Reverse proxy in front of the app
- Health checks and startup ordering
- Container hardening (multi-stage build, non-root runtime)
- Lint + test automation in GitHub Actions

## Stack

- Node.js 20 + Express
- Nginx 1.27 (reverse proxy)
- Docker Compose
- ESLint + Prettier
- Jest + Supertest
- GitHub Actions (CI)

## Architecture

```text
Client -> Nginx (:80) -> API (:3000)
```

### Request Flow Diagram

```mermaid
flowchart LR
  U[User / Client] -->|HTTP :80| N[Nginx Container]
  N -->|proxy_pass| A[API Container<br/>Node.js + Express :3000]
  A -->|GET / or /health| N
  N --> U
```

## Project Structure

```text
devops-mini-prod-stack/
  .github/
    workflows/
      ci.yml
  api/
    src/
      server.js
    tests/
      server.test.js
    package.json
    package-lock.json
    Dockerfile
    .dockerignore
    .eslintrc.json
    .prettierrc
  nginx/
    nginx.conf
  docker-compose.yml
  .env.example
  .editorconfig
  .gitignore
  README.md
  LICENSE
```

## Quick Start

1. Create `.env` from example.
```bash
cp .env.example .env
```
PowerShell:
```powershell
Copy-Item .env.example .env
```

2. Build and start services.
```bash
docker compose up --build -d
```

3. Validate endpoints.
- `http://localhost/`
- `http://localhost/health`

4. Stop services.
```bash
docker compose down
```

## Local Quality Checks

Run from `api/`:

```bash
npm ci
npm run lint
npm test
```

## CI

Workflow: `.github/workflows/ci.yml`

Pipeline steps:
- Install dependencies with `npm ci`
- Run ESLint
- Run Jest tests
- Build Docker image

## Roadmap

- Add TLS termination and HTTP to HTTPS redirect
- Add structured logging and request IDs
- Add image scanning (Trivy) in CI
- Add deployment workflow (staging/production)

## License

MIT
