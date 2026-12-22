/* space-and-trends.js — Complete Live NASA & Space Hub (No Error 153, Full Telemetry, Clean Cinema Canvas & HUD) */
(() => {
  'use strict';

  const NASA_API_KEY = 'DEMO_KEY';

  const I18N = {
    ku: {
      title: 'NASA Live • بۆشایی',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      alertOn: 'Alert: ON',
      alertOff: 'Alert: OFF',
      next: 'دیمەن',
      modeSky: 'ئاسمان و عەرد',
      modeEpic: 'عەرد (EPIC)',
      modeSun: 'خۆر (SDO)',
      modeApod: 'وێنەیێ ڕۆژێ',
      modeSolar: 'کۆمەلەیا خۆرێ',
      modeEarth: 'عەرد و هەیڤ',
      issLabel: 'ISS',
      crewLabel: 'د بۆشاییێ دا',
      crewIss: 'ISS',
      crewOther: 'وێستگەهێن دی',
      moonPhase: 'هەیڤ',
      moonDist: 'دوورییا هەیڤێ',
      kpLabel: 'شەفەق (Kp)',
      auroraProb: 'ئەگەرێ شەفەقێ',
      windLabel: 'بایێ خۆرێ',
      xrayLabel: 'X-Ray',
      protonLabel: 'Proton',
      solarStorms: 'زریان (GST)',
      flares: 'گڕکان (FLR)',
      cme: 'پلازما (CME)',
      alerts: 'ئاگەهداری',
      nearAsteroids: 'بەردێن نێزیک',
      hazardous: 'مەترسیدار',
      marsLabel: 'مەریخ',
      countdown: 'هژمارتن',
      sunRiseSet: 'خۆر (دهۆک)',
      moonRiseSet: 'هەیڤ (دهۆک)',
      twilight: 'تاریکبوون',
      earthVel: 'خێرایییا عەردی',
      constellations: 'کۆمەلەیا ستێران',
      leoLabel: 'LEO',
      missionsLabel: 'ئەرکێن NASA',
      l2Label: 'L2 (JWST)',
      wxScoreLabel: 'ئاستێ بۆشاییێ',
      scoreQuiet: 'ئارام',
      scoreUnsettled: 'جێگیر نینە',
      scoreStorm: 'زریان',
      loading: 'بارکرنا داتایێن NASA...',
      liveNote: 'زیندی و ئۆتۆماتیک • داتایێن NASA و NOAA و ئاسمان و عەرد و هەیڤ و خۆر',
      epicNote: 'وێنەیێ ڕاستەقینەیێ عەردی ژ NASA EPIC',
      apodNote: 'وێنە و هەواڵێ گەردوونی یێ NASA APOD',
      sunNote: 'دیمەنێ خۆرێ ژ NASA SDO',
      solarNote: 'هەلکەفتنا هەساران د ئەڤرۆ دا',
      meteorPrefix: 'شهابباران',
      stormAlert: 'ئاگەهداری: چالاکییا موگناتیسی یا بۆشاییێ بلندە'
    },
    ar: {
      title: 'NASA Live • الفضاء',
      autoOn: 'تلقائي: يعمل',
      autoOff: 'تلقائي: متوقف',
      alertOn: 'تنبيه: يعمل',
      alertOff: 'تنبيه: متوقف',
      next: 'المشهد',
      modeSky: 'السماء والأرض',
      modeEpic: 'الأرض (EPIC)',
      modeSun: 'الشمس (SDO)',
      modeApod: 'صورة اليوم',
      modeSolar: 'المجموعة الشمسية',
      modeEarth: 'الأرض والقمر',
      issLabel: 'ISS',
      crewLabel: 'في الفضاء',
      crewIss: 'ISS',
      crewOther: 'محطات أخرى',
      moonPhase: 'القمر',
      moonDist: 'بعد القمر',
      kpLabel: 'الشفق (Kp)',
      auroraProb: 'احتمال الشفق',
      windLabel: 'رياح شمسية',
      xrayLabel: 'X-Ray',
      protonLabel: 'Proton',
      solarStorms: 'عواصف (GST)',
      flares: 'توهجات (FLR)',
      cme: 'انبعاث (CME)',
      alerts: 'تنبيهات',
      nearAsteroids: 'الكويكبات',
      hazardous: 'خطرة',
      marsLabel: 'المريخ',
      countdown: 'العد التنازلي',
      sunRiseSet: 'الشمس (دهوك)',
      moonRiseSet: 'القمر (دهوك)',
      twilight: 'الشفق',
      earthVel: 'سرعة الأرض',
      constellations: 'الأبراج',
      leoLabel: 'LEO',
      missionsLabel: 'مهام NASA',
      l2Label: 'L2 (JWST)',
      wxScoreLabel: 'مؤشر الفضاء',
      scoreQuiet: 'هادئ',
      scoreUnsettled: 'متقلب',
      scoreStorm: 'عاصفة',
      loading: 'جاري تحميل بيانات NASA...',
      liveNote: 'مباشر وتلقائي • بيانات NASA و NOAA والسماء والأرض والقمر والشمس',
      epicNote: 'صورة حقيقية للأرض من NASA EPIC',
      apodNote: 'صورة اليوم الفلكية من NASA APOD',
      sunNote: 'صورة الشمس من NASA SDO',
      solarNote: 'مواقع الكواكب اليوم',
      meteorPrefix: 'زخة شهب',
      stormAlert: 'تنبيه: نشاط مغناطيسي فضائي مرتفع'
    },
    en: {
      title: 'NASA Live • Space',
      autoOn: 'Auto: ON',
      autoOff: 'Auto: OFF',
      alertOn: 'Alert: ON',
      alertOff: 'Alert: OFF',
      next: 'Scene',
      modeSky: 'Sky & Earth',
      modeEpic: 'Earth (EPIC)',
      modeSun: 'Sun (SDO)',
      modeApod: 'APOD',
      modeSolar: 'Solar System',
      modeEarth: 'Earth & Moon',
      issLabel: 'ISS',
      crewLabel: 'In Space',
      crewIss: 'ISS',
      crewOther: 'Other',
      moonPhase: 'Moon',
      moonDist: 'Moon Dist',
      kpLabel: 'Aurora Kp',
      auroraProb: 'Aurora %',
      windLabel: 'Solar Wind',
      xrayLabel: 'X-Ray',
      protonLabel: 'Proton',
      solarStorms: 'GST',
      flares: 'Flares',
      cme: 'CME',
      alerts: 'Alerts',
      nearAsteroids: 'NEOs',
      hazardous: 'PHA',
      marsLabel: 'Mars',
      countdown: 'Countdown',
      sunRiseSet: 'Sun (Duhok)',
      moonRiseSet: 'Moon (Duhok)',
      twilight: 'Twilight',
      earthVel: 'Earth Vel',
      constellations: 'Constellations',
      leoLabel: 'LEO',
      missionsLabel: 'NASA Missions',
      l2Label: 'L2 (JWST)',
      wxScoreLabel: 'Space Score',
      scoreQuiet: 'Quiet',
      scoreUnsettled: 'Unsettled',
      scoreStorm: 'Storm',
      loading: 'Loading NASA telemetry...',
      liveNote: 'Live & auto • NASA & NOAA telemetry, stars, Earth, Moon & Sun',
      epicNote: 'Real Earth imagery from NASA EPIC',
      apodNote: 'Daily astronomy image from NASA APOD',
      sunNote: 'Solar imagery from NASA SDO',
      solarNote: 'Planetary positions today',
      meteorPrefix: 'Meteor Shower',
      stormAlert: 'Alert: Elevated geomagnetic space weather'
    }
  };

  const MODES = ['sky', 'epic', 'sun', 'apod', 'solar', 'earth'];

  const SDO_WAVELENGTHS = [
    { code: '0193', label: 'AIA 193Å' },
    { code: '0171', label: 'AIA 171Å' },
    { code: 'HMII', label: 'HMI Mag' }
  ];

  const PLANETS = [
    { id: 'mercury', au: 0.39, speed: 4.15, size: 3.3, color: '#b7b2aa', phase: 0.7 },
    { id: 'venus',   au: 0.72, speed: 1.62, size: 5.2, color: '#e6c27a', phase: 2.1 },
    { id: 'earth',   au: 1.00, speed: 1.00, size: 5.8, color: '#4da3ff', phase: 3.3 },
    { id: 'mars',    au: 1.52, speed: 0.53, size: 4.4, color: '#e06d4f', phase: 4.6 },
    { id: 'jupiter', au: 5.20, speed: 0.084, size: 10.2, color: '#d8b08c', phase: 5.5 },
    { id: 'saturn',  au: 9.58, speed: 0.034, size: 8.5, color: '#ebd08c', phase: 1.1, rings: true }
  ];

  function getMoonPhaseInfo(date = new Date()) {
    const synodic = 29.53058867;
    const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (date.getTime() - refNewMoon) / 86400000;
    const phase = ((days % synodic) + synodic) % synodic;
    const frac = phase / synodic;
    const illum = Math.round((0.5 * (1 - Math.cos(2 * Math.PI * frac))) * 100);
    const distanceKm = Math.round(384400 - 20500 * Math.cos(2 * Math.PI * frac));

    const daysToFull = frac <= 0.5 ? (0.5 - frac) * synodic : (1.5 - frac) * synodic;
    const hoursToFull = Math.max(1, Math.round(daysToFull * 24));

    let label = 'هەیڤا نوو';
    if (frac < 0.06 || frac > 0.94) label = 'هەیڤا نوو';
    else if (frac < 0.22) label = 'هیلالا گەش';
    else if (frac < 0.28) label = 'چارێکا ئێکێ';
    else if (frac < 0.47) label = 'هەیڤا گەشبووی';
    else if (frac < 0.53) label = 'هەیڤا تەمام';
    else if (frac < 0.72) label = 'هەیڤا کێمبووی';
    else if (frac < 0.78) label = 'چارێکا دووماهیێ';
    else label = 'هیلالا کێمبووی';

    return { frac, illum, label, distanceKm, hoursToFull };
  }

  function getSeasonalMeteorShower(date = new Date()) {
    const m = date.getUTCMonth() + 1;
    const d = date.getUTCDate();
    if (m === 12 && d >= 7 && d <= 20) return 'Geminids';
    if (m === 12 && d >= 21) return 'Ursids';
    if (m === 1 && d <= 6) return 'Quadrantids';
    if (m === 4 && d >= 16 && d <= 25) return 'Lyrids';
    if (m === 5 && d >= 1 && d <= 10) return 'Eta Aquariids';
    if (m === 8 && d >= 7 && d <= 18) return 'Perseids';
    if (m === 10 && d >= 18 && d <= 25) return 'Orionids';
    if (m === 11 && d >= 14 && d <= 21) return 'Leonids';
    return 'Deep Space Meteors';
  }

  function getSeasonalConstellations(date = new Date()) {
    const m = date.getUTCMonth() + 1;
    if (m === 12 || m <= 2) return 'Orion, Taurus, Sirius';
    if (m >= 3 && m <= 5) return 'Leo, Virgo, Ursa Major';
    if (m >= 6 && m <= 8) return 'Cygnus, Lyra, Scorpius';
    return 'Pegasus, Andromeda, Cassiopeia';
  }

  function estimateRegion(lat, lon) {
    if (lat > 66) return 'Arctic';
    if (lat < -60) return 'Southern Ocean';
    if (lon > -170 && lon < -30 && lat > 12) return 'North America';
    if (lon > -85 && lon < -35 && lat <= 12) return 'South America';
    if (lon >= -15 && lon <= 45 && lat >= 35 && lat <= 72) return 'Europe';
    if (lon >= -20 && lon <= 52 && lat < 35 && lat >= -35) return 'Africa';
    if (lon > 45 && lon <= 150 && lat >= 5) return 'Asia';
    if (lon >= 110 && lon <= 180 && lat < 0) return 'Oceania';
    if (lon > -70 && lon < 20 && lat < 35 && lat > -55) return 'Atlantic';
    return 'Pacific';
  }

  function classifyXrayFlux(flux) {
    if (typeof flux !== 'number' || flux <= 0) return '—';
    if (flux >= 1e-4) return `X${(flux / 1e-4).toFixed(1)}`;
    if (flux >= 1e-5) return `M${(flux / 1e-5).toFixed(1)}`;
    if (flux >= 1e-6) return `C${(flux / 1e-6).toFixed(1)}`;
    if (flux >= 1e-7) return `B${(flux / 1e-7).toFixed(1)}`;
    return `A${(flux / 1e-8).toFixed(1)}`;
  }

  function computeAuroraProbability(kp) {
    if (typeof kp !== 'number' || Number.isNaN(kp)) return null;
    return Math.max(2, Math.min(99, Math.round((kp / 9) * 100)));
  }

  function computeLocalSunMoonTimes(lat = 36.86, lon = 42.99, date = new Date()) {
    const rad = Math.PI / 180;
    const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 0);
    const dayOfYear = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - startOfYear) / 86400000);
    const decl = 23.44 * rad * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81));
    const latR = lat * rad;
    const cosH = Math.max(-1, Math.min(1, -Math.tan(latR) * Math.tan(decl)));
    const hourAngleDeg = Math.acos(cosH) / rad;
    const eqTimeMin = 4 * (lon - 45);
    const solarNoonMin = 12 * 60 + 180 - eqTimeMin;
    const halfSpanMin = (hourAngleDeg / 15) * 60;

    const fmt = (mins) => {
      const m = ((Math.round(mins) % 1440) + 1440) % 1440;
      const hh = String(Math.floor(m / 60)).padStart(2, '0');
      const mm = String(m % 60).padStart(2, '0');
      return `${hh}:${mm}`;
    };

    const sunrise = fmt(solarNoonMin - halfSpanMin);
    const sunset = fmt(solarNoonMin + halfSpanMin);
    const twilightEnd = fmt(solarNoonMin + halfSpanMin + 48);
    const moonInfo = getMoonPhaseInfo(date);
    const moonRise = fmt(solarNoonMin + moonInfo.frac * 1440 - 360);
    const moonSet = fmt(solarNoonMin + moonInfo.frac * 1440 + 360);

    return { sunrise, sunset, twilightEnd, moonRise, moonSet };
  }

  class NasaLiveSpaceHub {
    constructor() {
      this.lang = 'ku';
      this.mounted = false;
      this.autoCycle = true;
      this.alertsEnabled = true;
      this.modeIdx = 0;
      this.sdoIdx = 0;
      this.cycleTimer = null;
      this.pollTimer = null;
      this.rafId = null;
      this.lastTime = 0;
      this.elapsed = 0;
      this.stars = [];
      this.nebulaBlobs = [];
      this.meteors = [];

      this.host = null;
      this.stageEl = null;
      this.alertEl = null;
      this.hudTitle = null;
      this.hudChips = null;
      this.hudNote = null;
      this.autoBtn = null;
      this.alertBtn = null;
      this.nextBtn = null;
      this.canvas = null;

      this.telemetry = {
        iss: null,
        crewTotal: null,
        crewIss: null,
        crewOther: null,
        kpIndex: null,
        windSpeed: null,
        xrayClass: '—',
        protonFlux: null,
        apod: null,
        epicUrl: null,
        epicCaption: '',
        gstCount: null,
        flrCount: null,
        cmeCount: null,
        alertsCount: null,
        neoCount: null,
        phaCount: null,
        phaSummary: '',
        neoDetails: [],
        marsSummary: '—',
        earthOrbitalVel: 29.78,
        leoStatus: 'Active (~38k+ tracked)',
        missionsActive: 'JWST • Perseverance',
        l2DistanceKm: 1500000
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
        #tab-space .nasa-media-wrap {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 92px 12px 210px;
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
          gap: 6px;
          flex-wrap: wrap;
          pointer-events: none;
        }
        #tab-space .nasa-alert {
          position: absolute;
          top: 48px;
          inset-inline: 10px;
          z-index: 5;
          display: none;
          background: rgba(155, 38, 28, 0.9);
          border: 1px solid rgba(255, 175, 160, 0.55);
          color: #fff6f4;
          border-radius: 10px;
          padding: 6px 10px;
          font-size: 11.5px;
        }
        #tab-space .nasa-alert.is-visible {
          display: block;
        }
        #tab-space .nasa-pill {
          pointer-events: auto;
          background: rgba(7, 12, 24, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #eef5ff;
          border-radius: 999px;
          padding: 5px 10px;
          font-size: 11px;
          line-height: 1.3;
          white-space: nowrap;
        }
        #tab-space .nasa-controls {
          display: flex;
          gap: 5px;
          pointer-events: auto;
        }
        #tab-space .nasa-btn {
          background: rgba(12, 22, 42, 0.88);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(125, 185, 255, 0.35);
          color: #f4f8ff;
          border-radius: 999px;
          padding: 5px 10px;
          font-size: 11.5px;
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
          max-height: 110px;
          overflow-y: auto;
          padding-bottom: 2px;
        }
        #tab-space .nasa-note {
          pointer-events: auto;
          background: rgba(6, 10, 18, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #dce8fb;
          border-radius: 12px;
          padding: 8px 12px;
          font-size: 12px;
          line-height: 1.5;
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
          <div class="nasa-pill" id="nasaTitlePill" dir="auto"></div>
          <div class="nasa-controls">
            <button type="button" class="nasa-btn is-active" id="nasaAutoBtn"></button>
            <button type="button" class="nasa-btn is-active" id="nasaAlertBtn"></button>
            <button type="button" class="nasa-btn" id="nasaNextBtn"></button>
          </div>
        </div>
        <div class="nasa-alert" id="nasaAlert" dir="auto"></div>
        <div class="nasa-bottom">
          <div class="nasa-chips" id="nasaChips" dir="auto"></div>
          <div class="nasa-note" id="nasaNote" dir="auto"></div>
        </div>
      `;

      this.stageEl = this.host.querySelector('#nasaStage');
      this.alertEl = this.host.querySelector('#nasaAlert');
      this.hudTitle = this.host.querySelector('#nasaTitlePill');
      this.hudChips = this.host.querySelector('#nasaChips');
      this.hudNote = this.host.querySelector('#nasaNote');
      this.autoBtn = this.host.querySelector('#nasaAutoBtn');
      this.alertBtn = this.host.querySelector('#nasaAlertBtn');
      this.nextBtn = this.host.querySelector('#nasaNextBtn');

      this.autoBtn.addEventListener('click', () => {
        this.autoCycle = !this.autoCycle;
        this.syncHUD();
        this.restartCycle();
      });

      this.alertBtn.addEventListener('click', () => {
        this.alertsEnabled = !this.alertsEnabled;
        this.syncHUD();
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
      this.stars = Array.from({ length: 280 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.5 + Math.random() * 1.8,
        a: 0.25 + Math.random() * 0.75,
        twinkle: 0.6 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2
      }));
      this.nebulaBlobs = Array.from({ length: 7 }, (_, i) => ({
        fx: 0.15 + (i * 0.12) % 0.75,
        fy: 0.18 + ((i * 0.17) % 0.55),
        fr: 0.18 + (i % 3) * 0.08,
        color: i % 2 === 0 ? 'rgba(62, 118, 210, 0.08)' : 'rgba(130, 86, 185, 0.06)'
      }));
      this.meteors = [];
    }

    stopCanvasLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    spawnMeteor(w, h) {
      this.meteors.push({
        x: Math.random() * w * 0.85,
        y: Math.random() * h * 0.35,
        vx: 220 + Math.random() * 180,
        vy: 110 + Math.random() * 110,
        life: 1.0
      });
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
        const mode = MODES[this.modeIdx];
        if (!this.mounted || (mode !== 'sky' && mode !== 'earth' && mode !== 'solar')) return;

        const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0.016;
        this.lastTime = now;
        this.elapsed += dt;

        const { w, h } = dims;
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#02040a');
        bg.addColorStop(0.55, '#071022');
        bg.addColorStop(1, '#040914');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Soft nebula clouds (no rectangular strips)
        const baseR = Math.max(w, h);
        for (const b of this.nebulaBlobs) {
          const bx = (b.fx + Math.sin(this.elapsed * 0.05 + b.fx * 6) * 0.04) * w;
          const by = (b.fy + Math.cos(this.elapsed * 0.04 + b.fy * 5) * 0.03) * h;
          const rad = b.fr * baseR;
          const ng = ctx.createRadialGradient(bx, by, 4, bx, by, rad);
          ng.addColorStop(0, b.color);
          ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(bx, by, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const s of this.stars) {
          const alpha = s.a * (0.6 + 0.4 * Math.sin(this.elapsed * s.twinkle + s.phase));
          ctx.fillStyle = `rgba(238, 246, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (mode === 'solar') {
          const cx = w * 0.5;
          const cy = h * 0.46;
          const scale = Math.min(w, h) / 480;
          const sunR = 22 * scale;
          const sg = ctx.createRadialGradient(cx, cy, 2, cx, cy, sunR * 3.2);
          sg.addColorStop(0, '#fff7d6');
          sg.addColorStop(0.35, '#ffb338');
          sg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(cx, cy, sunR * 3.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffd166';
          ctx.beginPath();
          ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
          ctx.fill();

          const dayFrac = (Date.now() / 86400000) % 36525;
          PLANETS.forEach((p, idx) => {
            const r = (36 + idx * 28) * scale;
            const ang = p.phase + dayFrac * p.speed * 0.04 + this.elapsed * p.speed * 0.14;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r * 0.72;

            ctx.strokeStyle = 'rgba(200, 222, 255, 0.15)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(cx, cy, r, r * 0.72, 0, 0, Math.PI * 2);
            ctx.stroke();

            if (p.rings) {
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(-0.35);
              ctx.strokeStyle = 'rgba(240, 214, 156, 0.75)';
              ctx.lineWidth = Math.max(1.5, 2.2 * scale);
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size * scale * 1.9, p.size * scale * 0.55, 0, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, Math.max(2.4, p.size * scale * 0.75), 0, Math.PI * 2);
            ctx.fill();
          });

          this.rafId = requestAnimationFrame(draw);
          return;
        }

        if (Math.random() < dt * 0.55) this.spawnMeteor(w, h);
        for (let i = this.meteors.length - 1; i >= 0; i--) {
          const m = this.meteors[i];
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= dt * 1.25;
          if (m.life <= 0) {
            this.meteors.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(210, 235, 255, ${Math.max(0, m.life).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 0.08, m.y - m.vy * 0.08);
          ctx.stroke();
        }

        // Sun glow
        const sunX = w * 0.82;
        const sunY = h * 0.19;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 3, sunX, sunY, Math.min(w, h) * 0.28);
        sunGrad.addColorStop(0, 'rgba(255, 252, 232, 1)');
        sunGrad.addColorStop(0.2, 'rgba(255, 202, 112, 0.75)');
        sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);

        // Moon with realistic illumination
        const moonInfo = getMoonPhaseInfo(new Date());
        const mx = w * 0.65 + Math.sin(this.elapsed * 0.16) * 10;
        const my = h * 0.30;
        const mr = Math.min(w, h) * 0.095;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.clip();
        const mg = ctx.createRadialGradient(mx - mr * 0.35, my - mr * 0.35, mr * 0.1, mx, my, mr * 1.15);
        mg.addColorStop(0, '#f8fafd');
        mg.addColorStop(0.65, '#b6c0cf');
        mg.addColorStop(1, '#3c4657');
        ctx.fillStyle = mg;
        ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        const shadowAlpha = Math.max(0.08, 0.62 - (moonInfo.illum / 100) * 0.52);
        ctx.fillStyle = `rgba(4, 8, 16, ${shadowAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(mx + (moonInfo.frac - 0.5) * mr * 2.2, my, mr * 1.02, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Full Earth globe
        const er = Math.min(w, h) * (mode === 'earth' ? 0.34 : 0.29);
        const ex = w * 0.42;
        const ey = h * 0.63;
        const atm = ctx.createRadialGradient(ex, ey, er * 0.92, ex, ey, er * 1.24);
        atm.addColorStop(0, 'rgba(84, 188, 255, 0.38)');
        atm.addColorStop(1, 'rgba(84, 188, 255, 0)');
        ctx.fillStyle = atm;
        ctx.beginPath();
        ctx.arc(ex, ey, er * 1.24, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.clip();
        const eg = ctx.createRadialGradient(ex + er * 0.42, ey - er * 0.42, er * 0.12, ex, ey, er * 1.15);
        eg.addColorStop(0, '#7bd0ff');
        eg.addColorStop(0.45, '#1b5eb0');
        eg.addColorStop(0.84, '#09182e');
        eg.addColorStop(1, '#040914');
        ctx.fillStyle = eg;
        ctx.fillRect(ex - er, ey - er, er * 2, er * 2);

        ctx.strokeStyle = 'rgba(238, 248, 255, 0.2)';
        ctx.lineWidth = Math.max(1.8, er * 0.04);
        for (let i = 0; i < 5; i++) {
          const start = (this.elapsed * 0.1 + i * 1.25) % (Math.PI * 2);
          ctx.beginPath();
          ctx.arc(ex, ey, er * (0.36 + i * 0.13), start, start + 1.05);
          ctx.stroke();
        }
        ctx.restore();

        this.rafId = requestAnimationFrame(draw);
      };
      this.rafId = requestAnimationFrame(draw);
    }

    getSdoUrl() {
      const wave = SDO_WAVELENGTHS[this.sdoIdx % SDO_WAVELENGTHS.length];
      const bust = Math.floor(Date.now() / 600000);
      if (wave.code === 'HMII') {
        return `https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_HMII.jpg?t=${bust}`;
      }
      return `https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_${wave.code}.jpg?t=${bust}`;
    }

    renderStage() {
      if (!this.stageEl) return;
      this.stopCanvasLoop();
      const mode = MODES[this.modeIdx];

      if (mode === 'epic' && this.telemetry.epicUrl) {
        this.stageEl.innerHTML = `<div class="nasa-media-wrap"><img class="nasa-media-img" src="${this.telemetry.epicUrl}" alt="NASA EPIC Earth"></div>`;
        this.canvas = null;
        return;
      }

      if (mode === 'sun') {
        const sdoUrl = this.getSdoUrl();
        this.stageEl.innerHTML = `<div class="nasa-media-wrap"><img class="nasa-media-img" src="${sdoUrl}" alt="NASA SDO Sun"></div>`;
        this.canvas = null;
        return;
      }

      if (mode === 'apod' && this.telemetry.apod && this.telemetry.apod.url) {
        this.stageEl.innerHTML = `<div class="nasa-media-wrap"><img class="nasa-media-img" src="${this.telemetry.apod.url}" alt="NASA APOD"></div>`;
        this.canvas = null;
        return;
      }

      this.stageEl.innerHTML = `<canvas class="nasa-canvas" id="nasaSkyCanvas"></canvas>`;
      this.canvas = this.stageEl.querySelector('#nasaSkyCanvas');
      this.startCanvasLoop();
    }

    syncHUD() {
      const dict = this.t();
      const mode = MODES[this.modeIdx];
      const wave = SDO_WAVELENGTHS[this.sdoIdx % SDO_WAVELENGTHS.length];
      const modeLabel =
        mode === 'sky' ? dict.modeSky :
        mode === 'epic' ? dict.modeEpic :
        mode === 'sun' ? `${dict.modeSun} (${wave.label})` :
        mode === 'apod' ? dict.modeApod :
        mode === 'solar' ? dict.modeSolar :
        dict.modeEarth;

      if (this.hudTitle) this.hudTitle.textContent = `${dict.title} • ${modeLabel}`;
      if (this.autoBtn) {
        this.autoBtn.textContent = this.autoCycle ? dict.autoOn : dict.autoOff;
        this.autoBtn.classList.toggle('is-active', this.autoCycle);
      }
      if (this.alertBtn) {
        this.alertBtn.textContent = this.alertsEnabled ? dict.alertOn : dict.alertOff;
        this.alertBtn.classList.toggle('is-active', this.alertsEnabled);
      }
      if (this.nextBtn) this.nextBtn.textContent = `${dict.next} ↻`;

      const now = new Date();
      const moon = getMoonPhaseInfo(now);
      const shower = getSeasonalMeteorShower(now);
      const constellations = getSeasonalConstellations(now);
      const sunMoonTimes = computeLocalSunMoonTimes(36.86, 42.99, now);

      const issText = this.telemetry.iss
        ? `${estimateRegion(this.telemetry.iss.lat, this.telemetry.iss.lon)} (${this.telemetry.iss.lat.toFixed(1)}°, ${this.telemetry.iss.lon.toFixed(1)}°) • ${Math.round(this.telemetry.iss.alt)} km • ${Math.round(this.telemetry.iss.vel)} km/h`
        : dict.loading;

      const crewText = this.telemetry.crewTotal !== null
        ? `${this.telemetry.crewTotal} (${dict.crewIss}: ${this.telemetry.crewIss ?? '—'} / ${dict.crewOther}: ${this.telemetry.crewOther ?? '—'})`
        : '—';

      const kp = this.telemetry.kpIndex;
      const auroraPct = computeAuroraProbability(kp);
      const pha = this.telemetry.phaCount || 0;

      const scoreText =
        typeof kp === 'number' && kp >= 5 ? dict.scoreStorm :
        typeof kp === 'number' && kp >= 3.5 ? dict.scoreUnsettled :
        dict.scoreQuiet;

      if (this.alertEl) {
        const highAlert = this.alertsEnabled && ((typeof kp === 'number' && kp >= 5) || pha > 0);
        this.alertEl.classList.toggle('is-visible', highAlert);
        if (highAlert) {
          const parts = [];
          if (typeof kp === 'number' && kp >= 5) parts.push(`${dict.stormAlert} (Kp ${kp.toFixed(1)})`);
          if (pha > 0) parts.push(`${dict.hazardous}: ${pha}${this.telemetry.phaSummary ? ` (${this.telemetry.phaSummary})` : ''}`);
          this.alertEl.textContent = `🚨 ${parts.join(' • ')}`;
        }
      }

      if (this.hudChips) {
        const fmt = (v) => (v !== null && v !== undefined ? v : '—');
        this.hudChips.innerHTML = `
          <span class="nasa-pill">🧭 ${dict.wxScoreLabel}: ${scoreText}</span>
          <span class="nasa-pill">🌕 ${dict.moonPhase}: ${moon.label} (${moon.illum}%)</span>
          <span class="nasa-pill">📏 ${dict.moonDist}: ${moon.distanceKm.toLocaleString()} km</span>
          <span class="nasa-pill">⏳ ${dict.countdown}: ~${moon.hoursToFull}h</span>
          <span class="nasa-pill">🌅 ${dict.sunRiseSet}: ${sunMoonTimes.sunrise}–${sunMoonTimes.sunset}</span>
          <span class="nasa-pill">🌙 ${dict.moonRiseSet}: ${sunMoonTimes.moonRise}–${sunMoonTimes.moonSet}</span>
          <span class="nasa-pill">🌌 ${dict.twilight}: ${sunMoonTimes.twilightEnd}</span>
          <span class="nasa-pill">🛸 ${dict.earthVel}: ${this.telemetry.earthOrbitalVel} km/s</span>
          <span class="nasa-pill">📡 ${dict.issLabel}: ${issText}</span>
          <span class="nasa-pill">👨‍🚀 ${dict.crewLabel}: ${crewText}</span>
          <span class="nasa-pill">✨ ${dict.kpLabel}: ${kp !== null ? Number(kp).toFixed(1) : '—'}</span>
          <span class="nasa-pill">🌈 ${dict.auroraProb}: ${auroraPct !== null ? auroraPct + '%' : '—'}</span>
          <span class="nasa-pill">💨 ${dict.windLabel}: ${this.telemetry.windSpeed ? Math.round(this.telemetry.windSpeed) + ' km/s' : '—'}</span>
          <span class="nasa-pill">🔆 ${dict.xrayLabel}: ${this.telemetry.xrayClass}</span>
          <span class="nasa-pill">⚛️ ${dict.protonLabel}: ${this.telemetry.protonFlux ? Number(this.telemetry.protonFlux).toFixed(2) : '—'}</span>
          <span class="nasa-pill">☀️ ${dict.solarStorms}: ${fmt(this.telemetry.gstCount)}</span>
          <span class="nasa-pill">🔥 ${dict.flares}: ${fmt(this.telemetry.flrCount)}</span>
          <span class="nasa-pill">🌋 ${dict.cme}: ${fmt(this.telemetry.cmeCount)}</span>
          <span class="nasa-pill">🚨 ${dict.alerts}: ${fmt(this.telemetry.alertsCount)}</span>
          <span class="nasa-pill">☄️ ${dict.nearAsteroids}: ${fmt(this.telemetry.neoCount)}</span>
          <span class="nasa-pill">⚠️ ${dict.hazardous}: ${fmt(this.telemetry.phaCount)}</span>
          <span class="nasa-pill">🔴 ${dict.marsLabel}: ${this.telemetry.marsSummary}</span>
          <span class="nasa-pill">🛰️ ${dict.leoLabel}: ${this.telemetry.leoStatus}</span>
          <span class="nasa-pill">🔭 ${dict.missionsLabel}: ${this.telemetry.missionsActive}</span>
          <span class="nasa-pill">📍 ${dict.l2Label}: ~${(this.telemetry.l2DistanceKm / 1e6).toFixed(2)}M km</span>
          <span class="nasa-pill">⭐ ${dict.constellations}: ${constellations}</span>
          <span class="nasa-pill">🌠 ${dict.meteorPrefix}: ${shower}</span>
        `;
      }

      if (this.hudNote) {
        const neoSample = this.telemetry.neoDetails.length
          ? ` • ${this.telemetry.neoDetails.slice(0, 2).join(' | ')}`
          : '';
        if (mode === 'apod' && this.telemetry.apod && this.telemetry.apod.title) {
          this.hudNote.textContent = `${dict.apodNote}: ${this.telemetry.apod.title}${neoSample}`;
        } else if (mode === 'epic' && this.telemetry.epicCaption) {
          this.hudNote.textContent = `${dict.epicNote}: ${this.telemetry.epicCaption}${neoSample}`;
        } else if (mode === 'sun') {
          this.hudNote.textContent = `${dict.sunNote} (${wave.label})${neoSample}`;
        } else if (mode === 'solar') {
          this.hudNote.textContent = `${dict.solarNote} • Mars 1.52 AU, Jupiter 5.20 AU, Saturn 9.58 AU${neoSample}`;
        } else {
          this.hudNote.textContent = `${dict.liveNote}${neoSample}`;
        }
      }
    }

    nextMode() {
      if (MODES[this.modeIdx] === 'sun' && this.sdoIdx < SDO_WAVELENGTHS.length - 1) {
        this.sdoIdx += 1;
        this.renderStage();
        this.syncHUD();
        return;
      }
      this.sdoIdx = 0;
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
        this.cycleTimer = setInterval(() => this.nextMode(), 16000);
      }
    }

    async fetchTelemetry() {
      // 1. ISS live position
      try {
        const r = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          if (typeof d.latitude === 'number') {
            this.telemetry.iss = {
              lat: d.latitude,
              lon: d.longitude,
              alt: d.altitude || 420,
              vel: d.velocity || 27600
            };
          }
        }
      } catch (_) {}

      // 2. People in space (HTTPS-safe fallback)
      try {
        const r = await fetch('https://corquaid.github.io/awake-astros/astros.json', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          if (Array.isArray(d.people)) {
            this.telemetry.crewTotal = d.people.length;
            this.telemetry.crewIss = d.people.filter((p) => String(p.craft || '').toUpperCase() === 'ISS').length;
            this.telemetry.crewOther = this.telemetry.crewTotal - this.telemetry.crewIss;
          }
        }
      } catch (_) {}

      // 3. NOAA Kp Index
      try {
        const r = await fetch('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json', { cache: 'no-store' });
        if (r.ok) {
          const list = await r.json();
          const last = Array.isArray(list) && list[list.length - 1];
          if (last && typeof last.kp_index === 'number') this.telemetry.kpIndex = last.kp_index;
        }
      } catch (_) {}

      // 4. NOAA Solar Wind
      try {
        const r = await fetch('https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json', { cache: 'no-store' });
        if (r.ok) {
          const list = await r.json();
          const last = Array.isArray(list) && list[list.length - 1];
          if (last && typeof last.proton_speed === 'number') this.telemetry.windSpeed = last.proton_speed;
        }
      } catch (_) {}

      // 5. NOAA X-Ray Flux
      try {
        const r = await fetch('https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json', { cache: 'no-store' });
        if (r.ok) {
          const list = await r.json();
          const last = Array.isArray(list) && list[list.length - 1];
          const flux = last && (last.flux ?? last.observed_flux);
          if (typeof flux === 'number') this.telemetry.xrayClass = classifyXrayFlux(flux);
        }
      } catch (_) {}

      // 6. NOAA Proton Flux
      try {
        const r = await fetch('https://services.swpc.noaa.gov/json/goes/primary/integral-protons-6-hour.json', { cache: 'no-store' });
        if (r.ok) {
          const list = await r.json();
          const last = Array.isArray(list) && list[list.length - 1];
          const val = last && (last.flux ?? last.integral_flux);
          if (typeof val === 'number') this.telemetry.protonFlux = val;
        }
      } catch (_) {}

      // 7. NASA APOD
      try {
        const r = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const d = await r.json();
          if (d.media_type === 'image' && d.url) {
            this.telemetry.apod = { title: d.title || '', url: d.url };
          }
        }
      } catch (_) {}

      // 8. NASA EPIC Earth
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

      // 9. NASA Mars InSight Weather API
      try {
        const r = await fetch(`https://api.nasa.gov/insight_weather/?api_key=${NASA_API_KEY}&feedtype=json&ver=1.0`);
        if (r.ok) {
          const d = await r.json();
          const sols = Array.isArray(d.sol_keys) ? d.sol_keys : [];
          const lastSol = sols[sols.length - 1];
          const at = lastSol && d[lastSol] && d[lastSol].AT;
          if (at && typeof at.av === 'number') {
            this.telemetry.marsSummary = `Sol ${lastSol} • ${at.av.toFixed(0)}°C`;
          }
        }
      } catch (_) {}

      const end = new Date().toISOString().slice(0, 10);
      const start = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);

      // 10. DONKI GST / FLR / CME / Alerts
      try {
        const r = await fetch(`https://api.nasa.gov/DONKI/GST?startDate=${start}&endDate=${end}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          this.telemetry.gstCount = Array.isArray(list) ? list.length : 0;
        }
      } catch (_) {}

      try {
        const r = await fetch(`https://api.nasa.gov/DONKI/FLR?startDate=${start}&endDate=${end}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          this.telemetry.flrCount = Array.isArray(list) ? list.length : 0;
        }
      } catch (_) {}

      try {
        const r = await fetch(`https://api.nasa.gov/DONKI/CME?startDate=${start}&endDate=${end}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          this.telemetry.cmeCount = Array.isArray(list) ? list.length : 0;
        }
      } catch (_) {}

      try {
        const r = await fetch(`https://api.nasa.gov/DONKI/notifications?startDate=${start}&endDate=${end}&type=all&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const list = await r.json();
          this.telemetry.alertsCount = Array.isArray(list) ? list.length : 0;
        }
      } catch (_) {}

      // 11. NeoWs with PHA size, speed, distance
      try {
        const today = new Date().toISOString().slice(0, 10);
        const r = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_API_KEY}`);
        if (r.ok) {
          const d = await r.json();
          const neo = d && d.near_earth_objects && d.near_earth_objects[today];
          if (Array.isArray(neo)) {
            this.telemetry.neoCount = neo.length;
            const phas = neo.filter((x) => Boolean(x.is_potentially_hazardous_asteroid));
            this.telemetry.phaCount = phas.length;
            if (phas.length > 0) {
              const first = phas[0];
              const diam = first.estimated_diameter && first.estimated_diameter.meters;
              const sizeM = diam ? Math.round((diam.estimated_diameter_min + diam.estimated_diameter_max) / 2) : '?';
              const ca = (first.close_approach_data && first.close_approach_data[0]) || {};
              const kph = ca.relative_velocity && ca.relative_velocity.kilometers_per_hour ? Math.round(Number(ca.relative_velocity.kilometers_per_hour)) : '?';
              this.telemetry.phaSummary = `${first.name} ~${sizeM}m, ${kph} km/h`;
            }
            this.telemetry.neoDetails = neo.map((x) => {
              const ca = (x.close_approach_data && x.close_approach_data[0]) || {};
              const ld = ca.miss_distance && ca.miss_distance.lunar ? Number(ca.miss_distance.lunar).toFixed(1) : '?';
              return `${x.name} (${ld} LD)`;
            });
          }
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
