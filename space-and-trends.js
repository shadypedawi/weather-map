/* space-and-trends.js — Living Earth Live 3D Globe (Real-time USGS Quakes, Volcanoes, Plates, Aurora, Stars & Moon) */
(() => {
  'use strict';

  const I18N = {
    ku: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} بوومەلەرزە د ٢٤ دەمژمێرێن بووری دا • مەزنترین M${max}`,
      quakes: 'بوومەلەرزە',
      volcanoes: 'گڕکان',
      plates: 'تەکتۆنیک',
      aurora: 'شەفەق',
      autoOn: 'زڤڕین: ON',
      autoOff: 'زڤڕین: OFF',
      close: 'داخستن',
      depth: 'کووراتی',
      mag: 'هێز',
      typeQuake: 'بوومەلەرزە',
      typeVolcano: 'گڕکانێ چالاک',
      loading: 'بارکرنا داتایێن زیندی...'
    },
    ar: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} زلزالاً خلال اليوم الماضي • الأكبر M${max}`,
      quakes: 'زلازل',
      volcanoes: 'براكين',
      plates: 'صفائح',
      aurora: 'شفق',
      autoOn: 'دوران: يعمل',
      autoOff: 'دوران: متوقف',
      close: 'إغلاق',
      depth: 'العمق',
      mag: 'القوة',
      typeQuake: 'زلزال',
      typeVolcano: 'بركان نشط',
      loading: 'جاري تحميل البيانات المباشرة...'
    },
    en: {
      title: 'Living Earth',
      subtitle: (n, max) => `${n} earthquakes in the last day • biggest M${max}`,
      quakes: 'Quakes',
      volcanoes: 'Volcanoes',
      plates: 'Plates',
      aurora: 'Aurora',
      autoOn: 'Spin: ON',
      autoOff: 'Spin: OFF',
      close: 'Close',
      depth: 'Depth',
      mag: 'Magnitude',
      typeQuake: 'Earthquake',
      typeVolcano: 'Active Volcano',
      loading: 'Loading live telemetry...'
    }
  };

  // Simplified tectonic plate boundary polylines [lat, lon]
  const PLATE_LINES = [
    [[64, -18], [52, -30], [36, -34], [20, -45], [0, -28], [-18, -14], [-38, -16], [-56, -4]],
    [[55, -164], [52, -172], [44, 150], [35, 142], [22, 122], [12, 126], [0, 128], [-8, 120]],
    [[60, -148], [50, -130], [40, -125], [32, -117], [18, -104], [8, -84], [-10, -78], [-28, -72], [-48, -75]],
    [[36, -10], [37, 15], [38, 28], [39, 44], [32, 58], [28, 72], [30, 88], [24, 102]],
    [[30, 34], [15, 42], [8, 38], [-2, 36], [-12, 34]]
  ];

  // Key active volcanoes
  const VOLCANOES = [
    { name: 'Nyiragongo', loc: 'DR Congo • 3470 m', lat: -1.52, lon: 29.25, info: 'Stratovolcano with a persistent lava lake inside its summit crater.' },
    { name: 'Etna', loc: 'Italy • 3357 m', lat: 37.75, lon: 14.99, info: 'Europe’s highest and most active stratovolcano.' },
    { name: 'Fagradalsfjall', loc: 'Iceland • 385 m', lat: 63.90, lon: -22.27, info: 'Shield volcano system on the Reykjanes Peninsula.' },
    { name: 'Kilauea', loc: 'Hawaii • 1247 m', lat: 19.41, lon: -155.28, info: 'One of the world’s most active shield volcanoes.' },
    { name: 'Sakurajima', loc: 'Japan • 1117 m', lat: 31.58, lon: 130.65, info: 'Active stratovolcano in Kagoshima Bay.' },
    { name: 'Merapi', loc: 'Indonesia • 2930 m', lat: -7.54, lon: 110.44, info: 'Indonesia’s most active stratovolcano.' },
    { name: 'Popocatépetl', loc: 'Mexico • 5426 m', lat: 19.02, lon: -98.62, info: 'Active stratovolcano near Mexico City.' },
    { name: 'Cotopaxi', loc: 'Ecuador • 5897 m', lat: -0.68, lon: -78.44, info: 'High-elevation active stratovolcano in the Andes.' }
  ];

  function getMoonPhase(date = new Date()) {
    const synodic = 29.53058867;
    const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (date.getTime() - ref) / 86400000;
    const frac = (((days % synodic) + synodic) % synodic) / synodic;
    return frac;
  }

  class LivingEarthGlobe {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.autoSpin = true;
      this.layers = { quakes: true, volcanoes: true, plates: true, aurora: true };
      this.rotLon = -35; // Initial view centered around Atlantic/Europe/Middle East
      this.rotLat = 28;
      this.dragging = false;
      this.lastPointer = null;
      this.quakes = [];
      this.maxMag = 0;
      this.selected = null;
      this.projectedPins = [];

      this.stars = Array.from({ length: 240 }, () => ({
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
        #tab-space .le-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        #tab-space .le-header {
          position: absolute;
          top: 12px;
          inset-inline: 14px;
          z-index: 4;
          pointer-events: none;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
        }
        #tab-space .le-title {
          font-size: 20px;
          font-weight: 700;
          color: #f4f8ff;
          margin: 0;
          letter-spacing: 0.2px;
          text-shadow: 0 2px 10px rgba(0,0,0,0.65);
        }
        #tab-space .le-sub {
          font-size: 12px;
          color: #9bb4d8;
          margin-top: 2px;
        }
        #tab-space .le-spin-btn {
          pointer-events: auto;
          background: rgba(12, 22, 42, 0.85);
          border: 1px solid rgba(110, 175, 255, 0.35);
          color: #eef5ff;
          border-radius: 999px;
          padding: 6px 12px;
          font-size: 11.5px;
          cursor: pointer;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        #tab-space .le-filters {
          position: absolute;
          bottom: 14px;
          inset-inline: 12px;
          z-index: 5;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        #tab-space .le-chip {
          background: rgba(9, 16, 30, 0.82);
          border: 1px solid rgba(145, 195, 255, 0.28);
          color: #c8dcf7;
          border-radius: 999px;
          padding: 7px 14px;
          font-size: 12px;
          cursor: pointer;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: background 0.18s, border-color 0.18s;
        }
        #tab-space .le-chip.is-on {
          background: rgba(24, 92, 148, 0.82);
          border-color: rgba(125, 212, 255, 0.85);
          color: #ffffff;
        }
        #tab-space .le-card {
          position: absolute;
          bottom: 66px;
          inset-inline: 14px;
          z-index: 6;
          background: rgba(8, 14, 28, 0.92);
          border: 1px solid rgba(255, 120, 95, 0.45);
          border-radius: 16px;
          padding: 12px 14px;
          color: #eef5ff;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.7);
          display: none;
        }
        #tab-space .le-card.is-open {
          display: block;
        }
        #tab-space .le-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }
        #tab-space .le-card-title {
          font-size: 14px;
          font-weight: 700;
          color: #ffb8a8;
        }
        #tab-space .le-card-close {
          background: rgba(255, 255, 255, 0.12);
          border: 0;
          color: #fff;
          border-radius: 999px;
          width: 24px;
          height: 24px;
          cursor: pointer;
          font-size: 12px;
        }
        #tab-space .le-card-meta {
          font-size: 12px;
          color: #cfe0f5;
          line-height: 1.45;
        }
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
          <button type="button" class="le-spin-btn" id="leSpinBtn"></button>
        </div>
        <div class="le-card" id="leCard" dir="auto">
          <div class="le-card-top">
            <div class="le-card-title" id="leCardTitle"></div>
            <button type="button" class="le-card-close" id="leCardClose">✕</button>
          </div>
          <div class="le-card-meta" id="leCardMeta"></div>
        </div>
        <div class="le-filters" id="leFilters">
          <button type="button" class="le-chip is-on" data-layer="quakes"></button>
          <button type="button" class="le-chip is-on" data-layer="volcanoes"></button>
          <button type="button" class="le-chip is-on" data-layer="plates"></button>
          <button type="button" class="le-chip is-on" data-layer="aurora"></button>
        </div>
      `;
      tab.appendChild(this.host);
      this.canvas = this.host.querySelector('#leCanvas');

      this.host.querySelector('#leSpinBtn').addEventListener('click', () => {
        this.autoSpin = !this.autoSpin;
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

      // Drag to rotate + tap to inspect pin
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

      this.syncHUD();
      this.startLoop();
    }

    handleTap(e) {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const tx = e.clientX - rect.left;
      const ty = e.clientY - rect.top;
      let best = null;
      let bestDist = 24;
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
      this.host.querySelector('#leCardTitle').textContent = item.kind === 'volcano'
        ? `🌋 ${item.name}`
        : `🔴 M${item.mag.toFixed(1)} • ${item.place}`;
      this.host.querySelector('#leCardMeta').textContent = item.kind === 'volcano'
        ? `${d.typeVolcano} • ${item.loc} — ${item.info}`
        : `${d.typeQuake} • ${d.depth}: ${item.depth.toFixed(1)} km • ${item.time}`;
      card.classList.add('is-open');
    }

    syncHUD() {
      if (!this.host) return;
      const d = this.t();
      this.host.querySelector('#leTitle').textContent = d.title;
      this.host.querySelector('#leSub').textContent = this.quakes.length
        ? d.subtitle(this.quakes.length, this.maxMag.toFixed(1))
        : d.loading;
      this.host.querySelector('#leSpinBtn').textContent = this.autoSpin ? d.autoOn : d.autoOff;
      const labels = { quakes: d.quakes, volcanoes: d.volcanoes, plates: d.plates, aurora: d.aurora };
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
          this.rotLon += dt * 4.2;
        }

        const { w, h } = dims;
        ctx.fillStyle = '#02040a';
        ctx.fillRect(0, 0, w, h);

        // Background stars
        for (const s of this.stars) {
          const a = s.a * (0.55 + 0.45 * Math.sin(this.elapsed * s.tw + s.ph));
          ctx.fillStyle = `rgba(232, 244, 255, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle Moon in the sky
        const moonFrac = getMoonPhase(new Date());
        const mx = w * 0.80;
        const my = h * 0.19;
        const mr = Math.min(w, h) * 0.048;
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

        // Globe geometry
        const cx = w * 0.5;
        const cy = h * 0.50;
        const r = Math.min(w, h) * 0.39;

        // Outer atmosphere glow
        const atm = ctx.createRadialGradient(cx, cy, r * 0.92, cx, cy, r * 1.18);
        atm.addColorStop(0, 'rgba(72, 162, 255, 0.42)');
        atm.addColorStop(0.5, 'rgba(42, 108, 200, 0.14)');
        atm.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atm;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Earth body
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

        // Subtle graticule grid
        ctx.strokeStyle = 'rgba(130, 195, 255, 0.08)';
        ctx.lineWidth = 1;
        for (let lat = -60; lat <= 60; lat += 30) {
          ctx.beginPath();
          let started = false;
          for (let lon = -180; lon <= 180; lon += 6) {
            const p = this.project(lat, lon, cx, cy, r);
            if (!p) { started = false; continue; }
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (let lon = -180; lon < 180; lon += 30) {
          ctx.beginPath();
          let started = false;
          for (let lat = -85; lat <= 85; lat += 6) {
            const p = this.project(lat, lon, cx, cy, r);
            if (!p) { started = false; continue; }
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }

        // Aurora Borealis oval
        if (this.layers.aurora) {
          for (let lon = -180; lon < 180; lon += 8) {
            const p = this.project(68 + Math.sin(lon * 0.05 + this.elapsed) * 3, lon, cx, cy, r);
            if (!p) continue;
            const ag = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, 18);
            ag.addColorStop(0, 'rgba(65, 255, 165, 0.34)');
            ag.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = ag;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
            ctx.fill();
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

        // Collect interactive pins
        this.projectedPins = [];
        const pulsePhase = (this.elapsed * 0.9) % 1;

        // Live Earthquakes (USGS) with red pulse rings
        if (this.layers.quakes) {
          for (const q of this.quakes) {
            const p = this.project(q.lat, q.lon, cx, cy, r);
            if (!p) continue;
            const isBig = q.mag >= 4.5;
            const baseR = isBig ? 4.5 : 2.8;
            if (isBig) {
              const pr = baseR + pulsePhase * 22;
              const pa = (1 - pulsePhase) * 0.85;
              ctx.strokeStyle = `rgba(255, 82, 58, ${pa.toFixed(2)})`;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.fillStyle = isBig ? '#ff5a3c' : '#ff8c52';
            ctx.beginPath();
            ctx.arc(p.x, p.y, baseR, 0, Math.PI * 2);
            ctx.fill();
            this.projectedPins.push({ x: p.x, y: p.y, item: q });
          }
        }

        // Active Volcanoes with red pulse ring
        if (this.layers.volcanoes) {
          for (const v of VOLCANOES) {
            const p = this.project(v.lat, v.lon, cx, cy, r);
            if (!p) continue;
            const pr = 5 + ((this.elapsed * 0.7 + v.lon * 0.01) % 1) * 16;
            ctx.strokeStyle = 'rgba(255, 110, 64, 0.55)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = '#ff6a33';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2);
            ctx.fill();
            this.projectedPins.push({ x: p.x, y: p.y, item: { kind: 'volcano', ...v } });
          }
        }

        ctx.restore();

        // Thin rim light
        ctx.strokeStyle = 'rgba(130, 200, 255, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        this.rafId = requestAnimationFrame(draw);
      };

      this.rafId = requestAnimationFrame(draw);
    }

    async fetchQuakes() {
      try {
        const res = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        const feats = Array.isArray(data.features) ? data.features : [];
        this.maxMag = 0;
        this.quakes = feats.slice(0, 120).map((f) => {
          const coords = (f.geometry && f.geometry.coordinates) || [0, 0, 0];
          const props = f.properties || {};
          const mag = Number(props.mag || 0);
          if (mag > this.maxMag) this.maxMag = mag;
          return {
            kind: 'quake',
            lon: coords[0],
            lat: coords[1],
            depth: Number(coords[2] || 0),
            mag,
            place: props.place || 'Unknown',
            time: props.time ? new Date(props.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
          };
        });
        this.syncHUD();
      } catch (_) {}
    }

    mount() {
      this.mounted = true;
      this.lastTime = 0;
      this.buildUI();
      this.fetchQuakes();
      this.pollTimer = setInterval(() => this.fetchQuakes(), 60000);
    }

    unmount() {
      this.mounted = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.resizeHandler) {
        window.removeEventListener('resize', this.resizeHandler);
        this.resizeHandler = null;
      }
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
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
