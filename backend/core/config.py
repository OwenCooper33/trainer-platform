from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    api_v1_str: str = "/api"
    secret_key: str = "change-me"
    access_token_expire_minutes: int = 60 * 24
    algorithm: str = "HS256"

    database_url: str = (
        "postgresql+psycopg2://postgres:postgres@postgres:5432/trainer"
    )
    redis_url: str = "redis://redis:6379/0"

    celery_broker_url: str = "redis://redis:6379/1"
    celery_result_backend: str = "redis://redis:6379/2"

    fit_storage_path: str = "./storage/fit"


@lru_cache
def get_settings() -> "Settings":
    return Settings()


settings = get_settings()
