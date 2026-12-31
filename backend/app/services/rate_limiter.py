from app.core.redis import redis_client


RATE_LIMIT_SCRIPT = """
local count = redis.call("INCR", KEYS[1])

if count == 1 then
    redis.call("EXPIRE", KEYS[1], ARGV[1])
end

local ttl = redis.call("TTL", KEYS[1])

return {count, ttl}
"""


async def check_rate_limit(
    client_id: str,
    limit: int,
    window_seconds: int,
) -> dict:

    key = f"rate_limit:{client_id}"

    result = await redis_client.eval(
        RATE_LIMIT_SCRIPT,
        1,
        key,
        window_seconds,
    )

    current_count = int(result[0])
    ttl = int(result[1])

    allowed = current_count <= limit

    return {
        "allowed": allowed,
        "current_count": current_count,
        "limit": limit,
        "remaining": max(0, limit - current_count),
        "retry_after": max(0, ttl) if not allowed else 0,
    }