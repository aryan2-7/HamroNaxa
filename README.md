# HamroNaxa

**Hami ra HamroNaxa, ai ko baxa**

HamroNaxa is an interactive map-based pathfinding algorithm visualization project. It uses React, Leaflet, and custom GeoJSON map data extracted from OpenStreetMap.

## Getting Started

### Prerequisites

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) (a version compatible with the project's Vite version)
- npm (included with Node.js)

### Installation

Clone the repository:

```bash
git clone https://github.com/aryan2-7/HamroNaxa.git
cd HamroNaxa
```

If the frontend changes have not yet been merged into `main`, switch to the frontend development branch. Replace `YOUR_BRANCH_NAME` with the actual branch name:

```bash
git switch YOUR_BRANCH_NAME
```

Install the dependencies and start the development server **from the repository root**:

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal (normally `http://localhost:5173/`).

There is no need to enter the `frontend` directory or install React, Leaflet, or Vite separately. The root `package.json` forwards the commands to the frontend.

## Available Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies using the committed lock files. |
| `npm run dev` | Start the frontend development server. |
| `npm run build` | Build the frontend for production. |
| `npm run preview` | Preview the production build locally after building. |

## Troubleshooting

If you encounter `'vite' is not recognized`, install the dependencies before starting the development server:

```bash
npm ci
```

If the error persists, explicitly install the frontend development dependencies:

```bash
npm --prefix frontend ci --include=dev
npm run dev
```

If the map is blank, verify that `frontend/public/tiles/` contains the GeoJSON tiles and `meta.json`, and check the browser console for errors.

## Live Website

[HamroNaxa on Vercel](https://hamro-naxa.vercel.app/)

## Map Data

Map data: [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under the Open Database License (ODbL).
