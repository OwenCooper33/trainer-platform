from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.db import models
from backend.db.session import get_db
from backend.routers.auth import get_current_user
from backend.schemas import workout as workout_schemas

router = APIRouter()


@router.get("/", response_model=List[workout_schemas.WorkoutRead])
def list_workouts(
    db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)
):
    return (
        db.query(models.Workout)
        .filter(models.Workout.user_id == current_user.id)
        .order_by(models.Workout.id.desc())
        .all()
    )


@router.get("/{workout_id}", response_model=workout_schemas.WorkoutRead)
def get_workout(
    workout_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    workout = (
        db.query(models.Workout)
        .filter(models.Workout.id == workout_id, models.Workout.user_id == current_user.id)
        .first()
    )
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    return workout


@router.post("/", response_model=workout_schemas.WorkoutRead, status_code=201)
def create_workout(
    workout_in: workout_schemas.WorkoutCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    workout = models.Workout(
        user_id=current_user.id,
        name=workout_in.name,
        focus=workout_in.focus,
        duration_s=workout_in.duration_s,
        tss_est=workout_in.tss_est,
        structure_json=workout_in.structure_json,
    )
    db.add(workout)
    db.commit()
    db.refresh(workout)
    return workout
