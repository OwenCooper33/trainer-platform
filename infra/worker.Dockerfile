FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONPATH=/app

WORKDIR /app

COPY backend/requirements.txt /app/backend/requirements.txt
COPY worker/requirements.txt /app/worker/requirements.txt
RUN pip install --no-cache-dir -r /app/backend/requirements.txt \
    && pip install --no-cache-dir -r /app/worker/requirements.txt

COPY backend /app/backend
COPY worker /app/worker

WORKDIR /app

CMD ["celery", "-A", "worker.celery_app.celery_app", "worker", "-l", "info"]
