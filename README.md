# Trainer Platform

Trainer Platform is a TrainerRoad-inspired stack that combines a Next.js web client, FastAPI backend, Celery worker, and Dockerized infrastructure for analytics-heavy indoor training workflows.

## Stack Overview

- **Web**: Next.js 14 + TypeScript + TailwindCSS, React Query, Axios, Recharts.
- **Backend**: FastAPI + SQLAlchemy + Alembic migrations, JWT auth, workout/ride APIs.
- **Worker**: Celery + Redis background processing for FIT uploads.
- **Database**: Postgres 15 for relational data.
- **Messaging**: Redis 7 for Celery broker/result backend.
- **Infra**: Dockerfiles & Compose wiring plus env templates and Redis config.

```
trainer-platform/
├── web/        # Next.js app with public + authenticated surfaces
├── backend/    # FastAPI service, models, routers, alembic migration
├── worker/     # Celery worker processing FIT files
├── infra/      # Docker-compose stack, Dockerfiles, env templates
└── README.md
```

## Getting Started (Docker Compose)

1. **Copy environment template & adjust secrets as needed**
   ```bash
   cd trainer-platform
   cp infra/env.example infra/.env
   # edit infra/.env to tweak database passwords, NEXT_PUBLIC_API_URL, etc.
   ```
2. **Boot the stack**
   ```bash
   cd infra
   docker-compose --env-file ./.env up --build
   ```
   - Postgres → `localhost:5432`
   - Redis → `localhost:6379`
   - FastAPI backend → `http://localhost:8000`
   - Next.js web → `http://localhost:3000`
3. **Try it out**
   - Visit `http://localhost:3000` for the landing page, sign up, then explore `/app` routes.
   - Upload a `.fit` file under **Rides → Upload FIT** to enqueue worker processing.

> `docker-compose` automatically runs Alembic migrations before starting FastAPI. FIT uploads are stored under the shared `fit_data` volume (`/data/fit` inside containers).

## Development Workflow

You can also run each service locally without Docker.

### Backend API
```bash
cd trainer-platform/backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
uvicorn backend.main:app --reload --port 8000
```
Environment variables are loaded from `.env` (copy `infra/env.example` into `backend/.env` or export your own values).

### Celery Worker
```bash
cd trainer-platform
source backend/.venv/bin/activate  # reuse dependencies
celery -A worker.celery_app.celery_app worker -l info
```
Ensure Redis & Postgres are running (via Docker or local installs) and that env vars match.

### Web App
```bash
cd trainer-platform/web
npm install
npm run dev -- --port 3000
```
Set `NEXT_PUBLIC_API_URL` (e.g. `http://localhost:8000/api`) in `web/.env.local` when running locally.

## Uploading FIT Files

- From the UI: Navigate to `/app/rides`, pick a `.fit` file, and click **Upload FIT**.
- Via `curl`:
  ```bash
  curl -X POST "http://localhost:8000/api/rides/upload" \
    -H "Authorization: Bearer <TOKEN>" \
    -F "file=@/path/to/ride.fit"
  ```
The backend writes the file to shared storage and enqueues `process_fit_file`. The worker parses (placeholder parser) and seeds `rides` + `ride_samples` rows, which appear in `/app/rides` once React Query refetches.

## Extending the System

- **Analytics & Calendar**: Expand `backend/routers/analytics.py` and `calendar.py` with actual computations, then surface data on new React pages.
- **Workout Builder**: Replace the placeholder JSON with a true interval editor and persist structure details.
- **FIT Parsing**: Swap the mocked parser inside `worker/tasks/process_fit.py` with `fitdecode` to extract real metrics.
- **Auth**: Integrate refresh tokens or OAuth providers and persist sessions server-side.
- **Infra**: Introduce Traefik/nginx for TLS termination, add monitoring (Prometheus, Grafana), or wire CI/CD for deployments.

## Notes

- Middleware in `web/middleware.ts` protects `/app` routes by checking a lightweight auth cookie set after login/signup.
- React Query hooks (`useUser`, `useWorkouts`, `useRides`) ensure every page exercises the FastAPI endpoints.
- Alembic initial migration (`backend/alembic/versions/0001_create_initial_tables.py`) seeds all SQLAlchemy models so the stack is instantly usable.
