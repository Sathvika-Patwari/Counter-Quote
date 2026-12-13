# Counter Quote

Counter Quote is a countertop design and estimating app for exploring a counter layout and getting a quick, transparent price estimate. It combines an interactive drawing editor with material, fabrication, sink, and corner options so changes are visible immediately.

## Features

- Rectangle, L-shaped, U-shaped, and editable freeform layouts
- Rectangular bumpouts and angled L-corner adjustments
- Editable countertop length, depth, corners, and edge profile
- Material selection with Quartz, Granite, and Marble textures
- Draggable and rotatable sink cutouts
- Live pricing with material, area, edge, corner, sink, bumpout, and shape allowances
- Fixed CAD-style drawing viewport with fit-to-view, zoom, cursor-centered wheel zoom, and pan controls
- SQLite-backed saved estimates
- Docker and local development support

## Tech stack

- **Frontend:** React, TypeScript, Vite, React Router, TanStack Query
- **Backend:** ASP.NET Core 8, Entity Framework Core, SQLite
- **Testing:** xUnit with SQLite-backed API tests
- **Development:** Docker Compose

## Run with Docker

Docker Desktop must be running.

```powershell
docker compose up --build
```

Open [http://localhost:5173](http://localhost:5173) in a browser.

To stop the services:

```powershell
docker compose down
```

## Run locally

Install:

- .NET SDK 8 or newer
- Node.js 20.19+ or 22.12+

Start the API in one terminal:

```powershell
cd backend/CounterQuote.Api
dotnet run
```

Start the frontend in another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use either Docker or the local setup, not both at the same time.

## Tests and production build

Run the backend tests:

```powershell
dotnet test backend/CounterQuote.sln
```

Build the frontend:

```powershell
cd frontend
npm run build
```

## Data and pricing

The API creates a SQLite database in `data/app.db` on first run and applies the included Entity Framework migrations automatically. The database is intentionally ignored by Git so each local environment can create its own data.

Pricing is designed as a clear directional estimate rather than a fabrication quote. Material rates and fabrication allowances are defined in the frontend pricing domain and can be replaced with a shop's own price book.

## Screenshots

### Main workspace

![Counter Quote workspace](./screenshot-main.png)

### Estimate editor

![Counter Quote editor](./screenshot-editor.png)

### Extended bumpout

![Counter Quote bumpout layout](./screenshot-bumpout.png)

### Freeform layout

![Counter Quote freeform layout](./screenshot-freeform.png)

## Project structure

```text
backend/
  CounterQuote.Api/          ASP.NET Core API, models, migrations, and SQLite access
  CounterQuote.Api.Tests/    API and pricing-related tests
frontend/
  src/components/            Interactive countertop viewport
  src/domain/                 Geometry, pricing, and shared types
  src/pages/                  Dashboard, new estimate, and editor pages
data/                         Local SQLite database (generated, not committed)
docker-compose.yml            API and frontend development services
```
