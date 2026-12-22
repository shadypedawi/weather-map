/* space-and-trends.js — Full-bleed Live Space View (Auto-Cycle + Telemetry) */
(() => {
  'use strict';

  const I18N = {
    ku: {
      title: 'دیمەنێ زیندی یێ بۆشاییێ',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      next: 'دیمەن',
      sceneHorizon: 'ئۆربیتا عەردی',
      sceneMoon: 'عەرد و هەیڤ',
      sceneSolar: 'کۆمەلەیا خۆرێ',
      issLabel: 'ISS',
      moonPhase: 'هەیڤ',
      liveNote: 'گوهۆڕینا ئۆتۆماتیک چالاکە • کلیک بکە بۆ گوهۆڕینا دیمەنی',
      offlineIss: 'ISS: چاوەڕێی داتایێ',
      bodies: {
        sun: { name: 'خۆر (Sun)', info: 'ناوەندا کۆمەلەیا خۆرێ ب تیشک و پلازمایێ.' },
        mercury: { name: 'عطارد (Mercury)', info: 'نێزیکترین هەسارە ل خۆرێ.' },
        venus: { name: 'زوهەرە (Venus)', info: 'هەسارەکا گەرم ب هەورێن ستوور.' },
        earth: { name: 'عەرد (Earth)', info: 'هەسارا مە ب ئاو، هەوا و ڕووناهیێن شەڤێ.' },
        moon: { name: 'هەیڤ (Moon)', info: 'پاشکۆیێ سروشتی یێ عەردی.' },
        mars: { name: 'مەریخ (Mars)', info: 'هەسارا سوور.' },
        jupiter: { name: 'موشتەری (Jupiter)', info: 'مەزنترین هەسارا کۆمەلەیا خۆرێ.' },
        saturn: { name: 'زوحەل (Saturn)', info: 'هەسارا خاوەن ئەڵقەیێن جوان.' },
        uranus: { name: 'ئۆرانۆس (Uranus)', info: 'هەسارا شین-کەسک یا سەهۆڵی.' },
        neptune: { name: 'نیپتون (Neptune)', info: 'دویرترین هەسارا سەرەکی.' }
      }
    },
    ar: {
      title: 'عرض الفضاء المباشر',
      autoOn: 'تلقائي: يعمل',
      autoOff: 'تلقائي: متوقف',
      next: 'المشهد',
      sceneHorizon: 'أفق الأرض',
      sceneMoon: 'الأرض والقمر',
      sceneSolar: 'المجموعة الشمسية',
      issLabel: 'ISS',
      moonPhase: 'القمر',
      liveNote: 'التبديل التلقائي مفعل • اضغط لتغيير المشهد',
      offlineIss: 'ISS: بانتظار البيانات',
      bodies: {
        sun: { name: 'الشمس', info: 'نجم المجموعة الشمسية.' },
        earth: { name: 'الأرض', info: 'كوكبنا.' },
        moon: { name: 'القمر', info: 'قمر الأرض الطبيعي.' }
      }
    },
    en: {
      title: 'Live Space View',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      next: 'Scene',
      sceneHorizon: 'Earth Horizon',
      sceneMoon: 'Earth & Moon',
      sceneSolar: 'Solar System',
      issLabel: 'ISS',
      moonPhase: 'Moon',
      liveNote: 'Auto-cycle active • Tap to switch scene',
      offlineIss: 'ISS: awaiting telemetry',
      bodies: {
        sun: { name: 'Sun', info: 'Center of the Solar System.' },
        earth: { name: 'Earth', info: 'Our home planet.' },
        moon: { name: 'Moon', info: 'Natural satellite of Earth.' }
      }
    }
  };

  const SCENES = ['horizon', 'moon', 'solar'];

  const SOLAR_BODIES = [
    { id: 'mercury', r: 34, size: 3.2, speed: 0.018, color: '#b7b2aa', angle: 0.6 },
    { id: 'venus',   r: 50, size: 5.2, speed: 0.012, color: '#e6c27a', angle: 1.9 },
    { id: 'earth',   r: 70, size: 5.8, speed: 0.0085, color: '#4da3ff', angle: 3.1 },
    { id: 'mars',    r: 90, size: 4.3, speed: 0.0062, color: '#e06d4f', angle: 4.4 },
    { id: 'jupiter', r: 120, size: 10.5, speed: 0.0036, color: '#d8b08c', angle: 5.3 },
    { id: 'saturn',  r: 150, size: 8.6, speed: 0.0024, color: '#ebd08c', angle: 0.9, rings: true },
    { id: 'uranus',  r: 176, size: 6.4, speed: 0.0016, color: '#7ce0e8', angle: 2.5 },
    { id: 'neptune', r: 200, size: 6.2, speed: 0.0011, color: '#4a78ff', angle: 3.9 }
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

  class LiveSpaceView {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.rafId = null;
      this.cycleTimer = null;
      this.issTimer = null;
      this.autoCycle = true;
      this.sceneIdx = 0;
      this.lastTime = 0;
      this.elapsed = 0;
      this.stars = [];
      this.issTelemetry = null;
      this.selectedBody = null;

      this.host = null;
      this.canvas = null;
      this.ctx = null;
      this.hudTitle = null;
      this.hudTelemetry = null;
      this.hudNote = null;
      this.autoBtn = null;
      this.sceneBtn = null;
      this.infoBar = null;
    }

    t() {
      return I18N[this.lang] || I18N.ku;
    }

    ensureStyles() {
      if (document.getElementById('live-space-style')) return;
      const style = document.createElement('style');
      style.id = 'live-space-style';
      style.textContent = `
        #tab-space .space-fullbleed {
          position: relative;
          width: 100%;
          min-height: calc(100dvh - 130px);
          height: calc(100dvh - 130px);
          background: #03050a;
          overflow: hidden;
          border-radius: 0;
        }
        #tab-space .space-canvas {
          display: block;
          width: 100%;
          height: 100%;
          touch-action: manipulation;
        }
        #tab-space .space-topbar {
          position: absolute;
          top: 10px;
          inset-inline: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          z-index: 4;
          pointer-events: none;
        }
        #tab-space .space-pill {
          pointer-events: auto;
          background: rgba(8, 13, 24, 0.62);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #eef4ff;
          border-radius: 999px;
          padding: 6px 12px;
          font-size: 12px;
          line-height: 1.2;
          white-space: nowrap;
        }
        #tab-space .space-controls {
          display: flex;
          align-items: center;
          gap: 6px;
          pointer-events: auto;
        }
        #tab-space .space-btn {
          background: rgba(12, 20, 38, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(130, 185, 255, 0.28);
          color: #f3f7ff;
          border-radius: 999px;
          padding: 6px 11px;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }
        #tab-space .space-btn.is-active {
          border-color: rgba(96, 196, 255, 0.85);
          box-shadow: 0 0 12px rgba(72, 165, 255, 0.28);
        }
        #tab-space .space-bottom {
          position: absolute;
          bottom: 10px;
          inset-inline: 10px;
          z-index: 4;
          display: flex;
          flex-direction: column;
          gap: 6px;
          pointer-events: none;
        }
        #tab-space .space-telemetry {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        #tab-space .space-note {
          background: rgba(6, 10, 18, 0.58);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(226, 236, 252, 0.9);
          border-radius: 12px;
          padding: 7px 11px;
          font-size: 12px;
          pointer-events: auto;
        }
      `;
      document.head.appendChild(style);
    }

    findHost() {
      const tab = document.getElementById('tab-space');
      if (!tab) return null;
      let host = tab.querySelector('.space-fullbleed');
      if (!host) {
        tab.innerHTML = '';
        host = document.createElement('div');
        host.className = 'space-fullbleed';
        tab.appendChild(host);
      }
      return host;
    }

    buildUI() {
      this.ensureStyles();
      this.host = this.findHost();
      if (!this.host) return;

      this.host.innerHTML = `
        <canvas class="space-canvas" id="liveSpaceCanvas"></canvas>
        <div class="space-topbar">
          <div class="space-pill" id="spaceTitlePill"></div>
          <div class="space-controls">
            <button type="button" class="space-btn is-active" id="spaceAutoBtn"></button>
            <button type="button" class="space-btn" id="spaceSceneBtn"></button>
          </div>
        </div>
        <div class="space-bottom">
          <div class="space-telemetry" id="spaceTelemetry"></div>
          <div class="space-note" id="spaceNote"></div>
        </div>
      `;

      this.canvas = this.host.querySelector('#liveSpaceCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.hudTitle = this.host.querySelector('#spaceTitlePill');
      this.hudTelemetry = this.host.querySelector('#spaceTelemetry');
      this.hudNote = this.host.querySelector('#spaceNote');
      this.autoBtn = this.host.querySelector('#spaceAutoBtn');
      this.sceneBtn = this.host.querySelector('#spaceSceneBtn');

      this.autoBtn.addEventListener('click', () => {
        this.autoCycle = !this.autoCycle;
        this.syncLabels();
        this.restartAutoCycle();
      });

      this.sceneBtn.addEventListener('click', () => {
        this.nextScene();
        this.restartAutoCycle();
      });

      this.canvas.addEventListener('click', () => {
        if (!this.autoCycle) {
          this.nextScene();
        } else {
          this.selectedBody = this.selectedBody === 'earth' ? 'moon' : 'earth';
          this.syncLabels();
        }
      });

      this.resize();
      this.seedStars();
      this.syncLabels();
    }

    seedStars() {
      this.stars = Array.from({ length: 240 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.5 + Math.random() * 1.6,
        a: 0.25 + Math.random() * 0.75,
        twinkle: 0.5 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2
      }));
    }

    resize() {
      if (!this.canvas || !this.host) return;
      const rect = this.host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.viewW = w;
      this.viewH = h;
    }

    syncLabels() {
      const dict = this.t();
      const sceneKey = SCENES[this.sceneIdx];
      const sceneName =
        sceneKey === 'horizon' ? dict.sceneHorizon :
        sceneKey === 'moon' ? dict.sceneMoon :
        dict.sceneSolar;

      if (this.hudTitle) this.hudTitle.textContent = `🛰️ ${dict.title} • ${sceneName}`;
      if (this.autoBtn) {
        this.autoBtn.textContent = this.autoCycle ? dict.autoOn : dict.autoOff;
        this.autoBtn.classList.toggle('is-active', this.autoCycle);
      }
      if (this.sceneBtn) this.sceneBtn.textContent = `${dict.next} ↻`;

      const moon = getMoonPhaseInfo(new Date());
      const issText = this.issTelemetry
        ? `${dict.issLabel}: ${this.issTelemetry.lat.toFixed(1)}°, ${this.issTelemetry.lon.toFixed(1)}° (${Math.round(this.issTelemetry.alt)} km)`
        : dict.offlineIss;

      if (this.hudTelemetry) {
        this.hudTelemetry.innerHTML = `
          <span class="space-pill">🌕 ${dict.moonPhase}: ${moon.label} (${moon.illum}%)</span>
          <span class="space-pill">📡 ${issText}</span>
        `;
      }

      if (this.hudNote) {
        if (this.selectedBody && dict.bodies[this.selectedBody]) {
          const b = dict.bodies[this.selectedBody];
          this.hudNote.textContent = `${b.name} — ${b.info}`;
        } else {
          this.hudNote.textContent = dict.liveNote;
        }
      }
    }

    nextScene() {
      this.sceneIdx = (this.sceneIdx + 1) % SCENES.length;
      this.selectedBody = null;
      this.syncLabels();
    }

    restartAutoCycle() {
      if (this.cycleTimer) {
        clearInterval(this.cycleTimer);
        this.cycleTimer = null;
      }
      if (this.autoCycle) {
        this.cycleTimer = setInterval(() => this.nextScene(), 14000);
      }
    }

    async fetchIss() {
      try {
        const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.latitude === 'number' && typeof data.longitude === 'number') {
          this.issTelemetry = {
            lat: data.latitude,
            lon: data.longitude,
            alt: data.altitude || 420
          };
          this.syncLabels();
        }
      } catch (_) {
        // Keep silent fallback when offline
      }
    }

    drawStars(ctx, w, h, t) {
      for (const s of this.stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(t * s.twinkle + s.phase);
        ctx.fillStyle = `rgba(235, 244, 255, ${(s.a * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawHorizonScene(ctx, w, h, t) {
      // Deep space + Milky Way band
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#02040a');
      bg.addColorStop(0.55, '#070e1d');
      bg.addColorStop(1, '#0b1930');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      this.drawStars(ctx, w, h * 0.72, t);

      // Sun flare on horizon
      const sunX = w * (0.76 + 0.04 * Math.sin(t * 0.12));
      const sunY = h * 0.56;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, Math.min(w, h) * 0.42);
      sunGlow.addColorStop(0, 'rgba(255, 248, 220, 1)');
      sunGlow.addColorStop(0.14, 'rgba(255, 198, 118, 0.72)');
      sunGlow.addColorStop(0.45, 'rgba(72, 165, 255, 0.18)');
      sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, w, h);

      // Earth curve
      const radius = Math.max(w, h) * 1.15;
      const cx = w * 0.5;
      const cy = h * 0.62 + radius;

      // Atmosphere rim (no ctx.filter blur to avoid Safari/iOS banding)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 12, Math.PI * 1.12, Math.PI * 1.88);
      ctx.strokeStyle = 'rgba(110, 198, 255, 0.38)';
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.restore();

      // Earth body
      const earthGrad = ctx.createLinearGradient(0, h * 0.58, 0, h);
      earthGrad.addColorStop(0, '#46a6ff');
      earthGrad.addColorStop(0.18, '#174885');
      earthGrad.addColorStop(0.55, '#09172b');
      earthGrad.addColorStop(1, '#040812');

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = earthGrad;
      ctx.fill();

      // Moving soft cloud wisps (no rectangular banding)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2);
      ctx.clip();
      for (let i = 0; i < 10; i++) {
        const span = w + 260;
        const offset = ((t * 10 + i * 97) % span) - 130;
        const y = h * 0.64 + (i % 4) * 22 + Math.sin(t * 0.35 + i) * 5;
        const rx = 85 + (i % 3) * 32;
        const ry = 14 + (i % 2) * 8;
        const cg = ctx.createRadialGradient(offset, y, 2, offset, y, rx);
        cg.addColorStop(0, 'rgba(235, 244, 255, 0.14)');
        cg.addColorStop(0.6, 'rgba(180, 215, 255, 0.05)');
        cg.addColorStop(1, 'rgba(180, 215, 255, 0)');
        ctx.save();
        ctx.translate(offset, y);
        ctx.scale(1, ry / rx);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    drawMoonScene(ctx, w, h, t) {
      ctx.fillStyle = '#03050b';
      ctx.fillRect(0, 0, w, h);
      this.drawStars(ctx, w, h, t);

      const moonInfo = getMoonPhaseInfo(new Date());

      // Distant sun glow
      const sx = w * 0.82;
      const sy = h * 0.16;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 120);
      sg.addColorStop(0, 'rgba(255, 250, 232, 0.95)');
      sg.addColorStop(0.25, 'rgba(255, 215, 150, 0.35)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);

      // Moon
      const mx = w * 0.56 + Math.sin(t * 0.25) * 14;
      const my = h * 0.32 + Math.cos(t * 0.2) * 8;
      const mr = Math.min(w, h) * 0.13;

      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.clip();
      const mg = ctx.createLinearGradient(mx - mr, my - mr, mx + mr, my + mr);
      mg.addColorStop(0, '#eef2f7');
      mg.addColorStop(0.65, '#8c96a6');
      mg.addColorStop(1, '#1d2430');
      ctx.fillStyle = mg;
      ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);

      // Phase shadow
      const shadowShift = (moonInfo.frac - 0.5) * mr * 2.2;
      ctx.fillStyle = 'rgba(4, 7, 14, 0.72)';
      ctx.beginPath();
      ctx.arc(mx + shadowShift, my, mr * 1.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Foreground Earth globe
      const er = Math.min(w, h) * 0.62;
      const ex = w * 0.25;
      const ey = h * 0.94;

      const glow = ctx.createRadialGradient(ex, ey, er * 0.85, ex, ey, er * 1.18);
      glow.addColorStop(0, 'rgba(72, 175, 255, 0.35)');
      glow.addColorStop(1, 'rgba(72, 175, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ex, ey, er * 1.18, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.clip();
      const eg = ctx.createRadialGradient(ex + er * 0.35, ey - er * 0.45, er * 0.1, ex, ey, er * 1.15);
      eg.addColorStop(0, '#6bc2ff');
      eg.addColorStop(0.45, '#19549c');
      eg.addColorStop(0.82, '#09182e');
      eg.addColorStop(1, '#040812');
      ctx.fillStyle = eg;
      ctx.fillRect(ex - er, ey - er, er * 2, er * 2);

      // Night city lights
      for (let i = 0; i < 42; i++) {
        const ang = (i * 1.37 + t * 0.04) % (Math.PI * 2);
        const dist = (0.25 + (i % 7) * 0.1) * er;
        const lx = ex + Math.cos(ang) * dist;
        const ly = ey + Math.sin(ang) * dist;
        ctx.fillStyle = 'rgba(255, 206, 110, 0.55)';
        ctx.fillRect(lx, ly, 2, 2);
      }
      ctx.restore();
    }

    drawSolarScene(ctx, w, h, t) {
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, w, h);
      this.drawStars(ctx, w, h, t);

      const cx = w * 0.5;
      const cy = h * 0.48;
      const scale = Math.min(w, h) / 460;

      // Sun
      const sunR = 24 * scale;
      const sunGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, sunR * 3.2);
      sunGrad.addColorStop(0, '#fff7d6');
      sunGrad.addColorStop(0.35, '#ffb338');
      sunGrad.addColorStop(0.7, 'rgba(255, 115, 20, 0.25)');
      sunGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, sunR * 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
      ctx.fill();

      // Planets
      for (const p of SOLAR_BODIES) {
        const r = p.r * scale;
        const ang = p.angle + t * p.speed * 18;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r * 0.72;

        ctx.strokeStyle = 'rgba(200, 222, 255, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (p.rings) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(-0.35);
          ctx.strokeStyle = 'rgba(240, 214, 156, 0.72)';
          ctx.lineWidth = Math.max(1.5, 2.2 * scale);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * scale * 1.9, p.size * scale * 0.55, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(2.2, p.size * scale * 0.75), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    loop(now = 0) {
      if (!this.mounted) return;
      const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0.016;
      this.lastTime = now;
      this.elapsed += dt;

      if (this.ctx && this.viewW && this.viewH) {
        const scene = SCENES[this.sceneIdx];
        if (scene === 'horizon') this.drawHorizonScene(this.ctx, this.viewW, this.viewH, this.elapsed);
        else if (scene === 'moon') this.drawMoonScene(this.ctx, this.viewW, this.viewH, this.elapsed);
        else this.drawSolarScene(this.ctx, this.viewW, this.viewH, this.elapsed);
      }

      this.rafId = requestAnimationFrame((ts) => this.loop(ts));
    }

    mount() {
      this.buildUI();
      this.mounted = true;
      this.lastTime = 0;

      this._onResize = () => this.resize();
      window.addEventListener('resize', this._onResize);

      this.fetchIss();
      this.issTimer = setInterval(() => this.fetchIss(), 15000);
      this.restartAutoCycle();
      this.loop(performance.now());
    }

    unmount() {
      this.mounted = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this.cycleTimer) clearInterval(this.cycleTimer);
      if (this.issTimer) clearInterval(this.issTimer);
      this.rafId = null;
      this.cycleTimer = null;
      this.issTimer = null;
      if (this._onResize) {
        window.removeEventListener('resize', this._onResize);
        this._onResize = null;
      }
    }

    setLang(lang) {
      if (I18N[lang]) {
        this.lang = lang;
        this.syncLabels();
      }
    }

    destroy() {
      this.unmount();
    }
  }

  const instance = new LiveSpaceView();
  window.SolarMap = {
    mount: () => instance.mount(),
    unmount: () => instance.unmount(),
    setLang: (lang) => instance.setLang(lang),
    destroy: () => instance.destroy()
  };
})();
