from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class RideBase(BaseModel):
    duration_s: int
    tss: float
    if_value: float
    np: float
    source: str


class RideRead(RideBase):
    id: int
    start_time: datetime

    class Config:
        orm_mode = True


class RideSample(BaseModel):
    id: int
    ts_offset_s: int
    power: Optional[float]
    hr: Optional[float]
    cadence: Optional[float]

    class Config:
        orm_mode = True


class RideDetail(RideRead):
    samples: List[RideSample]
