from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from backend.core.config import settings
from backend.routers import auth, workouts, rides, calendar, analytics

app = FastAPI(title="Trainer Platform", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

fit_storage = Path(settings.fit_storage_path)
fit_storage.mkdir(parents=True, exist_ok=True)
app.mount("/fit-files", StaticFiles(directory=str(fit_storage)), name="fit-files")

app.include_router(auth.router, prefix=f"{settings.api_v1_str}/auth", tags=["auth"])
app.include_router(workouts.router, prefix=f"{settings.api_v1_str}/workouts", tags=["workouts"])
app.include_router(rides.router, prefix=f"{settings.api_v1_str}/rides", tags=["rides"])
app.include_router(calendar.router, prefix=f"{settings.api_v1_str}/calendar", tags=["calendar"])
app.include_router(analytics.router, prefix=f"{settings.api_v1_str}/analytics", tags=["analytics"])


@app.get("/health")
def health_check() -> dict[str, str]:
    """Simple health endpoint for readiness probes."""
    return {"status": "ok"}
