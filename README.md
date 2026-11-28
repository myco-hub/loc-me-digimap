# Loc Me Digi-Map: San Vicente, Camarines Norte
IS107 Final Project: Website Conversion (Android to Web).

## Technologies
- HTML, CSS, JavaScript (`index.html`, `style.css`, `app.js`)
- MapLibre GL JS with OpenFreeMap tiles (OpenStreetMap data): the real map
- OSRM routing on real roads (straight line when offline)
- **Emerging technology: Geofencing and Location-Based Services**: Geolocation API, circular zones around every place, Notification and Vibration APIs, rule-based local recommendations
- localStorage for favorites, visited places and alert history (no database needed)
- Service worker and Web App Manifest (installable, works offline for visited areas)

## Run locally
Serve the folder (for example `python -m http.server`) and visit http://localhost:8000.

## Deploy (GitHub Pages)
Settings > Pages > Deploy from a branch > `main` / root. Live URL: `https://USERNAME.github.io/REPO/`

## Submission checklist
1. Deployed Web Application URL
2. Source Code Repository (this repo)
3. Recorded Video link, directly below the repository link (sharing: anyone with the link can view)
