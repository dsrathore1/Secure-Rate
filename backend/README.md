# SecureRate Backend

The SecureRate backend is a Python/FastAPI service. It provides
versioned API routes and a Redis-backed fixed-window rate limiter. Redis
Lua scripting is used to perform the counter increment and first-request
expiry setup atomically.

## Responsibilities

-   Expose versioned HTTP API endpoints through FastAPI.
-   Load application configuration from environment variables.
-   Apply CORS settings for the configured frontend origin.
-   Connect asynchronously to Redis.
-   Count requests per supplied client identifier.
-   Return HTTP `429 Too Many Requests` when the configured limit is
    exceeded.

## Requirements

-   Python 3.10 or later, compatible with the project dependencies
-   Redis 7 (local Docker setup is documented below)

## Setup

Run commands from the `backend` directory.

### 1. Create and activate a virtual environment

**Windows Git Bash:**

``` bash
python -m venv venv
source venv/Scripts/activate
```

**macOS/Linux:**

``` bash
python -m venv venv
source venv/bin/activate
```

### 2. Install dependencies

``` bash
python -m pip install -r requirements.txt
```

### 3. Configure environment variables

Create a local `.env` file:

``` dotenv
APP_NAME=SecureRate
APP_ENV=development
DEBUG=true
API_VERSION=v1
FRONTEND_URL=http://localhost:3000
```

Do not commit `.env`. Keep real credentials and secrets out of source
control.

### 4. Start Redis

If Redis is not already running:

``` bash
docker run -d \
  --name securerate-redis \
  -p 6379:6379 \
  redis:7-alpine
```

Verify:

``` bash
docker exec securerate-redis redis-cli PING
```

Expected: `PONG`.

### 5. Start FastAPI

From the `backend` directory:

``` bash
uvicorn app.main:app --reload
```

Open:

-   Swagger UI: http://127.0.0.1:8000/docs
-   ReDoc: http://127.0.0.1:8000/redoc

## Request flow

``` mermaid
sequenceDiagram
    participant Client
    participant API as FastAPI
    participant Service as Rate-limit service
    participant Redis

    Client->>API: GET /api/v1/rate-limit/check?client_id=...
    API->>Service: check_rate_limit(client_id, limit, window)
    Service->>Redis: EVAL Lua script
    Note over Redis: INCR counter; set EXPIRE on first request
    Redis-->>Service: count and TTL
    Service-->>API: allowed, remaining, retry_after
    alt Request is within limit
        API-->>Client: 200 OK
    else Limit exceeded
        API-->>Client: 429 Too Many Requests
    end
```

## Current rate-limit behaviour

Endpoint:

``` http
GET /api/v1/rate-limit/check?client_id=demo-client
```

Current demonstration configuration:

  Setting                                         Value
  --------------- -------------------------------------
  Request limit                                      10
  Window                                     60 seconds
  Storage                                         Redis
  Algorithm         Fixed window with first-request TTL

The `client_id` is currently provided by the caller. It is not
authenticated and should not be used as a trusted production identity.

Allowed responses include the current count, configured limit, and
remaining requests. Blocked responses use HTTP `429` and include
`Retry-After`, `X-RateLimit-Limit`, and `X-RateLimit-Remaining` headers.

## Verification scripts

Run these from the `backend` directory with the virtual environment
activated:

``` bash
python test_redis.py
python test_rate_limiter.py
python test_concurrent_rate_limiter.py
```

The scripts cover Redis connectivity, counter behaviour, expiry, and
concurrent calls. The concurrency check is a local test against one
Redis instance; it is not a substitute for a multi-process or production
load test.

## Important implementation notes

-   The rate limiter uses `redis.asyncio`.
-   The Lua script runs on Redis and groups the increment and
    first-request expiry setup into one atomic server-side operation.
-   The current fixed window begins when the first request creates the
    key; it is not aligned to wall-clock minute boundaries.
-   Redis should remain private to the application network. Do not
    expose port `6379` publicly.
-   API-key authentication, persistent client/policy records,
    production-grade failure handling, and broader automated testing are
    future work.

## Next backend milestones

-   API-key creation, secure storage, and validation
-   Trusted client identity and authentication dependencies
-   PostgreSQL-backed client and policy management
-   Security-event persistence and privacy-aware logging
-   Automated unit/integration tests and load testing
-   Containerized deployment, CI/CD, security scans, and monitoring
