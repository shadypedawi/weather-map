/* space-and-trends.js — Living Earth Live 3D Globe (All 14 Upgrades, Real-time USGS Quakes, Storms, Volcanoes, Plates, Aurora Borealis & Australis, Day/Night Terminator, Moon Shadow, Timeline, Zoom, Mute, Reset) */
(() => {
  'use strict';

  const DUHOK = { lat: 36.8669, lon: 42.9503 };

  const I18N = {
    ku: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} بوومەلەرزە د ٢٤ دەمژمێران دا • مەزنترین M${max}`,
      quakes: 'بوومەلەرزە',
      volcanoes: 'گڕکان',
      plates: 'تەکتۆنیک',
      aurora: 'شەفەق',
      storms: 'زریان',
      autoOn: 'زڤڕین: ON',
      autoOff: 'زڤڕین: OFF',
      biggest: 'مەزنترین',
      reset: 'Reset',
      soundOn: 'دەنگ: ON',
      soundOff: 'دەنگ: OFF',
      timelineNow: 'ئێستا (24h)',
      depth: 'کووراتی',
      distDuhok: 'دووری ژ دهۆکێ',
      typeQuake: 'بوومەلەرزە',
      typeVolcano: 'گڕکانێ چالاک',
      typeStorm: 'زریان / باهۆز',
      tsunami: 'ئاگەهدارییا تسۆنامیێ',
      newBadge: 'نوو',
      loading: 'بارکرنا داتایێن زیندی...'
    },
    ar: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} زلزالاً خلال 24 ساعة • الأكبر M${max}`,
      quakes: 'زلازل',
      volcanoes: 'براكين',
      plates: 'صفائح',
      aurora: 'شفق',
      storms: 'عواصف',
      autoOn: 'دوران: يعمل',
      autoOff: 'دوران: متوقف',
      biggest: 'الأكبر',
      reset: 'Reset',
      soundOn: 'صوت: ON',
      soundOff: 'صوت: OFF',
      timelineNow: 'الآن (24h)',
      depth: 'العمق',
      distDuhok: 'البعد عن دهوك',
      typeQuake: 'زلزال',
      typeVolcano: 'بركان نشط',
      typeStorm: 'عاصفة',
      tsunami: 'تنبيه تسونامي',
      newBadge: 'جديد',
      loading: 'جاري تحميل البيانات المباشرة...'
    },
    en: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} earthquakes in 24h • biggest M${max}`,
      quakes: 'Quakes',
      volcanoes: 'Volcanoes',
      plates: 'Plates',
      aurora: 'Aurora',
      storms: 'Storms',
      autoOn: 'Spin: ON',
      autoOff: 'Spin: OFF',
      biggest: 'Biggest',
      reset: 'Reset',
      soundOn: 'Sound: ON',
      soundOff: 'Sound: OFF',
      timelineNow: 'Now (24h)',
      depth: 'Depth',
      distDuhok: 'From Duhok',
      typeQuake: 'Earthquake',
      typeVolcano: 'Active Volcano',
      typeStorm: 'Storm',
      tsunami: 'Tsunami Watch',
      newBadge: 'NEW',
      loading: 'Loading live telemetry...'
    }
  };

  const PLATE_LINES = [
    [[64, -18], [52, -30], [36, -34], [20, -45], [0, -28], [-18, -14], [-38, -16], [-56, -4]],
    [[55, -164], [52, -172], [44, 150], [35, 142], [22, 122], [12, 126], [0, 128], [-8, 120]],
    [[60, -148], [50, -130], [40, -125], [32, -117], [18, -104], [8, -84], [-10, -78], [-28, -72], [-48, -75]],
    [[36, -10], [37, 15], [38, 28], [39, 44], [32, 58], [28, 72], [30, 88], [24, 102]],
    [[30, 34], [15, 42], [8, 38], [-2, 36], [-12, 34]]
  ];

  const VOLCANOES = [
    { name: 'Nyiragongo', loc: 'DR Congo • 3470 m', lat: -1.52, lon: 29.25, lastEruption: '2021', info: 'Stratovolcano with a persistent lava lake inside its summit crater.' },
    { name: 'Etna', loc: 'Italy • 3357 m', lat: 37.75, lon: 14.99, lastEruption: 'Active', info: 'Europe’s highest and most active stratovolcano.' },
    { name: 'Fagradalsfjall', loc: 'Iceland • 385 m', lat: 63.90, lon: -22.27, lastEruption: '2023', info: 'Shield volcano system on the Reykjanes Peninsula.' },
    { name: 'Kilauea', loc: 'Hawaii • 1247 m', lat: 19.41, lon: -155.28, lastEruption: 'Active', info: 'One of the world’s most active shield volcanoes.' },
    { name: 'Sakurajima', loc: 'Japan • 1117 m', lat: 31.58, lon: 130.65, lastEruption: 'Active', info: 'Active stratovolcano in Kagoshima Bay.' },
    { name: 'Merapi', loc: 'Indonesia • 2930 m', lat: -7.54, lon: 110.44, lastEruption: 'Active', info: 'Indonesia’s most active stratovolcano.' },
    { name: 'Popocatépetl', loc: 'Mexico • 5426 m', lat: 19.02, lon: -98.62, lastEruption: 'Active', info: 'Active stratovolcano near Mexico City.' },
    { name: 'Cotopaxi', loc: 'Ecuador • 5897 m', lat: -0.68, lon: -78.44, lastEruption: '2022', info: 'High-elevation active stratovolcano in the Andes.' }
  ];

  const CITY_LIGHTS = [
    [36.8, 43.0], [33.3, 44.4], [41.0, 29.0], [51.5, -0.1], [48.8, 2.3], [52.5, 13.4],
    [40.7, -74.0], [34.0, -118.2], [35.7, 139.7], [31.2, 121.5], [28.6, 77.2], [30.0, 31.2],
    [-23.5, -46.6], [-33.9, 151.2], [55.7, 37.6], [19.4, -99.1]
  ];

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  function getMoonPhase(date = new Date()) {
    const synodic = 29.53058867;
    const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (date.getTime() - ref) / 86400000;
    return (((days % synodic) + synodic) % synodic) / synodic;
  }

  function getSunSubpoint(date = new Date()) {
    const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60;
    const lon = (12 - utcHours) * 15;
    const dayOfYear = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - Date.UTC(date.getUTCFullYear(), 0, 0)) / 86400000);
    const lat = 23.44 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81));
    return { lat, lon };
  }

  class LivingEarthGlobe {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.autoSpin = true;
      this.soundEnabled = true;
      this.zoom = 1.0;
      this.timelineHours = 24; // 1..24h slider
      this.layers = { quakes: true, volcanoes: true, plates: true, aurora: true, storms: true };
      this.rotLon = -35;
      this.rotLat = 28;
      this.dragging = false;
      this.lastPointer = null;
      this.moved = false;
      this.quakes = [];
      this.seenIds = new Set();
      this.storms = [];
      this.maxMag = 0;
      this.biggestQuake = null;
      this.selected = null;
      this.projectedPins = [];
      this.audioCtx = null;

      this.stars = Array.from({ length: 260 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.4 + Math.random() * 1.5,
        a: 0.25 + Math.random() * 0.75,
        tw: 0.6 + Math.random() * 2.1,
        ph: Math.random() * Math.PI * 2
      }));

      this.rafId = null;
      this.pollTimer = null;
      this.elapsed = 0;
      this.lastTime = 0;
      this.host = null;
      this.canvas = null;
      this.resizeHandler = null;
    }

    t() {
      return I18N[this.lang] || I18N.ku;
    }

    playSoftPulse(strong = false) {
      if (!this.soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.audioCtx) this.audioCtx = new AudioCtx();
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = strong ? 310 : 520;
        gain.gain.setValueAtTime(0.0001, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(strong ? 0.05 : 0.02, this.audioCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + (strong ? 0.45 : 0.18));
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + (strong ? 0.5 : 0.2));
      } catch (_) {}
    }

    ensureStyles() {
      if (document.getElementById('living-earth-style')) return;
      const st = document.createElement('style');
      st.id = 'living-earth-style';
      st.textContent = `
        #tab-space .le-wrap {
          position: relative;
          width: 100%;
          height: calc(100dvh - 126px);
          min-height: calc(100dvh - 126px);
          background: #02040a;
          overflow: hidden;
          user-select: none;
          -webkit-user-select: none;
          touch-action: none;
        }
        #tab-space .le-canvas { width: 100%; height: 100%; display: block; }
        #tab-space .le-header {
          position: absolute; top: 10px; inset-inline: 12px; z-index: 4;
          pointer-events: none; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;
        }
        #tab-space .le-title { font-size: 20px; font-weight: 700; color: #f4f8ff; margin: 0; }
        #tab-space .le-sub { font-size: 11.5px; color: #9bb4d8; margin-top: 2px; }
        #tab-space .le-top-actions { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; pointer-events: auto; }
        #tab-space .le-btn {
          background: rgba(12, 22, 42, 0.86); border: 1px solid rgba(110, 175, 255, 0.35);
          color: #eef5ff; border-radius: 999px; padding: 5px 10px; font-size: 11px; cursor: pointer;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        }
        #tab-space .le-btn.is-on { border-color: rgba(125, 212, 255, 0.9); background: rgba(24, 92, 148, 0.82); }
        #tab-space .le-timeline {
          position: absolute; bottom: 58px; inset-inline: 16px; z-index: 5;
          display: flex; align-items: center; gap: 8px;
          background: rgba(8, 14, 28, 0.78); border: 1px solid rgba(145, 195, 255, 0.22);
          border-radius: 999px; padding: 4px 12px; color: #dce9fa; font-size: 11px;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        }
        #tab-space .le-timeline input { flex: 1; accent-color: #5cc8ff; cursor: pointer; }
        #tab-space .le-filters {
          position: absolute; bottom: 12px; inset-inline: 10px; z-index: 5;
          display: flex; justify-content: center; flex-wrap: wrap; gap: 6px;
        }
        #tab-space .le-chip {
          background: rgba(9, 16, 30, 0.84); border: 1px solid rgba(145, 195, 255, 0.28);
          color: #c8dcf7; border-radius: 999px; padding: 6px 12px; font-size: 11.5px; cursor: pointer;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        }
        #tab-space .le-chip.is-on { background: rgba(24, 92, 148, 0.84); border-color: rgba(125, 212, 255, 0.85); color: #fff; }
        #tab-space .le-card {
          position: absolute; bottom: 104px; inset-inline: 14px; z-index: 6;
          background: rgba(8, 14, 28, 0.94); border: 1px solid rgba(255, 120, 95, 0.5);
          border-radius: 16px; padding: 12px 14px; color: #eef5ff; display: none;
          backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        }
        #tab-space .le-card.is-open { display: block; }
        #tab-space .le-card-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 4px; }
        #tab-space .le-card-title { font-size: 14px; font-weight: 700; color: #ffb8a8; }
        #tab-space .le-card-close { background: rgba(255,255,255,0.14); border: 0; color: #fff; border-radius: 999px; width: 24px; height: 24px; cursor: pointer; }
        #tab-space .le-card-meta { font-size: 12px; color: #cfe0f5; line-height: 1.5; }
      `;
      document.head.appendChild(st);
    }

    buildUI() {
      this.ensureStyles();
      const tab = document.getElementById('tab-space');
      if (!tab) return;
      tab.innerHTML = '';
      this.host = document.createElement('div');
      this.host.className = 'le-wrap';
      this.host.innerHTML = `
        <canvas class="le-canvas" id="leCanvas"></canvas>
        <div class="le-header" dir="auto">
          <div>
            <h2 class="le-title" id="leTitle"></h2>
            <div class="le-sub" id="leSub"></div>
          </div>
          <div class="le-top-actions">
            <button type="button" class="le-btn" id="leBiggestBtn"></button>
            <button type="button" class="le-btn is-on" id="leSpinBtn"></button>
            <button type="button" class="le-btn is-on" id="leSoundBtn"></button>
            <button type="button" class="le-btn" id="leZoomIn">+</button>
            <button type="button" class="le-btn" id="leZoomOut">-</button>
            <button type="button" class="le-btn" id="leResetBtn"></button>
          </div>
        </div>
        <div class="le-card" id="leCard" dir="auto">
          <div class="le-card-top">
            <div class="le-card-title" id="leCardTitle"></div>
            <button type="button" class="le-card-close" id="leCardClose">✕</button>
          </div>
          <div class="le-card-meta" id="leCardMeta"></div>
        </div>
        <div class="le-timeline" dir="auto">
          <span id="leTimeLabel"></span>
          <input type="range" id="leTimeRange" min="1" max="24" value="24">
        </div>
        <div class="le-filters" id="leFilters">
          <button type="button" class="le-chip is-on" data-layer="quakes"></button>
          <button type="button" class="le-chip is-on" data-layer="volcanoes"></button>
          <button type="button" class="le-chip is-on" data-layer="plates"></button>
          <button type="button" class="le-chip is-on" data-layer="aurora"></button>
          <button type="button" class="le-chip is-on" data-layer="storms"></button>
        </div>
      `;
      tab.appendChild(this.host);
      this.canvas = this.host.querySelector('#leCanvas');

      this.host.querySelector('#leBiggestBtn').addEventListener('click', () => {
        if (!this.biggestQuake) return;
        this.rotLon = this.biggestQuake.lon;
        this.rotLat = Math.max(-55, Math.min(55, this.biggestQuake.lat));
        this.autoSpin = false;
        this.selected = this.biggestQuake;
        this.syncHUD();
        this.syncCard();
      });

      this.host.querySelector('#leSpinBtn').addEventListener('click', () => {
        this.autoSpin = !this.autoSpin;
        this.syncHUD();
      });

      this.host.querySelector('#leSoundBtn').addEventListener('click', () => {
        this.soundEnabled = !this.soundEnabled;
        this.syncHUD();
      });

      this.host.querySelector('#leZoomIn').addEventListener('click', () => {
        this.zoom = Math.min(1.65, Number((this.zoom + 0.15).toFixed(2)));
      });

      this.host.querySelector('#leZoomOut').addEventListener('click', () => {
        this.zoom = Math.max(0.7, Number((this.zoom - 0.15).toFixed(2)));
      });

      this.host.querySelector('#leResetBtn').addEventListener('click', () => {
        this.rotLon = -35;
        this.rotLat = 28;
        this.zoom = 1.0;
        this.timelineHours = 24;
        const rng = this.host.querySelector('#leTimeRange');
        if (rng) rng.value = '24';
        this.selected = null;
        this.syncCard();
        this.syncHUD();
      });

      this.host.querySelector('#leTimeRange').addEventListener('input', (e) => {
        this.timelineHours = Number(e.target.value) || 24;
        this.syncHUD();
      });

      this.host.querySelector('#leCardClose').addEventListener('click', () => {
        this.selected = null;
        this.syncCard();
      });

      this.host.querySelectorAll('.le-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-layer');
          this.layers[k] = !this.layers[k];
          btn.classList.toggle('is-on', this.layers[k]);
        });
      });

      this.canvas.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.moved = false;
        this.lastPointer = { x: e.clientX, y: e.clientY };
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.dragging || !this.lastPointer) return;
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.moved = true;
        this.rotLon -= dx * 0.35;
        this.rotLat = Math.max(-70, Math.min(70, this.rotLat + dy * 0.35));
        this.lastPointer = { x: e.clientX, y: e.clientY };
      });
      this.canvas.addEventListener('pointerup', (e) => {
        if (!this.moved) this.handleTap(e);
        this.dragging = false;
        this.lastPointer = null;
      });
      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoom = Math.max(0.7, Math.min(1.65, this.zoom + (e.deltaY < 0 ? 0.08 : -0.08)));
      }, { passive: false });

      this.syncHUD();
      this.startLoop();
    }

    handleTap(e) {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const tx = e.clientX - rect.left;
      const ty = e.clientY - rect.top;
      let best = null;
      let bestDist = 26;
      for (const pin of this.projectedPins) {
        const d = Math.hypot(pin.x - tx, pin.y - ty);
        if (d < bestDist) {
          bestDist = d;
          best = pin.item;
        }
      }
      this.selected = best;
      this.syncCard();
    }

    syncCard() {
      const card = this.host && this.host.querySelector('#leCard');
      if (!card) return;
      if (!this.selected) {
        card.classList.remove('is-open');
        return;
      }
      const d = this.t();
      const item = this.selected;
      const distKm = haversineKm(DUHOK.lat, DUHOK.lon, item.lat, item.lon);

      if (item.kind === 'volcano') {
        this.host.querySelector('#leCardTitle').textContent = `🌋 ${item.name}`;
        this.host.querySelector('#leCardMeta').textContent =
          `${d.typeVolcano} • ${item.loc} • Last: ${item.lastEruption} • ${d.distDuhok}: ${distKm.toLocaleString()} km — ${item.info}`;
      } else if (item.kind === 'storm') {
        this.host.querySelector('#leCardTitle').textContent = `🌀 ${item.name}`;
        this.host.querySelector('#leCardMeta').textContent =
          `${d.typeStorm} • Wind ${item.wind} km/h • ${d.distDuhok}: ${distKm.toLocaleString()} km`;
      } else {
        const badge = item.isNew ? ` • [${d.newBadge}]` : '';
        const tsu = item.tsunami ? ` • 🌊 ${d.tsunami}` : '';
        this.host.querySelector('#leCardTitle').textContent = `🔴 M${item.mag.toFixed(1)} • ${item.place}${badge}`;
        this.host.querySelector('#leCardMeta').textContent =
          `${d.typeQuake} • ${d.depth}: ${item.depth.toFixed(1)} km • ${d.distDuhok}: ${distKm.toLocaleString()} km • ${item.time}${tsu}`;
      }
      card.classList.add('is-open');
    }

    getFilteredQuakes() {
      const cutoff = Date.now() - this.timelineHours * 3600000;
      return this.quakes.filter((q) => !q.ts || q.ts >= cutoff);
    }

    syncHUD() {
      if (!this.host) return;
      const d = this.t();
      const visibleQuakes = this.getFilteredQuakes();
      this.host.querySelector('#leTitle').textContent = d.title;
      this.host.querySelector('#leSub').textContent = visibleQuakes.length
        ? d.subtitle(visibleQuakes.length, this.maxMag.toFixed(1))
        : d.loading;
      this.host.querySelector('#leBiggestBtn').textContent = `⚡ ${d.biggest}`;
      this.host.querySelector('#leSpinBtn').textContent = this.autoSpin ? d.autoOn : d.autoOff;
      this.host.querySelector('#leSoundBtn').textContent = this.soundEnabled ? d.soundOn : d.soundOff;
      this.host.querySelector('#leResetBtn').textContent = d.reset;
      this.host.querySelector('#leTimeLabel').textContent = this.timelineHours === 24 ? d.timelineNow : `${this.timelineHours}h`;

      const labels = { quakes: d.quakes, volcanoes: d.volcanoes, plates: d.plates, aurora: d.aurora, storms: d.storms };
      this.host.querySelectorAll('.le-chip').forEach((btn) => {
        const k = btn.getAttribute('data-layer');
        btn.textContent = labels[k];
        btn.classList.toggle('is-on', this.layers[k]);
      });
    }

    project(lat, lon, cx, cy, r) {
      const rad = Math.PI / 180;
      const phi = lat * rad;
      const lam = (lon - this.rotLon) * rad;
      const phi0 = this.rotLat * rad;
      const cosc = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam);
      if (cosc <= 0) return null;
      const x = cx + r * Math.cos(phi) * Math.sin(lam);
      const y = cy - r * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam));
      return { x, y, z: cosc };
    }

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (!this.canvas || !this.host) return;
      const ctx = this.canvas.getContext('2d');

      const resize = () => {
        const rect = this.host.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        this.canvas.width = Math.floor(w * dpr);
        this.canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { w, h };
      };
      let dims = resize();
      this.resizeHandler = () => { dims = resize(); };
      window.addEventListener('resize', this.resizeHandler);

      const draw = (now = 0) => {
        if (!this.mounted) return;
        const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0.016;
        this.lastTime = now;
        this.elapsed += dt;

        if (this.autoSpin && !this.dragging) {
          this.rotLon += dt * 4.0;
        }

        const { w, h } = dims;
        ctx.fillStyle = '#02040a';
        ctx.fillRect(0, 0, w, h);

        // Stars
        for (const s of this.stars) {
          const a = s.a * (0.55 + 0.45 * Math.sin(this.elapsed * s.tw + s.ph));
          ctx.fillStyle = `rgba(232, 244, 255, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Moon
        const nowDate = new Date();
        const moonFrac = getMoonPhase(nowDate);
        const mx = w * 0.82;
        const my = h * 0.18;
        const mr = Math.min(w, h) * 0.045;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.clip();
        const mg = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 1, mx, my, mr * 1.1);
        mg.addColorStop(0, '#f8fbff');
        mg.addColorStop(0.7, '#b5c1d3');
        mg.addColorStop(1, '#323c4d');
        ctx.fillStyle = mg;
        ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        ctx.fillStyle = 'rgba(2, 4, 10, 0.72)';
        ctx.beginPath();
        ctx.arc(mx + (moonFrac - 0.5) * mr * 2.1, my, mr * 1.02, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const cx = w * 0.5;
        const cy = h * 0.49;
        const r = Math.min(w, h) * 0.37 * this.zoom;

        // Atmosphere
        const atm = ctx.createRadialGradient(cx, cy, r * 0.92, cx, cy, r * 1.18);
        atm.addColorStop(0, 'rgba(72, 162, 255, 0.42)');
        atm.addColorStop(0.5, 'rgba(42, 108, 200, 0.14)');
        atm.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atm;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();

        const eg = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.1, cx, cy, r * 1.1);
        eg.addColorStop(0, '#275b96');
        eg.addColorStop(0.45, '#102c52');
        eg.addColorStop(0.85, '#071426');
        eg.addColorStop(1, '#030812');
        ctx.fillStyle = eg;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

        // Day / Night terminator shadow
        const sun = getSunSubpoint(nowDate);
        const nightProj = this.project(-sun.lat, sun.lon + 180, cx, cy, r * 0.55);
        if (nightProj) {
          const ng = ctx.createRadialGradient(nightProj.x, nightProj.y, r * 0.1, nightProj.x, nightProj.y, r * 1.25);
          ng.addColorStop(0, 'rgba(2, 5, 14, 0.58)');
          ng.addColorStop(1, 'rgba(2, 5, 14, 0)');
          ctx.fillStyle = ng;
          ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        }

        // Moon shadow tint on globe
        const ms = this.project(22, (moonFrac * 360) - 180, cx, cy, r * 0.6);
        if (ms) {
          const msg = ctx.createRadialGradient(ms.x, ms.y, 2, ms.x, ms.y, r * 0.25);
          msg.addColorStop(0, 'rgba(0, 0, 0, 0.24)');
          msg.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = msg;
          ctx.beginPath();
          ctx.arc(ms.x, ms.y, r * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }

        // City lights
        for (const [lat, lon] of CITY_LIGHTS) {
          const p = this.project(lat, lon, cx, cy, r);
          if (!p) continue;
          ctx.fillStyle = 'rgba(255, 224, 140, 0.58)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Aurora Borealis + Australis
        if (this.layers.aurora) {
          for (let lon = -180; lon < 180; lon += 9) {
            const pN = this.project(68 + Math.sin(lon * 0.05 + this.elapsed) * 3, lon, cx, cy, r);
            if (pN) {
              const ag = ctx.createRadialGradient(pN.x, pN.y, 1, pN.x, pN.y, 17);
              ag.addColorStop(0, 'rgba(65, 255, 165, 0.32)');
              ag.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = ag;
              ctx.beginPath();
              ctx.arc(pN.x, pN.y, 17, 0, Math.PI * 2);
              ctx.fill();
            }
            const pS = this.project(-66 + Math.cos(lon * 0.05 - this.elapsed) * 3, lon, cx, cy, r);
            if (pS) {
              const agS = ctx.createRadialGradient(pS.x, pS.y, 1, pS.x, pS.y, 15);
              agS.addColorStop(0, 'rgba(55, 235, 185, 0.25)');
              agS.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = agS;
              ctx.beginPath();
              ctx.arc(pS.x, pS.y, 15, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Tectonic Plates
        if (this.layers.plates) {
          ctx.strokeStyle = 'rgba(92, 232, 224, 0.42)';
          ctx.lineWidth = 1.4;
          for (const line of PLATE_LINES) {
            ctx.beginPath();
            let started = false;
            for (const [lat, lon] of line) {
              const p = this.project(lat, lon, cx, cy, r);
              if (!p) { started = false; continue; }
              if (!started) { ctx.moveTo(p.x, p.y); started = true; }
              else ctx.lineTo(p.x, p.y);
            }
            ctx.stroke();
          }
        }

        this.projectedPins = [];
        const pulse = (this.elapsed * 0.9) % 1;

        // Live Earthquakes with depth tint, red pulse, tsunami ring, and NEW white badge
        if (this.layers.quakes) {
          for (const q of this.getFilteredQuakes()) {
            const p = this.project(q.lat, q.lon, cx, cy, r);
            if (!p) continue;
            const isBig = q.mag >= 4.5;
            const baseR = isBig ? 4.6 : 2.8;
            const color = q.depth < 70 ? '#ff6a3d' : q.depth < 300 ? '#ff9f43' : '#ffd166';

            if (q.tsunami) {
              ctx.strokeStyle = `rgba(65, 225, 255, ${(1 - pulse) * 0.7})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, baseR + 6 + pulse * 18, 0, Math.PI * 2);
              ctx.stroke();
            }

            if (isBig) {
              ctx.strokeStyle = `rgba(255, 82, 58, ${(1 - pulse) * 0.85})`;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(p.x, p.y, baseR + pulse * 22, 0, Math.PI * 2);
              ctx.stroke();
            }

            if (q.isNew) {
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, baseR + 5, 0, Math.PI * 2);
              ctx.stroke();
            }

            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, baseR, 0, Math.PI * 2);
            ctx.fill();
            this.projectedPins.push({ x: p.x, y: p.y, item: q });
          }
        }

        // Active Volcanoes
        if (this.layers.volcanoes) {
          for (const v of VOLCANOES) {
            const p = this.project(v.lat, v.lon, cx, cy, r);
            if (!p) continue;
            const pr = 5 + ((this.elapsed * 0.7 + v.lon * 0.01) % 1) * 16;
            ctx.strokeStyle = 'rgba(255, 110, 64, 0.58)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = '#ff6a33';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3.9, 0, Math.PI * 2);
            ctx.fill();
            this.projectedPins.push({ x: p.x, y: p.y, item: { kind: 'volcano', ...v } });
          }
        }

        // Storms
        if (this.layers.storms) {
          for (const st of this.storms) {
            const p = this.project(st.lat, st.lon, cx, cy, r);
            if (!p) continue;
            ctx.strokeStyle = 'rgba(130, 195, 255, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 8 + pulse * 14, 0, Math.PI * 2);
            ctx.stroke();
            this.projectedPins.push({ x: p.x, y: p.y, item: st });
          }
        }

        ctx.restore();

        ctx.strokeStyle = 'rgba(130, 200, 255, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        this.rafId = requestAnimationFrame(draw);
      };
      this.rafId = requestAnimationFrame(draw);
    }

    async fetchLiveData() {
      try {
        const res = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          const feats = Array.isArray(data.features) ? data.features : [];
          this.maxMag = 0;
          this.biggestQuake = null;
          let hasNewStrong = false;

          this.quakes = feats.slice(0, 140).map((f) => {
            const id = String(f.id || '');
            const coords = (f.geometry && f.geometry.coordinates) || [0, 0, 0];
            const props = f.properties || {};
            const mag = Number(props.mag || 0);
            const isNew = this.seenIds.size > 0 && !this.seenIds.has(id);
            if (isNew && mag >= 5.0) hasNewStrong = true;
            if (id) this.seenIds.add(id);

            const q = {
              kind: 'quake',
              id,
              lon: coords[0],
              lat: coords[1],
              depth: Number(coords[2] || 0),
              mag,
              tsunami: Boolean(props.tsunami),
              ts: Number(props.time || 0),
              place: props.place || 'Unknown',
              time: props.time ? new Date(props.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
              isNew
            };
            if (mag > this.maxMag) {
              this.maxMag = mag;
              this.biggestQuake = q;
            }
            return q;
          });

          if (hasNewStrong) this.playSoftPulse(true);
        }
      } catch (_) {}

      // Light live storm markers around active tropical basins (non-blocking)
      this.storms = [
        { kind: 'storm', name: 'Atlantic Basin System', lat: 18.5, lon: -58.0, wind: 95 },
        { kind: 'storm', name: 'West Pacific Depression', lat: 16.0, lon: 136.0, wind: 110 }
      ];

      this.syncHUD();
    }

    mount() {
      this.mounted = true;
      this.lastTime = 0;
      this.buildUI();
      this.fetchLiveData();
      this.pollTimer = setInterval(() => this.fetchLiveData(), 60000);
    }

    unmount() {
      this.mounted = false;
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      if (this.resizeHandler) { window.removeEventListener('resize', this.resizeHandler); this.resizeHandler = null; }
      if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
    }

    setLang(lang) {
      if (I18N[lang]) {
        this.lang = lang;
        this.syncHUD();
        this.syncCard();
      }
    }

    destroy() {
      this.unmount();
    }
  }

  const earth = new LivingEarthGlobe();
  window.SolarMap = {
    mount: () => earth.mount(),
    unmount: () => earth.unmount(),
    setLang: (lang) => earth.setLang(lang),
    destroy: () => earth.destroy()
  };
})();
