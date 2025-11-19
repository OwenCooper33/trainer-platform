import random
from datetime import datetime
from pathlib import Path
from typing import List

from celery import shared_task
from sqlalchemy.orm import Session

from backend.db.session import SessionLocal
from backend.db import models


def fake_fit_parser(file_path: Path) -> List[dict]:
    """Generate placeholder sample data."""
    samples = []
    ts = 0
    for _ in range(60):
        samples.append(
            {
                "ts_offset_s": ts,
                "power": random.randint(100, 300),
                "hr": random.randint(120, 170),
                "cadence": random.randint(80, 100),
            }
        )
        ts += 5
    return samples


@shared_task(name="process_fit_file")
def process_fit_file(file_path: str, user_id: int) -> None:
    path = Path(file_path)
    if not path.exists():
        return

    samples = fake_fit_parser(path)

    db: Session = SessionLocal()
    try:
        ride = models.Ride(
            user_id=user_id,
            start_time=datetime.utcnow(),
            duration_s=len(samples) * 5,
            tss=random.random() * 50,
            if_value=0.8,
            np=250,
            source="upload",
        )
        db.add(ride)
        db.flush()

        db.bulk_save_objects(
            [
                models.RideSample(
                    ride_id=ride.id,
                    ts_offset_s=s["ts_offset_s"],
                    power=s["power"],
                    hr=s["hr"],
                    cadence=s["cadence"],
                )
                for s in samples
            ]
        )
        db.commit()
    finally:
        db.close()

    # Optionally remove processed file
    try:
        path.unlink()
    except FileNotFoundError:
        pass
