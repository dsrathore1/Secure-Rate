import redis.asyncio as redis # type: ignore

redis_client = redis.Redis(
    host="localhost",
    port=6379,
    decode_responses=True,
)


async def check_redis_connection() -> bool:
    try:
        return await redis_client.ping()
    except redis.RedisError:
        return False