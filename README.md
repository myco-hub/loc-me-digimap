# Loc Me Digi-Map: San Vicente, Camarines Norte
IS107 Final Project: Website Conversion (Android to Web).

## Technologies
- HTML, CSS, JavaScript (`index.html`, `style.css`, `app.js`)
- MapLibre GL JS with OpenFreeMap tiles (OpenStreetMap data): the real map
- OSRM routing on real roads (straight line when offline)
- **Emerging technology: Geofencing and Location-Based Services**: Geolocation API, circular zones around every place, Notification and Vibration APIs, rule-based local recommendations
- Built-in location catalog in `app.js`; localStorage for favorites, visited places and alert history
- Service worker and Web App Manifest (installable, works offline for visited areas)

## Run locally
Run `npm start` and visit http://localhost:3000, or serve the folder with another static web server.

## Location data and deployment
Locations and their coordinates are built into `app.js`, so the app has no database, backend API, or separate location-data file to deploy. GitHub Pages can serve the complete app directly.

## Deploy (GitHub Pages)
Settings > Pages > Deploy from a branch > `main` / root. Live URL: `https://USERNAME.github.io/REPO/`

## Submission checklist
1. Deployed Web Application URL
2. Source Code Repository (this repo)
3. Recorded Video link, directly below the repository link (sharing: anyone with the link can view)
