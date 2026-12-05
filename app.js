(function () {
  "use strict";

  /* ---------- 1. Coordinates ---------- */
  const K = 12, LAT0 = 14.1471, LNG0 = 122.8177;
  const NODES_XY = {
    a:[500,380], b:[480,405], c:[535,385], e:[570,398], d:[615,405],
    m:[705,365], h:[515,365], p1:[540,360], p2:[460,365], cal:[360,365],
    asd:[440,250], sj:[330,230], cab:[600,260], fab:[400,470], tr:[340,520],
    fall:[262,588], bio:[225,505], irs:[705,480],
  };
  const xy2ll = (x, y) => ({
    lat: LAT0 - (y * K) / 111320,
    lng: LNG0 + (x * K) / (111320 * Math.cos((LAT0 * Math.PI) / 180)),
  });

  /* ---------- 4. Verified sites (official sources only) ---------- */
  const brgy = (id, name, node, r, d) => ({
    id, n: "Brgy. " + name, t: "Barangay", b: name, node, r, d,
    tour: ["Look for the barangay hall", "Ask locals about nearby chapels and sights"],
  });

  const SITES = [
    /* ---- Verified natural attractions ---- */
    { id:"mananap", n:"Mananap Falls", t:"Nature", b:"San Jose", node:"fall", r:300,
      d:"A 60-ft waterfall in forest and mountains, reached by a trail past Barangay Fabrica/San Jose. Main natural attraction of San Vicente.",
      image:"assets/mananap-falls.jpg", source:"User-provided photo",
      tour:["Ask the Municipal Hall for permission and a guide","Ride a tricycle to the trailhead",
             "Hike the trail (1.5–2 hours)","Swim only where your guide says it's safe"] },
    { id:"canyoneering", n:"Mananap Canyoneering Eco Adventure", t:"Adventure", b:"San Vicente", node:"tr", r:400,
      d:"The flagship adventure of San Vicente, promoted by the LGU. River trekking, cliff jumping, and canyon exploration through crystal-clear waters. Book with the Municipal Tourism Office.",
      image:"assets/mananap-canyoneering-eco-adventure.jpg", source:"User-provided photo",
      tour:["Book with the San Vicente Tourism Office","Bring dry bags and sturdy shoes",
             "Follow your guide through the canyon","Expect 3–4 hours of trekking"] },
    { id:"bio", n:"Abasig-Matogdon Mananap Natural Biotic Area", t:"Nature", b:"Mountain area", node:"bio", r:800,
      d:"A protected area of ~5,420 hectares shared by San Lorenzo Ruiz, San Vicente and Labo (declared 2000). Home to diverse flora and fauna.",
      image:"assets/abasig-matogdon-mananap-biotic-area.jpg", source:"User-provided photo",
      tour:["Ask the Municipal Hall about access","Stay on marked trails","Do not collect plants or wildlife"] },

    /* ---- Resorts with user-provided Google Maps pins ---- */
    { id:"mananap-river-resort", n:"Mananap River Resort", t:"Resort", b:"Not verified", r:null,
      d:"Riverside recreation and swimming. Good for family outings.",
      image:"assets/mananap-river-resort.jpg", source:"User-provided photo and Google Maps pin", tour:[] },
    { id:"anahaw-resort", n:"Anahaw Resort", t:"Resort", b:"Not verified", r:null,
      d:"Listed among the municipality's river resorts.",
      image:"assets/anahaw-resort.jpg", source:"User-provided photo and Google Maps pin", tour:[] },
    { id:"bh-private-resort", n:"BH Private Resort", t:"Resort", b:"Not verified", r:null,
      d:"Located in San Vicente. Private resort for group and family outings.",
      image:"assets/bh-private-resort.jpg", source:"User-provided photo and Google Maps pin", tour:[] },

    /* ---- Verified civic / religious sites ---- */
    { id:"parish", n:"St. Vincent Ferrer Parish", t:"Church", b:"Poblacion District II", node:"a", r:250,
      d:"Parish church in Poblacion District II, San Vicente, Camarines Norte, named after Saint Vincent Ferrer. The town fiesta is held around his feast day.",
      image:"assets/st-vincent-ferrer-parish.png",
      tour:["Start at the main entrance","Look at the façade and bell tower","Walk the plaza for the best view"] },
    { id:"manogob", n:"Man-Ogob Chapel Area", t:"Church", b:"Man-Ogob", node:"e", r:200,
      d:"Chapel area in Barangay Man-Ogob, San Vicente, Camarines Norte. Its current map position is approximate.",
      tour:["Take San Vicente Road east","Turn at the Man-Ogob access road","Visit the chapel grounds"] },
    { id:"hall", n:"Municipal Hall and Tourism Office", t:"Office", b:"Poblacion", node:"h", r:200,
      d:"Ask here for permission and a trail guide before visiting Mananap Falls or the canyoneering area.",
      image:"assets/municipal-hall-san-vicente.jpg", source:"User-provided photo",
      tour:["Ask for the Municipal Tourism Officer","Request a guide for Mananap Falls"] },
    { id:"public-market", n:"San Vicente Public Market", t:"Market", b:"Poblacion", node:"a", r:150,
      d:"Public market on P. Moreno Street in San Vicente, Camarines Norte.",
      image:"assets/san-vicente-public-market.jpg", source:"User-provided photo",
      tour:["Ask local vendors about market days and opening hours"] },
    { id:"jeepney-terminal", n:"Jeepney Terminal", t:"Transportation", category:"Transportation", b:"San Vicente", r:200,
      d:"Jeepney terminal at 4V3C+6F3, San Vicente, Camarines Norte.",
      source:"User-provided Google Maps screenshot and coordinates", tour:[] },
    { id:"police-station", n:"San Vicente Municipal Police Station", t:"Office", b:"San Vicente", r:200,
      d:"Municipal police station in San Vicente, Camarines Norte.",
      image:"assets/san-vicente-municipal-police-station.png",
      source:"User-provided photo and coordinates", category:"Health & Emergency", tour:[] },
    { id:"fire-station", n:"San Vicente Fire Station", t:"Office", b:"San Vicente", r:200,
      d:"Fire station in San Vicente, Camarines Norte.",
      source:"User-provided coordinates",
      category:"Health & Emergency", tour:[] },
    { id:"municipal-health-office", n:"San Vicente Municipal Health Office", t:"Office", b:"San Vicente", r:200,
      d:"Municipal health office in San Vicente, Camarines Norte.",
      image:"assets/san-vicente-municipal-health-office.png", source:"User-provided photo and coordinates",
      category:"Health & Emergency", tour:[] },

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
  const LOCATION_PLACEHOLDERS = [
    { id:"tugawe", n:"El Tugawe De Mananap Resort", t:"Resort", category:"Resorts & Accommodation",
      b:"Iraya Sur", lat:null, lng:null, coordinateAccuracy:"pending", placeholder:true,
      d:"A resort in Barangay Iraya Sur that has passed the Municipal Tourism Office's site assessment. Exact coordinates are still needed before adding a map pin.",
      image:"assets/el-tugawe.jpg", source:"User-provided photo" },
    { id:"iglesia-ni-cristo-silangan", n:"Iglesia Ni Cristo – San Vicente", t:"Church", category:"Churches & Heritage",
      b:"Poblacion District I (Silangan)", lat:null, lng:null, coordinateAccuracy:"pending", placeholder:true,
      d:"At P. Cababan Street, Barangay Silangan, San Vicente, Camarines Norte. Exact coordinates are still needed before adding a map pin.",
      image:"assets/iglesia-ni-cristo-san-vicente.png", source:"User-provided photo and location details" },
    { id:"lds-local-chapel-san-vicente", n:"Local Denominational Chapel (The Church of Jesus Christ of Latter-day Saints)", t:"Church", category:"Churches & Heritage",
      b:"Not verified", lat:null, lng:null, coordinateAccuracy:"pending", placeholder:true,
      d:"Located in San Vicente, Camarines Norte. Exact barangay and coordinates are still unverified.",
      image:"assets/lds-local-chapel-san-vicente.png", source:"User-provided photo and location details" },
    { id:"nuestra-senora-de-dolorosa-chapel", n:"Nuestra Señora de Dolorosa Chapel", t:"Church", category:"Churches & Heritage",
      b:"Not verified", lat:null, lng:null, coordinateAccuracy:"pending", placeholder:true,
      d:"Located in San Vicente, Camarines Norte. Exact barangay and coordinates are still unverified.",
      source:"User-provided location details" },
  ];
  const CATEGORIES = [
    "Churches & Heritage", "Resorts & Accommodation", "Tourist Attractions",
    "Market", "Transportation",
    "Health & Emergency", "Tourist Information",
  ];
  const categoryFor = s => {
    if (s.t === "Church" || s.t === "Parish" || s.t === "Chapel") return "Churches & Heritage";
    if (s.t === "Resort") return "Resorts & Accommodation";
    if (s.category === "Health & Emergency") return s.category;
    if (s.t === "Barangay" || s.t === "Office") return "Tourist Information";
    if (s.t === "Market") return "Market";
    if (s.t === "Nature" || s.t === "Adventure") return "Tourist Attractions";
    const aliases = {
      Churches:"Churches & Heritage",
      Resorts:"Resorts & Accommodation",
      "Tourist Spots":"Tourist Attractions",
      Barangays:"Tourist Information",
      "Government Offices":"Tourist Information",
      "Markets & Shops":"Market",
      "Markets & Local Shops":"Market",
      "Health Facilities":"Health & Emergency",
    };
    return aliases[s.category] || s.category || "";
  };
  /* Exact coordinates from user-provided Google Maps pins override estimates. */
  const REAL = {
    "public-market": [14.1041188, 122.8714025],
    "jeepney-terminal": [14.102657479326368, 122.8739751912564],
    "police-station": [14.10366397473824, 122.87284598644742],
    "fire-station": [14.10207278854902, 122.87207644384539],
    "municipal-health-office": [14.105709237227414, 122.87554507906037],
    "mananap-river-resort": [14.0663125, 122.8573125],
    "anahaw-resort": [14.0704375, 122.8690625],
    "bh-private-resort": [14.1042057, 122.883621],
  };
  SITES.forEach(s => {
    if (REAL[s.id]) {
      s.lat = REAL[s.id][0];
      s.lng = REAL[s.id][1];
    } else {
      const node = NODES_XY[s.node];
      if (!node) throw new Error(`Location "${s.id}" references an unknown coordinate node.`);
      Object.assign(s, xy2ll(...node));
    }
    s.category = categoryFor(s);
    if (!CATEGORIES.includes(s.category)) {
      throw new Error(`Location "${s.id}" has an unsupported category.`);
    }
    s.coordinateAccuracy = REAL[s.id] ? "verified" : "approximate";
  });

  const SV_BOUNDS = (() => {
    let w = 1e9, so = 1e9, e = -1e9, n = -1e9;
    SITES.forEach(p => { w = Math.min(w, p.lng); e = Math.max(e, p.lng); so = Math.min(so, p.lat); n = Math.max(n, p.lat); });
    const pad = 0.02;
    return [[w - pad, so - pad], [e + pad, n + pad]];
  })();

  /* ---------- 5. Helpers ---------- */
  const $ = sel => document.querySelector(sel);
  const site = id => SITES.find(s => s.id === id) || LOCATION_PLACEHOLDERS.find(s => s.id === id);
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
    tab:"map", me:{lat:0,lng:0}, hasMe:false,
    fav: ld("lm.fav",[]), vis: ld("lm.vis",[]), log: ld("lm.log",[]),
    inside:{}, route:null, sel:null, f:[],
    unread:0, watch:null, walk:null, from:"me", to:"mananap",
    acts:[], tt:null, warned:false, mapQ:"",
    theme: ld("lm.theme","auto"), q:"",
  };
  if (S.fav.includes("lipa-resort")) {
    S.fav = S.fav.filter(id => id !== "lipa-resort");
    sv("lm.fav", S.fav);
  }

  const sheet = $("#sheet");
  let map, meMarker;
  const markers = {}, markerEls = {};
  let layersReady = false;
  let routeRequest = 0;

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
    window.addEventListener("resize", () => map.resize());
    window.addEventListener("orientationchange", () => requestAnimationFrame(() => map.resize()));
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

  function fitPts(pts) {
    const b = new maplibregl.LngLatBounds();
    pts.forEach(p => b.extend([p.lng, p.lat]));
    map.fitBounds(b, { padding: { top: 170, bottom: 160, left: 60, right: 60 }, maxZoom: 16 });
  }

  /* ---------- 13. Markers ---------- */
    const ICON = {
    church:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 4v14M8 9h8"/></svg>',
    waterfall:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4c-2 3-4 6-4 8a4 4 0 0 0 8 0c0-2-2-5-4-8z"/></svg>',
    tree:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l-6 9h4v4h4v-4h4zM11 16v5h2v-5z"/></svg>',
    building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16"/><rect x="6" y="6" width="2" height="2" fill="currentColor"/><rect x="11" y="6" width="2" height="2" fill="currentColor"/><rect x="16" y="6" width="2" height="2" fill="currentColor"/></svg>',
    market:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16l-1-6H5zM5 10v10h14V10M9 20v-6h6v6M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/></svg>',
    food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18M17 3c-3 3-3 7 0 9"/></svg>',
    health:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11zM12 9v6M9 12h6"/></svg>',
    school:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6M22 9v7"/></svg>',
    transport:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18M7 18v3M17 18v3M7 8h.01M17 8h.01"/></svg>',
    house:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
    adventure:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6-12 4 7 3-4 5 9z"/></svg>',
    resort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 20h18M5 20V8l7-5 7 5v12M9 20v-6h6v6"/></svg>',
    spot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
  };

  const cat = s => {
    if (s.category === "Churches & Heritage") return "church";
    if (s.t === "Barangay") return "house";
    if (s.category === "Resorts & Accommodation") return "resort";
    if (s.category === "Health & Emergency") return "health";
    if (s.t === "Office") return "building";
    if (s.category === "Market") return "market";
    if (s.category === "Transportation") return "transport";
    if (s.id === "mananap") return "waterfall";
    if (s.t === "Adventure") return "adventure";
    if (s.category === "Tourist Attractions") return "tree";
    return "spot";
  };
  const CATEGORY_CLASS = {
    "Churches & Heritage":"church", "Resorts & Accommodation":"resort",
    "Tourist Attractions":"tourist", "Tourist Information":"government",
    "Market":"market",
    "Health & Emergency":"health", "Transportation":"transport",
  };
  const categoryClass = s => CATEGORY_CLASS[s.category] || "tourist";

  function locationMatchesSearch(s, query) {
    const text = [s.n, s.b, s.t, s.category, s.d].join(" ").toLowerCase();
    return !query || text.includes(query.trim().toLowerCase());
  }

  function categoryMatches(s) {
    return S.f.length === 0 || S.f.includes(s.category);
  }

  function match(s) {
    return categoryMatches(s) && locationMatchesSearch(s, S.mapQ);
  }

  function buildMarkers() {
    for (const id in markers) markers[id].remove();
    for (const id in markerEls) delete markerEls[id];
    SITES.forEach(s => {
      const c = cat(s);
      const el = document.createElement("div");
      el.className = `map-pin pin-${categoryClass(s)}`;
      el.dataset.id = s.id;
      el.innerHTML = `<div class="body">${ICON[c] || ""}</div>
        <div class="label">${c === "barangay" ? s.b : s.n}</div>`;
      el.addEventListener("click", e => { e.stopPropagation(); openSite(s.id); });
      markers[s.id] = new maplibregl.Marker({
        element: el,
        anchor: "center",
        rotationAlignment: "viewport",
        pitchAlignment: "viewport",
      })
        .setLngLat([s.lng, s.lat]).addTo(map);
      markerEls[s.id] = el;
    });
    refreshMarkers();
  }

  function refreshMarkers() {
    let found = 0;
    const pending = LOCATION_PLACEHOLDERS.filter(s =>
      categoryMatches(s) && locationMatchesSearch(s, S.mapQ)).length;
    SITES.forEach(s => {
      const el = markerEls[s.id];
      if (!el) return;
      const visible = match(s);
      el.classList.toggle("filtered-out", !visible);
      if (visible) found++;
      el.classList.toggle("selected", S.sel === s.id);
      const fav = S.fav.includes(s.id);
      const dot = el.querySelector(".fav-dot");
      if (fav && !dot) { const d = document.createElement("div"); d.className = "fav-dot"; el.appendChild(d); }
      else if (!fav && dot) dot.remove();
    });
    const count = $("#locationCount");
    if (count) {
      count.textContent = `${found} mapped location${found === 1 ? "" : "s"} found` +
        (pending ? ` · ${pending} listing${pending === 1 ? "" : "s"} awaiting verified coordinates` : "");
    }
    const empty = $("#locationEmpty");
    if (empty) {
      empty.hidden = found > 0;
      if (!found) {
        empty.textContent = pending
          ? `${pending} listing${pending === 1 ? "" : "s"} match, but need verified coordinates before a map pin can be placed. Find them in Explore.`
          : S.mapQ
            ? `No mapped locations match "${S.mapQ}" with the selected filters.`
            : S.f.length
              ? `No verified locations in ${S.f.join(", ")} yet. Add verified place details and coordinates in app.js before adding map markers.`
              : "No matching locations found.";
      }
    }
  }

  /* ---------- 14. Me + geofence ---------- */
  function updateMe() {
    if (!S.hasMe) return;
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
    S.hasMe = true;
    S.me = { lat, lng };
    updateMe();
    checkZones();
    if (S.walk) map.easeTo({ center: [lng, lat], duration: 200 });
    return true;
  }

  function checkZones() {
    SITES.forEach(s => {
      if (!Number.isFinite(s.r)) return;
      const inside = hav(S.me, s) <= s.r;
      const was = !!S.inside[s.id];
      if (inside && !was) { S.inside[s.id] = 1; onEnter(s); }
      else if (!inside && was) { delete S.inside[s.id]; logEvent("exit", s); }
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
  function aiRecommend(skip, exclude) {
    return SITES.filter(s => s.id !== skip && s.id !== exclude && s.t !== "Barangay")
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
    const request = ++routeRequest;
    if (from === to) {
      S.route = null;
      drawRoute();
      toast("Pick two different places", "Choose a different start or destination.");
      return Promise.resolve(false);
    }
    const a = from === "me" ? { lat: S.me.lat, lng: S.me.lng, n: "you" } : site(from);
    return osrm([a, site(to)]).then(r => {
      if (request !== routeRequest) return false;
      S.route = Object.assign({ from, to }, r);
      drawRoute();
      fitPts(r.pts);
      if (r.offline) toast("Offline route", "No internet, so a straight-line direction is shown.");
      return true;
    });
  }

  function updateDirectionsRoute() {
    setRoute(S.from, S.to).then(() => {
      if (S.tab === "directions") render();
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
      btn.dataset.tooltip = "Use GPS location";
      toast("GPS off", "Turn GPS back on to update your position.");
      return;
    }
    if (!navigator.geolocation) { toast("GPS unavailable", "Location services aren't available in this browser."); return; }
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
          btn.dataset.tooltip = "Use GPS location";
          toast("Location is blocked", "Allow location access in your browser settings.");
        },
        { enableHighAccuracy: true, maximumAge: 5000 }
      );
      btn.classList.add("on");
      btn.dataset.tooltip = "Turn GPS off";
      toast("GPS on", "Geofence alerts will follow your real position.");
    } catch { toast("GPS unavailable", "Location services aren't available in this browser."); }
  }

  /* ---------- 19. Screens ---------- */
  const isMappedLocation = s => SITES.includes(s) &&
    Number.isFinite(s.lat) && Number.isFinite(s.lng);
  const CATEGORY_ILLUSTRATIONS = {
    "Churches & Heritage":"assets/category-churches.svg",
    "Resorts & Accommodation":"assets/category-resorts.svg",
    "Tourist Attractions":"assets/category-tourist-spots.svg",
    "Tourist Information":"assets/category-government-offices.svg",
    "Market":"assets/category-markets-shops.svg",
    "Health & Emergency":"assets/category-health-facilities.svg",
    "Transportation":"assets/category-transportation.svg",
  };

  function item(s, extra) {
    const mapped = isMappedLocation(s);
    const f = mapped && S.fav.includes(s.id);
    const adv = s.t === "Adventure" ? ' <span style="color:#dc2626;font-weight:800">★</span>' : "";
    const illustration = !s.image;
    const imageSrc = s.image || CATEGORY_ILLUSTRATIONS[s.category];
    const image = `<div class="place-media"><img class="place-image" src="${imageSrc}" alt="${s.n}${illustration ? " illustration" : " photo"}" loading="lazy">
      ${illustration ? '<span class="image-kind">Illustration</span>' : ""}</div>`;
    return `<div class="it" data-open="${s.id}">
      ${image}<div class="it-info"><b>${s.n}${adv}</b><small>${extra || `${s.category}, Brgy. ${s.b}, ${fmt(hav(S.me, s))} away`}</small>
      <p class="it-description">${s.d}</p>
      ${mapped
        ? `<button class="btn alt view-map" data-show="${s.id}">View on Map</button>`
        : '<span class="tag location-pending">Map pin pending verified coordinates</span>'}</div>
      ${mapped ? `<button class="heart ${f ? "on" : ""}" data-fav="${s.id}" aria-label="${f ? "Remove from" : "Add to"} favorites">${f ? "♥" : "♡"}</button>` : ""}
    </div>`;
  }

  const EXPLORE_SECTIONS = [
    { title:"Churches & Heritage", categories:["Churches & Heritage"] },
    { title:"Resorts & Accommodation", categories:["Resorts & Accommodation"] },
    { title:"Tourist Attractions", categories:["Tourist Attractions"] },
    { title:"Market", categories:["Market"] },
    { title:"Transportation", categories:["Transportation"] },
    { title:"Health & Emergency", categories:["Health & Emergency"] },
    { title:"Tourist Information", categories:["Tourist Information"] },
  ];

  function exploreContent() {
    const q = S.q.trim();
    const sections = EXPLORE_SECTIONS.map(section => {
      const entries = SITES.filter(s => section.categories.includes(s.category) &&
        locationMatchesSearch(s, q))
        .concat(LOCATION_PLACEHOLDERS.filter(s =>
          section.categories.includes(s.category) &&
          locationMatchesSearch(s, q)))
        .sort((a, b) => {
          const distanceA = isMappedLocation(a) ? hav(S.me, a) : Infinity;
          const distanceB = isMappedLocation(b) ? hav(S.me, b) : Infinity;
          return distanceA - distanceB;
        });
      return { title:section.title, entries };
    });
    const count = sections.reduce((total, section) => total + section.entries.length, 0);
    const pendingCount = sections.reduce((total, section) =>
      total + section.entries.filter(s => !isMappedLocation(s)).length, 0);
    const countLabel = `${count} location${count === 1 ? "" : "s"} found` +
      (pendingCount ? ` · ${pendingCount} map pin${pendingCount === 1 ? "" : "s"} pending verified coordinates` : "");
    const contents = count === 0 && q
      ? `<div class="empty">No verified locations match "${q.replace(/[<>&"]/g, "")}". Try a place, barangay, or category.</div>`
      : sections.map(section => {
        if (q && !section.entries.length) return "";
        return `<section class="explore-section"><h3>${section.title}</h3>
          ${section.entries.length
            ? section.entries.map(s => item(s, `${s.category} · Brgy. ${s.b}`)).join("")
            : '<div class="empty">No verified locations yet. Add verified place details in app.js when available.</div>'}
        </section>`;
      }).join("");
    return { count, countLabel, contents };
  }

  function head(t, sub, back) {
    return `<div class="hd"><div><h2>${t}</h2><p class="sub">${sub}</p></div>
      <button class="x" data-tab="${back || "map"}" aria-label="Close">×</button></div>`;
  }

  const screens = {
    explore: () => {
      const content = exploreContent();
      const recommendations = aiRecommend(undefined, "canyoneering").slice(0, 2);
      return head("Explore", "Browse destinations in San Vicente") +
        (recommendations.length
          ? `<section class="recommendations"><h3>Recommended for you</h3><div class="sug">${recommendations.map(x => item(x.s, `${x.why}, ${fmt(x.d)} away`)).join("")}</div></section>`
          : "") +
        `<input id="q" type="search" placeholder="Search San Vicente attractions" value="${S.q.replace(/[<>&"]/g, "")}" aria-label="Search destinations">
         <div id="exploreCount" class="location-count">${content.countLabel}</div>
         <div id="xl">${content.contents}</div>`;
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
      let h = head("Directions", "Choose a starting point and destination") +
        `<label for="sf">From</label><select id="sf">${opt(S.from)}</select>
         <label for="st">To</label><select id="st">${opt(S.to, true)}</select>`;
      if (S.route) {
        h += `<p class="sub" style="margin-top:14px"><b>${fmt(S.route.total)}</b>, about ${Math.max(1, Math.round(S.route.total / 83))} min on foot</p>
          <ol>${S.route.steps.map(s => `<li>${s.t}, ${fmt(s.m)}</li>`).join("")}<li>Arrive at ${lbl(S.route.to)}</li></ol>
          <div class="row"><button class="btn" data-act="walk">Walk this route (demo)</button>
          <button class="btn alt" data-act="clear">Clear</button></div>`;
      }
      return h;
    },

    detail: () => {
      const s = site(S.sel), mapped = isMappedLocation(s), f = mapped && S.fav.includes(s.id);
      const advTag = s.t === "Adventure" ? '<span class="tag" style="background:#fecaca;color:#991b1b">★ Featured activity</span>' : "";
      const illustration = !s.image;
      const imageSrc = s.image || CATEGORY_ILLUSTRATIONS[s.category];
      const image = `<div class="detail-media"><img class="detail-image" src="${imageSrc}" alt="${s.n}${illustration ? " illustration" : " photo"}">
        ${illustration ? '<span class="image-kind">Illustration</span>' : ""}</div>`;
      if (!mapped) {
        const barangay = s.b && s.b !== "Not verified" ? ` · Brgy. ${s.b}` : "";
        return head(s.n, `${s.category}${barangay}`, "explore") + image +
          `<p>${s.d}</p><span class="tag location-pending">Map pin pending verified coordinates</span>`;
      }
      const coordinateNote = s.coordinateAccuracy === "verified" ? "Coordinates verified" : "Approximate pin position";
      return head(s.n, `${s.category}, Brgy. ${s.b}, ${fmt(hav(S.me, s))} away`, "explore") +
        image +
        `<p>${s.d}</p><p class="sub">${coordinateNote}.</p>
        ${advTag}
        <span class="tag">${S.vis.includes(s.id) ? "Visited" : "Not visited yet"}</span>
        ${Number.isFinite(s.r) ? `<span class="tag">Alert zone ${s.r} m</span>` : ""}
        <span class="tag">${coordinateNote}</span>
        <span class="tag">${s.lat.toFixed(4)}, ${s.lng.toFixed(4)}</span>
        ${s.tour && s.tour.length ? `<b>Self-guided tour</b><ol>${s.tour.map(t => `<li>${t}</li>`).join("")}</ol>` : ""}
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
        (l || '<div class="empty">No alerts yet. Enable GPS to receive geofence alerts.</div>');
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
    const s = site(id);
    if (!s) return;
    S.sel = id;
    S.tab = "detail";
    refreshMarkers();
    render();
    if (isMappedLocation(s)) focusSite(s, Math.max(map.getZoom(), 15), true);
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
      render();
      if (S.tab === "directions" && (!S.route || S.route.from !== S.from || S.route.to !== S.to)) {
        updateDirectionsRoute();
      }
      return;
    }
    if (g("data-open")) { openSite(g("data-open")); return; }
    if (g("data-dir")) {
      S.to = g("data-dir");
      if (S.from === S.to) S.from = "me";
      S.tab = "directions"; render(); updateDirectionsRoute(); return;
    }
    if (g("data-show")) {
      const s = site(g("data-show"));
      S.f = [];
      draftFilter = [];
      renderDraftFilter();
      filterToggle.classList.remove("on");
      S.mapQ = "";
      gs.value = "";
      S.sel = s.id; S.tab = "map";
      refreshMarkers(); render();
      focusSite(s, 16, false);
      return;
    }
    const a = g("data-act");
    if (a === "clear") { ++routeRequest; S.route = null; stopWalk(); drawRoute(); render(); }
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
    if (e.target.id === "q") {
      S.q = e.target.value;
      const content = exploreContent();
      $("#exploreCount").textContent = content.countLabel;
      $("#xl").innerHTML = content.contents;
    }
  });
  sheet.addEventListener("change", e => {
    if (e.target.id === "sf") S.from = e.target.value;
    if (e.target.id === "st") S.to = e.target.value;
    if (e.target.id === "sf" || e.target.id === "st") updateDirectionsRoute();
  });

  /* ---------- 21. Button bindings ---------- */
  $("#bell").addEventListener("click", () => {
    S.tab = "alerts"; S.unread = 0; badge(); render();
  });
  $("#bGps").addEventListener("click", gps);

  $("#bIn").addEventListener("click", () => map.zoomIn());
  $("#bOut").addEventListener("click", () => map.zoomOut());
  $("#start").addEventListener("click", () => {
    $("#welcome").hidden = true;
    toast("Tip", "Search for a destination or open Explore to browse San Vicente.");
  });

  /* ---------- 22. Search & chips ---------- */
  const gs = $("#gs"), sres = $("#sres");
  const chips = $("#chips");
  const filterToggle = $("#filterToggle");
  const filterOptions = chips.querySelectorAll("[data-f]");
  const applyFilters = $("#applyFilters"), cancelFilters = $("#cancelFilters");
  const clearFilters = $("#clearFilters");
  let draftFilter = [...S.f];
  const setFilterMenuOpen = open => {
    chips.hidden = !open;
    filterToggle.setAttribute("aria-expanded", String(open));
    filterToggle.setAttribute("aria-label", open ? "Close map filters" : "Open map filters");
  };
  const renderDraftFilter = () => {
    filterOptions.forEach(button => {
      const active = draftFilter.includes(button.getAttribute("data-f"));
      button.classList.toggle("on", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };
  renderDraftFilter();
  filterToggle.classList.toggle("on", S.f.length > 0);

  filterToggle.addEventListener("click", () => {
    setFilterMenuOpen(chips.hidden);
    sres.hidden = true;
  });

  function sr() {
    if (!chips.hidden) {
      sres.hidden = true;
      return;
    }
    const l = SITES
      .filter(match)
      .sort((a, b) => hav(S.me, a) - hav(S.me, b));
    const pending = LOCATION_PLACEHOLDERS.filter(match);
    const total = l.length + pending.length;
    sres.innerHTML = `<div class="sr-count">${total} location${total === 1 ? "" : "s"} found</div>` +
      (total
        ? l.map(s => `<div class="sr" data-pick="${s.id}"><span class="pi">${s.t === "Adventure" ? "★" : "📍"}</span><div>
            <b>${s.n}</b><small>${s.category}, Brgy. ${s.b}, ${fmt(hav(S.me, s))}</small></div></div>`).join("") +
          pending.map(s => `<div class="sr pending-result"><span class="pi">…</span><div>
            <b>${s.n}</b><small>${s.category} · Brgy. ${s.b}; map pin pending verification, see Explore</small></div></div>`).join("")
        : '<div class="sr"><div><b>No match</b><small>Try a location, barangay, or category</small></div></div>');
    sres.hidden = false;
  }

  function pick(id) {
    const s = site(id);
    sres.hidden = true; gs.value = s.n; S.mapQ = s.n; gs.blur();
    openSite(id);
  }

  gs.addEventListener("input", () => {
    S.mapQ = gs.value;
    refreshMarkers();
    sr();
  });
  gs.addEventListener("focus", sr);
  gs.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const f = sres.querySelector("[data-pick]");
      if (f) pick(f.getAttribute("data-pick"));
    }
    if (e.key === "Escape") {
      sres.hidden = true;
      gs.blur();
    }
  });
  sres.addEventListener("click", e => {
    const r = e.target.closest("[data-pick]");
    if (r) pick(r.getAttribute("data-pick"));
  });
  document.addEventListener("pointerdown", e => {
    if (!e.target.closest(".sbw")) {
      sres.hidden = true;
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || chips.hidden) return;
    draftFilter = [...S.f];
    renderDraftFilter();
    setFilterMenuOpen(false);
    sres.hidden = true;
  });

  chips.addEventListener("click", e => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    const selected = b.getAttribute("data-f");
    draftFilter = draftFilter.includes(selected)
      ? draftFilter.filter(category => category !== selected)
      : [...draftFilter, selected];
    renderDraftFilter();
    sres.hidden = true;
  });

  applyFilters.addEventListener("click", () => {
    S.f = [...draftFilter];
    filterToggle.classList.toggle("on", S.f.length > 0);
    refreshMarkers();
    sres.hidden = true;
  });
  clearFilters.addEventListener("click", () => {
    S.f = [];
    draftFilter = [];
    renderDraftFilter();
    filterToggle.classList.remove("on");
    refreshMarkers();
    sres.hidden = true;
  });
  cancelFilters.addEventListener("click", () => {
    draftFilter = [...S.f];
    renderDraftFilter();
    sres.hidden = true;
  });

  /* ---------- 23. Theme (light / dark / auto; CSS handles the dark map) ---------- */
  const tooltipTimers = new WeakMap();
  document.querySelectorAll(".ctl .sq").forEach(button => {
    const hideTooltip = () => {
      clearTimeout(tooltipTimers.get(button));
      button.classList.remove("tip-visible");
    };
    const scheduleTooltip = () => {
      hideTooltip();
      tooltipTimers.set(button, setTimeout(() => button.classList.add("tip-visible"), 650));
    };
    button.addEventListener("pointerenter", scheduleTooltip);
    button.addEventListener("focus", scheduleTooltip);
    button.addEventListener("pointerleave", hideTooltip);
    button.addEventListener("blur", hideTooltip);
    button.addEventListener("click", hideTooltip);
  });

  const THEMES = ["auto","light","dark"];
  const TICONS = { auto:"◐", light:"☀", dark:"☾" };
  function applyTheme(m) {
    const r = document.documentElement;
    if (m === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", m);
    $("#bTheme").textContent = TICONS[m];
    $("#bTheme").dataset.tooltip = `Theme: ${m}`;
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