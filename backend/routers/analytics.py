from fastapi import APIRouter, Depends

from backend.db import models
from backend.routers.auth import get_current_user

router = APIRouter()


@router.get("/summary")
def analytics_summary(current_user: models.User = Depends(get_current_user)):
    return {"detail": f"Analytics summary for user {current_user.id} is coming soon"}
