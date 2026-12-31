# SecureRate Frontend

The SecureRate frontend is a Next.js dashboard for viewing API traffic
and security-related information. It currently provides the main
dashboard screens with demonstration data and a violet glassmorphism
visual system.

## Current screens

-   Dashboard overview and request statistics
-   API clients
-   Rate-limit policies
-   Security events
-   Analytics
-   Settings

The dashboard pages are currently UI-focused. They are not yet fully
connected to live backend data.

## Technology

-   Next.js with the App Router
-   React and JavaScript
-   Tailwind CSS
-   Recharts for dashboard charts
-   Lucide React for icons

## Requirements

-   Node.js and npm
-   SecureRate backend for future/live API integration

## Run locally

From the `frontend` directory:

``` bash
npm install
npm run dev
```

Open http://localhost:3000.

To create and run a production build:

``` bash
npm run build
npm run start
```

## Visual design

The interface uses a violet-family glassmorphism design with dark and
light theme styling. It includes translucent surfaces, restrained violet
accents, subtle card hover treatments, and sidebar transitions. The
design aims to remain readable and usable across desktop, tablet, and
mobile viewports.

## Dashboard layout concept

``` mermaid
flowchart TD
    App[SecureRate Dashboard]
    App --> Nav[Sidebar Navigation]
    App --> Main[Main Content]
    Main --> Top[Topbar and Theme Control]
    Main --> Overview[Dashboard Overview]
    Overview --> Stats[Request Statistic Cards]
    Overview --> Traffic[Traffic Chart]
    Overview --> Activity[Security Activity]
    Nav --> Clients[API Clients]
    Nav --> Policies[Rate-limit Policies]
    Nav --> Events[Security Events]
    Nav --> Analytics[Analytics]
    Nav --> Settings[Settings]
```

## Backend integration target

The intended integration is:

``` mermaid
flowchart LR
    Browser[Browser] --> Next[Next.js UI]
    Next -->|HTTP API requests| FastAPI[FastAPI Backend]
    FastAPI --> Redis[(Redis)]
    FastAPI -. future persistent data .-> DB[(PostgreSQL)]
```

The backend currently exposes a development rate-limit endpoint:

``` http
GET http://127.0.0.1:8000/api/v1/rate-limit/check?client_id=demo-client
```

The frontend is not yet fully wired to this endpoint. Backend API
integration is a planned milestone.

## Development notes

-   Keep components reusable and page-specific logic separated.
-   Do not place secrets in frontend source code or `NEXT_PUBLIC_`
    variables.
-   Treat any client identifier supplied by a browser as untrusted until
    backend authentication is implemented.
-   Keep charts and dashboard sample values clearly identified as
    demonstration data until live API integration is complete.

## Planned frontend improvements

-   Connect dashboard statistics and charts to backend APIs.
-   Display real API clients and rate-limit policies.
-   Add security-event investigation and filtering.
-   Add loading, empty, and error states for API-driven screens.
-   Improve accessibility and responsive behaviour.
-   Add frontend tests and production build checks.
