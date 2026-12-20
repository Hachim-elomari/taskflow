
# TaskFlow

[![CI/CD](https://github.com/Hachim-elomari/taskflow/actions/workflows/ci.yml/badge.svg)](https://github.com/Hachim-elomari/taskflow/actions/workflows/ci.yml)

TaskFlow is a containerized REST API for task management, built with Node.js, TypeScript, Express and SQLite.

The project demonstrates backend development, automated testing, containerization, CI/CD and DevSecOps practices.

## Features

- Complete CRUD operations for tasks
- Task completion management
- Input validation and centralized error handling
- Persistent SQLite database
- 13 automated integration tests
- Multi-stage Docker build
- Non-root container execution
- Automated vulnerability scanning with Trivy
- Automated Docker image publishing to GHCR

## Tech Stack

| Category | Technology |
|---|---|
| Runtime | Node.js 24 LTS |
| Language | TypeScript |
| Framework | Express |
| Database | SQLite |
| Testing | Jest, Supertest |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Security | Trivy, npm audit |
| Container Registry | GitHub Container Registry |

## Application Architecture

```mermaid
flowchart TD
    A[HTTP Client] --> B[Express API]
    B --> C[Routes]
    C --> D[Controllers]
    D --> E[Repository]
    E --> F[(SQLite Database)]
```

The application separates routing, request handling and data access to improve maintainability.

## Quick Start

Run the published Docker image without cloning the repository:

```bash
docker pull ghcr.io/hachim-elomari/taskflow:latest

docker run -d --name taskflow -p 3000:3000 -v taskflow-data:/app/data ghcr.io/hachim-elomari/taskflow:latest
```

The API is available at:

http://localhost:3000

Health check:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## Local Development

Prerequisites:

- Node.js 24
- npm
- Git

```bash
git clone https://github.com/Hachim-elomari/taskflow.git
cd taskflow
npm ci
npm run dev
```

Build and run:

```bash
npm run build
npm start
```

## Docker Compose

```bash
docker compose up --build -d
```

Check container status and logs:

```bash
docker compose ps
docker compose logs api
```

Stop the application:

```bash
docker compose down
```

SQLite data is preserved using a named Docker volume.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check |
| GET | /tasks | List all tasks |
| GET | /tasks/:id | Get a task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| PATCH | /tasks/:id/complete | Complete a task |
| DELETE | /tasks/:id | Delete a task |

### Create a Task

POST /tasks

```json
{
  "title": "Deploy TaskFlow",
  "description": "Validate the CI/CD pipeline"
}
```

### Update a Task

PUT /tasks/1

```json
{
  "title": "Deploy TaskFlow",
  "description": "Pipeline validated",
  "completed": true
}
```

## Automated Testing

```bash
npm test
```

The test suite includes 13 integration tests covering:

- Health endpoint
- CRUD operations
- Task completion
- Input validation
- Invalid identifiers
- Missing resources
- Invalid JSON
- Unknown routes

Tests use an isolated in-memory SQLite database.

## CI/CD Pipeline

```mermaid
flowchart TD
    A[Git Push or Pull Request] --> B[Install Dependencies]
    B --> C[TypeScript Build]
    C --> D[Automated Tests]
    D --> E[Docker Build]
    E --> F[Trivy Vulnerability Report]
    F --> G[Security Gate]
    G -->|Pass| H{Push to main?}
    G -->|Fail| I[Pipeline Failure]
    H -->|Yes| J[Publish Image to GHCR]
    H -->|No| K[Validation Complete]
```

GitHub Actions automatically builds and tests the application, scans the Docker image and publishes the scanned image on successful pushes to the main branch.

Published images are tagged with:

- latest
- Git commit SHA

Container registry:

https://github.com/Hachim-elomari/taskflow/pkgs/container/taskflow

## DevSecOps

Security measures implemented:

- Multi-stage Docker build
- Non-root runtime user
- Production-only npm dependencies
- Removal of npm, npx and Corepack from the runtime image
- Debian package updates
- Automated Trivy vulnerability scanning
- Security gate for fixable HIGH and CRITICAL vulnerabilities

### Security Scan Results

During development, Docker hardening reduced HIGH and CRITICAL vulnerability findings from 32 to 10.

| Severity | Before | After |
|---|---:|---:|
| HIGH | 31 | 9 |
| CRITICAL | 1 | 1 |
| Total | 32 | 10 |

Overall reduction: 68.75%.

The post-hardening local scan detected no HIGH or CRITICAL vulnerabilities in the application's Node.js dependencies.

The remaining findings were associated with Debian packages and had no fixed version listed in the scan report.

The CI pipeline reports all HIGH and CRITICAL findings but blocks publication only when fixable findings of these severities are detected.

Unfixed vulnerabilities remain residual security risks.

At the time of the development audit, npm audit reported zero production dependency vulnerabilities and 18 moderate development dependency findings.

Scan results may change as vulnerability databases and dependencies evolve.

## Project Structure

```text
taskflow/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── controllers/
│   ├── db/
│   ├── repositories/
│   ├── routes/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── tests/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── jest.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Current Scope and Limitations

- REST API without a frontend
- No authentication or authorization
- SQLite-based persistence
- Continuous Delivery through GHCR
- No automated deployment to a remote server
- Residual vulnerabilities require ongoing monitoring

## Author

Mohammed Hachim ELOMARI

Academic and personal portfolio project focused on Backend Development, DevOps and DevSecOps.

GitHub: https://github.com/Hachim-elomari
