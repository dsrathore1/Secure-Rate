from fastapi import FastAPI

from app.api.v1.router import api_router
from app.core.config import APP_NAME, API_VERSION, DEBUG
from fastapi import HTTPException

from app.core.exceptions import (
    AppException,
    app_exception_handler,
    http_exception_handler,
)

from fastapi.middleware.cors import CORSMiddleware
from app.core.config import FRONTEND_URL

app = FastAPI(
    title=f"{APP_NAME} API",
    description=(
        "Privacy-preserving API rate limiting " "and abuse prevention platform."
    ),
    version="1.0.0",
    debug=DEBUG,
)

app.add_exception_handler(
    AppException,
    app_exception_handler,
)

app.add_exception_handler(
    HTTPException,
    http_exception_handler,
)

app.include_router(
    api_router,
    prefix=f"/api/{API_VERSION}",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization", "X-API-Key"],
)
