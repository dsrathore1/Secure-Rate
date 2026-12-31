# SecureRate

**SecureRate** is a privacy-conscious API rate-limiting and
abuse-prevention platform built around FastAPI, Redis, and a Next.js
dashboard.

It demonstrates how API traffic can be counted and restricted using a
Redis-backed fixed-window rate limiter. Redis Lua scripting keeps the
counter increment and initial expiry operation atomic, while FastAPI
exposes an HTTP endpoint that returns `429 Too Many Requests` when a
client exceeds its configured limit.

> **Project status:** The dashboard and initial backend rate-limiting
> workflow are implemented. API-key authentication, persistent policy
> management, PostgreSQL integration, production hardening, monitoring,
> and cloud deployment are planned next. The current `client_id` query
> parameter is a development identifier, not an authenticated identity.

## Key capabilities

-   Next.js dashboard with overview, API clients, policies, security
    events, analytics, and settings screens.
-   Violet glassmorphism visual design with a dark/light theme
    foundation.
-   FastAPI backend with versioned API routing.
-   Redis-backed fixed-window request counters with TTL expiration.
-   Atomic counter/expiry logic using a Redis Lua script.
-   HTTP rate-limit responses and rate-limit headers.
-   Basic concurrent-request verification.

## Architecture

``` mermaid
flowchart LR
    U[API Client] -->|HTTP request| API[FastAPI]
    API --> RL[Rate-limit service]
    RL -->|EVAL Lua script| R[(Redis)]
    R -->|count and TTL| RL
    RL -->|allow or reject| API
    API -->|200 or 429| U

    A[Administrator] -->|Browser| UI[Next.js Dashboard]
    UI -. planned API integration .-> API
```

### Rate-limit decision flow

``` mermaid
flowchart TD
    A[Receive request] --> B[Read client identifier]
    B --> C[Run Redis Lua script]
    C --> D[Increment counter]
    D --> E{First request in window?}
    E -->|Yes| F[Set key expiration]
    E -->|No| G[Read current TTL]
    F --> H[Compare count with limit]
    G --> H
    H -->|Count within limit| I[Return allowed response]
    H -->|Count exceeds limit| J[Return HTTP 429]
```

## Technology

  Area                          Technology
  ----------------------------- ------------------------------------------
  Frontend                      Next.js, React, JavaScript, Tailwind CSS
  Charts and icons              Recharts, Lucide React
  Backend                       Python, FastAPI, Pydantic
  Rate-limit storage            Redis
  Atomic rate-limit operation   Redis Lua scripting
  Local Redis runtime           Docker
  API exploration               FastAPI Swagger UI

## Getting started

### Prerequisites

-   Node.js and npm
-   Python 3.10 or later (use a version compatible with the installed
    dependencies)
-   Docker Desktop with Docker Compose
-   Git

### 1. Clone the repository

``` bash
git clone <YOUR_REPOSITORY_URL>
cd SecureRate
```

### 2. Start Redis

``` bash
docker run -d \
  --name securerate-redis \
  -p 6379:6379 \
  redis:7-alpine
```

Check that Redis is ready:

``` bash
docker exec securerate-redis redis-cli PING
```

Expected output:

``` text
PONG
```

If the container already exists, start it with
`docker start securerate-redis`.

### 3. Start the backend

Open a terminal:

``` bash
cd backend
python -m venv venv
```

Activate the environment.

**Git Bash on Windows:**

``` bash
source venv/Scripts/activate
```

**macOS/Linux:**

``` bash
source venv/bin/activate
```

Install dependencies:

``` bash
python -m pip install -r requirements.txt
```

Create `backend/.env` using the following development values:

``` dotenv
APP_NAME=SecureRate
APP_ENV=development
DEBUG=true
API_VERSION=v1
FRONTEND_URL=http://localhost:3000
```

Start FastAPI from the `backend` directory:

``` bash
uvicorn app.main:app --reload
```

API documentation:

-   Swagger UI: http://127.0.0.1:8000/docs
-   ReDoc: http://127.0.0.1:8000/redoc

### 4. Start the frontend

In a separate terminal:

``` bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

For frontend-specific instructions, see
[`frontend/README.md`](frontend/README.md). For backend details, see
[`backend/README.md`](backend/README.md).

## Rate-limit endpoint

The current development endpoint is:

``` http
GET /api/v1/rate-limit/check?client_id=demo-client
```

The current endpoint uses a development limit of **10 requests per
60-second window**. Requests within the limit return a successful
response; requests beyond it return HTTP `429`.

Example response for an allowed request:

``` json
{
  "message": "Request allowed",
  "client_id": "demo-client",
  "allowed": true,
  "current_count": 1,
  "limit": 10,
  "remaining": 9,
  "retry_after": 0
}
```

Rate-limit response headers include:

-   `X-RateLimit-Limit`
-   `X-RateLimit-Remaining`
-   `Retry-After` when the request is blocked

Use a new `client_id` value when manually testing a fresh window, or
wait for the current key to expire.

## Verification

The backend currently includes small scripts for checking the Redis
connection, fixed-window behaviour, expiry, and concurrent calls. Run
them from the `backend` directory with the virtual environment
activated:

``` bash
python test_redis.py
python test_rate_limiter.py
python test_concurrent_rate_limiter.py
```

The concurrent test checks 100 calls against a limit of 10 and should
report 10 allowed, 90 blocked, and a final counter of 100.

## Security notes and current limitations

-   The `client_id` query parameter is currently caller-supplied and
    must not be treated as proof of identity.
-   Do not expose Redis publicly. Keep it on a trusted network and
    require authentication/ACLs for non-local deployments.
-   Keep `.env`, API credentials, and other secrets out of version
    control.
-   The current rate-limit endpoint uses a demonstration limit.
    Configurable policies and authenticated client identities are
    planned.
-   The current fixed-window implementation uses a TTL starting with the
    first request, rather than calendar-aligned time buckets.
-   The atomic Lua script protects the counter increment and initial
    expiry setup from command interleaving. It does not replace broader
    production concerns such as Redis availability, key design, policy
    persistence, or multi-instance deployment testing.

## Roadmap

-   [x] FastAPI backend foundation and versioned routing
-   [x] Redis connection and fixed-window rate limiting
-   [x] Atomic Redis Lua implementation
-   [x] Concurrent-call verification
-   [x] HTTP 429 endpoint integration
-   [ ] API-key authentication and trusted client identity
-   [ ] PostgreSQL-backed clients and rate-limit policies
-   [ ] Privacy controls, secure audit logging, and retention
-   [ ] Connect dashboard screens to live backend data
-   [ ] Automated tests and load/performance testing
-   [ ] Docker Compose, CI/CD, security scanning, and observability
-   [ ] Cloud deployment and production documentation

## License

This project is licensed under the MIT License. See
[`LICENSE`](LICENSE).
