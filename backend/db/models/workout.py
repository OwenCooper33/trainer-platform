from sqlalchemy import Column, Integer, String, JSON, ForeignKey
from sqlalchemy.orm import relationship

from backend.db.session import Base


class Workout(Base):
    __tablename__ = "workouts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    focus = Column(String, nullable=False)
    duration_s = Column(Integer, nullable=False)
    tss_est = Column(Integer, nullable=False)
    structure_json = Column(JSON, nullable=False)

    user = relationship("User", back_populates="workouts")
