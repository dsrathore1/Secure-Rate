import asyncio

from app.core.redis import redis_client


async def main():
    response = await redis_client.ping()
    print("Redis connection:", response)

    await redis_client.set("securerate:test", "connected")
    value = await redis_client.get("securerate:test")

    print("Stored value:", value)

    await redis_client.delete("securerate:test")
    await redis_client.aclose()


if __name__ == "__main__":
    asyncio.run(main())
