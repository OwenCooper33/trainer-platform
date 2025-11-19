from fastapi import APIRouter, Depends

from backend.db import models
from backend.routers.auth import get_current_user

router = APIRouter()


@router.get("/")
def calendar_placeholder(current_user: models.User = Depends(get_current_user)):
    return {"detail": f"Calendar data for user {current_user.id} will live here"}
