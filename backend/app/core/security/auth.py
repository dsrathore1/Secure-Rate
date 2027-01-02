from fastapi import Header, HTTPException, status


async def get_current_client(
    x_api_key: str | None = Header(default=None),
) -> dict:

    if not x_api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="API key is missing",
        )

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="API key authentication is not configured",
    )
