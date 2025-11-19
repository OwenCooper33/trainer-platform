from celery import Celery

from backend.core.config import settings

celery_app = Celery(
    "trainer_platform",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
)

celery_app.autodiscover_tasks(["worker.tasks"])
