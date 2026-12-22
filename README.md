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

## Features

- Starter data for 71 destinations, 31 routes, and 4 terminals, shown immediately and refreshed from Firestore when available.
- Interface in English, Indonesian, and Portuguese.
- Microlet guide, trip budget calculator, and emergency panel.
- Admin page for editing data, verifying it, and reading visitor messages.
- Installable PWA with an offline fallback page.

## Tech stack

- React + Vite
- Tailwind CSS
- Leaflet + React Leaflet
- Three.js
- Firebase Firestore
- Firebase Authentication
- Firebase Hosting
- Lucide React icons

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm
- A Firebase project with Firestore and Email/Password Authentication

All packages are listed in `package.json` and installed by `npm install`.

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

Never commit `.env`; it is ignored by Git. Fill it using the Firebase Web App config. Vite requires the `VITE_` prefix:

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
6. In Firestore, create a document in the `admins` collection whose document ID is that user's Auth UID.
7. Copy `.firebaserc.example` to `.firebaserc` and replace the project id. Then link your hosting site: `npx firebase target:apply hosting rotatl your-site-id`.
8. Deploy Firestore rules when ready.

Firestore rules in `firestore.rules` allow public reads of destinations, routes, and terminals. Only users listed in the `admins` collection can write them. Visitors can only create messages, and only admins can read them.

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

## Field verification scripts

Two optional scripts load field data into Firestore. They need `GOOGLE_APPLICATION_CREDENTIALS` to point to a Firebase service account JSON file. Keep that file outside this repository.

```bash
node scripts/import_csv_to_firestore.mjs FIELD_VERIFICATION_CHECKLIST.csv
node scripts/sync_verification_to_destinations.mjs
```

The columns are explained in `FIELD_VERIFICATION_INSTRUCTIONS.md`.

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

Deploys are locked to one Firebase project. To use your own, change the project ID in the `deploy` script in `package.json` and in `scripts/assert-deploy-project.mjs`.

## Project structure

```text
src/
  components/   Shared UI, map, cards, search, guide panel
  hooks/        Shared React hooks
  data/         Sample destinations, routes, and terminals
  lib/          Firebase and service worker setup
  pages/        Home, Map, Destinations, Routes, About, Privacy, Admin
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
- Offline support covers the app shell; map tiles and photos still need a connection.
- Data is sample-first and needs field validation for route paths, fares, schedules, and stop locations.

## Credits

Data and photo sources are listed in `ATTRIBUTION.md`. Dili microlet route paths are based on the [Totally Timor route map](https://totallytimor.com/dili-microlet-routes/).

## License

The source code is released under the [MIT License](LICENSE).

The license does not cover third-party material. Map data, photos, and route data belong to their sources and keep their own terms. Check those terms before you reuse them.
