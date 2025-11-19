from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship

from backend.db.session import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    workouts = relationship("Workout", back_populates="user", cascade="all, delete-orphan")
    rides = relationship("Ride", back_populates="user", cascade="all, delete-orphan")
    ftp_history = relationship("FTPHistory", back_populates="user")
