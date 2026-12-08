# GeoFlow-Rescue — Frontend

An interactive geospatial prototype for exploring rainfall scenarios, water accumulation and illustrative flood/landslide risk on a 3D map.

## The problem

Rainfall totals alone do not explain where water may accumulate or how terrain affects exposure. GeoFlow-Rescue explores how a visual dashboard could make those relationships easier to inspect through region selection, scenario controls and map layers.

**Current stage:** frontend demonstration using synthetic simulation data. The repository does not contain a validated flood model, live disaster-warning service or rescue-routing engine.

## Features

- Landing, dashboard and methodology pages.
- Four sample regions, including the Western Ghats and Uttarakhand Himalayas.
- Rainfall amount and duration controls.
- Staged simulation progress and timeline controls.
- Cesium globe with water-depth boxes and pooling markers.
- Risk cards, legends and dashboard summaries.
- Separate stores for simulation, map and interface state.

## How the demo works

`Scenario controls → Zustand store → synthetic grid generator → map and dashboard`

[src/services/api.ts](src/services/api.ts) creates a 50 × 50 terrain grid with mathematical patterns and random values. Water-depth and susceptibility scores are illustrative formulas. [src/store/simulationStore.ts](src/store/simulationStore.ts) uses timed progress steps before calling that generator.

API methods for `/api/v1` are defined, but the current simulation workflow calls the local generator. Methodology text describing DEM processing or D8 flow direction should be read as intended design, not evidence of those algorithms being implemented here.

## Tech stack

| Technology | Responsibility |
| --- | --- |
| React 18 and TypeScript | Typed component UI |
| Vite 5 | Development and build tooling |
| Cesium | Globe and geospatial rendering |
| Zustand | Shared state |
| React Router | Page navigation |
| Tailwind CSS | Styling |
| Recharts, Framer Motion and Lucide React | Charts, animation and icons |

## Run locally

```sh
git clone https://github.com/Uday-deshmukh1/SIH-26-FRONTEND.git
cd SIH-26-FRONTEND
npm ci
npm run dev
```

The Vite configuration uses `http://localhost:3000`. Its optional `/api` and `/ws` proxies point to port 8000; a backend is not included in this repository.

The Cesium viewer currently sets an access token in source. Review and configure your own appropriately restricted token before deployment; no environment-variable loader for that token is implemented.

```sh
npm run build
npm run preview
```

The build script runs TypeScript checking before Vite. A lint command is declared, but ESLint is not listed in the manifest, so lint tooling needs completion before that command can be relied on.

## Repository guide

| Path | Responsibility |
| --- | --- |
| [src/app/](src/app/) | Application routing |
| [src/pages/](src/pages/) | Landing, dashboard and methodology |
| [src/components/](src/components/) | Map, controls, alerts and cards |
| [src/store/](src/store/) | Simulation, map and UI state |
| [src/services/api.ts](src/services/api.ts) | API definitions and mock generation |
| [src/types/](src/types/) | Shared TypeScript models |
| [src/utils/](src/utils/) | Formatting, risk and style helpers |

## Engineering focus

The project demonstrates turning structured spatial data into an interactive interface and keeping scenario state separate from rendering. A key next step is replacing mock generation with a reproducible, validated backend while preserving the same typed interface.

## Roadmap

- Integrate real terrain data and a documented simulation model.
- Add deterministic fixtures and validation against reference cases.
- Connect backend routes and improve loading/error handling.
- Complete lint/test tooling and accessibility checks.
- Clearly label all synthetic values in the UI.

The displayed scores are demonstration outputs and should not guide emergency decisions.
