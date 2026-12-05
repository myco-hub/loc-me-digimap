/* Service worker: caches the app, MapLibre and every map tile you view, so visited areas work offline */
const C = "locme-v46";
const CORE = ["./", "index.html", "style.css", "app.js", "icon.svg", "manifest.webmanifest",
  "assets/mananap-river-resort.jpg", "assets/anahaw-resort.jpg",
  "assets/bh-private-resort.jpg", "assets/el-tugawe.jpg",
  "assets/mananap-falls.jpg", "assets/municipal-hall-san-vicente.jpg",
  "assets/abasig-matogdon-mananap-biotic-area.jpg",
  "assets/mananap-canyoneering-eco-adventure.jpg",
  "assets/san-vicente-public-market.jpg",
  "assets/san-vicente-municipal-police-station.png",
  "assets/san-vicente-municipal-health-office.png",
  "assets/iglesia-ni-cristo-san-vicente.png",
  "assets/st-vincent-ferrer-parish.png", "assets/lds-local-chapel-san-vicente.png",
  "assets/category-churches.svg", "assets/category-resorts.svg",
  "assets/category-tourist-spots.svg", "assets/category-barangays.svg",
  "assets/category-government-offices.svg", "assets/category-markets-shops.svg",
  "assets/category-food-restaurants.svg", "assets/category-health-facilities.svg",
  "assets/category-schools.svg", "assets/category-transportation.svg",
  "https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js",
  "https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.url.indexOf("router.project-osrm.org") > -1) return;
  e.respondWith(caches.open(C).then(async c => {
    const isNavigation = req.mode === "navigate";
    if (isNavigation) {
      try {
        const fresh = await fetch(req);
        if (fresh.ok) await c.put(req, fresh.clone());
        return fresh;
      } catch {
        return (await c.match(req)) || (await c.match("index.html"));
      }
    }
    const hit = await c.match(req);
    const net = fetch(req).then(r => {
      if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone());
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
