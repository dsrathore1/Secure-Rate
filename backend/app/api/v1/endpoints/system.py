from fastapi import APIRouter

from app.core.config import APP_ENV, APP_NAME
from app.core.exceptions import AppException

router = APIRouter()


@router.get("/")
def root():
    return {
        "message": f"Welcome to {APP_NAME} API",
        "environment": APP_ENV,
        "status": "running",
    }


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": APP_NAME,
    }


@router.get("/test-error")
def test_error():
    raise AppException(
        status_code=404,
        code="TEST_RESOURCE_NOT_FOUND",
        message="This is a demonstration error.",
    )