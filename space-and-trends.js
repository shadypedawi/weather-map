/* space-and-trends.js — Living Earth 3D Globe (Multi-file Countries + City Chunks, Live USGS + EONET, Clean Single Build) */
(() => {
  'use strict';

  const DUHOK = { lat: 36.8669, lon: 42.9503 };
  const DAY_TEX_URL = 'https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg';
  const NIGHT_TEX_URL = 'https://eoimages.gsfc.nasa.gov/images/imagerecords/79000/79765/d3_2012_lrgb.cast.13500x6750.jpg';
  const COUNTRIES_GEOJSON_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson';
  const LOCAL_COUNTRIES_URL = 'data/countries.geojson';
  const CITY_CHUNKS = [
    'data/cities-1.json',[["Name","Country","lat","lon","pop"],...])
    'data/cities-2.json',[["Name","Country","lat","lon","pop"],...])
    'data/cities-3.json'[["Name","Country","lat","lon","pop"],...])

  const BASE_CITIES = [
    { name: 'دهۆک • Duhok', lat: 36.8669, lon: 42.9503, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'هەولێر • Erbil', lat: 36.1911, lon: 44.0092, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'سلێمانی • Sulaymaniyah', lat: 35.5613, lon: 45.4308, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'زاخۆ • Zakho', lat: 37.1436, lon: 42.6859, country: 'Kurdistan / Iraq', pop: 2 },
    { name: 'ئامێدی • Amedi', lat: 37.0922, lon: 43.4878, country: 'Kurdistan / Iraq', pop: 2 },
    { name: 'بەغدا • Baghdad', lat: 33.3152, lon: 44.3661, country: 'Iraq', pop: 1 },
    { name: 'مووسڵ • Mosul', lat: 36.3350, lon: 43.1189, country: 'Iraq', pop: 1 },
    { name: 'ئەنقەرە • Ankara', lat: 39.9334, lon: 32.8597, country: 'Turkey', pop: 1 },
    { name: 'ئەستەنبوڵ • Istanbul', lat: 41.0082, lon: 28.9784, country: 'Turkey', pop: 1 },
    { name: 'تاران • Tehran', lat: 35.6892, lon: 51.3890, country: 'Iran', pop: 1 },
    { name: 'دیمەشق • Damascus', lat: 33.5138, lon: 36.2765, country: 'Syria', pop: 1 },
    { name: 'قاهیرە • Cairo', lat: 30.0444, lon: 31.2357, country: 'Egypt', pop: 1 },
    { name: 'ریاز • Riyadh', lat: 24.7136, lon: 46.6753, country: 'Saudi Arabia', pop: 1 },
    { name: 'لەندەن • London', lat: 51.5072, lon: -0.1276, country: 'UK', pop: 1 },
    { name: 'پاریس • Paris', lat: 48.8566, lon: 2.3522, country: 'France', pop: 1 },
    { name: 'بەرلین • Berlin', lat: 52.5200, lon: 13.4050, country: 'Germany', pop: 1 },
    { name: 'مۆسکۆ • Moscow', lat: 55.7558, lon: 37.6173, country: 'Russia', pop: 1 },
    { name: 'نیویۆرک • New York', lat: 40.7128, lon: -74.0060, country: 'USA', pop: 1 },
    { name: 'لۆس ئەنجلس • Los Angeles', lat: 34.0522, lon: -118.2437, country: 'USA', pop: 1 },
    { name: 'تۆکیۆ • Tokyo', lat: 35.6762, lon: 139.6503, country: 'Japan', pop: 1 },
    { name: 'پەکین • Beijing', lat: 39.9042, lon: 116.4074, country: 'China', pop: 1 },
    { name: 'نیودەلهی • New Delhi', lat: 28.6139, lon: 77.2090, country: 'India', pop: 1 },
    { name: 'سیدنی • Sydney', lat: -33.8688, lon: 151.2093, country: 'Australia', pop: 1 }
  ];

  const VOLCANOES = [
    { name: 'Nyiragongo', loc: 'DR Congo • 3470 m', lat: -1.52, lon: 29.25, desc: 'Stratovolcano with a persistent lava lake.' },
    { name: 'Etna', loc: 'Italy • 3357 m', lat: 37.75, lon: 14.99, desc: 'Europe’s highest and most active stratovolcano.' },
    { name: 'Fagradalsfjall', loc: 'Iceland • 385 m', lat: 63.90, lon: -22.27, desc: 'Active fissure and shield volcano system.' },
    { name: 'Kilauea', loc: 'Hawaii • 1247 m', lat: 19.41, lon: -155.28, desc: 'One of the world’s most active shield volcanoes.' },
    { name: 'Sakurajima', loc: 'Japan • 1117 m', lat: 31.58, lon: 130.65, desc: 'Active stratovolcano in Kagoshima Bay.' },
    { name: 'Popocatépetl', loc: 'Mexico • 5426 m', lat: 19.02, lon: -98.62, desc: 'Active stratovolcano near Mexico City.' }
  ];

  const I18N = {
    ku: {
      title: 'Living Earth',
      subtitle: (n, max, cCount, cityCount) =>
        `${n} بوومەلەرزە • M${max} • ${cCount} دەولەت • ${cityCount} باژێڕ`,
      quakes: 'بوومەلەرزە',
      volcanoes: 'گڕکان',
      countries: 'دەولەت',
      cities: 'باژێڕ',
      storms: 'زریان',
      fires: 'ئاگر',
      aurora: 'شەفەق',
      depth: 'کووراتی',
      dist: 'دووری ژ دهۆکێ',
      loading: 'بارکرنا داتایێن زیندی...',
      info: 'Living Earth • Multi-file Countries & Cities + USGS + EONET'
    },
    ar: {
      title: 'Living Earth',
      subtitle: (n, max, cCount, cityCount) =>
        `${n} زلزال • M${max} • ${cCount} دولة • ${cityCount} مدينة`,
      quakes: 'زلازل',
      volcanoes: 'براكين',
      countries: 'دول',
      cities: 'مدن',
      storms: 'عواصف',
      fires: 'حرائق',
      aurora: 'شفق',
      depth: 'العمق',
      dist: 'البعد عن دهوك',
      loading: 'جاري تحميل البيانات المباشرة...',
      info: 'Living Earth • ملفات الدول والمدن + USGS + EONET'
    },
    en: {
      title: 'Living Earth',
      subtitle: (n, max, cCount, cityCount) =>
        `${n} quakes • M${max} • ${cCount} countries • ${cityCount} cities`,
      quakes: 'Quakes',
      volcanoes: 'Volcanoes',
      countries: 'Countries',
      cities: 'Cities',
      storms: 'Storms',
      fires: 'Fires',
      aurora: 'Aurora',
      depth: 'Depth',
      dist: 'From Duhok',
      loading: 'Loading live telemetry...',
      info: 'Living Earth • Multi-file Countries & Cities + USGS + EONET'
    }
  };

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  function getMoonPhase(date = new Date()) {
    const synodic = 29.53058867;
    const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
    return ((((date.getTime() - ref) / 86400000) % synodic) + synodic) % synodic / synodic;
  }

  class LivingEarthApp {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.autoSpin = true;
      this.dayMode = false;
      this.hoursFilter = 24;
      this.zoom = 1.0;
      this.rotLon = DUHOK.lon;
      this.rotLat = DUHOK.lat;

      this.layers = {
        quakes: true,
        volcanoes: true,
        countries: true,
        cities: true,
        storms: true,
        fires: true,
        aurora: true
      };

      this.countryRings = [];
      this.countryCount = 0;
      this.cities = BASE_CITIES.slice();
      this.cityKeys = new Set(BASE_CITIES.map((c) => `${c.lat.toFixed(2)},${c.lon.toFixed(2)}`));
      this.quakes = [];
      this.fires = [];
      this.storms = [{ lat: 18.5, lon: -58.0 }, { lat: 16.0, lon: 136.0 }];
      this.maxMag = 0;
      this.selected = null;
      this.pins = [];

      this.dragging = false;
      this.moved = false;
      this.lastPointer = null;
      this.pointers = new Map();
      this.lastPinchDist = null;
      this.hadMultiTouch = false;

      this.texCanvas = document.createElement('canvas');
      this.texCanvas.width = 1024;
      this.texCanvas.height = 512;
      this.texCtx = this.texCanvas.getContext('2d');
      this.texReady = false;
      this.texDirty = true;
      this.dayImg = null;
      this.nightImg = null;

      this.stars = Array.from({ length: 220 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.5 + Math.random() * 1.4,
        a: 0.3 + Math.random() * 0.7,
        tw: 0.8 + Math.random() * 2.0,
        ph: Math.random() * Math.PI * 2
      }));

      this.rafId = null;
      this.pollTimer = null;
      this.toastTimer = null;
      this.elapsed = 0;
      this.lastTime = 0;
      this.host = null;
      this.canvas = null;
      this.resizeHandler = null;
    }

    t() {
      return I18N[this.lang] || I18N.ku;
    }

    loadTextures() {
      const load = (url, cb) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => { cb(img); this.texReady = true; this.texDirty = true; };
        img.onerror = () => {};
        img.src = url;
      };
      load(DAY_TEX_URL, (img) => { this.dayImg = img; });
      load(NIGHT_TEX_URL, (img) => { this.nightImg = img; });
    }

    parseCountriesGeoJson(geo) {
      const feats = Array.isArray(geo && geo.features) ? geo.features : [];
      const rings = [];
      let namedCountries = 0;

      for (const f of feats) {
        const name = (f.properties && (f.properties.NAME || f.properties.ADMIN)) || 'Country';
        const geom = f.geometry;
        if (!geom) continue;
        const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
        let sumLat = 0, sumLon = 0, count = 0;

        for (const poly of polys) {
          const outer = poly[0] || [];
          if (outer.length < 3) continue;
          rings.push({ name, coords: outer });
          for (const pt of outer) {
            sumLon += pt[0];
            sumLat += pt[1];
            count++;
          }
        }
        if (count > 0) {
          namedCountries++;
          rings.push({
            name,
            coords: null,
            center: { kind: 'country', name, lat: sumLat / count, lon: sumLon / count }
          });
        }
      }
      this.countryRings = rings;
      this.countryCount = namedCountries;
      this.syncHUD();
    }

    async loadCountries() {
      for (const url of [LOCAL_COUNTRIES_URL, COUNTRIES_GEOJSON_URL]) {
        try {
          const r = await fetch(url, { cache: 'force-cache' });
          if (!r.ok) continue;
          const geo = await r.json();
          if (geo && Array.isArray(geo.features) && geo.features.length) {
            this.parseCountriesGeoJson(geo);
            return;
          }
        } catch (_) {}
      }
    }

    async loadCityChunks() {
      for (const url of CITY_CHUNKS) {
        try {
          const r = await fetch(url, { cache: 'force-cache' });
          if (!r.ok) continue;
          const data = await r.json();
          const list = Array.isArray(data) ? data : Array.isArray(data && data.cities) ? data.cities : [];
          for (const item of list) {
            const name = Array.isArray(item) ? item[0] : item.name;
            const country = Array.isArray(item) ? item[1] : (item.country || '');
            const lat = Number(Array.isArray(item) ? item[2] : item.lat);
            const lon = Number(Array.isArray(item) ? item[3] : (item.lon ?? item.lng));
            const pop = Number(Array.isArray(item) ? item[4] : (item.pop || 3));
            if (!name || Number.isNaN(lat) || Number.isNaN(lon)) continue;
            const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
            if (this.cityKeys.has(key)) continue;
            this.cityKeys.add(key);
            this.cities.push({ name, country, lat, lon, pop });
          }
          this.syncHUD();
        } catch (_) {}
      }
    }

    ensureStyles() {
      if (document.getElementById('le-real-style')) return;
      const st = document.createElement('style');
      st.id = 'le-real-style';
      st.textContent = `
        #tab-space .le-root {
          position: relative; width: 100%; height: calc(100dvh - 126px); min-height: calc(100dvh - 126px);
          background: #000; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none;
        }
        #tab-space .le-canvas { width: 100%; height: 100%; display: block; }
        #tab-space .le-head { position: absolute; top: 14px; inset-inline: 16px; z-index: 4; pointer-events: none; }
        #tab-space .le-h1 { margin: 0; font-size: 25px; font-weight: 800; color: #fff; }
        #tab-space .le-sub { margin-top: 3px; font-size: 12px; color: rgba(235,243,255,0.84); }
        #tab-space .le-toast {
          position: absolute; top: 76px; inset-inline: 16px; z-index: 5; display: none;
          background: rgba(12,20,34,0.88); border: 1px solid rgba(255,255,255,0.18);
          color: #eef5ff; border-radius: 12px; padding: 8px 12px; font-size: 12px; backdrop-filter: blur(10px);
        }
        #tab-space .le-toast.is-open { display: block; }
        #tab-space .le-rail { position: absolute; right: 12px; top: 118px; z-index: 5; display: flex; flex-direction: column; gap: 10px; }
        #tab-space .le-fab {
          width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.16);
          background: rgba(28,34,46,0.72); color: #fff; font-size: 16px; cursor: pointer;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
        }
        #tab-space .le-fab.is-on { border-color: rgba(120,210,255,0.9); background: rgba(28,86,142,0.82); }
        #tab-space .le-dock {
          position: absolute; bottom: 14px; inset-inline: 10px; z-index: 5;
          display: flex; gap: 8px; overflow-x: auto; padding: 2px 4px; scrollbar-width: none;
        }
        #tab-space .le-dock::-webkit-scrollbar { display: none; }
        #tab-space .le-pill {
          flex: 0 0 auto; display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 600;
          color: #d8e6f8; background: rgba(11,27,40,0.84); border: 1px solid rgba(110,175,215,0.28);
          cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        }
        #tab-space .le-pill.is-on { color: #fff; background: rgba(17,58,86,0.92); border-color: rgba(98,205,255,0.85); }
        #tab-space .le-sheet {
          position: absolute; bottom: 68px; inset-inline: 12px; z-index: 6; display: none;
          background: rgba(14,18,26,0.94); border: 1px solid rgba(255,122,92,0.45);
          border-radius: 18px; padding: 14px; color: #f3f7ff; backdrop-filter: blur(14px);
        }
        #tab-space .le-sheet.is-open { display: block; }
        #tab-space .le-sheet-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        #tab-space .le-sheet-title { font-size: 15px; font-weight: 700; color: #ffb59e; }
        #tab-space .le-sheet-x { width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,0.14); color: #fff; cursor: pointer; }
        #tab-space .le-sheet-body { margin-top: 6px; font-size: 12.5px; color: #d4e2f5; line-height: 1.5; }
      `;
      document.head.appendChild(st);
    }

    buildUI() {
      this.ensureStyles();
      const tab = document.getElementById('tab-space');
      if (!tab) return;
      tab.innerHTML = '';
      this.host = document.createElement('div');
      this.host.className = 'le-root';
      this.host.innerHTML = `
        <canvas class="le-canvas" id="leCanvas"></canvas>
        <div class="le-head" dir="auto">
          <h2 class="le-h1" id="leH1"></h2>
          <div class="le-sub" id="leSub"></div>
        </div>
        <div class="le-toast" id="leToast" dir="auto"></div>
        <div class="le-rail">
          <button type="button" class="le-fab is-on" id="btnAuto" title="Auto">▶</button>
          <button type="button" class="le-fab" id="btnTime" title="24h/6h/1h">⟲</button>
          <button type="button" class="le-fab" id="btnHome" title="Duhok">➤</button>
          <button type="button" class="le-fab" id="btnDay" title="Day/Night">☀</button>
          <button type="button" class="le-fab" id="btnInfo" title="Info">i</button>
        </div>
        <div class="le-sheet" id="leSheet" dir="auto">
          <div class="le-sheet-top">
            <div class="le-sheet-title" id="leSheetTitle"></div>
            <button type="button" class="le-sheet-x" id="leSheetX">✕</button>
          </div>
          <div class="le-sheet-body" id="leSheetBody"></div>
        </div>
        <div class="le-dock" id="leDock">
          <button type="button" class="le-pill is-on" data-k="quakes"></button>
          <button type="button" class="le-pill is-on" data-k="volcanoes"></button>
          <button type="button" class="le-pill is-on" data-k="countries"></button>
          <button type="button" class="le-pill is-on" data-k="cities"></button>
          <button type="button" class="le-pill is-on" data-k="storms"></button>
          <button type="button" class="le-pill is-on" data-k="fires"></button>
          <button type="button" class="le-pill is-on" data-k="aurora"></button>
        </div>
      `;
      tab.appendChild(this.host);
      this.canvas = this.host.querySelector('#leCanvas');

      this.host.querySelector('#btnAuto').addEventListener('click', () => { this.autoSpin = !this.autoSpin; this.syncHUD(); });
      this.host.querySelector('#btnTime').addEventListener('click', () => {
        this.hoursFilter = this.hoursFilter === 24 ? 6 : this.hoursFilter === 6 ? 1 : 24;
        this.showToast(`${this.hoursFilter}h`);
        this.syncHUD();
      });
      this.host.querySelector('#btnHome').addEventListener('click', () => {
        this.rotLon = DUHOK.lon; this.rotLat = DUHOK.lat; this.autoSpin = false; this.syncHUD();
      });
      this.host.querySelector('#btnDay').addEventListener('click', () => {
        this.dayMode = !this.dayMode; this.texDirty = true; this.syncHUD();
      });
      this.host.querySelector('#btnInfo').addEventListener('click', () => this.showToast(this.t().info));
      this.host.querySelector('#leSheetX').addEventListener('click', () => { this.selected = null; this.syncSheet(); });

      this.host.querySelectorAll('.le-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-k');
          this.layers[k] = !this.layers[k];
          btn.classList.toggle('is-on', this.layers[k]);
        });
      });

      this.canvas.addEventListener('pointerdown', (e) => {
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
        if (this.pointers.size === 1) {
          this.dragging = true; this.moved = false; this.hadMultiTouch = false;
          this.lastPointer = { x: e.clientX, y: e.clientY };
        } else if (this.pointers.size >= 2) {
          this.hadMultiTouch = true; this.dragging = false;
          const pts = Array.from(this.pointers.values());
          this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
      });

      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.pointers.has(e.pointerId)) return;
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.pointers.size >= 2) {
          const pts = Array.from(this.pointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (this.lastPinchDist) this.zoom = Math.max(0.75, Math.min(2.6, this.zoom * (dist / this.lastPinchDist)));
          this.lastPinchDist = dist;
          return;
        }
        if (!this.dragging || !this.lastPointer) return;
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.moved = true;
        this.rotLon -= dx * 0.32;
        this.rotLat = Math.max(-72, Math.min(72, this.rotLat + dy * 0.32));
        this.lastPointer = { x: e.clientX, y: e.clientY };
      });

      const releasePointer = (e, allowTap) => {
        const wasSingleTap = allowTap && this.pointers.size === 1 && !this.moved && !this.hadMultiTouch;
        this.pointers.delete(e.pointerId);
        if (this.pointers.size < 2) this.lastPinchDist = null;
        if (this.pointers.size === 0) { this.dragging = false; this.hadMultiTouch = false; }
        if (wasSingleTap) this.handleTap(e);
      };

      this.canvas.addEventListener('pointerup', (e) => releasePointer(e, true));
      this.canvas.addEventListener('pointercancel', (e) => releasePointer(e, false));
      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoom = Math.max(0.75, Math.min(2.6, this.zoom + (e.deltaY < 0 ? 0.1 : -0.1)));
      }, { passive: false });

      this.loadTextures();
      this.loadCountries();
      this.loadCityChunks();
      this.syncHUD();
      this.startLoop();
    }

    showToast(msg) {
      const el = this.host && this.host.querySelector('#leToast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('is-open');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => el.classList.remove('is-open'), 2400);
    }

    handleTap(e) {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let best = null, bestD = 28;
      for (const p of this.pins) {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < bestD) { bestD = d; best = p.item; }
      }
      this.selected = best;
      this.syncSheet();
    }

    syncSheet() {
      const el = this.host && this.host.querySelector('#leSheet');
      if (!el) return;
      if (!this.selected) { el.classList.remove('is-open'); return; }
      const d = this.t();
      const it = this.selected;
      const dist = haversineKm(DUHOK.lat, DUHOK.lon, it.lat, it.lon).toLocaleString();
      if (it.kind === 'country') {
        this.host.querySelector('#leSheetTitle').textContent = `🌍 ${it.name}`;
        this.host.querySelector('#leSheetBody').textContent = `${d.dist}: ${dist} km`;
      } else if (it.kind === 'city') {
        this.host.querySelector('#leSheetTitle').textContent = `🏙️ ${it.name}`;
        this.host.querySelector('#leSheetBody').textContent = `${it.country} • ${d.dist}: ${dist} km`;
      } else if (it.kind === 'volcano') {
        this.host.querySelector('#leSheetTitle').textContent = `🌋 ${it.name}`;
        this.host.querySelector('#leSheetBody').textContent = `${it.loc} • ${d.dist}: ${dist} km — ${it.desc}`;
      } else if (it.kind === 'fire') {
        this.host.querySelector('#leSheetTitle').textContent = `🔥 ${it.title}`;
        this.host.querySelector('#leSheetBody').textContent = `${it.lat.toFixed(2)}°, ${it.lon.toFixed(2)}° • ${d.dist}: ${dist} km`;
      } else {
        this.host.querySelector('#leSheetTitle').textContent = `🔴 M${it.mag.toFixed(1)} • ${it.place}`;
        this.host.querySelector('#leSheetBody').textContent = `${d.depth}: ${it.depth.toFixed(1)} km • ${d.dist}: ${dist} km • ${it.time}`;
      }
      el.classList.add('is-open');
    }

    getQuakesFiltered() {
      const cut = Date.now() - this.hoursFilter * 3600000;
      return this.quakes.filter((q) => !q.ts || q.ts >= cut);
    }

    syncHUD() {
      if (!this.host) return;
      const d = this.t();
      const list = this.getQuakesFiltered();
      this.host.querySelector('#leH1').textContent = d.title;
      this.host.querySelector('#leSub').textContent = list.length
        ? d.subtitle(list.length, this.maxMag.toFixed(1), this.countryCount, this.cities.length)
        : d.loading;
      this.host.querySelector('#btnAuto').classList.toggle('is-on', this.autoSpin);
      this.host.querySelector('#btnDay').classList.toggle('is-on', this.dayMode);

      const labels = {
        quakes: d.quakes, volcanoes: d.volcanoes, countries: d.countries,
        cities: d.cities, storms: d.storms, fires: d.fires, aurora: d.aurora
      };
      this.host.querySelectorAll('.le-pill').forEach((b) => {
        const k = b.getAttribute('data-k');
        b.textContent = labels[k];
        b.classList.toggle('is-on', this.layers[k]);
      });
    }

    rebuildGlobeTexture() {
      const ctx = this.texCtx;
      const w = this.texCanvas.width, h = this.texCanvas.height;
      ctx.clearRect(0, 0, w, h);
      const img = this.dayMode ? (this.dayImg || this.nightImg) : (this.nightImg || this.dayImg);
      if (img) {
        try { ctx.drawImage(img, 0, 0, w, h); } catch (_) { this.texReady = false; }
      }
      if (!img || !this.texReady) {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#132a46'); g.addColorStop(0.5, '#0b1e36'); g.addColorStop(1, '#091526');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      this.texDirty = false;
    }

    project(lat, lon, cx, cy, r) {
      const rad = Math.PI / 180;
      const phi = lat * rad, lam = (lon - this.rotLon) * rad, phi0 = this.rotLat * rad;
      const cosc = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam);
      if (cosc <= 0) return null;
      const x = cx + r * Math.cos(phi) * Math.sin(lam);
      const y = cy - r * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam));
      return { x, y, z: cosc };
    }

    drawTexturedSphere(ctx, cx, cy, r) {
      if (this.texDirty) this.rebuildGlobeTexture();
      const strips = 72;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      if (this.texReady) {
        const sw = this.texCanvas.width, sh = this.texCanvas.height;
        for (let i = 0; i < strips; i++) {
          const u0 = i / strips, u1 = (i + 1) / strips;
          const x0 = cx - r + u0 * r * 2, x1 = cx - r + u1 * r * 2;
          const nx = (u0 + u1) - 1;
          const lonDeg = (((this.rotLon + nx * 90) % 360) + 540) % 360 - 180;
          const sx = ((lonDeg + 180) / 360) * sw;
          ctx.drawImage(this.texCanvas, sx, 0, Math.max(2, sw / strips), sh, x0, cy - r, (x1 - x0) + 0.6, r * 2);
        }
        const shade = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.2, cx, cy, r * 1.05);
        shade.addColorStop(0, 'rgba(0,0,0,0)'); shade.addColorStop(0.75, 'rgba(0,6,16,0.22)'); shade.addColorStop(1, 'rgba(0,4,12,0.78)');
        ctx.fillStyle = shade; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      } else {
        const eg = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r * 1.1);
        eg.addColorStop(0, '#275b96'); eg.addColorStop(0.7, '#0c223d'); eg.addColorStop(1, '#040914');
        ctx.fillStyle = eg; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      ctx.restore();
    }

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const ctx = this.canvas.getContext('2d');
      const resize = () => {
        const rect = this.host.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(rect.width)), h = Math.max(1, Math.floor(rect.height));
        this.canvas.width = Math.floor(w * dpr); this.canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { w, h };
      };
      let dims = resize();
      this.resizeHandler = () => { dims = resize(); };
      window.addEventListener('resize', this.resizeHandler);

      const draw = (now = 0) => {
        if (!this.mounted) return;
        const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0.016;
        this.lastTime = now; this.elapsed += dt;
        if (this.autoSpin && !this.dragging && this.pointers.size === 0) this.rotLon += dt * 1.8;

        const { w, h } = dims;
        ctx.fillStyle = '#020409'; ctx.fillRect(0, 0, w, h);

        for (const s of this.stars) {
          const a = s.a * (0.6 + 0.4 * Math.sin(this.elapsed * s.tw + s.ph));
          ctx.fillStyle = `rgba(235,246,255,${a.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2); ctx.fill();
        }

        const mf = getMoonPhase(new Date());
        const mx = w * 0.84, my = h * 0.14, mr = Math.min(w, h) * 0.036;
        ctx.save(); ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = '#dce4f0'; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        ctx.fillStyle = 'rgba(2,4,9,0.75)'; ctx.beginPath(); ctx.arc(mx + (mf - 0.5) * mr * 2.1, my, mr, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        const cx = w * 0.5, cy = h * 0.50, r = Math.min(w, h) * 0.43 * this.zoom;
        const atm = ctx.createRadialGradient(cx, cy, r * 0.94, cx, cy, r * 1.15);
        atm.addColorStop(0, 'rgba(85,175,255,0.45)'); atm.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2); ctx.fill();

        this.drawTexturedSphere(ctx, cx, cy, r);

        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();

        this.pins = [];
        if (this.layers.countries && this.countryRings.length) {
          ctx.strokeStyle = 'rgba(145, 225, 255, 0.34)';
          ctx.lineWidth = 1;
          for (const item of this.countryRings) {
            if (item.coords) {
              ctx.beginPath();
              let st = false;
              for (let i = 0; i < item.coords.length; i += (this.zoom < 1.2 ? 2 : 1)) {
                const pt = item.coords[i];
                const p = this.project(pt[1], pt[0], cx, cy, r);
                if (!p) { st = false; continue; }
                if (!st) { ctx.moveTo(p.x, p.y); st = true; } else ctx.lineTo(p.x, p.y);
              }
              ctx.stroke();
            } else if (item.center && this.zoom >= 1.1) {
              const p = this.project(item.center.lat, item.center.lon, cx, cy, r);
              if (p) {
                ctx.fillStyle = 'rgba(220, 240, 255, 0.72)';
                ctx.font = '10px sans-serif';
                ctx.fillText(item.center.name, p.x + 4, p.y);
                this.pins.push({ x: p.x, y: p.y, item: item.center });
              }
            }
          }
        }

        if (this.layers.cities) {
          ctx.font = '10.5px sans-serif';
          const maxPop = this.zoom >= 1.55 ? 3 : this.zoom >= 1.15 ? 2 : 1;
          for (const c of this.cities) {
            if (c.pop > maxPop) continue;
            const p = this.project(c.lat, c.lon, cx, cy, r);
            if (!p) continue;
            ctx.fillStyle = c.pop === 1 ? '#ffe58f' : 'rgba(255,240,190,0.72)';
            ctx.beginPath(); ctx.arc(p.x, p.y, c.pop === 1 ? 2.4 : 1.6, 0, Math.PI * 2); ctx.fill();
            if (c.pop <= (this.zoom >= 1.35 ? 2 : 1)) {
              ctx.fillStyle = 'rgba(255,250,225,0.88)';
              ctx.fillText(String(c.name).split(' • ')[0], p.x + 5, p.y + 3);
            }
            this.pins.push({ x: p.x, y: p.y, item: { kind: 'city', ...c } });
          }
        }

        if (this.layers.aurora) {
          for (let lon = -180; lon < 180; lon += 7) {
            const p = this.project(69 + Math.sin(lon * 0.08 + this.elapsed) * 3, lon, cx, cy, r);
            if (!p) continue;
            const g = ctx.createLinearGradient(p.x, p.y + 12, p.x, p.y - 36);
            g.addColorStop(0, 'rgba(55,255,155,0.45)'); g.addColorStop(1, 'rgba(55,255,155,0)');
            ctx.strokeStyle = g; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(p.x, p.y + 10); ctx.lineTo(p.x + Math.sin(lon + this.elapsed) * 6, p.y - 34); ctx.stroke();
          }
        }

        const pulse = (this.elapsed * 0.95) % 1;

        if (this.layers.quakes) {
          for (const q of this.getQuakesFiltered()) {
            const p = this.project(q.lat, q.lon, cx, cy, r);
            if (!p) continue;
            const big = q.mag >= 4.5;
            if (big) {
              ctx.strokeStyle = `rgba(255,95,65,${(1 - pulse) * 0.85})`;
              ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.arc(p.x, p.y, 5 + pulse * 22, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.fillStyle = big ? '#ff5a3c' : '#ff9852';
            ctx.beginPath(); ctx.arc(p.x, p.y, big ? 4.2 : 2.5, 0, Math.PI * 2); ctx.fill();
            this.pins.push({ x: p.x, y: p.y, item: q });
          }
        }

        if (this.layers.volcanoes) {
          for (const v of VOLCANOES) {
            const p = this.project(v.lat, v.lon, cx, cy, r);
            if (!p) continue;
            ctx.strokeStyle = `rgba(255,115,65,${(1 - pulse) * 0.7})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(p.x, p.y, 6 + pulse * 18, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#ff6b3d';
            ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
            this.pins.push({ x: p.x, y: p.y, item: { kind: 'volcano', ...v } });
          }
        }

        if (this.layers.fires) {
          for (const f of this.fires) {
            const p = this.project(f.lat, f.lon, cx, cy, r);
            if (!p) continue;
            ctx.fillStyle = 'rgba(255,120,45,0.85)';
            ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2); ctx.fill();
            this.pins.push({ x: p.x, y: p.y, item: f });
          }
        }

        if (this.layers.storms) {
          for (const s of this.storms) {
            const p = this.project(s.lat, s.lon, cx, cy, r);
            if (!p) continue;
            ctx.strokeStyle = 'rgba(130,210,255,0.75)';
            ctx.lineWidth = 1.7;
            ctx.beginPath(); ctx.arc(p.x, p.y, 9 + pulse * 14, 0, Math.PI * 2); ctx.stroke();
          }
        }

        ctx.restore();
        ctx.strokeStyle = 'rgba(130,205,255,0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        this.rafId = requestAnimationFrame(draw);
      };
      this.rafId = requestAnimationFrame(draw);
    }

    async fetchLive() {
      try {
        const r = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          const feats = Array.isArray(d.features) ? d.features : [];
          this.maxMag = 0;
          this.quakes = feats.slice(0, 180).map((f) => {
            const c = (f.geometry && f.geometry.coordinates) || [0, 0, 0];
            const p = f.properties || {};
            const mag = Number(p.mag || 0);
            if (mag > this.maxMag) this.maxMag = mag;
            return {
              kind: 'quake', lon: c[0], lat: c[1], depth: Number(c[2] || 0), mag,
              ts: Number(p.time || 0), place: p.place || 'Unknown',
              time: p.time ? new Date(p.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
            };
          });
        }
      } catch (_) {}

      try {
        const r = await fetch('https://eonet.gsfc.nasa.gov/api/v3/events?category=wildfires&status=open&limit=60', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          const evs = Array.isArray(d.events) ? d.events : [];
          this.fires = evs.map((ev) => {
            const g = Array.isArray(ev.geometry) ? ev.geometry[ev.geometry.length - 1] : null;
            const coords = (g && g.coordinates) || [0, 0];
            return { kind: 'fire', title: ev.title || 'Wildfire', lon: coords[0], lat: coords[1] };
          });
        }
      } catch (_) {}

      this.syncHUD();
    }

    mount() {
      this.mounted = true; this.lastTime = 0;
      this.buildUI(); this.fetchLive();
      this.pollTimer = setInterval(() => this.fetchLive(), 60000);
    }

    unmount() {
      this.mounted = false;
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      if (this.resizeHandler) { window.removeEventListener('resize', this.resizeHandler); this.resizeHandler = null; }
      if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
      if (this.toastTimer) { clearTimeout(this.toastTimer); this.toastTimer = null; }
    }

    setLang(lang) { if (I18N[lang]) { this.lang = lang; this.syncHUD(); this.syncSheet(); } }
    destroy() { this.unmount(); }
  }

  const app = new LivingEarthApp();
  window.SolarMap = {
    mount: () => app.mount(),
    unmount: () => app.unmount(),
    setLang: (lang) => app.setLang(lang),
    destroy: () => app.destroy()
  };
})();
