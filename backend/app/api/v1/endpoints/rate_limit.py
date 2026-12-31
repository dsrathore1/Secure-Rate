from fastapi import APIRouter, HTTPException, Response

from app.services.rate_limiter import check_rate_limit

router = APIRouter()


@router.get("/check")
async def check_request_limit(
    client_id: str,
    response: Response,
):
    limit = 10
    window_seconds = 60

    result = await check_rate_limit(
        client_id=client_id,
        limit=limit,
        window_seconds=window_seconds,
    )

    response.headers["X-RateLimit-Limit"] = str(limit)
    response.headers["X-RateLimit-Remaining"] = str(result["remaining"])

    if not result["allowed"]:
        response.headers["Retry-After"] = str(result["retry_after"])

        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please try again later.",
            headers={
                "Retry-After": str(result["retry_after"]),
                "X-RateLimit-Limit": str(limit),
                "X-RateLimit-Remaining": "0",
            },
        )

    return {
        "message": "Request allowed",
        "client_id": client_id,
        **result,
    }
