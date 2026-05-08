from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    database_url: Optional[str] = None
    anthropic_api_key: str
    google_api_key: Optional[str] = None
    ai_provider: str = "ollama"  # Options: "ollama", "gemini", "claude"
    ollama_url: str = "http://localhost:11434"
    environment: str = "development"
    debug: bool = True
    db_user: Optional[str] = None
    db_password: Optional[str] = None
    db_name: Optional[str] = None

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
