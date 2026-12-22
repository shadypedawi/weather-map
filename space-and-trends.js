/* space-and-trends.js — Living Earth (3D WebGL + 2D Fallback, ResizeObserver, Safe Lifecycle) */
(() => {
  'use strict';

  const DUHOK = { lat: 36.8669, lon: 42.9503 };
  const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';

  const TEX_URLS = {
    night: [
      'assets/earth-night.jpg',/assets
      'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg'
    ],
    day: [
      'assets/earth-day.jpg',/assets
      'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg'
    ]
  };

  const COUNTRIES_URLS = [
    'data/countries.geojson',
    'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson'
  ];

  const CITY_CHUNKS = [
    'data/cities-1.json',[["Name","Country","lat","lon","pop"],...])
    'data/cities-2.json',[["Name","Country","lat","lon","pop"],...])
    'data/cities-3.json',[["Name","Country","lat","lon","pop"],...])
  ];

  const BASE_CITIES = [
    { name: 'دهۆک • Duhok', lat: 36.8669, lon: 42.9503, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'هەولێر • Erbil', lat: 36.1911, lon: 44.0092, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'سلێمانی • Sulaymaniyah', lat: 35.5613, lon: 45.4308, country: 'Kurdistan / Iraq', pop: 1 },
    { name: 'بەغدا • Baghdad', lat: 33.3152, lon: 44.3661, country: 'Iraq', pop: 1 },
    { name: 'ئەنقەرە • Ankara', lat: 39.9334, lon: 32.8597, country: 'Turkey', pop: 1 },
    { name: 'تاران • Tehran', lat: 35.6892, lon: 51.3890, country: 'Iran', pop: 1 },
    { name: 'قاهیرە • Cairo', lat: 30.0444, lon: 31.2357, country: 'Egypt', pop: 1 },
    { name: 'لەندەن • London', lat: 51.5072, lon: -0.1276, country: 'UK', pop: 1 },
    { name: 'نیویۆرک • New York', lat: 40.7128, lon: -74.0060, country: 'USA', pop: 1 },
    { name: 'تۆکیۆ • Tokyo', lat: 35.6762, lon: 139.6503, country: 'Japan', pop: 1 }
  ];

  const VOLCANOES = [
    { name: 'Nyiragongo', loc: 'DR Congo • 3470 m', lat: -1.52, lon: 29.25, desc: 'Active lava lake stratovolcano.' },
    { name: 'Etna', loc: 'Italy • 3357 m', lat: 37.75, lon: 14.99, desc: 'Europe’s most active volcano.' },
    { name: 'Kilauea', loc: 'Hawaii • 1247 m', lat: 19.41, lon: -155.28, desc: 'Shield volcano in Hawaii.' },
    { name: 'Sakurajima', loc: 'Japan • 1117 m', lat: 31.58, lon: 130.65, desc: 'Active stratovolcano in Japan.' }
  ];

  const I18N = {
    ku: {
      title: 'Living Earth',
      sub: (n, max, c, cities) => `${n} بوومەلەرزە • M${max} • ${c} دەولەت • ${cities} باژێڕ`,
      quakes: 'بوومەلەرزە', volcanoes: 'گڕکان', countries: 'دەولەت', cities: 'باژێڕ',
      fires: 'ئاگر', aurora: 'شەفەق', depth: 'کووراتی', dist: 'دووری ژ دهۆکێ',
      fallback2d: 'دۆخێ 2D یێ یەدەگ چالاک بوو (WebGL بەردەست نەبوو).'
    },
    ar: {
      title: 'Living Earth',
      sub: (n, max, c, cities) => `${n} زلزال • M${max} • ${c} دولة • ${cities} مدينة`,
      quakes: 'زلازل', volcanoes: 'براكين', countries: 'دول', cities: 'مدن',
      fires: 'حرائق', aurora: 'شفق', depth: 'العمق', dist: 'البعد عن دهوك',
      fallback2d: 'تم تفعيل الوضع الاحتياطي 2D (WebGL غير متاح).'
    },
    en: {
      title: 'Living Earth',
      sub: (n, max, c, cities) => `${n} quakes • M${max} • ${c} countries • ${cities} cities`,
      quakes: 'Quakes', volcanoes: 'Volcanoes', countries: 'Countries', cities: 'Cities',
      fires: 'Fires', aurora: 'Aurora', depth: 'Depth', dist: 'From Duhok',
      fallback2d: '2D fallback active (WebGL unavailable).'
    }
  };

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (window.THREE) return resolve(window.THREE);
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (window.THREE) return resolve(window.THREE);
        existing.addEventListener('load', () => resolve(window.THREE), { once: true });
        existing.addEventListener('error', reject, { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve(window.THREE);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  class LivingEarthApp {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.mode2d = false;
      this.initializing = false;
      this.autoSpin = true;
      this.dayMode = false;
      this.hoursFilter = 24;
      this.layers = { quakes: true, volcanoes: true, countries: true, cities: true, fires: true, aurora: true };

      this.quakes = [];
      this.fires = [];
      this.cities = BASE_CITIES.slice();
      this.cityKeys = new Set(BASE_CITIES.map((c) => `${c.lat.toFixed(2)},${c.lon.toFixed(2)}`));
      this.countryRings = [];
      this.countryCount = 0;
      this.maxMag = 0;
      this.selected = null;

      this.host = null;
      this.renderer = null;
      this.scene = null;
      this.camera = null;
      this.earthGroup = null;
      this.earthMesh = null;
      this.borderGroup = null;
      this.markerGroup = null;
      this.cityPoints = null;
      this.auroraGroup = null;
      this.dayTex = null;
      this.nightTex = null;
      this.fallbackTex = null;
      this.pulseMeshes = [];
      this.raycaster = null;
      this.pointerNdc = null;

      this.canvas2d = null;
      this.resize2dFn = null;
      this.rotLon = DUHOK.lon;
      this.rotLat = DUHOK.lat;
      this.zoom2d = 1.0;
      this.pins2d = [];

      this.rafId = null;
      this.pollTimer = null;
      this.toastTimer = null;
      this.resizeObserver = null;
      this.targetDist = 2.75;

      this.pointers = new Map();
      this.lastPinchDist = null;
      this.dragging = false;
      this.moved = false;
      this.hadMultiTouch = false;
      this.lastPt = null;
      this.cleanups = [];
      this.sharedMats = null;
      this.sharedGeos = null;
    }

    t() {
      return I18N[this.lang] || I18N.ku;
    }

    on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      this.cleanups.push(() => target.removeEventListener(type, fn, opts));
    }

    showToast(msg) {
      const el = this.host && this.host.querySelector('#le3dToast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('is-open');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => el.classList.remove('is-open'), 2800);
    }

    ensureStyles() {
      if (document.getElementById('le3d-style')) return;
      const st = document.createElement('style');
      st.id = 'le3d-style';
      st.textContent = `
        #tab-space .le3d-root {
          position: relative; width: 100%; height: calc(100dvh - 126px); min-height: 360px;
          background: #000; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none;
        }
        #tab-space .le3d-stage { width: 100%; height: 100%; min-height: 320px; }
        #tab-space .le3d-head { position: absolute; top: 14px; inset-inline: 16px; z-index: 4; pointer-events: none; }
        #tab-space .le3d-h1 { margin: 0; font-size: 25px; font-weight: 800; color: #fff; }
        #tab-space .le3d-sub { margin-top: 3px; font-size: 12px; color: rgba(235,243,255,0.85); }
        #tab-space .le3d-toast {
          position: absolute; top: 76px; inset-inline: 16px; z-index: 6; display: none;
          background: rgba(14,22,36,0.92); border: 1px solid rgba(110,195,255,0.45);
          color: #eef5ff; border-radius: 12px; padding: 8px 12px; font-size: 12px;
        }
        #tab-space .le3d-toast.is-open { display: block; }
        #tab-space .le3d-rail { position: absolute; right: 12px; top: 118px; z-index: 5; display: flex; flex-direction: column; gap: 10px; }
        #tab-space .le3d-fab {
          width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.18);
          background: rgba(24,30,42,0.75); color: #fff; font-size: 16px; cursor: pointer; backdrop-filter: blur(10px);
        }
        #tab-space .le3d-fab.is-on { border-color: #62cdff; background: rgba(22,78,132,0.86); }
        #tab-space .le3d-dock {
          position: absolute; bottom: 14px; inset-inline: 10px; z-index: 5;
          display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
        }
        #tab-space .le3d-dock::-webkit-scrollbar { display: none; }
        #tab-space .le3d-pill {
          flex: 0 0 auto; padding: 9px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 600;
          color: #d8e6f8; background: rgba(11,27,40,0.86); border: 1px solid rgba(110,175,215,0.3); cursor: pointer;
        }
        #tab-space .le3d-pill.is-on { color: #fff; background: rgba(17,58,86,0.94); border-color: #62cdff; }
        #tab-space .le3d-sheet {
          position: absolute; bottom: 68px; inset-inline: 12px; z-index: 6; display: none;
          background: rgba(14,18,26,0.95); border: 1px solid rgba(255,122,92,0.5);
          border-radius: 18px; padding: 14px; color: #f3f7ff;
        }
        #tab-space .le3d-sheet.is-open { display: block; }
        #tab-space .le3d-sheet-top { display: flex; justify-content: space-between; align-items: center; }
        #tab-space .le3d-sheet-title { font-size: 15px; font-weight: 700; color: #ffb59e; }
        #tab-space .le3d-sheet-x { width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,0.15); color: #fff; cursor: pointer; }
        #tab-space .le3d-sheet-body { margin-top: 6px; font-size: 12.5px; color: #d4e2f5; line-height: 1.5; }
      `;
      document.head.appendChild(st);
    }

    buildUI() {
      this.ensureStyles();
      const tab = document.getElementById('tab-space');
      if (!tab) return;
      tab.hidden = false;
      if (tab.style.display === 'none') tab.style.display = 'block';

      tab.innerHTML = '';
      this.host = document.createElement('div');
      this.host.className = 'le3d-root';
      this.host.innerHTML = `
        <div class="le3d-stage" id="le3dStage"></div>
        <div class="le3d-head" dir="auto">
          <h2 class="le3d-h1" id="le3dH1"></h2>
          <div class="le3d-sub" id="le3dSub"></div>
        </div>
        <div class="le3d-toast" id="le3dToast" dir="auto"></div>
        <div class="le3d-rail">
          <button type="button" class="le3d-fab is-on" id="bSpin">▶</button>
          <button type="button" class="le3d-fab" id="bTime">⟲</button>
          <button type="button" class="le3d-fab" id="bHome">➤</button>
          <button type="button" class="le3d-fab" id="bDay">☀</button>
          <button type="button" class="le3d-fab" id="bZoomIn">+</button>
          <button type="button" class="le3d-fab" id="bZoomOut">-</button>
        </div>
        <div class="le3d-sheet" id="le3dSheet" dir="auto">
          <div class="le3d-sheet-top">
            <div class="le3d-sheet-title" id="le3dTitle"></div>
            <button type="button" class="le3d-sheet-x" id="le3dX">✕</button>
          </div>
          <div class="le3d-sheet-body" id="le3dBody"></div>
        </div>
        <div class="le3d-dock" id="le3dDock">
          <button type="button" class="le3d-pill is-on" data-k="quakes"></button>
          <button type="button" class="le3d-pill is-on" data-k="volcanoes"></button>
          <button type="button" class="le3d-pill is-on" data-k="countries"></button>
          <button type="button" class="le3d-pill is-on" data-k="cities"></button>
          <button type="button" class="le3d-pill is-on" data-k="fires"></button>
          <button type="button" class="le3d-pill is-on" data-k="aurora"></button>
        </div>
      `;
      tab.appendChild(this.host);

      this.on(this.host.querySelector('#bSpin'), 'click', () => { this.autoSpin = !this.autoSpin; this.syncHUD(); });
      this.on(this.host.querySelector('#bTime'), 'click', () => {
        this.hoursFilter = this.hoursFilter === 24 ? 6 : this.hoursFilter === 6 ? 1 : 24;
        this.showToast(`${this.hoursFilter}h`);
        this.rebuildMarkers();
        this.syncHUD();
      });
      this.on(this.host.querySelector('#bHome'), 'click', () => {
        this.rotLon = DUHOK.lon;
        this.rotLat = DUHOK.lat;
        this.focusLatLon(DUHOK.lat, DUHOK.lon);
        this.autoSpin = false;
        this.syncHUD();
      });
      this.on(this.host.querySelector('#bDay'), 'click', () => {
        this.dayMode = !this.dayMode;
        this.applyDayNight();
        this.syncHUD();
      });
      this.on(this.host.querySelector('#bZoomIn'), 'click', () => {
        this.targetDist = Math.max(1.45, this.targetDist - 0.35);
        this.zoom2d = Math.min(2.6, this.zoom2d + 0.25);
      });
      this.on(this.host.querySelector('#bZoomOut'), 'click', () => {
        this.targetDist = Math.min(4.2, this.targetDist + 0.35);
        this.zoom2d = Math.max(0.75, this.zoom2d - 0.25);
      });
      this.on(this.host.querySelector('#le3dX'), 'click', () => { this.selected = null; this.syncSheet(); });

      this.host.querySelectorAll('.le3d-pill').forEach((btn) => {
        this.on(btn, 'click', () => {
          const k = btn.getAttribute('data-k');
          this.layers[k] = !this.layers[k];
          btn.classList.toggle('is-on', this.layers[k]);
          this.applyLayerVisibility();
        });
      });

      this.syncHUD();
    }

    syncHUD() {
      if (!this.host) return;
      const d = this.t();
      const cut = Date.now() - this.hoursFilter * 3600000;
      const qCount = this.quakes.filter((q) => !q.ts || q.ts >= cut).length;
      this.host.querySelector('#le3dH1').textContent = d.title;
      this.host.querySelector('#le3dSub').textContent = d.sub(qCount, this.maxMag.toFixed(1), this.countryCount, this.cities.length);
      this.host.querySelector('#bSpin').classList.toggle('is-on', this.autoSpin);
      this.host.querySelector('#bDay').classList.toggle('is-on', this.dayMode);

      const labels = { quakes: d.quakes, volcanoes: d.volcanoes, countries: d.countries, cities: d.cities, fires: d.fires, aurora: d.aurora };
      this.host.querySelectorAll('.le3d-pill').forEach((b) => {
        const k = b.getAttribute('data-k');
        b.textContent = labels[k];
        b.classList.toggle('is-on', this.layers[k]);
      });
    }

    syncSheet() {
      const el = this.host && this.host.querySelector('#le3dSheet');
      if (!el) return;
      if (!this.selected) { el.classList.remove('is-open'); return; }
      const d = this.t();
      const it = this.selected;
      const dist = haversineKm(DUHOK.lat, DUHOK.lon, it.lat, it.lon).toLocaleString();
      if (it.kind === 'volcano') {
        this.host.querySelector('#le3dTitle').textContent = `🌋 ${it.name}`;
        this.host.querySelector('#le3dBody').textContent = `${it.loc} • ${d.dist}: ${dist} km — ${it.desc}`;
      } else if (it.kind === 'fire') {
        this.host.querySelector('#le3dTitle').textContent = `🔥 ${it.title}`;
        this.host.querySelector('#le3dBody').textContent = `${it.lat.toFixed(2)}°, ${it.lon.toFixed(2)}° • ${d.dist}: ${dist} km`;
      } else if (it.kind === 'city') {
        this.host.querySelector('#le3dTitle').textContent = `🏙️ ${it.name}`;
        this.host.querySelector('#le3dBody').textContent = `${it.country} • ${d.dist}: ${dist} km`;
      } else {
        this.host.querySelector('#le3dTitle').textContent = `🔴 M${it.mag.toFixed(1)} • ${it.place}`;
        this.host.querySelector('#le3dBody').textContent = `${d.depth}: ${it.depth.toFixed(1)} km • ${d.dist}: ${dist} km • ${it.time}`;
      }
      el.classList.add('is-open');
    }

    latLonToVec3(lat, lon, r = 1) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }

    focusLatLon(lat, lon) {
      if (!this.earthGroup) return;
      const targetDir = this.latLonToVec3(lat, lon, 1).normalize();
      const camDir = new THREE.Vector3(0, 0, 1);
      this.earthGroup.quaternion.setFromUnitVectors(targetDir, camDir);
    }

    createCanvasFallbackTexture(THREE) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, c.height);
      g.addColorStop(0, '#091b33');
      g.addColorStop(0.5, '#0e2d52');
      g.addColorStop(1, '#071426');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, c.width, c.height);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    loadTextureFromList(loader, urls, onOk) {
      let i = 0;
      const tryNext = () => {
        if (i >= urls.length) return;
        loader.load(urls[i++], (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          onOk(tex);
        }, undefined, tryNext);
      };
      tryNext();
    }

    applyDayNight() {
      if (!this.earthMesh) return;
      const chosen = this.dayMode
        ? (this.dayTex || this.nightTex || this.fallbackTex)
        : (this.nightTex || this.dayTex || this.fallbackTex);
      if (chosen) {
        this.earthMesh.material.map = chosen;
        this.earthMesh.material.needsUpdate = true;
      }
    }

    applyLayerVisibility() {
      if (this.borderGroup) this.borderGroup.visible = this.layers.countries;
      if (this.auroraGroup) this.auroraGroup.visible = this.layers.aurora;
      if (this.cityPoints) this.cityPoints.visible = this.layers.cities;
      this.rebuildMarkers();
    }

    disposeGroup(group) {
      if (!group) return;
      while (group.children.length) {
        const obj = group.children.pop();
        if (obj.geometry) obj.geometry.dispose();
        group.remove(obj);
      }
    }

    resizeNow() {
      if (!this.host) return;
      const stage = this.host.querySelector('#le3dStage');
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const w = Math.max(1, Math.floor(r.width));
      const h = Math.max(1, Math.floor(r.height));
      if (this.renderer && this.camera) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
      if (this.resize2dFn) this.resize2dFn();
    }

    attachResizeObserver() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      if (typeof ResizeObserver !== 'undefined' && this.host) {
        this.resizeObserver = new ResizeObserver(() => {
          if (this.mounted) this.resizeNow();
        });
        this.resizeObserver.observe(this.host);
      }
    }

    start2dFallback() {
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      this.mode2d = true;
      this.showToast(this.t().fallback2d);
      const stage = this.host && this.host.querySelector('#le3dStage');
      if (!stage) return;
      stage.innerHTML = '';
      const canvas = document.createElement('canvas');
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      stage.appendChild(canvas);
      this.canvas2d = canvas;

      const ctx = canvas.getContext('2d');
      let dims = { w: 360, h: 360 };
      const resize = () => {
        const r = stage.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(r.width));
        const h = Math.max(1, Math.floor(r.height));
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        dims = { w, h };
      };
      this.resize2dFn = resize;
      resize();
      this.on(window, 'resize', resize);

      this.on(canvas, 'pointerdown', (e) => {
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        this.dragging = true;
        this.moved = false;
        this.lastPt = { x: e.clientX, y: e.clientY };
      });
      this.on(canvas, 'pointermove', (e) => {
        if (!this.dragging || !this.lastPt) return;
        const dx = e.clientX - this.lastPt.x;
        const dy = e.clientY - this.lastPt.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.moved = true;
        this.rotLon -= dx * 0.35;
        this.rotLat = Math.max(-75, Math.min(75, this.rotLat + dy * 0.35));
        this.lastPt = { x: e.clientX, y: e.clientY };
      });
      this.on(canvas, 'pointerup', (e) => {
        const wasTap = !this.moved;
        this.pointers.delete(e.pointerId);
        this.dragging = false;
        if (wasTap) {
          const rect = canvas.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          for (const p of this.pins2d) {
            if (Math.hypot(p.x - x, p.y - y) < 24) {
              this.selected = p.item;
              this.syncSheet();
              return;
            }
          }
        }
      });

      const project = (lat, lon, cx, cy, r) => {
        const rad = Math.PI / 180;
        const phi = lat * rad, lam = (lon - this.rotLon) * rad, phi0 = this.rotLat * rad;
        const cosc = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam);
        if (cosc <= 0) return null;
        return {
          x: cx + r * Math.cos(phi) * Math.sin(lam),
          y: cy - r * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam))
        };
      };

      let t = 0;
      const loop = () => {
        if (!this.mounted || !this.mode2d) return;
        t += 0.016;
        if (this.autoSpin && !this.dragging) this.rotLon += 0.12;
        const { w, h } = dims;
        ctx.fillStyle = '#020409';
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.42 * this.zoom2d;
        const g = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r * 1.1);
        g.addColorStop(0, this.dayMode ? '#2f7fd4' : '#183a63');
        g.addColorStop(1, '#040914');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

        this.pins2d = [];
        if (this.layers.countries) {
          ctx.strokeStyle = 'rgba(123,224,255,0.45)';
          ctx.lineWidth = 1;
          for (const ring of this.countryRings) {
            ctx.beginPath();
            let started = false;
            for (let i = 0; i < ring.length; i += 2) {
              const p = project(ring[i][1], ring[i][0], cx, cy, r);
              if (!p) { started = false; continue; }
              if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
            }
            ctx.stroke();
          }
        }

        const pulse = (t * 0.9) % 1;
        if (this.layers.quakes) {
          const cut = Date.now() - this.hoursFilter * 3600000;
          for (const q of this.quakes) {
            if (q.ts && q.ts < cut) continue;
            const p = project(q.lat, q.lon, cx, cy, r);
            if (!p) continue;
            if (q.mag >= 4.5) {
              ctx.strokeStyle = `rgba(255,90,60,${1 - pulse})`;
              ctx.beginPath(); ctx.arc(p.x, p.y, 5 + pulse * 18, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.fillStyle = q.mag >= 4.5 ? '#ff4d36' : '#ff9b54';
            ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
            this.pins2d.push({ x: p.x, y: p.y, item: q });
          }
        }

        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    async initThree() {
      if (this.initializing) return;
      this.initializing = true;
      let THREE;
      try {
        THREE = await loadScriptOnce(THREE_CDN);
      } catch (_) {
        this.initializing = false;
        this.start2dFallback();
        return;
      }
      if (!this.mounted || !this.host) {
        this.initializing = false;
        return;
      }
      const stage = this.host.querySelector('#le3dStage');
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
      this.camera.position.set(0, 0, this.targetDist);

      try {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      } catch (_) {
        this.initializing = false;
        this.start2dFallback();
        return;
      }

      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h);
      stage.innerHTML = '';
      stage.appendChild(this.renderer.domElement);

      this.sharedGeos = {
        earth: new THREE.SphereGeometry(1, 64, 64),
        atmo: new THREE.SphereGeometry(1.065, 48, 48),
        aurora: new THREE.TorusGeometry(0.68, 0.014, 10, 96),
        volcano: new THREE.SphereGeometry(0.015, 10, 10),
        fire: new THREE.SphereGeometry(0.011, 8, 8),
        quakeDot: new THREE.SphereGeometry(0.013, 10, 10),
        quakeRing: new THREE.RingGeometry(0.02, 0.032, 24)
      };

      this.sharedMats = {
        border: new THREE.LineBasicMaterial({ color: 0x7be0ff, transparent: true, opacity: 0.35 }),
        cityPts: new THREE.PointsMaterial({ color: 0xffe484, size: 0.018, transparent: true, opacity: 0.9 }),
        volcano: new THREE.MeshBasicMaterial({ color: 0xff6b3d }),
        fire: new THREE.MeshBasicMaterial({ color: 0xff8c24 }),
        quakeBig: new THREE.MeshBasicMaterial({ color: 0xff4d36 }),
        quakeSmall: new THREE.MeshBasicMaterial({ color: 0xff9b54 }),
        aurora: new THREE.MeshBasicMaterial({ color: 0x38ff9c, transparent: true, opacity: 0.42 })
      };

      const starGeo = new THREE.BufferGeometry();
      const starPts = [];
      for (let i = 0; i < 1200; i++) {
        const v = this.latLonToVec3((Math.random() - 0.5) * 180, (Math.random() - 0.5) * 360, 18 + Math.random() * 14);
        starPts.push(v.x, v.y, v.z);
      }
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
      const starMat = new THREE.PointsMaterial({ color: 0xdbeaff, size: 0.09 });
      this.scene.add(new THREE.Points(starGeo, starMat));
      this.cleanups.push(() => { starGeo.dispose(); starMat.dispose(); });

      this.scene.add(new THREE.AmbientLight(0x9ec5ff, 1.35));
      const sun = new THREE.DirectionalLight(0xffffff, 1.8);
      sun.position.set(5, 3, 5);
      this.scene.add(sun);

      this.earthGroup = new THREE.Group();
      this.scene.add(this.earthGroup);

      this.fallbackTex = this.createCanvasFallbackTexture(THREE);
      const earthMat = new THREE.MeshPhongMaterial({ map: this.fallbackTex, shininess: 14 });
      this.earthMesh = new THREE.Mesh(this.sharedGeos.earth, earthMat);
      this.earthGroup.add(this.earthMesh);

      const atmoMat = new THREE.MeshBasicMaterial({ color: 0x4da6ff, transparent: true, opacity: 0.14, side: THREE.BackSide });
      this.earthGroup.add(new THREE.Mesh(this.sharedGeos.atmo, atmoMat));
      this.cleanups.push(() => { earthMat.dispose(); atmoMat.dispose(); });

      this.auroraGroup = new THREE.Group();
      const north = new THREE.Mesh(this.sharedGeos.aurora, this.sharedMats.aurora);
      north.rotation.x = Math.PI / 2;
      north.position.y = 0.73;
      const south = new THREE.Mesh(this.sharedGeos.aurora, this.sharedMats.aurora);
      south.rotation.x = Math.PI / 2;
      south.position.y = -0.73;
      this.auroraGroup.add(north, south);
      this.earthGroup.add(this.auroraGroup);

      this.borderGroup = new THREE.Group();
      this.markerGroup = new THREE.Group();
      this.earthGroup.add(this.borderGroup, this.markerGroup);

      const loader = new THREE.TextureLoader();
      this.loadTextureFromList(loader, TEX_URLS.night, (tex) => { this.nightTex = tex; this.applyDayNight(); });
      this.loadTextureFromList(loader, TEX_URLS.day, (tex) => { this.dayTex = tex; this.applyDayNight(); });

      this.raycaster = new THREE.Raycaster();
      this.pointerNdc = new THREE.Vector2();

      const dom = this.renderer.domElement;
      this.on(dom, 'pointerdown', (e) => {
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { dom.setPointerCapture(e.pointerId); } catch (_) {}
        if (this.pointers.size === 1) {
          this.dragging = true; this.moved = false; this.hadMultiTouch = false;
          this.lastPt = { x: e.clientX, y: e.clientY };
        } else if (this.pointers.size >= 2) {
          this.hadMultiTouch = true; this.dragging = false;
          const pts = Array.from(this.pointers.values());
          this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
      });

      this.on(dom, 'pointermove', (e) => {
        if (!this.pointers.has(e.pointerId)) return;
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.pointers.size >= 2) {
          const pts = Array.from(this.pointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (this.lastPinchDist) {
            this.targetDist = Math.max(1.45, Math.min(4.2, this.targetDist * (this.lastPinchDist / dist)));
          }
          this.lastPinchDist = dist;
          return;
        }
        if (!this.dragging || !this.lastPt || !this.earthGroup) return;
        const dx = e.clientX - this.lastPt.x;
        const dy = e.clientY - this.lastPt.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.moved = true;
        const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.006);
        const qX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.006);
        this.earthGroup.quaternion.premultiply(qY).premultiply(qX).normalize();
        this.lastPt = { x: e.clientX, y: e.clientY };
      });

      const release = (e, allowTap) => {
        const wasTap = allowTap && this.pointers.size === 1 && !this.moved && !this.hadMultiTouch;
        this.pointers.delete(e.pointerId);
        if (this.pointers.size < 2) this.lastPinchDist = null;
        if (this.pointers.size === 0) { this.dragging = false; this.hadMultiTouch = false; }
        if (wasTap) this.pickMarker(e);
      };
      this.on(dom, 'pointerup', (e) => release(e, true));
      this.on(dom, 'pointercancel', (e) => release(e, false));
      this.on(dom, 'wheel', (e) => {
        e.preventDefault();
        this.targetDist = Math.max(1.45, Math.min(4.2, this.targetDist + (e.deltaY < 0 ? -0.25 : 0.25)));
      }, { passive: false });

      this.on(window, 'resize', () => this.resizeNow());

      this.focusLatLon(DUHOK.lat, DUHOK.lon);
      this.rebuildCityPoints();
      this.rebuildMarkers();
      this.initializing = false;
      this.animate();
    }

    pickMarker(e) {
      if (!this.renderer || !this.camera || !this.markerGroup) return;
      const r = this.renderer.domElement.getBoundingClientRect();
      this.pointerNdc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      this.pointerNdc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const hits = this.raycaster.intersectObjects(this.markerGroup.children, true);
      for (const h of hits) {
        if (h.object && h.object.userData && h.object.userData.item) {
          this.selected = h.object.userData.item;
          this.syncSheet();
          return;
        }
      }
    }

    async loadBorders() {
      for (const url of COUNTRIES_URLS) {
        try {
          const r = await fetch(url, { cache: 'force-cache' });
          if (!r.ok) continue;
          const geo = await r.json();
          const feats = Array.isArray(geo.features) ? geo.features : [];
          if (!feats.length) continue;

          this.countryRings = [];
          let count = 0;
          if (this.borderGroup && this.sharedMats) this.disposeGroup(this.borderGroup);

          for (const f of feats) {
            const g = f.geometry;
            if (!g) continue;
            count++;
            const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
            for (const poly of polys) {
              const outer = poly[0] || [];
              if (outer.length < 3) continue;
              this.countryRings.push(outer);
              if (this.borderGroup && this.sharedMats) {
                let seg = [];
                for (let i = 0; i < outer.length; i++) {
                  const pt = outer[i];
                  if (i > 0 && Math.abs(pt[0] - outer[i - 1][0]) > 180) {
                    if (seg.length >= 2) {
                      this.borderGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(seg), this.sharedMats.border));
                    }
                    seg = [];
                  }
                  seg.push(this.latLonToVec3(pt[1], pt[0], 1.006));
                }
                if (seg.length >= 2) {
                  this.borderGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(seg), this.sharedMats.border));
                }
              }
            }
          }
          this.countryCount = count;
          this.syncHUD();
          return;
        } catch (_) {}
      }
    }

    async loadCityChunks() {
      for (const url of CITY_CHUNKS) {
        try {
          const r = await fetch(url, { cache: 'force-cache' });
          if (!r.ok) continue;
          const data = await r.json();
          const list = Array.isArray(data) ? data : [];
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
          this.rebuildCityPoints();
          this.syncHUD();
        } catch (_) {}
      }
    }

    rebuildCityPoints() {
      if (!this.earthGroup || !this.sharedMats) return;
      if (this.cityPoints) {
        this.earthGroup.remove(this.cityPoints);
        if (this.cityPoints.geometry) this.cityPoints.geometry.dispose();
        this.cityPoints = null;
      }
      const pos = [];
      for (const c of this.cities) {
        const v = this.latLonToVec3(c.lat, c.lon, 1.009);
        pos.push(v.x, v.y, v.z);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      this.cityPoints = new THREE.Points(geo, this.sharedMats.cityPts);
      this.cityPoints.visible = this.layers.cities;
      this.earthGroup.add(this.cityPoints);
    }

    rebuildMarkers() {
      if (!this.markerGroup || !this.sharedGeos || !this.sharedMats) return;
      this.disposeGroup(this.markerGroup);
      this.pulseMeshes = [];
      const cut = Date.now() - this.hoursFilter * 3600000;

      if (this.layers.volcanoes) {
        for (const v of VOLCANOES) {
          const m = new THREE.Mesh(this.sharedGeos.volcano, this.sharedMats.volcano);
          m.position.copy(this.latLonToVec3(v.lat, v.lon, 1.015));
          m.userData = { item: { kind: 'volcano', ...v } };
          this.markerGroup.add(m);
        }
      }

      if (this.layers.fires) {
        for (const f of this.fires) {
          const m = new THREE.Mesh(this.sharedGeos.fire, this.sharedMats.fire);
          m.position.copy(this.latLonToVec3(f.lat, f.lon, 1.012));
          m.userData = { item: f };
          this.markerGroup.add(m);
        }
      }

      if (this.layers.quakes) {
        for (const q of this.quakes) {
          if (q.ts && q.ts < cut) continue;
          const pos = this.latLonToVec3(q.lat, q.lon, 1.016);
          const big = q.mag >= 4.5;
          const dot = new THREE.Mesh(this.sharedGeos.quakeDot, big ? this.sharedMats.quakeBig : this.sharedMats.quakeSmall);
          dot.position.copy(pos);
          dot.userData = { item: q };
          this.markerGroup.add(dot);

          if (big) {
            const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5a3c, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
            const ring = new THREE.Mesh(this.sharedGeos.quakeRing, ringMat);
            ring.position.copy(pos);
            ring.lookAt(pos.clone().multiplyScalar(2));
            this.markerGroup.add(ring);
            this.pulseMeshes.push({ mesh: ring, phase: Math.random() });
          }
        }
      }
    }

    animate() {
      if (!this.mounted || this.mode2d) return;
      const tick = () => {
        if (!this.mounted || this.mode2d) return;
        if (this.autoSpin && !this.dragging && this.pointers.size === 0 && this.earthGroup) {
          const qSpin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.0018);
          this.earthGroup.quaternion.premultiply(qSpin).normalize();
        }
        if (this.camera) {
          this.camera.position.z += (this.targetDist - this.camera.position.z) * 0.1;
        }
        for (const p of this.pulseMeshes) {
          p.phase = (p.phase + 0.016) % 1;
          const s = 0.8 + p.phase * 1.9;
          p.mesh.scale.set(s, s, s);
          p.mesh.material.opacity = (1 - p.phase) * 0.8;
        }
        if (this.renderer && this.scene && this.camera) {
          this.renderer.render(this.scene, this.camera);
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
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

      this.rebuildMarkers();
      this.syncHUD();
    }

    mount() {
      this.mounted = true;
      this.mode2d = false;
      this.buildUI();
      this.attachResizeObserver();
      this.loadBorders();
      this.loadCityChunks();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!this.mounted) return;
          this.initThree();
          this.resizeNow();
        });
      });

      this.fetchLive();
      if (this.pollTimer) clearInterval(this.pollTimer);
      this.pollTimer = setInterval(() => this.fetchLive(), 60000);
    }

    unmount() {
      this.mounted = false;
      this.mode2d = false;
      this.initializing = false;
      this.resize2dFn = null;
      if (this.resizeObserver) { this.resizeObserver.disconnect(); this.resizeObserver = null; }
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
      clearTimeout(this.toastTimer);
      while (this.cleanups.length) {
        const fn = this.cleanups.pop();
        try { fn(); } catch (_) {}
      }
      this.pointers.clear();
      this.disposeGroup(this.borderGroup);
      this.disposeGroup(this.markerGroup);
      for (const p of this.pulseMeshes) {
        if (p.mesh && p.mesh.material) p.mesh.material.dispose();
      }
      this.pulseMeshes = [];
      if (this.cityPoints && this.cityPoints.geometry) this.cityPoints.geometry.dispose();
      this.cityPoints = null;
      if (this.sharedGeos) {
        Object.values(this.sharedGeos).forEach((g) => g && g.dispose && g.dispose());
        this.sharedGeos = null;
      }
      if (this.sharedMats) {
        Object.values(this.sharedMats).forEach((m) => m && m.dispose && m.dispose());
        this.sharedMats = null;
      }
      if (this.fallbackTex) { this.fallbackTex.dispose(); this.fallbackTex = null; }
      if (this.dayTex) { this.dayTex.dispose(); this.dayTex = null; }
      if (this.nightTex) { this.nightTex.dispose(); this.nightTex = null; }
      if (this.renderer) {
        this.renderer.dispose();
        if (this.renderer.domElement && this.renderer.domElement.parentNode) {
          this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
        this.renderer = null;
      }
    }

    setLang(lang) { if (I18N[lang]) { this.lang = lang; this.syncHUD(); this.syncSheet(); } }
    destroy() { this.unmount(); }
  }

  const earth = new LivingEarthApp();
  window.SolarMap = {
    mount: () => earth.mount(),
    unmount: () => earth.unmount(),
    setLang: (lang) => earth.setLang(lang),
    destroy: () => earth.destroy()
  };
})();
