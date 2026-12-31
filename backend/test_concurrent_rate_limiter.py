import asyncio

from app.services.rate_limiter import check_rate_limit
from app.core.redis import redis_client


async def main():
    client_id = "concurrent_test_client"
    key = f"rate_limit:{client_id}"

    await redis_client.delete(key)

    limit = 10
    total_requests = 100

    results = await asyncio.gather(
        *[
            check_rate_limit(
                client_id=client_id,
                limit=limit,
                window_seconds=60,
            )
            for _ in range(total_requests)
        ]
    )

    allowed = sum(1 for result in results if result["allowed"])
    blocked = sum(1 for result in results if not result["allowed"])

    final_count = await redis_client.get(key)

    print("Total requests:", total_requests)
    print("Allowed requests:", allowed)
    print("Blocked requests:", blocked)
    print("Final Redis counter:", final_count)

    await redis_client.delete(key)
    await redis_client.aclose()


if __name__ == "__main__":
    asyncio.run(main())