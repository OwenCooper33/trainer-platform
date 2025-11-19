from typing import Any

from pydantic import BaseModel


class WorkoutBase(BaseModel):
    name: str
    focus: str
    duration_s: int
    tss_est: int
    structure_json: dict[str, Any]


class WorkoutCreate(WorkoutBase):
    pass


class WorkoutRead(WorkoutBase):
    id: int

    class Config:
        orm_mode = True
