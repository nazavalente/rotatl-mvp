# RotaTL MVP

RotaTL is a mobile-first tourism and public transport web app/PWA for Timor-Leste. It helps tourists browse destinations, see transport points, inspect sample route lines, and get simple travel guidance toward a selected destination.

## Goals

- Show an interactive Timor-Leste map.
- Display tourism destination markers.
- Display terminal and transport point markers.
- Display microlet, intercity bus, ferry, taxi, and private vehicle route lines.
- Provide destination and route lists.
- Provide "Guide Me There" travel guidance.
- Provide an authenticated admin page for managing Firestore data.
- Build locally and deploy to Firebase Hosting.

## Tech stack

- React + Vite
- Tailwind CSS
- Leaflet + React Leaflet
- Firebase Firestore
- Firebase Authentication
- Firebase Hosting
- Lucide React icons

## Install

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the env file with:

```powershell
Copy-Item .env.example .env
```

Fill `.env` using the Firebase Web App config. Vite requires the `VITE_` prefix:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Firebase setup

1. Create a Firebase project.
2. Register a Web App and copy its config to `.env`.
3. Enable Firestore Database.
4. Enable Email/Password Authentication.
5. Create an admin user in Firebase Authentication.
6. Copy `.firebaserc.example` to `.firebaserc` and replace the project id.
7. Deploy Firestore rules when ready.

Firestore rules in `firestore.rules` allow public reads and authenticated writes for the MVP. For production, restrict writes to a real admin role or allowlist.

## Local commands

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Seed sample data

1. Start the app with `npm run dev`.
2. Open the Admin page.
3. Login with the Firebase Authentication admin account.
4. Click `Seed sample data`.

The seed data writes sample destinations, routes, and terminals to Firestore. Route geometry, schedules, and fares are sample data and must be validated in the field before public release.

## Deploy

`firebase.json` is configured to deploy the Vite `dist` folder.

```bash
npm run build
npx firebase login
npx firebase deploy
```

You can also run:

```bash
npm run deploy
```

## Project structure

```text
src/
  components/   Shared UI, map, cards, search, guide panel
  data/         Sample destinations, routes, and terminals
  lib/          Firebase initialization
  pages/        Home, Map, Destinations, Routes, Admin
  services/     Firestore reads, writes, and seed helpers
  utils/        Route matching and filtering helpers
```

## Data model notes

Destinations use:

- `id`, `name`, `category`, `municipality`
- `lat`, `lng`
- `summary`, `bestTime`, `difficulty`
- `transportNote`, `estimatedCost`, `imageUrl`
- `routeTags`

Routes use:

- `id` / `route_id`, `name`, `mode`, `area`
- `fare`, `schedule`, `status`, `color`
- `path` as `[lat, lng]` coordinate pairs
- `stops`
- `connectedDestinationIds`
- `notes`

Terminals use:

- `id`, `name`, `type`
- `lat`, `lng`
- `summary`, `direction`

## Current MVP limitations

- Routing is a simple MVP matcher using `connectedDestinationIds`.
- If no route is connected, Guide Me There falls back to taxi/private car guidance.
- PWA manifest is present, but icons are still empty and no custom service worker is implemented yet.
- Data is sample-first and needs field validation for route paths, fares, schedules, and stop locations.
