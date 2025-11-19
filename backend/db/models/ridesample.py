from sqlalchemy import Column, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship

from backend.db.session import Base


class RideSample(Base):
    __tablename__ = "ride_samples"

    id = Column(Integer, primary_key=True)
    ride_id = Column(Integer, ForeignKey("rides.id"), index=True, nullable=False)
    ts_offset_s = Column(Integer, nullable=False)
    power = Column(Float, nullable=True)
    hr = Column(Float, nullable=True)
    cadence = Column(Float, nullable=True)

    ride = relationship("Ride", back_populates="samples")
