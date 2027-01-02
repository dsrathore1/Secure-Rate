from fastapi import APIRouter, Depends, HTTPException, status

from app.core.security.auth import get_current_client
from app.services.rate_limiter import check_rate_limit

router = APIRouter()


@router.get("/check")
async def check_request_limit(
    current_client: dict = Depends(get_current_client),
):
    # Client identity comes from authentication,
    # not from a user-supplied query parameter.
    client_id = current_client["client_id"]

    limit = 10
    window_seconds = 60

    result = await check_rate_limit(
        client_id=client_id,
        limit=limit,
        window_seconds=window_seconds,
    )

    headers = {
        "X-RateLimit-Limit": str(limit),
        "X-RateLimit-Remaining": str(result["remaining"]),
    }

    if not result["allowed"]:
        headers["Retry-After"] = str(result["retry_after"])

        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Please try again later.",
            headers=headers,
        )

    return {
        "message": "Request allowed",
        "client_id": client_id,
        **result,
    }
