from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    app_env: str = "development"
    cors_origins: List[str] = ["*"]

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
