from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    API_KEY: str

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()