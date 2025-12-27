from pydantic_settings import BaseSettings, SettingsConfigDict
import os
from typing import List

class Settings(BaseSettings):
    # Load environment variables from a .env file
    model_config = SettingsConfigDict(env_file=os.path.join(os.path.dirname(__file__), '.env'), env_file_encoding='utf-8')

    # Google Gemini Configuration
    GOOGLE_API_KEY: str = "your_google_api_key_here"

    # Qdrant Configuration
    QDRANT_URL: str = "your_qdrant_url_here"
    QDRANT_API_KEY: str = "your_qdrant_api_key_here"

    # CORS Configuration
    # List of allowed origins. Use ["*"] to allow all origins.
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]

# Create a single instance of the settings to be used throughout the application
config = Settings()

# You can print the loaded settings for debugging during startup
# print("Configuration loaded:")
# print(f"  - Google API Key loaded: {'Yes' if config.GOOGLE_API_KEY != 'your_google_api_key_here' else 'No'}")
# print(f"  - Qdrant URL: {config.QDRANT_URL}")
# print(f"  - CORS Origins: {config.CORS_ORIGINS}")
