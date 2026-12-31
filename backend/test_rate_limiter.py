import asyncio

from app.services.rate_limiter import check_rate_limit
from app.core.redis import redis_client


async def main():
    client_id = "expiry_test_client"

    await redis_client.delete(f"rate_limit:{client_id}")

    result = await check_rate_limit(
        client_id=client_id,
        limit=3,
        window_seconds=5,
    )

    print("First request:", result)

    ttl = await redis_client.ttl(f"rate_limit:{client_id}")
    print("Initial TTL:", ttl)

    print("Waiting 6 seconds...")
    await asyncio.sleep(6)

    count = await redis_client.get(f"rate_limit:{client_id}")
    print("Counter after expiry:", count)

    await redis_client.aclose()


if __name__ == "__main__":
    asyncio.run(main())