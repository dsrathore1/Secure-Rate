from fastapi import APIRouter, Depends

from app.core.security.auth import get_current_client

router = APIRouter()


@router.get("/profile")
async def get_client_profile(
    current_client: dict = Depends(get_current_client),
):
    return {
        "message": "Authentication successful",
        "client_id": current_client["client_id"],
    }
