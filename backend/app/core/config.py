import os
from dotenv import load_dotenv

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "SecureRate")
APP_ENV = os.getenv("APP_ENV", "development")
DEBUG = os.getenv("DEBUG", "false").lower() == "true"
API_VERSION = os.getenv("API_VERSION", "v1")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
