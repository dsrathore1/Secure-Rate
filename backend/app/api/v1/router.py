from fastapi import APIRouter

from app.api.v1.endpoints import (
    system,
    clients,
    rate_limit,
    protected,
)

api_router = APIRouter()

api_router.include_router(
    system.router,
    tags=["System"],
)

api_router.include_router(
    clients.router,
    tags=["Clients"],
)

api_router.include_router(
    rate_limit.router,
    prefix="/rate-limit",
    tags=["Rate Limiting"],
)

api_router.include_router(
    protected.router,
    prefix="/protected",
    tags=["Protected"],
)
