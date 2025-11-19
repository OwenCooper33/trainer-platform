from datetime import datetime

from sqlalchemy import Column, Integer, ForeignKey, DateTime, Float, String
from sqlalchemy.orm import relationship

from backend.db.session import Base


class Ride(Base):
    __tablename__ = "rides"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    start_time = Column(DateTime, default=datetime.utcnow, nullable=False)
    duration_s = Column(Integer, nullable=False, default=0)
    tss = Column(Float, nullable=False, default=0)
    if_value = Column(Float, nullable=False, default=0)
    np = Column(Float, nullable=False, default=0)
    source = Column(String, nullable=False, default="upload")

    user = relationship("User", back_populates="rides")
    samples = relationship("RideSample", back_populates="ride", cascade="all, delete-orphan")
