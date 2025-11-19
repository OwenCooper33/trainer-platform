import shutil
from pathlib import Path
from typing import List
from uuid import uuid4

from celery import Celery
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session, selectinload

from backend.core.config import settings
from backend.db import models
from backend.db.session import get_db
from backend.routers.auth import get_current_user
from backend.schemas import ride as ride_schemas

router = APIRouter()
celery_app = Celery(
    "trainer_platform_backend",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
)
fit_storage = Path(settings.fit_storage_path)
fit_storage.mkdir(parents=True, exist_ok=True)


@router.get("/", response_model=List[ride_schemas.RideRead])
def list_rides(
    db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)
):
    return (
        db.query(models.Ride)
        .filter(models.Ride.user_id == current_user.id)
        .order_by(models.Ride.start_time.desc())
        .all()
    )


@router.get("/{ride_id}", response_model=ride_schemas.RideDetail)
def get_ride(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    ride = (
        db.query(models.Ride)
        .options(selectinload(models.Ride.samples))
        .filter(models.Ride.id == ride_id, models.Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        raise HTTPException(status_code=404, detail="Ride not found")
    return ride


@router.post("/upload", status_code=202)
async def upload_ride(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    if not file.filename.lower().endswith(".fit"):
        raise HTTPException(status_code=400, detail="Only .fit files are accepted")
    ride_dir = fit_storage / str(current_user.id)
    ride_dir.mkdir(parents=True, exist_ok=True)
    destination = ride_dir / f"{uuid4()}.fit"
    with destination.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    celery_app.send_task(
        "process_fit_file",
        args=[str(destination), current_user.id],
    )
    return {"detail": "Ride uploaded and queued for processing"}
