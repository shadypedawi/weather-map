/* space-and-trends.js — Live NASA Space Hub (Stream + EPIC/APOD/DONKI/NeoWs + ISS + Full-Earth Fallback) */
(() => {
  'use strict';

  const NASA_API_KEY = 'DEMO_KEY';

  const I18N = {
    ku: {
      title: 'NASA Live • بۆشایی',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      next: 'دیمەن',
      modeLive: 'پەخشا NASA',
      modeEpic: 'عەرد (EPIC)',
      modeApod: 'وێنەیێ ڕۆژێ',
      modeEarth: 'عەرد و هەیڤ',
      issLabel: 'ISS',
      moonPhase: 'هەیڤ',
      solarStorms: 'خۆر (DONKI)',
      nearAsteroids: 'بەردێن نێزیک',
      loading: 'بارکرنا داتایێن NASA...',
      liveNote: 'گوهۆڕینا ئۆتۆماتیک چالاکە • پەخش و داتایێن NASA ل ژێرێ نە',
      fallbackNote: 'پەخشا ڕاستەوخۆ نەهاتە ڤەکرن — دیمەنێ عەرد و هەیڤ و داتایێن NASA چالاکن'
    },
    ar: {
      title: 'NASA Live • الفضاء',
      autoOn: 'تلقائي: يعمل',
      autoOff: 'تلقائي: متوقف',
      next: 'المشهد',
      modeLive: 'بث NASA',
      modeEpic: 'الأرض (EPIC)',
      modeApod: 'صورة اليوم',
      modeEarth: 'الأرض والقمر',
      issLabel: 'ISS',
      moonPhase: 'القمر',
      solarStorms: 'الشمس',
      nearAsteroids: 'الكويكبات',
      loading: 'جاري تحميل بيانات NASA...',
      liveNote: 'التبديل التلقائي مفعل • بث وبيانات NASA المباشرة',
      fallbackNote: 'تعذر تشغيل البث — عرض الأرض والقمر وبيانات NASA نشط'
    },
    en: {
      title: 'NASA Live • Space',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      next: 'Scene',
      modeLive: 'NASA Stream',
      modeEpic: 'Earth (EPIC)',
      modeApod: 'APOD',
      modeEarth: 'Earth & Moon',
      issLabel: 'ISS',
      moonPhase: 'Moon',
      solarStorms: 'Solar',
      nearAsteroids: 'NEOs',
      loading: 'Loading NASA telemetry...',
      liveNote: 'Auto-cycle active • Live NASA stream & telemetry',
      fallbackNote: 'Stream unavailable — Earth & Moon view + NASA telemetry active'
    }
  };

  const MODES = ['live', 'epic', 'apod', 'earth'];

  const NASA_LIVE_EMBEDS = [
    'https://www.youtube.com/embed/21X5lGlDOfg?autoplay=1&mute=1&playsinline=1',
    'https://www.youtube.com/embed/P9C25Un7f4s?autoplay=1&mute=1&playsinline=1'
  ];

  function getMoonPhaseInfo(date = new Date()) {
    const synodic = 29.53058867;
    const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (date.getTime() - refNewMoon) / 86400000;
    const phase = ((days % synodic) + synodic) % synodic;
    const frac = phase / synodic;
    const illum = Math.round((0.5 * (1 - Math.cos(2 * Math.PI * frac))) * 100);
    let label = 'هەیڤا نوو';
    if (frac < 0.06 || frac > 0.94) label = 'هەیڤا نوو';
    else if (frac < 0.22) label = 'هیلالا گەش';
    else if (frac < 0.28) label = 'چارێکا ئێکێ';
    else if (frac < 0.47) label = 'هەیڤا گەشبووی';
    else if (frac < 0.53) label = 'هەیڤا تەمام';
    else if (frac < 0.72) label = 'هەیڤا کێمبووی';
    else if (frac < 0.78) label = 'چارێکا دووماهیێ';
    else label = 'هیلالا کێمبووی';
    return { frac, illum, label };
  }

  class NasaLiveSpaceHub {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.autoCycle = true;
      this.modeIdx = 0;
      this.cycleTimer = null;
      this.pollTimer = null;
      this.rafId = null;
      this.lastTime = 0;
      this.elapsed = 0;
      this.stars = [];

      this.host = null;
      this.stageEl = null;
      this.hudTitle = null;
      this.hudChips = null;
      this.hudNote = null;
      this.autoBtn = null;
      this.nextBtn = null;
      this.canvas = null;
      this.ctx = null;

      this.telemetry = {
        iss: null,
        apod: null,
        epicUrl: null,
        epicCaption: '',
        gstCount: null,
        neoCount: null,
        streamBlocked: false
      };
    }

    t() {
      return I18N[this.lang] || I18N.ku;
    }

    ensureStyles() {
      if (document.getElementById('nasa-live-space-style')) return;
      const style = document.createElement('style');
      style.id = 'nasa-live-space-style';
      style.textContent = `
        #tab-space .nasa-hub {
          position: relative;
          width: 100%;
          min-height: calc(100dvh - 126px);
          height: calc(100dvh - 126px);
          background: #020409;
          overflow: hidden;
        }
        #tab-space .nasa-stage {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background: #020409;
        }
        #tab-space .nasa-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          background: #020409;
        }
        #tab-space .nasa-media-wrap {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 58px 12px 124px;
          box-sizing: border-box;
          gap: 10px;
          background: radial-gradient(circle at 50% 25%, #0c1b36 0%, #03060f 75%);
        }
        #tab-space .nasa-media-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          border-radius: 14px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.65);
        }
        #tab-space .nasa-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        #tab-space .nasa-topbar {
          position: absolute;
          top: 10px;
          inset-inline: 10px;
          z-index: 5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          pointer-events: none;
        }
        #tab-space .nasa-pill {
          pointer-events: auto;
          background: rgba(7, 12, 24, 0.68);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #eef5ff;
          border-radius: 999px;
          padding: 6px 12px;
          font-size: 12px;
          white-space: nowrap;
        }
        #tab-space .nasa-controls {
          display: flex;
          gap: 6px;
          pointer-events: auto;
        }
        #tab-space .nasa-btn {
          background: rgba(12, 22, 42, 0.78);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(125, 185, 255, 0.35);
          color: #f4f8ff;
          border-radius: 999px;
          padding: 6px 11px;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }
        #tab-space .nasa-btn.is-active {
          border-color: rgba(88, 196, 255, 0.95);
          box-shadow: 0 0 12px rgba(72, 165, 255, 0.35);
        }
        #tab-space .nasa-bottom {
          position: absolute;
          bottom: 10px;
          inset-inline: 10px;
          z-index: 5;
          display: flex;
          flex-direction: column;
          gap: 6px;
          pointer-events: none;
        }
        #tab-space .nasa-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        #tab-space .nasa-note {
          pointer-events: auto;
          background: rgba(6, 10, 18, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #dce8fb;
          border-radius: 12px;
          padding: 8px 12px;
          font-size: 12px;
          line-height: 1.4;
        }
      `;
      document.head.appendChild(style);
    }

    findHost() {
      const tab = document.getElementById('tab-space');
      if (!tab) return null;
      let host = tab.querySelector('.nasa-hub');
      if (!host) {
        tab.innerHTML = '';
        host = document.createElement('div');
        host.className = 'nasa-hub';
        tab.appendChild(host);
      }
      return host;
    }

    buildUI() {
      this.ensureStyles();
      this.host = this.findHost();
      if (!this.host) return;

      this.host.innerHTML = `
        <div class="nasa-stage" id="nasaStage"></div>
        <div class="nasa-topbar">
          <div class="nasa-pill" id="nasaTitlePill"></div>
          <div class="nasa-controls">
            <button type="button" class="nasa-btn is-active" id="nasaAutoBtn"></button>
            <button type="button" class="nasa-btn" id="nasaNextBtn"></button>
          </div>
        </div>
        <div class="nasa-bottom">
          <div class="nasa-chips" id="nasaChips"></div>
          <div class="nasa-note" id="nasaNote"></div>
        </div>
      `;

      this.stageEl = this.host.querySelector('#nasaStage');
      this.hudTitle = this.host.querySelector('#nasaTitlePill');
      this.hudChips = this.host.querySelector('#nasaChips');
      this.hudNote = this.host.querySelector('#nasaNote');
      this.autoBtn = this.host.querySelector('#nasaAutoBtn');
      this.nextBtn = this.host.querySelector('#nasaNextBtn');

      this.autoBtn.addEventListener('click', () => {
        this.autoCycle = !this.autoCycle;
        this.syncHUD();
        this.restartCycle();
      });

      this.nextBtn.addEventListener('click', () => {
        this.nextMode();
        this.restartCycle();
      });

      this.seedStars();
      this.renderStage();
      this.syncHUD();
    }

    seedStars() {
      this.stars = Array.from({ length: 220 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.6,
        a: 0.3 + Math.random() * 0.7,
        twinkle: 0.6 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2
      }));
    }

    stopCanvasLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    startCanvasLoop() {
      this.stopCanvasLoop();
      if (!this.canvas || !this.stageEl) return;
      const ctx = this.canvas.getContext('2d');
      const resize = () => {
        const rect = this.stageEl.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        this.canvas.width = Math.floor(w * dpr);
        this.canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { w, h };
      };
      let dims = resize();
      const onResize = () => { dims = resize(); };
      window.addEventListener('resize', onResize, { once: true });

      const draw = (now = 0) => {
        if (!this.mounted || MODES[this.modeIdx] !== 'earth') return;
        const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0.016;
        this.lastTime = now;
        this.elapsed += dt;

        const { w, h } = dims;
        ctx.fillStyle = '#02050d';
        ctx.fillRect(0, 0, w, h);

        for (const s of this.stars) {
          const alpha = s.a * (0.65 + 0.35 * Math.sin(this.elapsed * s.twinkle + s.phase));
          ctx.fillStyle = `rgba(235, 245, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Sun
        const sunX = w * 0.82;
        const sunY = h * 0.18;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 3, sunX, sunY, Math.min(w, h) * 0.25);
        sunGrad.addColorStop(0, 'rgba(255, 250, 224, 1)');
        sunGrad.addColorStop(0.2, 'rgba(255, 198, 102, 0.65)');
        sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);

        // Moon
        const moonInfo = getMoonPhaseInfo(new Date());
        const mx = w * 0.62 + Math.sin(this.elapsed * 0.2) * 10;
        const my = h * 0.32;
        const mr = Math.min(w, h) * 0.095;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.clip();
        const mg = ctx.createLinearGradient(mx - mr, my - mr, mx + mr, my + mr);
        mg.addColorStop(0, '#f0f4f9');
        mg.addColorStop(0.7, '#8f99a8');
        mg.addColorStop(1, '#1c2330');
        ctx.fillStyle = mg;
        ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        ctx.fillStyle = 'rgba(3, 6, 13, 0.72)';
        ctx.beginPath();
        ctx.arc(mx + (moonInfo.frac - 0.5) * mr * 2.1, my, mr * 1.02, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Full Earth globe
        const er = Math.min(w, h) * 0.34;
        const ex = w * 0.38;
        const ey = h * 0.66;
        const atm = ctx.createRadialGradient(ex, ey, er * 0.9, ex, ey, er * 1.24);
        atm.addColorStop(0, 'rgba(72, 178, 255, 0.36)');
        atm.addColorStop(1, 'rgba(72, 178, 255, 0)');
        ctx.fillStyle = atm;
        ctx.beginPath();
        ctx.arc(ex, ey, er * 1.24, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.clip();
        const eg = ctx.createRadialGradient(ex + er * 0.45, ey - er * 0.42, er * 0.12, ex, ey, er * 1.15);
        eg.addColorStop(0, '#72c8ff');
        eg.addColorStop(0.45, '#1958a6');
        eg.addColorStop(0.84, '#081529');
        eg.addColorStop(1, '#03060f');
        ctx.fillStyle = eg;
        ctx.fillRect(ex - er, ey - er, er * 2, er * 2);

        // Rotating soft cloud bands (arcs only, no rectangles)
        ctx.strokeStyle = 'rgba(235, 246, 255, 0.22)';
        ctx.lineWidth = Math.max(2, er * 0.05);
        for (let i = 0; i < 5; i++) {
          const start = (this.elapsed * 0.12 + i * 1.2) % (Math.PI * 2);
          ctx.beginPath();
          ctx.arc(ex, ey, er * (0.35 + i * 0.13), start, start + 1.1);
          ctx.stroke();
        }
        ctx.restore();

        this.rafId = requestAnimationFrame(draw);
      };
      this.rafId = requestAnimationFrame(draw);
    }

    renderStage() {
      if (!this.stageEl) return;
      this.stopCanvasLoop();
      const mode = MODES[this.modeIdx];

      if (mode === 'live') {
        this.stageEl.innerHTML = `<iframe class="nasa-iframe" src="${NASA_LIVE_EMBEDS[0]}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="no-referrer"></iframe>`;
        this.canvas = null;
        return;
      }

      if (mode === 'epic' && this.telemetry.epicUrl) {
        this.stageEl.innerHTML = `<div class="nasa-media-wrap"><img class="nasa-media-img" src="${this.telemetry.epicUrl}" alt="NASA EPIC Earth"></div>`;
        this.canvas = null;
        return;
      }

      if (mode === 'apod' && this.telemetry.apod && this.telemetry.apod.url) {
        this.stageEl.innerHTML = `<div class="nasa-media-wrap"><img class="nasa-media-img" src="${this.telemetry.apod.url}" alt="NASA APOD"></div>`;
        this.canvas = null;
        return;
      }

      this.stageEl.innerHTML = `<canvas class="nasa-canvas" id="nasaEarthCanvas"></canvas>`;
      this.canvas = this.stageEl.querySelector('#nasaEarthCanvas');
      this.startCanvasLoop();
    }

    syncHUD() {
      const dict = this.t();
      const mode = MODES[this.modeIdx];
      const modeLabel =
        mode === 'live' ? dict.modeLive :
        mode === 'epic' ? dict.modeEpic :
        mode === 'apod' ? dict.modeApod :
        dict.modeEarth;

      if (this.hudTitle) this.hudTitle.textContent = `${dict.title} • ${modeLabel}`;
      if (this.autoBtn) {
        this.autoBtn.textContent = this.autoCycle ? dict.autoOn : dict.autoOff;
        this.autoBtn.classList.toggle('is-active', this.autoCycle);
      }
      if (this.nextBtn) this.nextBtn.textContent = `${dict.next} ↻`;

      const moon = getMoonPhaseInfo(new Date());
      const issText = this.telemetry.iss
        ? `${this.telemetry.iss.lat.toFixed(1)}°, ${this.telemetry.iss.lon.toFixed(1)}° • ${Math.round(this.telemetry.iss.alt)} km`
        : dict.loading;

      if (this.hudChips) {
        const gstText = this.telemetry.gstCount !== null ? this.telemetry.gstCount : '—';
        const neoText = this.telemetry.neoCount !== null ? this.telemetry.neoCount : '—';
        this.hudChips.innerHTML = `
          <span class="nasa-pill">🌕 ${dict.moonPhase}: ${moon.label} (${moon.illum}%)</span>
          <span class="nasa-pill">📡 ${dict.issLabel}: ${issText}</span>
          <span class="nasa-pill">☀️ ${dict.solarStorms}: ${gstText}</span>
          <span class="nasa-pill">☄️ ${dict.nearAsteroids}: ${neoText}</span>
        `;
      }

      if (this.hudNote) {
        if (mode === 'apod' && this.telemetry.apod && this.telemetry.apod.title) {
          this.hudNote.textContent = `🔭 ${this.telemetry.apod.title}`;
        } else if (mode === 'epic' && this.telemetry.epicCaption) {
          this.hudNote.textContent = `🌍 ${this.telemetry.epicCaption}`;
        } else {
          this.hudNote.textContent = dict.liveNote;
        }
      }
    }

    nextMode() {
      this.modeIdx = (this.modeIdx + 1) % MODES.length;
      this.renderStage();
      this.syncHUD();
    }

    restartCycle() {
      if (this.cycleTimer) {
        clearInterval(this.cycleTimer);
        this.cycleTimer = null;
      }
      if (this.autoCycle) {
        this.cycleTimer = setInterval(() => this.nextMode(), 22000);
      }
    }

    async fetchTelemetry() {
      // 1. ISS live position
      try {
        const r = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          if (typeof d.latitude === 'number') {
            this.telemetry.iss = { lat: d.latitude, lon: d.longitude, alt: d.altitude || 420 };
          }
        }
      } catch (_) {}

      // 2. NASA APOD
      try {
        const r = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const d = await r.json();
          if (d.media_type === 'image' && d.url) {
            this.telemetry.apod = { title: d.title || '', url: d.url };
          }
        }
      } catch (_) {}

      // 3. NASA EPIC Earth
      try {
        const r = await fetch(`https://api.nasa.gov/EPIC/api/natural/images?api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          if (Array.isArray(list) && list.length > 0) {
            const item = list[0];
            const [y, m, d] = String(item.date || '').slice(0, 10).split('-');
            if (y && m && d && item.image) {
              this.telemetry.epicUrl = `https://epic.gsfc.nasa.gov/archive/natural/${y}/${m}/${d}/png/${item.image}.png`;
              this.telemetry.epicCaption = item.caption || 'NASA EPIC Earth';
            }
          }
        }
      } catch (_) {}

      // 4. NASA DONKI Geomagnetic Storms (last 30 days)
      try {
        const end = new Date().toISOString().slice(0, 10);
        const start = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
        const r = await fetch(`https://api.nasa.gov/DONKI/GST?startDate=${start}&endDate=${end}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          this.telemetry.gstCount = Array.isArray(list) ? list.length : 0;
        }
      } catch (_) {}

      // 5. NASA NeoWs (today)
      try {
        const today = new Date().toISOString().slice(0, 10);
        const r = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const d = await r.json();
          const neo = d && d.near_earth_objects && d.near_earth_objects[today];
          this.telemetry.neoCount = Array.isArray(neo) ? neo.length : 0;
        }
      } catch (_) {}

      this.syncHUD();
    }

    mount() {
      this.mounted = true;
      this.lastTime = 0;
      this.buildUI();
      this.fetchTelemetry();
      this.pollTimer = setInterval(() => this.fetchTelemetry(), 60000);
      this.restartCycle();
    }

    unmount() {
      this.mounted = false;
      this.stopCanvasLoop();
      if (this.cycleTimer) {
        clearInterval(this.cycleTimer);
        this.cycleTimer = null;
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
      }
    }

    destroy() {
      this.unmount();
    }
  }

  const hub = new NasaLiveSpaceHub();
  window.SolarMap = {
    mount: () => hub.mount(),
    unmount: () => hub.unmount(),
    setLang: (lang) => hub.setLang(lang),
    destroy: () => hub.destroy()
  };
})();
