(function () {
  "use strict";

  /* ---------- 1. Coordinates ---------- */
  const K = 12, LAT0 = 14.1471, LNG0 = 122.8177;
  const xy2ll = (x, y) => ({
    lat: LAT0 - (y * K) / 111320,
    lng: LNG0 + (x * K) / (111320 * Math.cos((LAT0 * Math.PI) / 180)),
  });

  const NODES_XY = {
    a:[500,380], b:[480,405], c:[535,385], e:[570,398], d:[615,405],
    m:[705,365], h:[515,365], p1:[540,360], p2:[460,365], cal:[360,365],
    asd:[440,250], sj:[330,230], cab:[600,260], fab:[400,470], tr:[340,520],
    fall:[262,588], bio:[225,505], irs:[705,480],
  };


  /* ---------- 4. Verified sites (official sources only) ---------- */
  const brgy = (id, name, node, r, d) => ({
    id, n: "Brgy. " + name, t: "Barangay", b: name, node, r, d,
    tour: ["Look for the barangay hall", "Ask locals about nearby chapels and sights"],
  });

  const SITES = [
    /* ---- Verified natural attractions ---- */
    { id:"mananap", n:"Mananap Falls", t:"Nature", b:"San Jose", node:"fall", r:300,
      d:"A 60-ft waterfall in forest and mountains, reached by a trail past Barangay Fabrica/San Jose. Main natural attraction of San Vicente.",
      tour:["Ask the Municipal Hall for permission and a guide","Ride a tricycle to the trailhead",
             "Hike the trail (1.5–2 hours)","Swim only where your guide says it's safe"] },
    { id:"canyoneering", n:"Mananap Canyoneering Eco Adventure", t:"Adventure", b:"San Vicente", node:"tr", r:400,
      d:"The flagship adventure of San Vicente, promoted by the LGU. River trekking, cliff jumping, and canyon exploration through crystal-clear waters. Book with the Municipal Tourism Office.",
      tour:["Book with the San Vicente Tourism Office","Bring dry bags and sturdy shoes",
             "Follow your guide through the canyon","Expect 3–4 hours of trekking"] },
    { id:"bio", n:"Abasig-Matogdon Mananap Natural Biotic Area", t:"Nature", b:"Mountain area", node:"bio", r:800,
      d:"A protected area of ~5,420 hectares shared by San Lorenzo Ruiz, San Vicente and Labo (declared 2000). Home to diverse flora and fauna.",
      tour:["Ask the Municipal Hall about access","Stay on marked trails","Do not collect plants or wildlife"] },

    /* ---- Verified resort ---- */
    { id:"tugawe", n:"El Tugawe De Mananap Resort", t:"Resort", b:"Iraya Sur", node:"irs", r:300,
      d:"A resort in Brgy. Iraya Sur that has passed the Municipal Tourism Office's site assessment. A good base for exploring the Mananap area.",
      tour:["Ask the Tourism Office for contact details","Check-in and enjoy the riverside setting",
             "Arrange a canyoneering trip from here"] },

    /* ---- Verified civic / religious sites ---- */
    { id:"parish", n:"St. Vincent Ferrer Parish", t:"Church", b:"Poblacion", node:"a", r:250,
      d:"The parish church of San Vicente, named after Saint Vincent Ferrer. The town fiesta is held around his feast day.",
      tour:["Start at the main entrance","Look at the façade and bell tower","Walk the plaza for the best view"] },
    { id:"manogob", n:"Man-Ogob Chapel Area", t:"Church", b:"Man-Ogob", node:"e", r:200,
      d:"Chapel area east of the poblacion, reached from San Vicente Road.",
      tour:["Take San Vicente Road east","Turn at the Man-Ogob access road","Visit the chapel grounds"] },
    { id:"hall", n:"Municipal Hall and Tourism Office", t:"Office", b:"Poblacion", node:"h", r:200,
      d:"Ask here for permission and a trail guide before visiting Mananap Falls or the canyoneering area.",
      tour:["Ask for the Municipal Tourism Officer","Request a guide for Mananap Falls"] },

    /* ---- All 9 barangays ---- */
    brgy("p1","Poblacion District I (Silangan)","p1",200,"Barangay 1, east side of town center."),
    brgy("p2","Poblacion District II (Kanluran)","p2",200,"Barangay 2, west side of town center."),
    brgy("asdum","Asdum","asd",500,"Barangay north of the poblacion."),
    brgy("caban","Cabanbanan","cab",500,"Barangay north-east of the poblacion."),
    brgy("calab","Calabagas","cal",500,"Barangay west of the poblacion."),
    brgy("fabrica","Fabrica","fab",500,"Barangay where the Mananap Falls trail starts."),
    brgy("irays","Iraya Sur","irs",500,"Barangay south-east of the poblacion."),
    brgy("manb","Man-Ogob","d",500,"Barangay east of the poblacion."),
    brgy("sj","San Jose","sj",500,"Barangay formerly called Iraya Norte. Access point to Mananap Falls."),
  ];
  /* EXACT GPS POINTS: pin positions below are estimates. Use the "Get coordinates" chip on the live map,
     tap the real building, then paste the numbers here, e.g.  parish: [14.10614, 122.87328]  */
  const REAL = {};
  SITES.forEach(s => {
    Object.assign(s, xy2ll(...NODES_XY[s.node]));
    if (REAL[s.id]) { s.lat = REAL[s.id][0]; s.lng = REAL[s.id][1]; }
  });

  /* Map is limited to a box around all San Vicente places (+ about 2 km margin) */
  const SV_BOUNDS = (() => {
    let w = 1e9, so = 1e9, e = -1e9, n = -1e9;
    SITES.forEach(p => { w = Math.min(w, p.lng); e = Math.max(e, p.lng); so = Math.min(so, p.lat); n = Math.max(n, p.lat); });
    const pad = 0.02;
    return [[w - pad, so - pad], [e + pad, n + pad]];
  })();

  /* ---------- 5. Helpers ---------- */
  const $ = sel => document.querySelector(sel);
  const site = id => SITES.find(s => s.id === id);
  const hav = (a, b) => {
    const R = 6378137, dLat = (b.lat - a.lat) * Math.PI / 180,
          dLng = (b.lng - a.lng) * Math.PI / 180;
    const h = Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  };
  const fmt = m => m < 1000 ? Math.round(m) + " m" : (m / 1000).toFixed(1) + " km";
  const lbl = id => id === "me" ? "My location" : site(id).n;
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  /* ---------- 6. State ---------- */
  const S = {
    tab:"map", me:{lat:0,lng:0},
    fav: ld("lm.fav",[]), vis: ld("lm.vis",[]), log: ld("lm.log",[]),
    inside:{}, route:null, sel:null, move:false, pick:false,
    unread:0, watch:null, walk:null, from:"me", to:"mananap",
    acts:[], tt:null, warned:false, f:"all",
    theme: ld("lm.theme","auto"), q:"",
  };

  const sheet = $("#sheet");
  let map, meMarker;
  const markers = {}, markerEls = {};
  let layersReady = false;

  /* ---------- 7. Map init (real map: MapLibre GL + OpenFreeMap, OpenStreetMap data) ---------- */
  function initMap() {
    const center = xy2ll(500, 380);
    S.me = { lat: center.lat, lng: center.lng };
    map = new maplibregl.Map({
      container: "map",
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [center.lng, center.lat],
      zoom: 13, minZoom: 12, maxZoom: 18,
      maxBounds: SV_BOUNDS,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");
    map.on("load", () => { buildAppLayers(); buildMarkers(); updateMe(); fitAll(); updateLabels(); });
    map.on("click", e => {
      if (S.pick) {
        const t = e.lngLat.lat.toFixed(5) + ", " + e.lngLat.lng.toFixed(5);
        try { navigator.clipboard.writeText(t); } catch {}
        toast("Coordinates", t + " (copied if allowed). Paste into REAL in app.js.");
        return;
      }
      if (S.move) { stopWalk(); setMe(e.lngLat.lat, e.lngLat.lng); }
    });
    map.on("zoomend", updateLabels);
  }

  function updateLabels() {
    const z = map.getZoom();
    for (const id in markerEls) {
      const s = site(id);
      markerEls[id].classList.toggle("show-label", S.sel === id || z >= (s.t === "Barangay" ? 13.5 : 13));
    }
  }

  function focusSite(s, z, shift) {
    map.flyTo({ center: [s.lng, s.lat], zoom: z });
    if (!shift) return;
    map.once("moveend", () => {
      if (window.innerWidth >= 1000) map.panBy([-190, 0], { duration: 300 });
      else map.panBy([0, Math.round(window.innerHeight * 0.2)], { duration: 300 });
    });
  }

  function buildAppLayers() {
    if (layersReady) { drawRoute(); return; }
    addMask();
    addRouteLayers();
    layersReady = true;
    drawRoute();
  }

  function fitAll() {
    const b = new maplibregl.LngLatBounds();
    SITES.forEach(s => b.extend([s.lng, s.lat]));
    map.fitBounds(b, { padding: { top: 170, bottom: 120, left: 40, right: 40 }, maxZoom: 14, duration: 0 });
  }

  /* ---------- 8. Geofence zones ---------- */
  function circle(lng, lat, rM, steps = 64) {
    const R = 6378137, latR = lat * Math.PI / 180, lngR = lng * Math.PI / 180, d = rM / R;
    const out = [];
    for (let i = 0; i <= steps; i++) {
      const br = i * 2 * Math.PI / steps;
      const la2 = Math.asin(Math.sin(latR) * Math.cos(d) + Math.cos(latR) * Math.sin(d) * Math.cos(br));
      const ln2 = lngR + Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(latR),
        Math.cos(d) - Math.sin(latR) * Math.sin(la2));
      out.push([ln2 * 180 / Math.PI, la2 * 180 / Math.PI]);
    }
    return out;
  }

  function addZones() {
    if (map.getSource("zones")) return;
    const features = SITES.map(s => ({
      type: "Feature",
      properties: { id: s.id, barangay: s.t === "Barangay", adventure: s.t === "Adventure" },
      geometry: { type: "Polygon", coordinates: [circle(s.lng, s.lat, s.r)] },
    }));
    map.addSource("zones", { type: "geojson", promoteId: "id", data: { type: "FeatureCollection", features } });
    map.addLayer({
      id: "zone-fill", type: "fill", source: "zones",
      paint: {
        "fill-color": ["case",
          ["boolean", ["feature-state","inside"], false], "#fbbc04",
          ["boolean", ["get","adventure"], false], "#dc2626",
          "#1a73e8"],
        "fill-opacity": ["case",
          ["boolean", ["feature-state","inside"], false], 0.22,
          ["boolean", ["get","barangay"], false], 0.04, 0.07],
      },
    });
    map.addLayer({
      id: "zone-outline", type: "line", source: "zones",
      paint: {
        "line-color": ["case",
          ["boolean", ["feature-state","inside"], false], "#fbbc04",
          ["boolean", ["get","adventure"], false], "#dc2626",
          "#1a73e8"],
        "line-width": ["case", ["boolean", ["feature-state","inside"], false], 2.5, 1.5],
        "line-dasharray": [2, 2],
      },
    });
  }

  /* ---------- 9. Mask ---------- */
  function addMask() {
    if (map.getSource("sv-mask")) return;
    const world = [[-180,-85],[-180,85],[180,85],[180,-85],[-180,-85]];
    const sv = [
      [SV_BOUNDS[0][0], SV_BOUNDS[0][1]],
      [SV_BOUNDS[1][0], SV_BOUNDS[0][1]],
      [SV_BOUNDS[1][0], SV_BOUNDS[1][1]],
      [SV_BOUNDS[0][0], SV_BOUNDS[1][1]],
      [SV_BOUNDS[0][0], SV_BOUNDS[0][1]],
    ];
    map.addSource("sv-mask", {
      type: "geojson",
      data: { type: "Feature", geometry: { type: "Polygon", coordinates: [world, sv] } },
    });
    map.addLayer({
      id: "sv-mask", type: "fill", source: "sv-mask",
      paint: { "fill-color": "#000", "fill-opacity": 0.30 },
    });
  }

  /* ---------- 10. Trail (all streets) + route ---------- */
  function addRouteLayers() {
    if (map.getSource("route")) return;
    map.addSource("route", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addLayer({
      id: "route-casing", type: "line", source: "route",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#fff", "line-width": 9 },
    });
    map.addLayer({
      id: "route-line", type: "line", source: "route",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#1a73e8", "line-width": 6 },
    });
  }

  function drawRoute() {
    if (!map || !map.getSource("route")) return;
    if (!S.route) {
      map.getSource("route").setData({ type: "FeatureCollection", features: [] });
      $("#rchip").innerHTML = "";
      return;
    }
    map.getSource("route").setData({
      type: "FeatureCollection",
      features: [{ type: "Feature",
        geometry: { type: "LineString", coordinates: S.route.pts.map(p => [p.lng, p.lat]) } }],
    });
    $("#rchip").innerHTML =
      `<div class="rchip"><span>${lbl(S.route.from)} → ${lbl(S.route.to)}</span>
       <button data-act="clear" aria-label="Clear route">×</button></div>`;
  }

  /* ---------- 12. Full Tour (all 9 barangays) ---------- */
  const TOUR_ROUTE = ["p1","p2","asdum","sj","caban","manb","irays","fabrica","calab"];

  function fitPts(pts) {
    const b = new maplibregl.LngLatBounds();
    pts.forEach(p => b.extend([p.lng, p.lat]));
    map.fitBounds(b, { padding: { top: 170, bottom: 160, left: 60, right: 60 }, maxZoom: 16 });
  }

  function drawTourRoute() {
    S.route = null; drawRoute();
    osrm(TOUR_ROUTE.map(site)).then(r => {
      if (!map.getSource("route")) return;
      map.getSource("route").setData({ type: "FeatureCollection", features: [{ type: "Feature", properties: {},
        geometry: { type: "LineString", coordinates: r.pts.map(p => [p.lng, p.lat]) } }] });
      $("#rchip").innerHTML = `<div class="rchip" style="background:#16a34a;"><span>Full Tour: ${TOUR_ROUTE.length} barangays, ${fmt(r.total)}</span>
        <button data-act="clear" aria-label="Clear route">×</button></div>`;
      fitPts(r.pts);
      toast("Full Tour ready", r.offline ? "No internet, so straight lines are shown between the barangays."
        : "The route links all 9 barangays along real roads, " + fmt(r.total) + " in total.");
    });
  }

  /* ---------- 13. Markers ---------- */
    const ICON = {
    church:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 4v14M8 9h8"/></svg>',
    waterfall:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4c-2 3-4 6-4 8a4 4 0 0 0 8 0c0-2-2-5-4-8z"/></svg>',
    tree:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l-6 9h4v4h4v-4h4zM11 16v5h2v-5z"/></svg>',
    building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16"/><rect x="6" y="6" width="2" height="2" fill="currentColor"/><rect x="11" y="6" width="2" height="2" fill="currentColor"/><rect x="16" y="6" width="2" height="2" fill="currentColor"/></svg>',
    house:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
    adventure:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6-12 4 7 3-4 5 9z"/></svg>',
    resort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 20h18M5 20V8l7-5 7 5v12M9 20v-6h6v6"/></svg>',
    street:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M4 20L12 4l8 16M8 14h8M6 18h12"/></svg>',
    spot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
  };

  const cat = s => {
    if (s.t === "Barangay") return "house";
    if (s.t === "Church" || s.t === "Parish" || s.t === "Chapel") return "church";
    if (s.t === "Adventure") return "spot";
    if (s.t === "Resort") return "spot";
    if (s.id === "mananap") return "waterfall";
    if (s.t === "Nature") return "spot";
    if (s.t === "Office") return "street";
    return "spot";
  };

  function buildMarkers() {
    for (const id in markers) markers[id].remove();
    for (const id in markerEls) delete markerEls[id];
    SITES.forEach(s => {
      const c = cat(s);
      const el = document.createElement("div");
      el.className = `map-pin pin-${c}`;
      el.dataset.id = s.id;
      el.innerHTML = `<div class="body">${ICON[c] || ""}</div>
        <div class="label">${c === "barangay" ? s.b : s.n}</div>`;
      el.addEventListener("click", e => { e.stopPropagation(); openSite(s.id); });
      markers[s.id] = new maplibregl.Marker({ element: el, anchor: "bottom" })
        .setLngLat([s.lng, s.lat]).addTo(map);
      markerEls[s.id] = el;
    });
    refreshMarkers();
  }

  function refreshMarkers() {
    SITES.forEach(s => {
      const el = markerEls[s.id];
      if (!el) return;
      el.classList.toggle("dim", !match(s));
      el.classList.toggle("selected", S.sel === s.id);
      const fav = S.fav.includes(s.id);
      const dot = el.querySelector(".fav-dot");
      if (fav && !dot) { const d = document.createElement("div"); d.className = "fav-dot"; el.appendChild(d); }
      else if (!fav && dot) dot.remove();
    });
  }

  /* ---------- 14. Me + geofence ---------- */
  function updateMe() {
    if (!meMarker) {
      const el = document.createElement("div");
      el.className = "me-marker";
      meMarker = new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([S.me.lng, S.me.lat]).addTo(map);
    } else meMarker.setLngLat([S.me.lng, S.me.lat]);
  }

  function setMe(lat, lng) {
    lat = Math.max(SV_BOUNDS[0][1], Math.min(SV_BOUNDS[1][1], lat));
    lng = Math.max(SV_BOUNDS[0][0], Math.min(SV_BOUNDS[1][0], lng));
    S.me = { lat, lng };
    updateMe();
    checkZones();
    if (S.walk) map.easeTo({ center: [lng, lat], duration: 200 });
  }

  function checkZones() {
    SITES.forEach(s => {
      const inside = hav(S.me, s) <= s.r;
      const was = !!S.inside[s.id];
      if (inside && !was) { S.inside[s.id] = 1; onEnter(s); }
      else if (!inside && was) { delete S.inside[s.id]; logEvent("exit", s); }
      // feature-state removed because the zone circles are gone
    });
  }

  function logEvent(kind, s) {
    S.log.unshift({ t: Date.now(), k: kind, id: s.id });
    S.log = S.log.slice(0, 30);
    sv("lm.log", S.log);
    if (kind === "enter") { S.unread++; badge(); }
    if (S.tab === "alerts") render();
  }

  function badge() {
    const b = $("#badge");
    b.hidden = !S.unread;
    b.textContent = S.unread;
  }

  /* ---------- 15. AI ---------- */
  function aiRecommend(skip) {
    return SITES.filter(s => s.id !== skip && s.t !== "Barangay")
      .map(s => {
        let score = -hav(S.me, s) / 100, why = "Closest to you";
        if (!S.vis.includes(s.id)) { score += 4; why = "New to you"; }
        if (S.fav.includes(s.id)) { score += 2.5; why = "In your favorites"; }
        if (s.t === "Adventure") { score += 3; why = "Featured activity"; }
        return { s, d: hav(S.me, s), score, why };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }

  function onEnter(s) {
    if (!S.vis.includes(s.id)) { S.vis.push(s.id); sv("lm.vis", S.vis); }
    logEvent("enter", s);
    if (s.t === "Barangay") {
      toast(`Welcome to ${s.n}`, "You're in one of San Vicente's 9 barangays.");
      return;
    }
    const next = aiRecommend(s.id)[0];
    const tip = next ? ` Nearby next: ${next.s.n}, ${fmt(next.d)} away.` : "";
    toast(`Welcome to ${s.n}`, `Self-guided tour ready (${s.tour.length} stops).${tip}`, [
      ["Start tour", () => openSite(s.id)],
      ["Dismiss", null],
    ]);
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(`Welcome to ${s.n}`, { body: "Tap to start your self-guided tour." });
      }
    } catch {}
    try { if (navigator.vibrate) navigator.vibrate(120); } catch {}
  }

  /* ---------- 16. Toast ---------- */
  function toast(title, sub, acts) {
    const t = $("#toast");
    S.acts = acts || [];
    t.innerHTML = `<b>${title}</b><span>${sub}</span>` +
      (S.acts.length ? `<div>${S.acts.map((a, i) => `<button data-a="${i}">${a[0]}</button>`).join("")}</div>` : "");
    t.hidden = false;
    clearTimeout(S.tt);
    S.tt = setTimeout(() => (t.hidden = true), 12000);
  }

  $("#toast").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    $("#toast").hidden = true;
    const a = S.acts[+b.getAttribute("data-a")];
    if (a && a[1]) a[1]();
  });

  /* ---------- 17. Routing: OSRM on real roads, straight line when offline ---------- */
  function osrm(points) {
    const url = "https://router.project-osrm.org/route/v1/driving/" +
      points.map(p => p.lng + "," + p.lat).join(";") + "?overview=full&geometries=geojson&steps=true";
    return fetch(url).then(r => { if (!r.ok) throw new Error("http"); return r.json(); }).then(j => {
      if (!j.routes || !j.routes[0]) throw new Error("none");
      const rt = j.routes[0], steps = [];
      rt.legs.forEach(l => l.steps.forEach(st => {
        if (st.distance < 1) return;
        const t = "Follow " + (st.name || "the road"), last = steps[steps.length - 1];
        if (last && last.t === t) last.m += st.distance; else steps.push({ t, m: st.distance });
      }));
      const pts = rt.geometry.coordinates.map(c => ({ lat: c[1], lng: c[0] }));
      let total = rt.distance;
      const first = points[0], dst = points[points.length - 1];
      const w0 = j.waypoints[0].location, w1 = j.waypoints[j.waypoints.length - 1].location;
      const g0 = hav(first, { lat: w0[1], lng: w0[0] }), g1 = hav(dst, { lat: w1[1], lng: w1[0] });
      if (g0 > 25) { pts.unshift({ lat: first.lat, lng: first.lng }); steps.unshift({ t: "Walk to the nearest road", m: g0 }); total += g0; }
      if (g1 > 25) { pts.push({ lat: dst.lat, lng: dst.lng }); steps.push({ t: "Walk to " + (dst.n || "the destination"), m: g1 }); total += g1; }
      return { pts, steps, total, offline: false };
    }).catch(() => {
      let total = 0;
      for (let i = 0; i < points.length - 1; i++) total += hav(points[i], points[i + 1]);
      const dst = points[points.length - 1];
      return { pts: points.map(p => ({ lat: p.lat, lng: p.lng })),
        steps: [{ t: "Head straight toward " + (dst.n || "the destination"), m: total }], total, offline: true };
    });
  }

  function setRoute(from, to) {
    if (from === to) { toast("Pick two different places", "Choose a different start or destination."); return Promise.resolve(false); }
    const a = from === "me" ? { lat: S.me.lat, lng: S.me.lng, n: "you" } : site(from);
    return osrm([a, site(to)]).then(r => {
      S.route = Object.assign({ from, to }, r);
      drawRoute();
      fitPts(r.pts);
      if (r.offline) toast("Offline route", "No internet, so a straight-line direction is shown.");
      return true;
    });
  }

  /* ---------- 18. Walk & GPS ---------- */
  function stopWalk() { if (S.walk) { clearInterval(S.walk); S.walk = null; } }

  function walk() {
    if (!S.route) return;
    if (!S.route.pts || S.route.pts.length < 2) {
      toast("Route too short", "Pick a destination further away."); return;
    }
    stopWalk();
    if (S.watch !== null) {
      try { navigator.geolocation.clearWatch(S.watch); } catch {}
      S.watch = null;
      $("#bGps").classList.remove("on");
    }
    const pts = S.route.pts, segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const l = hav(pts[i], pts[i + 1]);
      segs.push(l); total += l;
    }
    let p = 0;
    S.tab = "map"; render();
    S.walk = setInterval(() => {
      p = Math.min(total, p + Math.max(2, total / 180));
      let q = p, j = 0;
      while (j < segs.length - 1 && q > segs[j]) { q -= segs[j]; j++; }
      const a = pts[j], b = pts[j + 1];
      const t = segs[j] ? Math.min(1, q / segs[j]) : 1;
      setMe(a.lat + (b.lat - a.lat) * t, a.lng + (b.lng - a.lng) * t);
      if (p >= total) stopWalk();
    }, 120);
  }

  function gps() {
    const btn = $("#bGps");
    if (S.watch !== null) {
      try { navigator.geolocation.clearWatch(S.watch); } catch {}
      S.watch = null;
      btn.classList.remove("on");
      toast("GPS off", "You can still use “Move me” to place yourself on the map.");
      return;
    }
    if (!navigator.geolocation) { toast("GPS unavailable", "Use “Move me” instead."); return; }
    try {
      S.watch = navigator.geolocation.watchPosition(
        pos => {
          const { latitude: lat, longitude: lng } = pos.coords;
          if (lng < SV_BOUNDS[0][0] || lng > SV_BOUNDS[1][0] ||
              lat < SV_BOUNDS[0][1] || lat > SV_BOUNDS[1][1]) {
            if (!S.warned) {
              S.warned = true;
              toast("You're outside San Vicente", "This map only covers the Municipality of San Vicente.");
            }
            return;
          }
          stopWalk(); setMe(lat, lng);
          if (map.getZoom() < 15) map.flyTo({ center: [lng, lat], zoom: 15 });
        },
        () => {
          S.watch = null;
          btn.classList.remove("on");
          toast("Location is blocked", "Allow location access, or use “Move me”.");
        },
        { enableHighAccuracy: true, maximumAge: 5000 }
      );
      btn.classList.add("on");
      toast("GPS on", "Geofence alerts will follow your real position.");
    } catch { toast("GPS unavailable", "Use “Move me” instead."); }
  }

  /* ---------- 19. Screens ---------- */
  function item(s, extra) {
    const f = S.fav.includes(s.id);
    const adv = s.t === "Adventure" ? ' <span style="color:#dc2626;font-weight:800">★</span>' : "";
    return `<div class="it" data-open="${s.id}">
      <div><b>${s.n}${adv}</b><small>${extra || `${s.t}, Brgy. ${s.b}, ${fmt(hav(S.me, s))} away`}</small></div>
      <button class="heart ${f ? "on" : ""}" data-fav="${s.id}" aria-label="${f ? "Remove from" : "Add to"} favorites">${f ? "♥" : "♡"}</button>
    </div>`;
  }

  function filtered() {
    const q = S.q.trim().toLowerCase();
    const l = SITES
      .filter(s => !q || (s.n + " " + s.b + " " + s.t).toLowerCase().includes(q))
      .sort((a, b) => hav(S.me, a) - hav(S.me, b));
    return l.length ? l.map(s => item(s)).join("")
      : `<div class="empty">No destination matches "${q.replace(/[<>&"]/g, "")}". Try a barangay name.</div>`;
  }

  function head(t, sub, back) {
    return `<div class="hd"><div><h2>${t}</h2><p class="sub">${sub}</p></div>
      <button class="x" data-tab="${back || "map"}" aria-label="Close">×</button></div>`;
  }

  const screens = {
    explore: () => {
      const adv = SITES.filter(s => s.t === "Adventure").length;
      return head("Explore", `${S.vis.length} of ${SITES.length} sites found · ${adv} featured adventure`) +
        `<div class="sug">${aiRecommend().slice(0,2).map(x => item(x.s, `${x.why}, ${fmt(x.d)} away`)).join("")}</div>` +
        `<input id="q" type="search" placeholder="Search San Vicente attractions" value="${S.q.replace(/[<>&"]/g, "")}" aria-label="Search destinations">
         <div id="xl">${filtered()}</div>`;
    },

    favorites: () => {
      const l = SITES.filter(s => S.fav.includes(s.id));
      return head("Favorites", `${l.length} saved`) +
        (l.length ? l.map(s => item(s)).join("")
          : '<div class="empty">No saved places yet. Tap the heart on any destination.</div>');
    },

    directions: () => {
      const opt = (sel, skipMe) =>
        (skipMe ? "" : `<option value="me"${sel === "me" ? " selected" : ""}>My location</option>`) +
        SITES.map(s => `<option value="${s.id}"${sel === s.id ? " selected" : ""}>${s.n}</option>`).join("");
      let h = head("Directions", "Real road routes (needs internet)") +
        `<label for="sf">From</label><select id="sf">${opt(S.from)}</select>
         <label for="st">To</label><select id="st">${opt(S.to, true)}</select>
         <button class="btn" data-act="route">Show route</button>`;
      if (S.route) {
        h += `<p class="sub" style="margin-top:14px"><b>${fmt(S.route.total)}</b>, about ${Math.max(1, Math.round(S.route.total / 83))} min on foot</p>
          <ol>${S.route.steps.map(s => `<li>${s.t}, ${fmt(s.m)}</li>`).join("")}<li>Arrive at ${lbl(S.route.to)}</li></ol>
          <div class="row"><button class="btn" data-act="walk">Walk this route (demo)</button>
          <button class="btn alt" data-act="clear">Clear</button></div>`;
      }
      return h;
    },

    detail: () => {
      const s = site(S.sel), f = S.fav.includes(s.id);
      const advTag = s.t === "Adventure" ? '<span class="tag" style="background:#fecaca;color:#991b1b">★ Featured activity</span>' : "";
      return head(s.n, `${s.t}, Brgy. ${s.b}, ${fmt(hav(S.me, s))} away`, "explore") +
        `<p>${s.d}</p><p class="sub">Pin position is approximate.</p>
        ${advTag}
        <span class="tag">${S.vis.includes(s.id) ? "Visited" : "Not visited yet"}</span>
        <span class="tag">Alert zone ${s.r} m</span>
        <span class="tag">${s.lat.toFixed(4)}, ${s.lng.toFixed(4)}</span>
        <b>Self-guided tour</b><ol>${s.tour.map(t => `<li>${t}</li>`).join("")}</ol>
        <div class="row">
          <button class="btn" data-dir="${s.id}">Get directions</button>
          <button class="btn alt" data-show="${s.id}">Show on map</button>
          <button class="btn alt" data-fav="${s.id}">${f ? "♥ Saved" : "♡ Save"}</button>
        </div>`;
    },

    alerts: () => {
      const l = S.log.map(e => {
        const s = site(e.id);
        return `<div class="it" style="cursor:default"><div><b>${e.k === "enter" ? "Entered " : "Left "}${s.n}</b>
          <small>${new Date(e.t).toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" })}${e.k === "enter" ? ", tour prompt sent" : ""}</small></div></div>`;
      }).join("");
      return head("Alerts", "Geofence entries and exits") +
        `<div class="row" style="margin-top:0">
          <button class="btn" data-act="push">Enable push notifications</button>
          <button class="btn alt" data-act="reset">Reset progress</button></div>` +
        (l || '<div class="empty">No alerts yet. Use "Canyoneering Demo" or "Move me".</div>');
    },
  };

  function render() {
    const t = S.tab, st = sheet.scrollTop;
    $("#app").classList.toggle("open", t !== "map");
    sheet.hidden = t === "map";
    document.querySelectorAll("#nav button").forEach(b => {
      const k = b.getAttribute("data-tab");
      b.classList.toggle("on", k === t || (t === "detail" && k === "explore"));
    });
    if (t !== "map") { sheet.innerHTML = screens[t](); sheet.scrollTop = st; }
  }

  function openSite(id) {
    S.sel = id;
    S.tab = "detail";
    refreshMarkers();
    render();
    const s = site(id);
    focusSite(s, Math.max(map.getZoom(), 15), true);
  }

  /* ---------- 20. Global clicks ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-fav],[data-dir],[data-show],[data-act],[data-tab],[data-open]");
    if (!el || el.closest("#toast")) return;
    const g = a => el.getAttribute(a);

    if (g("data-fav")) {
      const id = g("data-fav"), i = S.fav.indexOf(id);
      i > -1 ? S.fav.splice(i, 1) : S.fav.push(id);
      sv("lm.fav", S.fav);
      refreshMarkers(); render();
      return;
    }
    if (g("data-tab")) {
      S.tab = g("data-tab");
      if (S.tab === "alerts") { S.unread = 0; badge(); }
      render(); return;
    }
    if (g("data-open")) { openSite(g("data-open")); return; }
    if (g("data-dir")) {
      S.to = g("data-dir");
      if (S.from === S.to) S.from = "me";
      S.tab = "directions"; render(); return;
    }
    if (g("data-show")) {
      const s = site(g("data-show"));
      S.sel = s.id; S.tab = "map";
      refreshMarkers(); render();
      focusSite(s, 16, false);
      return;
    }
    const a = g("data-act");
    if (a === "route") { setRoute(S.from, S.to).then(ok => { if (ok) render(); }); }
    else if (a === "clear") { S.route = null; stopWalk(); drawRoute(); render(); }
    else if (a === "walk") walk();
    else if (a === "reset") {
      S.vis = []; S.log = []; S.unread = 0; S.inside = {};
      sv("lm.vis", []); sv("lm.log", []);
      badge(); checkZones(); render();
    } else if (a === "push") {
      try {
        if (!("Notification" in window)) { toast("Push isn't available here", "In-app alerts still work."); return; }
        Notification.requestPermission().then(p => {
          toast(p === "granted" ? "Push notifications on" : "Push notifications off",
            p === "granted" ? "You'll get an alert when you enter a zone." : "In-app alerts still work.");
        });
      } catch { toast("Push isn't available here", "In-app alerts still work."); }
    }
  });

  sheet.addEventListener("input", e => {
    if (e.target.id === "q") { S.q = e.target.value; $("#xl").innerHTML = filtered(); }
  });
  sheet.addEventListener("change", e => {
    if (e.target.id === "sf") S.from = e.target.value;
    if (e.target.id === "st") S.to = e.target.value;
  });

  /* ---------- 21. Button bindings ---------- */
  $("#bell").addEventListener("click", () => {
    S.tab = "alerts"; S.unread = 0; badge(); render();
  });
  $("#bGps").addEventListener("click", gps);

  $("#bIn").addEventListener("click", () => map.zoomIn());
  $("#bOut").addEventListener("click", () => map.zoomOut());
  $("#bPick").addEventListener("click", e => {
    S.pick = !S.pick;
    if (S.pick && S.move) { S.move = false; $("#bMove").classList.remove("on"); }
    e.currentTarget.classList.toggle("on", S.pick);
    map.getCanvas().style.cursor = S.pick ? "crosshair" : "";
    if (S.pick) toast("Get coordinates is on", "Tap a spot on the map to read its latitude and longitude.");
  });

  $("#bMove").addEventListener("click", e => {
    S.move = !S.move;
    if (S.move && S.pick) { S.pick = false; $("#bPick").classList.remove("on"); }
    e.currentTarget.classList.toggle("on", S.move);
    map.getCanvas().style.cursor = S.move ? "crosshair" : "";
    if (S.move) toast("Move me is on", "Tap anywhere on the map to place yourself there.");
  });

  $("#bDemo").addEventListener("click", () => {
    S.from = "me"; S.to = "canyoneering";
    stopWalk();
    const c = xy2ll(500, 380);
    setMe(c.lat, c.lng);
    setRoute("me", "canyoneering").then(ok => { if (ok) walk(); });
    toast("Canyoneering Demo", "Walking to the Mananap Canyoneering Eco Adventure trailhead. Book with the Tourism Office first.");
  });

  $("#bTour").addEventListener("click", drawTourRoute);

  $("#start").addEventListener("click", () => {
    $("#welcome").hidden = true;
    toast("Tip", 'Tap "Canyoneering Demo" for the flagship adventure, or "Full Tour" for all 9 barangays.');
  });

  /* ---------- 22. Search & chips ---------- */
  const gs = $("#gs"), sres = $("#sres");

  function match(s) {
    return S.f === "all" ||
      (S.f === "fav" ? S.fav.includes(s.id)
        : S.f === "Church" ? (s.t === "Church" || s.t === "Parish" || s.t === "Chapel")
        : s.t === S.f);
  }

  function sr() {
    const q = gs.value.trim().toLowerCase();
    const l = SITES
      .filter(s => !q || (s.n + " " + s.b + " " + s.t).toLowerCase().includes(q))
      .sort((a, b) => hav(S.me, a) - hav(S.me, b));
    sres.innerHTML = l.length
      ? l.map(s => `<div class="sr" data-pick="${s.id}"><span class="pi">${s.t === "Adventure" ? "★" : "📍"}</span><div>
          <b>${s.n}</b><small>${s.t}, Brgy. ${s.b}, ${fmt(hav(S.me, s))}</small></div></div>`).join("")
      : '<div class="sr"><div><b>No match</b><small>Try a barangay name in San Vicente</small></div></div>';
    sres.hidden = false;
  }

  function pick(id) {
    const s = site(id);
    sres.hidden = true; gs.value = s.n; gs.blur();
    openSite(id);
  }

  gs.addEventListener("input", sr);
  gs.addEventListener("focus", sr);
  gs.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const f = sres.querySelector("[data-pick]");
      if (f) pick(f.getAttribute("data-pick"));
    }
    if (e.key === "Escape") { sres.hidden = true; gs.blur(); }
  });
  sres.addEventListener("click", e => {
    const r = e.target.closest("[data-pick]");
    if (r) pick(r.getAttribute("data-pick"));
  });
  document.addEventListener("pointerdown", e => {
    if (!e.target.closest(".sbw")) sres.hidden = true;
  });

  $("#chips").addEventListener("click", e => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    S.f = b.getAttribute("data-f");
    document.querySelectorAll("#chips [data-f]").forEach(x => x.classList.toggle("on", x === b));
    refreshMarkers();
  });

  /* ---------- 23. Theme (light / dark / auto; CSS handles the dark map) ---------- */
  const THEMES = ["auto","light","dark"];
  const TICONS = { auto:"◐", light:"☀", dark:"☾" };
  function applyTheme(m) {
    const r = document.documentElement;
    if (m === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", m);
    $("#bTheme").textContent = TICONS[m];
  }
  if (!THEMES.includes(S.theme)) S.theme = "auto";
  applyTheme(S.theme);
  $("#bTheme").addEventListener("click", () => {
    S.theme = THEMES[(THEMES.indexOf(S.theme) + 1) % 3];
    sv("lm.theme", S.theme);
    applyTheme(S.theme);
    toast(`Theme: ${S.theme}`, S.theme === "auto" ? "Follows your device setting." : "Saved.");
  });

  /* ---------- 24. Boot ---------- */
  initMap();

  /* Offline support: service worker (needs https, so it works on the live domain) */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();