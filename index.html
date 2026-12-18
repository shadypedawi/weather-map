<!DOCTYPE html>
<html lang="ku" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0b1730" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="Weather Map" />
  <link rel="manifest" href="./manifest.json" />
  <title>Weather Map</title>
  <link rel="icon" type="image/svg+xml" href="./icon.svg" />
  <link rel="apple-touch-icon" href="./icon.svg" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    :root {
      --card-bg: rgba(13, 27, 52, 0.72);
      --card-border: rgba(255, 255, 255, 0.14);
      --text: #f3f7ff;
      --muted: #b8c7e0;
      --accent: #3b82f6;
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      color: var(--text);
      font-family: system-ui, -apple-system, sans-serif;
      background: #0b1730;
      overflow-x: hidden;
    }

    body.calm-night { filter: brightness(0.88) contrast(0.96); }

    #weatherFx {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    body > *:not(#weatherFx) { position: relative; z-index: 1; }

    body.wx-day-clear { background: linear-gradient(180deg, #1d6fd6 0%, #3b9eff 55%, #8fd3ff 100%); }
    body.wx-day-rain { background: linear-gradient(180deg, #2b4c7e 0%, #4b6cb7 55%, #7b9acc 100%); }
    body.wx-rain { background: linear-gradient(180deg, #0b172a 0%, #152947 60%, #1e3a5f 100%); }
    body.wx-snow { background: linear-gradient(180deg, #1f334d 0%, #39587a 65%, #6889ab 100%); }
    body.wx-storm { background: linear-gradient(180deg, #090d16 0%, #171c2e 60%, #26293d 100%); }
    body.wx-night { background: linear-gradient(180deg, #050a16 0%, #0b1730 60%, #112244 100%); }

    .app { max-width: 820px; margin: 0 auto; padding: 18px 14px 96px; }

    .toast-banner, .pwa-update-bar {
      position: fixed;
      left: 14px;
      right: 14px;
      max-width: 780px;
      margin: 0 auto;
      background: rgba(11, 23, 48, 0.96);
      border: 1px solid rgba(59, 130, 246, 0.75);
      border-radius: 14px;
      padding: 11px 14px;
      z-index: 90;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
      font-size: 13.5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .toast-banner { top: calc(12px + env(safe-area-inset-top)); }
    .pwa-update-bar { bottom: calc(76px + env(safe-area-inset-bottom)); border-color: rgba(56, 189, 248, 0.85); }

    .hero-glass {
      text-align: center;
      padding: 20px 16px;
      border-radius: 24px;
      margin-bottom: 12px;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.24), rgba(14, 165, 233, 0.12), rgba(13, 27, 52, 0.72));
      border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(14px);
    }
    .hero-icon { font-size: 56px; line-height: 1.1; }
    .hero-temp { font-size: 56px; font-weight: 700; }
    .hero-place { color: var(--muted); font-size: 15px; margin-top: 4px; }
    .hero-updated { font-size: 12px; color: #93c5fd; margin-top: 6px; }
    .hero-compare { font-size: 12.5px; color: #e0f2fe; margin-top: 4px; }

    .pills { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 12px; }
    .pill {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      backdrop-filter: blur(10px);
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 13.5px;
    }

    .fav-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin-bottom: 12px; }

    .days-row {
      display: flex;
      align-items: stretch;
      width: 100%;
      overflow: hidden;
      margin-bottom: 14px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      backdrop-filter: blur(12px);
      border-radius: 20px;
    }
    .day-card {
      flex: 1 1 0;
      min-width: 0;
      padding: 10px 3px 8px;
      text-align: center;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
      transition: background 0.2s ease;
    }
    .day-card:last-child { border-inline-end: none; }
    .day-card.active { background: rgba(59, 130, 246, 0.72); }
    .day-split { display: flex; flex-direction: column; gap: 3px; width: 100%; margin-bottom: 6px; }
    .mini-box { font-size: 10.5px; display: flex; justify-content: center; align-items: center; gap: 2px; white-space: nowrap; }
    .day-name { font-weight: 700; font-size: 10.5px; padding-top: 5px; border-top: 1px solid rgba(255, 255, 255, 0.12); width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .hourly-chart-wrap { width: 100%; height: 68px; margin-bottom: 8px; border-radius: 12px; background: rgba(0,0,0,0.18); padding: 4px 6px; }
    .hourly-row { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
    .hourly-row::-webkit-scrollbar { display: none; }
    .hour-chip { flex: 0 0 74px; text-align: center; padding: 9px 6px; border-radius: 14px; background: rgba(0, 0, 0, 0.22); border: 1px solid rgba(255, 255, 255, 0.09); font-size: 12px; }

    .card { background: var(--card-bg); border: 1px solid var(--card-border); backdrop-filter: blur(10px); border-radius: 18px; padding: 14px; margin-bottom: 12px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
    .activity-box { background: rgba(0, 0, 0, 0.22); border: 1px solid rgba(255, 255, 255, 0.09); border-radius: 12px; padding: 9px 8px; text-align: center; font-size: 12.5px; }

    .stat-title { color: var(--muted); font-size: 13px; margin-bottom: 6px; }
    .stat-val { font-size: 21px; font-weight: 700; }

    .compare-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 8px; }
    .compare-select { background: rgba(255, 255, 255, 0.1); border: 1px solid var(--card-border); color: #fff; border-radius: 10px; padding: 7px 10px; font-size: 13px; outline: none; }
    .compare-select option { background: #0b1730; color: #fff; }
    .compare-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
    .compare-box { background: rgba(0, 0, 0, 0.24); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 10px; font-size: 13px; }

    .crowd-list { margin-top: 8px; display: flex; flex-direction: column; gap: 6px; }
    .crowd-item { font-size: 12.5px; padding: 7px 10px; border-radius: 10px; background: rgba(0,0,0,0.22); border: 1px solid rgba(255,255,255,0.08); }

    .pins-row, .map-toolbar, .filter-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
    .map-btn { background: rgba(255, 255, 255, 0.1); border: 1px solid var(--card-border); color: #fff; border-radius: 10px; padding: 7px 11px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .map-btn.active { background: var(--accent); border-color: rgba(255, 255, 255, 0.45); }
    .radar-time { font-size: 12px; color: var(--muted); margin-inline-start: auto; }
    .range-input { width: 105px; accent-color: #38bdf8; }

    .search-row { display: flex; gap: 8px; margin-bottom: 10px; }
    .search-input { flex: 1; background: rgba(255, 255, 255, 0.09); border: 1px solid var(--card-border); color: #fff; border-radius: 10px; padding: 8px 12px; font-size: 13px; outline: none; }

    .map-wrap { position: relative; width: 100%; height: 440px; border-radius: 16px; overflow: hidden; border: 1px solid var(--card-border); }
    #map { width: 100%; height: 100%; }
    body.dark-tiles .leaflet-tile-pane { filter: invert(100%) hue-rotate(180deg) brightness(92%) contrast(95%); }
    #mapFxCanvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 500; }
    .map-legend { display: flex; gap: 14px; flex-wrap: wrap; font-size: 12px; color: var(--muted); margin-top: 8px; }

    .city-tag { background: transparent !important; border: none !important; }
    .city-badge { background: transparent; color: #fff; padding: 2px 4px; font-size: 11px; font-weight: 700; white-space: nowrap; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9); }

    .news-card { padding: 12px; border-radius: 14px; background: rgba(0, 0, 0, 0.22); border: 1px solid rgba(255, 255, 255, 0.1); margin-bottom: 10px; cursor: pointer; }
    .news-card:hover { border-color: rgba(59, 130, 246, 0.7); }
    .news-head { display: flex; justify-content: space-between; gap: 8px; font-weight: 700; margin-bottom: 4px; }
    .news-meta { font-size: 12px; color: var(--muted); }
    .news-time { font-size: 12px; color: #93c5fd; margin-top: 4px; font-weight: 600; }
    .quake-item { padding: 9px 10px; border-radius: 12px; background: rgba(0, 0, 0, 0.2); border: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 8px; font-size: 13px; }

    .lang-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
    .lang-btn { background: rgba(255, 255, 255, 0.08); border: 1px solid var(--card-border); color: var(--text); border-radius: 12px; padding: 10px 12px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .lang-btn.active { background: var(--accent); color: #fff; }

    .bottom-nav { position: fixed; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(4, 1fr); background: rgba(9, 19, 38, 0.9); backdrop-filter: blur(12px); border-top: 1px solid var(--card-border); padding: 8px 6px calc(8px + env(safe-area-inset-bottom)); z-index: 50; }
    .nav-btn { background: none; border: none; color: var(--muted); font-size: 13px; padding: 6px 4px; cursor: pointer; }
    .nav-btn.active { color: #fff; font-weight: 700; }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <canvas id="weatherFx"></canvas>
  <div id="toastBanner" class="toast-banner hidden">
    <span id="toastText" style="cursor:pointer;"></span>
    <button type="button" id="btnCloseToast" class="map-btn">✕</button>
  </div>
  <div id="pwaUpdateBar" class="pwa-update-bar hidden">
    <span id="pwaUpdateText">🔄 وەشانەکا نوو یا ئەپێ هەیە</span>
    <button type="button" id="btnApplyUpdate" class="map-btn active">نویکە</button>
  </div>

  <main class="app">
    <section id="tab-home">
      <div class="hero-glass">
        <div id="heroIcon" class="hero-icon">☁️</div>
        <div id="heroTemp" class="hero-temp">--°</div>
        <div id="placeLabel" class="hero-place">دهۆک، کوردستان</div>
        <div id="compareLabel" class="hero-compare">--</div>
        <div id="updatedLabel" class="hero-updated">--</div>
      </div>

      <div class="fav-bar" id="favBar"></div>

      <div class="pills">
        <div class="pill" id="nowLabel">نوکە</div>
        <div class="pill" id="nowCond">--</div>
        <div class="pill" id="nowTemp">--°</div>
        <div class="pill" id="aqiPill">🌫️ AQI --</div>
        <div class="pill" id="uvPill">☀️ UV --</div>
        <div class="pill" id="visPill">👁️ --</div>
        <div class="pill" id="nearestQuakePill">🌋 --</div>
      </div>

      <div id="daysRow" class="days-row"></div>

      <div class="card">
        <div class="stat-title" id="hourlyTitle">٢٤ دەمژمێرێن داهاتی</div>
        <div class="hourly-chart-wrap">
          <svg id="hourlySparkSvg" viewBox="0 0 600 60" width="100%" height="100%" preserveAspectRatio="none"></svg>
        </div>
        <div id="hourlyRow" class="hourly-row"></div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="stat-title" id="summaryTitleLabel" style="margin:0;">پێشبینییا ناڤخۆیی</div>
          <button type="button" id="btnShareWeather" class="map-btn active">📤 Share</button>
        </div>
        <div id="summaryText" style="font-size:18px;font-weight:700;margin-top:6px;">--</div>
        <div id="smartTipText" style="margin-top:6px;font-size:13.5px;color:#93c5fd;">--</div>
        <div id="bestWindowText" style="margin-top:4px;font-size:13px;color:#86efac;">--</div>
        <div id="healthCardText" style="margin-top:4px;font-size:13px;color:#f9a8d4;">--</div>
        <div id="uvTipText" style="margin-top:4px;font-size:13px;color:#fde68a;">--</div>
        <div id="fogTipText" style="margin-top:4px;font-size:13px;color:#cbd5e1;">--</div>
        <div id="stopRainText" style="margin-top:4px;font-size:13px;color:#bae6fd;">--</div>
        <div class="grid-3">
          <div class="activity-box" id="actTrip">🏕️ --</div>
          <div class="activity-box" id="actDrive">🚗 --</div>
          <div class="activity-box" id="actLaundry">👕 --</div>
        </div>
      </div>

      <div class="card">
        <div class="stat-title" id="routeCheckTitle">پشکنینا ڕێکێن شاخاوی و گەشتان (Route Check)</div>
        <div class="compare-row">
          <select id="routeFromSelect" class="compare-select"></select>
          <span>→</span>
          <select id="routeToSelect" class="compare-select"></select>
          <button type="button" id="btnCheckRoute" class="map-btn active">🧭 Check</button>
        </div>
        <div id="routeCheckResult" class="news-meta" style="margin-top:8px;color:#e0f2fe;">--</div>
      </div>

      <div class="card">
        <div class="stat-title" id="crowdTitle">ڕاپۆرتێن زیندی یێن جڤاکی (Local)</div>
        <div class="pins-row" style="margin-bottom:4px;">
          <button type="button" class="map-btn crowd-btn" data-crowd="🌧️ باران ل ڤێرە">🌧️ باران ل ڤێرە</button>
          <button type="button" class="map-btn crowd-btn" data-crowd="🌫️ تەم ل سەر ڕێکێ">🌫️ تەم ل سەر ڕێکێ</button>
          <button type="button" class="map-btn crowd-btn" data-crowd="💨 تۆز و با">💨 تۆز و با</button>
        </div>
        <div id="crowdFeed" class="crowd-list"></div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="stat-title" id="compareCitiesTitle" style="margin:0;">بەراوردکرنا دوو باژێران (Live)</div>
          <div class="compare-row" style="margin:0;">
            <select id="compareCitySelect" class="compare-select"></select>
            <button type="button" id="btnRefreshCompare" class="map-btn active">🔄</button>
          </div>
        </div>
        <div id="compareCitiesGrid" class="compare-grid">
          <div class="compare-box" id="compareLeft">--</div>
          <div class="compare-box" id="compareRight">--</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card"><div class="stat-title" id="feelsTitle">هەستێ پلەیێ</div><div id="feelsVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="humidityTitle">شێداری</div><div id="humidityVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="windTitle">با</div><div id="windVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="gustsTitle">پەلێن بایێ (Gusts)</div><div id="gustsVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="rainTitle">ئەگەرێ بارانێ</div><div id="rainVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="aqiTitle">تۆز و هەوا (AQI)</div><div id="aqiVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="uvTitle">UV Index</div><div id="uvVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="visTitle">دیمەن (Visibility)</div><div id="visVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="sunriseTitle">هەلاتنا ڕۆژێ</div><div id="sunriseVal" class="stat-val">--</div></div>
        <div class="card"><div class="stat-title" id="sunsetTitle">ئاڤابوونا ڕۆژێ</div><div id="sunsetVal" class="stat-val">--</div></div>
      </div>
    </section>

    <section id="tab-cities" class="hidden">
      <div class="card">
        <div id="mapTitleLabel" class="stat-title">نەخشەیێ کوردستانێ، تورکیا و ئەوروپا</div>
        <div class="pins-row">
          <button type="button" class="map-btn pin-city" data-lat="36.8669" data-lon="42.9503" data-label="Duhok, Kurdistan">📍 Duhok</button>
          <button type="button" class="map-btn pin-city" data-lat="36.1911" data-lon="44.0092" data-label="Erbil, Kurdistan">📍 Erbil</button>
          <button type="button" class="map-btn pin-city" data-lat="35.5558" data-lon="45.4351" data-label="Sulaymaniyah, Kurdistan">📍 Sulaymaniyah</button>
          <button type="button" class="map-btn pin-city" data-lat="41.0082" data-lon="28.9784" data-label="Istanbul, Turkey">📍 Istanbul</button>
          <button type="button" class="map-btn" id="btnMapCenterGps">🎯 My GPS</button>
          <button type="button" class="map-btn" id="btnMountainZones">⛰️ شاخاوی</button>
          <button type="button" class="map-btn" id="btnMeasureDist">📏 Measure</button>
        </div>
        <div class="search-row">
          <input id="citySearchInput" class="search-input" type="text" placeholder="Search city..." />
          <button type="button" id="btnSearchCity" class="map-btn active">🔎</button>
        </div>
        <div class="map-toolbar">
          <button type="button" id="btnToggleRadar" class="map-btn active">🌧️ Radar: ON</button>
          <button type="button" id="btnPlayRadar" class="map-btn">▶️ Play</button>
          <label class="map-btn" style="display:flex;align-items:center;gap:6px;">
            <span>Radar</span>
            <input id="radarOpacityRange" class="range-input" type="range" min="20" max="95" value="65" />
          </label>
          <button type="button" id="btnToggleFx" class="map-btn active">✨ FX: ON</button>
          <button type="button" id="btnToggleSound" class="map-btn active">🔊 Sound: ON</button>
          <label class="map-btn" style="display:flex;align-items:center;gap:6px;">
            <span>🔊 Vol</span>
            <input id="soundVolumeRange" class="range-input" type="range" min="0" max="100" value="75" />
          </label>
          <button type="button" class="map-btn sound-test" data-sound="rain">🌧️ Rain</button>
          <button type="button" class="map-btn sound-test" data-sound="snow">❄️ Snow</button>
          <button type="button" class="map-btn sound-test" data-sound="storm">⛈️ Storm</button>
          <button type="button" class="map-btn sound-test" data-sound="flood">🌊 Flood</button>
          <button type="button" class="map-btn sound-test" data-sound="stop">⏹️ Stop</button>
          <button type="button" id="btnTogglePmLayer" class="map-btn active">🧪 PM2.5/10: ON</button>
          <button type="button" id="btnToggleQuakes" class="map-btn active">🌋 Quakes: ON</button>
          <button type="button" id="btnToggleFlood" class="map-btn active">🌊 Flood: ON</button>
          <button type="button" id="btnToggleDustWind" class="map-btn active">💨 Dust/Wind: ON</button>
          <button type="button" id="btnToggleFog" class="map-btn active">🌫️ Fog: ON</button>
          <button type="button" id="btnMapTheme" class="map-btn active">🌑 Dark Map</button>
          <button type="button" id="btnScanArea" class="map-btn">🌡️ Scan View</button>
          <span id="radarTimeLabel" class="radar-time">--:--</span>
        </div>
        <div id="measureBanner" class="news-meta" style="margin-bottom:6px;color:#93c5fd;"></div>
        <div class="map-wrap">
          <div id="map"></div>
          <canvas id="mapFxCanvas"></canvas>
        </div>
        <div class="map-legend">
          <span id="legendFlood">🔵 Flood Risk</span>
          <span id="legendQuake">🔴 Earthquakes</span>
          <span id="legendDustWind">💨 تۆز و با</span>
          <span id="legendFog">🌫️ تەم و دیمەن</span>
          <span id="legendRadar">🌧️ Radar</span>
          <span id="legendMountain">⛰️ Mountain Zones</span>
          <span>🧪 PM2.5/PM10</span>
        </div>
      </div>

      <div class="card">
        <div id="quakesTitleLabel" class="stat-title">نێزیکترین عەردلەرزە (USGS Live)</div>
        <div id="quakesList">...</div>
      </div>
    </section>

    <section id="tab-news" class="hidden">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <div id="newsTitleLabel" class="stat-title" style="margin:0;">نووچەیێن خۆکار</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btnAutoJumpToggle" class="map-btn active">⚡ Auto-Open: ON</button>
            <button type="button" id="btnAlertsToggle" class="map-btn active">🔔 Alerts: ON</button>
            <button type="button" id="btnRefreshNews" class="map-btn active">🔄</button>
          </div>
        </div>
        <div class="filter-row">
          <button type="button" class="map-btn active news-filter" data-filter="all">All</button>
          <button type="button" class="map-btn news-filter" data-filter="flood">🌊 Flood</button>
          <button type="button" class="map-btn news-filter" data-filter="quake">🌋 Quakes</button>
          <button type="button" class="map-btn news-filter" data-filter="weather">🌧️ Weather</button>
        </div>
        <div id="autoNewsFeed">...</div>
      </div>
    </section>

    <section id="tab-settings" class="hidden">
      <div class="card">
        <div id="settingsTitle" class="stat-title">Settings</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <button id="btnLocate" class="pill" style="color:#fff;cursor:pointer;">Use My Location (GPS)</button>
          <button id="btnEnableNotif" class="pill" style="color:#fff;cursor:pointer;">🔔 Enable Notifications</button>
          <button id="btnRunAudit" class="pill" style="color:#fff;cursor:pointer;">🧪 Audit HTTPS/PWA</button>
          <button id="btnUnitToggle" class="pill" style="color:#fff;cursor:pointer;">🌡️ °C / °F</button>
          <button id="btnWindUnitToggle" class="pill" style="color:#fff;cursor:pointer;">💨 km/h</button>
          <button id="btnCalmNightToggle" class="pill" style="color:#fff;cursor:pointer;">🌙 Calm Night</button>
          <button id="btnQuietHoursToggle" class="pill" style="color:#fff;cursor:pointer;">🔕 Quiet Hours (23-6)</button>
          <button id="btnBatterySaverToggle" class="pill" style="color:#fff;cursor:pointer;">🔋 Battery Saver</button>
          <button id="btnResetCache" class="pill" style="color:#fca5a5;cursor:pointer;">🗑️ Reset Cache</button>
        </div>
        <div id="auditResult" class="news-meta" style="margin-bottom:12px;"></div>
        <div id="langLabel" class="stat-title">Language</div>
        <div id="langGrid" class="lang-grid">
          <button type="button" class="lang-btn" data-lang="badini">Kurdish Badini</button>
          <button type="button" class="lang-btn" data-lang="sorani">Kurdish Sorani</button>
          <button type="button" class="lang-btn" data-lang="en">English</button>
          <button type="button" class="lang-btn" data-lang="ar">Arabic</button>
          <button type="button" class="lang-btn" data-lang="tr">Turkish</button>
          <button type="button" class="lang-btn" data-lang="fa">Persian</button>
          <button type="button" class="lang-btn" data-lang="de">German</button>
          <button type="button" class="lang-btn" data-lang="fr">French</button>
        </div>
        <div class="news-meta" style="margin-top:14px;">
          Version: wx-map-v8 • Sources: Open-Meteo (Weather, AQI & PM) • RainViewer (Radar) • USGS (Earthquakes)
        </div>
      </div>
    </section>
  </main>

  <nav class="bottom-nav">
    <button class="nav-btn active" data-tab="home">سەرەکی</button>
    <button class="nav-btn" data-tab="cities">باژێر</button>
    <button class="nav-btn" data-tab="news">نووچە</button>
    <button class="nav-btn" data-tab="settings">ڕێکخستن</button>
  </nav>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const GLOBAL_PLACES = [
      { name: 'Duhok', country: 'Kurdistan', lat: 36.8669, lon: 42.9503 },
      { name: 'Zakho', country: 'Kurdistan', lat: 37.1436, lon: 42.6819 },
      { name: 'Akre', country: 'Kurdistan', lat: 36.7372, lon: 43.8894 },
      { name: 'Amedi', country: 'Kurdistan', lat: 37.0922, lon: 43.4875 },
      { name: 'Erbil', country: 'Kurdistan', lat: 36.1911, lon: 44.0092 },
      { name: 'Soran', country: 'Kurdistan', lat: 36.6531, lon: 44.5419 },
      { name: 'Sulaymaniyah', country: 'Kurdistan', lat: 35.5558, lon: 45.4351 },
      { name: 'Halabja', country: 'Kurdistan', lat: 35.1778, lon: 45.9861 },
      { name: 'Kirkuk', country: 'Kurdistan', lat: 35.4681, lon: 44.3922 },
      { name: 'Diyarbakir', country: 'Kurdistan', lat: 37.9144, lon: 40.2306 },
      { name: 'Mardin', country: 'Kurdistan', lat: 37.3122, lon: 40.7350 },
      { name: 'Van', country: 'Kurdistan', lat: 38.4891, lon: 43.4089 },
      { name: 'Urmia', country: 'Kurdistan', lat: 37.5527, lon: 45.0761 },
      { name: 'Sanandaj', country: 'Kurdistan', lat: 35.3144, lon: 46.9988 },
      { name: 'Kermanshah', country: 'Kurdistan', lat: 34.3142, lon: 47.0650 },
      { name: 'Qamishli', country: 'Kurdistan', lat: 37.0522, lon: 41.2314 },
      { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784 },
      { name: 'Ankara', country: 'Turkey', lat: 39.9334, lon: 32.8597 },
      { name: 'Izmir', country: 'Turkey', lat: 38.4237, lon: 27.1428 },
      { name: 'Antalya', country: 'Turkey', lat: 36.8969, lon: 30.7133 },
      { name: 'Trabzon', country: 'Turkey', lat: 41.0027, lon: 39.7168 },
      { name: 'Erzurum', country: 'Turkey', lat: 39.9055, lon: 41.2658 },
      { name: 'London', country: 'UK', lat: 51.5072, lon: -0.1276 },
      { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
      { name: 'Berlin', country: 'Germany', lat: 52.5200, lon: 13.4050 },
      { name: 'Rome', country: 'Italy', lat: 41.9028, lon: 12.4964 },
      { name: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038 },
      { name: 'Stockholm', country: 'Sweden', lat: 59.3293, lon: 18.0686 },
      { name: 'Baghdad', country: 'Iraq', lat: 33.3152, lon: 44.3661 },
      { name: 'Tehran', country: 'Iran', lat: 35.6892, lon: 51.3890 }
    ];

    const KURDISTAN_ALERT_CITIES = [
      { name: 'Duhok', country: 'Kurdistan', lat: 36.8669, lon: 42.9503 },
      { name: 'Zakho', country: 'Kurdistan', lat: 37.1436, lon: 42.6819 },
      { name: 'Erbil', country: 'Kurdistan', lat: 36.1911, lon: 44.0092 },
      { name: 'Sulaymaniyah', country: 'Kurdistan', lat: 35.5558, lon: 45.4351 },
      { name: 'Kirkuk', country: 'Kurdistan', lat: 35.4681, lon: 44.3922 },
      { name: 'Halabja', country: 'Kurdistan', lat: 35.1778, lon: 45.9861 },
      { name: 'Diyarbakir', country: 'Kurdistan', lat: 37.9144, lon: 40.2306 },
      { name: 'Van', country: 'Kurdistan', lat: 38.4891, lon: 43.4089 },
      { name: 'Urmia', country: 'Kurdistan', lat: 37.5527, lon: 45.0761 },
      { name: 'Sanandaj', country: 'Kurdistan', lat: 35.3144, lon: 46.9988 }
    ];

    const MOUNTAIN_ZONES = [
      { name: 'Amedi (ئامێدی)', lat: 37.0922, lon: 43.4875 },
      { name: 'Soran (سۆران)', lat: 36.6531, lon: 44.5419 },
      { name: 'Hawraman (هەورامان)', lat: 35.2200, lon: 46.1800 }
    ];

    const BASE_BADINI = {
      dir: 'rtl', lang: 'ku', title: 'Weather Map', now: 'نوکە',
      hourlyTitle: '٢٤ دەمژمێرێن داهاتی', summaryTitle: 'پێشبینییا ناڤخۆیی',
      feels: 'هەستێ پلەیێ', humidity: 'شێداری', wind: 'با', gusts: 'پەلێن بایێ',
      rain: 'ئەگەرێ بارانێ', aqi: 'تۆز و هەوا (AQI)', uv: 'UV Index', vis: 'دیمەن (Visibility)',
      sunrise: 'هەلاتنا ڕۆژێ', sunset: 'ئاڤابوونا ڕۆژێ',
      compareCitiesTitle: 'بەراوردکرنا دوو باژێران (Live)',
      routeCheckTitle: 'پشکنینا ڕێکێن شاخاوی و گەشتان (Route Check)',
      crowdTitle: 'ڕاپۆرتێن زیندی یێن جڤاکی (Local)',
      updated: (t) => `نویکرییە: ${t}`, offlineUpdated: (t) => `Offline (Cache): ${t}`,
      diffWarmer: (n) => `ئەڤرۆ ${n}° گەرمترە ژ دوهی`, diffCooler: (n) => `ئەڤرۆ ${n}° سارترە ژ دوهی`, diffSame: 'پلە وەک دوهی یە',
      tipRain: '☂️ چەترێ ل گەل خۆ ببە و ل رێکێن شاخان هشیار بە.',
      tipSnow: '🧥 جلكێن گەرم لەبەر بکە و رێکێن بەفرێ خلیسکن.',
      tipStorm: '⚡ بروسکە و بارانە؛ ل جهێن بلند و ڤەکری دوور بە.',
      tipClear: '☀️ کەشەکێ خۆشە بۆ دەرکەفتن و گەڕیانێ.',
      uvLow: '☀️ UV نزم: گەشت و دەرکەفتن ئاسایی یە.',
      uvMod: '🕶️ UV مامناوەند: چاویلکە و کرێما ڕۆژێ بکاربینە.',
      uvHigh: '⚠️ UV بلند/مەترسیدار: ل نیڤڕۆێ دا ل بەر ڕۆژێ کەم بمینە.',
      fogLow: '🌫️ تەم و دیمەنا لاواز: لێخۆڕینێ هێواش بکە و لایتێن تەمێ ڤەکە.',
      fogOk: '👁️ دیمەنا ڕێکێن هاتنوچوونێ ئاسایی یە.',
      stopRainYes: (t) => `⏳ باران/بەفر تا دەمژمێر ${t} دێ بەردەوام بیت`,
      stopRainNo: '✅ نۆکە هیچ باران یان بەفرەکا بەردەوام نینە',
      actTripOk: '🏕️ گەشت: گونجایە', actTripNo: '🏕️ گەشت: نەگونجایە',
      actDriveOk: '🚗 لێخۆڕین: ئاسایی', actDriveWarn: '🚗 لێخۆڕین: هشیار بە',
      actLaundryOk: '👕 جلك شۆشتن: بەلێ', actLaundryNo: '👕 جلك شۆشتن: نا',
      aqiGood: 'باش', aqiMod: 'مامناوەند', aqiBad: 'تۆز/نەساخلەم',
      favSave: '⭐ هەلبگرە', favSaved: '★ دڵخوازە',
      mapTitle: 'نەخشەیێ کوردستانێ، تورکیا و ئەوروپا', searchPlaceholder: 'ل باژێرەکێ بگەڕێ...',
      quakesTitle: 'نێزیکترین عەردلەرزە (USGS Live)', newsTitle: 'نووچەیێن خۆکار',
      settings: 'ڕێکخستن', gps: 'بکارئینانا جهێ من (GPS)', notifBtn: '🔔 چالاککرنا نۆتیفیکەیشنێ',
      alertsOn: '🔔 Alerts: ON', alertsOff: '🔕 Alerts: OFF',
      autoJumpOn: '⚡ Auto-Open: ON', autoJumpOff: '⚡ Auto-Open: OFF',
      floodOn: '🌊 Flood: ON', floodOff: '🌊 Flood: OFF',
      dustWindOn: '💨 Dust/Wind: ON', dustWindOff: '💨 Dust/Wind: OFF',
      fogOn: '🌫️ Fog: ON', fogOff: '🌫️ Fog: OFF',
      floodPopup: (city, country, mm, whenText) => `🌊 مەترسییا لافاوێ: ${city} (${country})<br/>باران: ${mm} mm<br/>کەنگی: ${whenText}`,
      language: 'زمان', tabHome: 'سەرەکی', tabCities: 'باژێر', tabNews: 'نووچە', tabSettings: 'ڕێکخستن',
      max: 'بەرزترین', min: 'نزمترین', windUnit: 'کم/دەمژمێر',
      days: ['ئێکشەم', 'دووشەم', 'سێشەم', 'چوارشەم', 'پێنجشەم', 'ئەینی', 'شەمبی'],
      cond: { clear: 'سامال', nightClear: 'شەڤا سامال', cloud: 'کەمەک عەور', fog: 'تەم', rain: 'باران', snow: 'بەفر', storm: 'بروسکە و باران', overcast: 'عەور' },
      newsRain: (city, country) => `🌧️ ل ${city} (${country}) دێ باران باریت`,
      newsSnow: (city, country) => `❄️ ل ${city} (${country}) دێ بەفر باریت`,
      newsStorm: (city, country) => `⛈️ ل ${city} (${country}) دێ بروسکە و باران بیت`,
      newsFlood: (city, country, mm) => `🌊 مەترسییا لافاوێ ل ${city} (${country}) — باران: ${mm} mm`,
      newsFog: (city, km) => `🌫️ تەم و دیمەنا لاواز ل ${city} (${km} km)`,
      newsTempSwing: (city) => `🌡️ گوهۆڕینا مەزن یا پلەیا گەرمیێ ل ${city}`,
      newsQuake: (mag, place) => `🌋 بیڤەلەرزە ب هێزا ${mag} ل ${place}`,
      newsWhen: (whenText) => `کەنگی: ${whenText}`, newsDist: (km) => `دووری ژ جهێ تە: ${km} km`,
      newsTempRange: (minT, maxT) => `پلە: ${minT}° / ${maxT}°`, newsEmpty: 'نۆکە هیچ ئاگەهدارییەکا مەترسیدار نینە.',
      pwaUpdateText: '🔄 وەشانەکا نوو یا ئەپێ هەیە', pwaUpdateBtn: 'نویکە', shareBtn: '📤 بەلاڤەکرن',
      mountainBtn: '⛰️ شاخاوی', radarOn: '🌧️ ڕادار: چالاک', radarOff: '🌧️ ڕادار: ناچالاک',
      playBtn: '▶️ لێدان', pauseBtn: '⏸️ ڕاوەستان', fxOn: '✨ FX: چالاک', fxOff: '✨ FX: ناچالاک',
      quakesOn: '🌋 عەردلەرزە: چالاک', quakesOff: '🌋 عەردلەرزە: ناچالاک', darkMapBtn: '🌑 نەخشەیێ تاریک',
      scanBtn: '🌡️ پشکنین', filterAll: 'هەمی', filterFlood: '🌊 لافاو', filterQuake: '🌋 عەردلەرزە', filterWeather: '🌧️ کەشوهەوا',
      legendFlood: '🔵 مەترسییا لافاوێ', legendQuake: '🔴 عەردلەرزە', legendDustWind: '💨 تۆز و با', legendFog: '🌫️ تەم و دیمەن', legendRadar: '🌧️ ڕادار', legendMountain: '⛰️ دەڤەرێن شاخاوی'
    };

    const TRANSLATIONS = {
      badini: BASE_BADINI,
      sorani: {
        ...BASE_BADINI, lang: 'ckb', now: 'ئێستا', hourlyTitle: '٢٤ کاتژمێری داهاتوو',
        summaryTitle: 'پێشبینی ناوخۆیی', feels: 'هەستی پلە', humidity: 'شێداری', wind: 'با',
        gusts: 'خێرایی با', rain: 'ئەگەری باران', sunrise: 'هەڵاتنی خۆر', sunset: 'ئاوابوونی خۆر',
        updated: (t) => `نوێکرایەوە: ${t}`, mapTitle: 'نەخشەی کوردستان، تورکیا و ئەوروپا',
        newsTitle: 'هەواڵە خۆکارەکان', settings: 'ڕێکخستن', language: 'زمان',
        tabHome: 'سەرەکی', tabCities: 'شارەکان', tabNews: 'هەواڵ', tabSettings: 'ڕێکخستن',
        days: ['یەکشەم', 'دووشەم', 'سێشەم', 'چوارشەم', 'پێنجشەم', 'هەینی', 'شەممە']
      },
      en: {
        ...BASE_BADINI, dir: 'ltr', lang: 'en', now: 'Now', hourlyTitle: 'Next 24 Hours',
        summaryTitle: 'Local Forecast', feels: 'Feels Like', humidity: 'Humidity', wind: 'Wind',
        gusts: 'Wind Gusts', rain: 'Rain Chance', aqi: 'Air Quality (AQI)', vis: 'Visibility', sunrise: 'Sunrise', sunset: 'Sunset',
        compareCitiesTitle: 'Compare 2 Cities (Live)', routeCheckTitle: 'Route Weather Check', crowdTitle: 'Local Crowd Reports',
        updated: (t) => `Updated: ${t}`, offlineUpdated: (t) => `Offline (Cache): ${t}`,
        diffWarmer: (n) => `${n}° warmer than yesterday`, diffCooler: (n) => `${n}° cooler than yesterday`, diffSame: 'Same as yesterday',
        tipRain: '☂️ Carry an umbrella and watch mountain roads.', tipSnow: '🧥 Dress warm and expect icy roads.',
        tipStorm: '⚡ Thunderstorms; avoid open ridges.', tipClear: '☀️ Great conditions outside.',
        uvLow: '☀️ Low UV: Safe for outdoor trips.', uvMod: '🕶️ Moderate UV: Wear sunglasses & SPF.', uvHigh: '⚠️ High UV: Limit midday sun exposure.',
        fogLow: '🌫️ Fog & low visibility: Drive slowly & use fog lights.', fogOk: '👁️ Road visibility is clear.',
        stopRainYes: (t) => `⏳ Rain/snow expected until ${t}`, stopRainNo: '✅ No ongoing precipitation',
        actTripOk: '🏕️ Trips: Good', actTripNo: '🏕️ Trips: Poor', actDriveOk: '🚗 Driving: Normal', actDriveWarn: '🚗 Driving: Caution',
        actLaundryOk: '👕 Laundry: Yes', actLaundryNo: '👕 Laundry: No', aqiGood: 'Good', aqiMod: 'Moderate', aqiBad: 'Dusty/Poor',
        favSave: '⭐ Save', favSaved: '★ Saved', mapTitle: 'Kurdistan, Turkey & Europe Map', searchPlaceholder: 'Search city...',
        quakesTitle: 'Nearest Earthquakes (USGS Live)', newsTitle: 'Auto Weather & Quake Alerts', settings: 'Settings',
        gps: 'Use My Location (GPS)', notifBtn: '🔔 Enable Notifications', language: 'Language',
        tabHome: 'Home', tabCities: 'Cities', tabNews: 'News', tabSettings: 'Settings', max: 'High', min: 'Low', windUnit: 'km/h',
        days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        cond: { clear: 'Clear', nightClear: 'Clear Night', cloud: 'Partly Cloudy', fog: 'Fog', rain: 'Rain', snow: 'Snow', storm: 'Thunderstorm', overcast: 'Cloudy' },
        newsRain: (c, co) => `🌧️ Rain expected in ${c} (${co})`, newsSnow: (c, co) => `❄️ Snow expected in ${c} (${co})`,
        newsStorm: (c, co) => `⛈️ Thunderstorms in ${c} (${co})`, newsFlood: (c, co, mm) => `🌊 Flood risk in ${c} (${co}) — ${mm} mm`,
        newsFog: (c, km) => `🌫️ Low visibility in ${c} (${km} km)`,
        newsTempSwing: (c) => `🌡️ Big temp swing in ${c}`, newsQuake: (m, p) => `🌋 M ${m} quake near ${p}`,
        newsWhen: (w) => `When: ${w}`, newsDist: (k) => `${k} km away`, newsTempRange: (a, b) => `Temp: ${a}° / ${b}°`, newsEmpty: 'No major alerts right now.',
        pwaUpdateText: '🔄 A new app version is available', pwaUpdateBtn: 'Update', shareBtn: '📤 Share',
        mountainBtn: '⛰️ Mountain', radarOn: '🌧️ Radar: ON', radarOff: '🌧️ Radar: OFF',
        playBtn: '▶️ Play', pauseBtn: '⏸️ Pause', fxOn: '✨ FX: ON', fxOff: '✨ FX: OFF',
        quakesOn: '🌋 Quakes: ON', quakesOff: '🌋 Quakes: OFF', darkMapBtn: '🌑 Dark Map',
        scanBtn: '🌡️ Scan View', filterAll: 'All', filterFlood: '🌊 Flood', filterQuake: '🌋 Quakes', filterWeather: '🌧️ Weather',
        legendFlood: '🔵 Flood Risk', legendQuake: '🔴 Earthquakes', legendDustWind: '💨 Dust & Wind', legendFog: '🌫️ Fog & Visibility', legendRadar: '🌧️ Radar', legendMountain: '⛰️ Mountain Zones'
      },
      ar: { ...BASE_BADINI, lang: 'ar', now: 'الآن', days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] },
      tr: { ...BASE_BADINI, dir: 'ltr', lang: 'tr', now: 'Şimdi', days: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'] },
      fa: { ...BASE_BADINI, lang: 'fa', now: 'اکنون', days: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'] },
      de: { ...BASE_BADINI, dir: 'ltr', lang: 'de', now: 'Jetzt', days: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] },
      fr: { ...BASE_BADINI, dir: 'ltr', lang: 'fr', now: 'Maintenant', days: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] }
    };

    let currentLang = localStorage.getItem('wx_lang') || 'badini';
    let tempUnit = localStorage.getItem('wx_unit') || 'C';
    let windUnitMode = localStorage.getItem('wx_wind_unit') || 'kmh';
    let calmNight = localStorage.getItem('wx_calm_night') === 'on';
    let quietHours = localStorage.getItem('wx_quiet_hours') === 'on';
    let batterySaver = localStorage.getItem('wx_battery_saver') === 'on';
    let soundEnabled = localStorage.getItem('wx_sound') !== 'off';
    let soundVolume = Number(localStorage.getItem('wx_sound_volume') ?? 75) / 100;
    let pmLayerEnabled = true;
    let radarOpacity = Number(localStorage.getItem('wx_radar_opacity') || 65) / 100;
    let measureMode = false, measurePoints = [], measureLine = null;
    let alertsEnabled = localStorage.getItem('wx_alerts') !== 'off';
    let autoJumpToNews = localStorage.getItem('wx_auto_jump') !== 'off';
    let floodEnabled = true, dustWindEnabled = true, fogEnabled = true, quakesEnabled = true, radarEnabled = true;
    let darkMapTiles = localStorage.getItem('wx_dark_map') !== 'off';
    let newsFilter = 'all', floodLayer = null, dustWindLayer = null, fogLayer = null, pmLayer = null, mountainLayer = null, mountainVisible = false;
    let pendingAlertTarget = null, allNewsItems = [], latestQuakes = [];
    let weatherData = null, aqiValue = null, uvMaxValue = null, visibilityKm = null, waitingWorker = null;
    let currentCoords = { lat: 36.8669, lon: 42.9503, label: 'دهۆک، کوردستان' };
    let todayIndex = 0, selectedDay = 0;
    let map = null, marker = null, cityMarkersLayer = null, quakeLayer = null;
    let radarFrames = [], radarHost = 'https://tilecache.rainviewer.com', radarIndex = 0, radarLayer = null, radarTimer = null;
    const tempCache = new Map();

    const DEFAULT_FAVS = [
      { name: 'Duhok', lat: 36.8669, lon: 42.9503 },
      { name: 'Erbil', lat: 36.1911, lon: 44.0092 },
      { name: 'Sulaymaniyah', lat: 35.5558, lon: 45.4351 }
    ];
    let favorites = JSON.parse(localStorage.getItem('wx_favs') || 'null') || DEFAULT_FAVS;
    let crowdReports = JSON.parse(localStorage.getItem('wx_crowd') || '[]');

    const WeatherSound = (() => {
      let ctx = null, masterGain = null, noiseSource = null, currentMode = 'off';
      let thunderTimer = null, floodPulseTimer = null;

      function isQuietNow() {
        if (!quietHours) return false;
        const h = new Date().getHours();
        return h >= 23 || h < 6;
      }

      function createNoiseBuffer(audioCtx) {
        const len = audioCtx.sampleRate * 3;
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2 + white * 0.18) * 0.25;
        }
        return buf;
      }

      function ensureContext() {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.0001;
          masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
      }

      function clearTimers() {
        clearInterval(thunderTimer); thunderTimer = null;
        clearInterval(floodPulseTimer); floodPulseTimer = null;
      }

      function playThunderBurst() {
        if (!ctx || !masterGain || !soundEnabled || batterySaver || isQuietNow()) return;
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = createNoiseBuffer(ctx);
        src.loop = false;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(240, now);
        filter.frequency.exponentialRampToValueAtTime(55, now + 2.2);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.45, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

        src.connect(filter); filter.connect(g); g.connect(masterGain);
        src.start(now); src.stop(now + 2.5);
      }

      function playFloodPulse() {
        if (!ctx || !masterGain || !soundEnabled || batterySaver || isQuietNow()) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(330, now + 0.18);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.14, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.connect(g); g.connect(masterGain);
        osc.start(now); osc.stop(now + 0.45);
      }

      function stop() {
        clearTimers();
        currentMode = 'off';
        if (noiseSource) {
          try { noiseSource.stop(); noiseSource.disconnect(); } catch {}
          noiseSource = null;
        }
        if (masterGain && ctx) {
          masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
        }
      }

      function setVolume(vol) {
        soundVolume = Math.max(0, Math.min(1, Number(vol)));
        if (masterGain && ctx && currentMode !== 'off' && soundEnabled && !batterySaver && !isQuietNow()) {
          masterGain.gain.setTargetAtTime(Math.max(0.0001, soundVolume), ctx.currentTime, 0.08);
        }
      }

      function startMode(mode) {
        if (!soundEnabled || batterySaver || isQuietNow()) { stop(); return; }
        if (currentMode === mode && noiseSource) return;
        const audioCtx = ensureContext();
        if (!audioCtx) return;

        stop();
        currentMode = mode;

        const src = audioCtx.createBufferSource();
        src.buffer = createNoiseBuffer(audioCtx);
        src.loop = true;

        const filter = audioCtx.createBiquadFilter();
        const modeGain = audioCtx.createGain();

        if (mode === 'flood') {
          filter.type = 'lowpass';
          filter.frequency.value = 340;
          modeGain.gain.value = 0.55;
          floodPulseTimer = setInterval(playFloodPulse, 4200);
          playFloodPulse();
        } else if (mode === 'storm') {
          filter.type = 'bandpass';
          filter.frequency.value = 1150;
          filter.Q.value = 0.65;
          modeGain.gain.value = 0.42;
          thunderTimer = setInterval(() => { if (Math.random() < 0.65) playThunderBurst(); }, 6500);
          playThunderBurst();
        } else if (mode === 'snow') {
          filter.type = 'lowpass';
          filter.frequency.value = 520;
          modeGain.gain.value = 0.24;
        } else if (mode === 'rain') {
          filter.type = 'bandpass';
          filter.frequency.value = 1450;
          filter.Q.value = 0.7;
          modeGain.gain.value = 0.36;
        } else {
          return;
        }

        src.connect(filter);
        filter.connect(modeGain);
        modeGain.connect(masterGain);
        masterGain.gain.setTargetAtTime(Math.max(0.0001, soundVolume), audioCtx.currentTime, 0.25);
        src.start();
        noiseSource = src;
      }

      function playForCode(code = 0, hasFlood = false) {
        if (hasFlood) return startMode('flood');
        if (code >= 95) return startMode('storm');
        if ((code >= 71 && code <= 77) || code === 85 || code === 86) return startMode('snow');
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return startMode('rain');
        stop();
      }

      function playTone(type) {
        startMode(type || 'rain');
      }

      return { playForCode, playTone, stop, setVolume };
    })();

    function tDict() { return TRANSLATIONS[currentLang] || BASE_BADINI; }
    function fmtTemp(cVal) {
      if (cVal == null || Number.isNaN(Number(cVal))) return '--°';
      const n = Number(cVal);
      return tempUnit === 'F' ? `${Math.round(n * 9 / 5 + 32)}°F` : `${Math.round(n)}°`;
    }
    function fmtWind(kmh) {
      const n = Number(kmh || 0);
      if (windUnitMode === 'ms') return `${(n / 3.6).toFixed(1)} m/s`;
      if (windUnitMode === 'mph') return `${Math.round(n * 0.621371)} mph`;
      return `${Math.round(n)} km/h`;
    }

    function applyVisualModes() {
      document.body.classList.toggle('calm-night', calmNight);
      document.getElementById('btnUnitToggle').textContent = `🌡️ °${tempUnit}`;
      document.getElementById('btnWindUnitToggle').textContent = `💨 ${windUnitMode === 'ms' ? 'm/s' : windUnitMode === 'mph' ? 'mph' : 'km/h'}`;
      document.getElementById('btnCalmNightToggle').classList.toggle('active', calmNight);
      document.getElementById('btnQuietHoursToggle').classList.toggle('active', quietHours);
      document.getElementById('btnBatterySaverToggle').classList.toggle('active', batterySaver);
      document.getElementById('btnToggleSound').classList.toggle('active', soundEnabled);
      document.getElementById('btnToggleSound').textContent = soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
      document.getElementById('soundVolumeRange').value = String(Math.round(soundVolume * 100));
      document.getElementById('radarOpacityRange').value = String(Math.round(radarOpacity * 100));
    }

    function renderCrowdFeed() {
      const el = document.getElementById('crowdFeed');
      if (!el) return;
      if (!crowdReports.length) { el.innerHTML = '<div class="crowd-item">هیچ ڕاپۆرتەکا ناڤخۆیی نینە.</div>'; return; }
      el.innerHTML = crowdReports.slice(0, 5).map(r => `<div class="crowd-item">${r.text} • <span style="color:var(--muted)">${r.city} (${r.time})</span></div>`).join('');
    }

    function populateRouteSelects() {
      const fromSel = document.getElementById('routeFromSelect'), toSel = document.getElementById('routeToSelect');
      if (!fromSel || !toSel || fromSel.options.length) return;
      const list = GLOBAL_PLACES.slice(0, 12);
      fromSel.innerHTML = list.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
      toSel.innerHTML = list.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
      const amediIdx = list.findIndex(p => p.name === 'Amedi');
      toSel.value = String(amediIdx >= 0 ? amediIdx : 3);
    }

    async function checkRouteWeather() {
      const list = GLOBAL_PLACES.slice(0, 12);
      const from = list[Number(document.getElementById('routeFromSelect').value)] || list[0];
      const to = list[Number(document.getElementById('routeToSelect').value)] || list[3];
      const out = document.getElementById('routeCheckResult');
      out.textContent = '...';
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${from.lat},${to.lat}&longitude=${from.lon},${to.lon}&current=temperature_2m,wind_speed_10m,visibility,weather_code&timezone=auto`);
        const json = await res.json(), arr = Array.isArray(json) ? json : [json];
        const a = arr[0]?.current || {}, b = arr[1]?.current || {};
        const visA = ((a.visibility ?? 10000) / 1000).toFixed(1), visB = ((b.visibility ?? 10000) / 1000).toFixed(1);
        const dist = distanceKm(from.lat, from.lon, to.lat, to.lon);
        const warn = Number(visA) <= 2 || Number(visB) <= 2 || (a.weather_code ?? 0) >= 51 || (b.weather_code ?? 0) >= 51;
        out.innerHTML = `${warn ? '⚠️ هشیاری ل سەر ڕێکێ' : '✅ ڕێک ئاسایی یە'} (${dist} km)<br/>${from.name}: ${fmtTemp(a.temperature_2m)} • 👁️ ${visA} km • 💨 ${fmtWind(a.wind_speed_10m)}<br/>${to.name}: ${fmtTemp(b.temperature_2m)} • 👁️ ${visB} km • 💨 ${fmtWind(b.wind_speed_10m)}`;
      } catch { out.textContent = '--'; }
    }

    function populateCompareSelect() {
      const sel = document.getElementById('compareCitySelect');
      if (!sel || sel.options.length) return;
      const candidates = GLOBAL_PLACES.slice(0, 16);
      sel.innerHTML = candidates.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
      const erbilIdx = candidates.findIndex(p => p.name === 'Erbil');
      sel.value = String(erbilIdx >= 0 ? erbilIdx : 1);
    }

    async function refreshCityComparison() {
      const sel = document.getElementById('compareCitySelect'), leftEl = document.getElementById('compareLeft'), rightEl = document.getElementById('compareRight');
      if (!sel || !leftEl || !rightEl) return;
      const candidates = GLOBAL_PLACES.slice(0, 16), other = candidates[Number(sel.value)] || candidates[1];
      const leftTemp = weatherData?.current ? fmtTemp(weatherData.current.temperature_2m) : '--°';
      const leftWind = weatherData?.current ? fmtWind(weatherData.current.wind_speed_10m) : '--';
      leftEl.innerHTML = `<strong>${currentCoords.label.split(',')[0]}</strong><br/>🌡️ ${leftTemp} • 💨 ${leftWind}`;
      try {
        const [wxRes, aqRes] = await Promise.all([
          fetch(`https://api.open-meteo.com/v1/forecast?latitude=${other.lat}&longitude=${other.lon}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`),
          fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${other.lat}&longitude=${other.lon}&current=us_aqi`)
        ]);
        const wx = await wxRes.json(), aq = await aqRes.json();
        const t = wx.current?.temperature_2m ?? 0, w = wx.current?.wind_speed_10m ?? 0, aqi = aq.current?.us_aqi ?? '--';
        const [icon] = codeInfo(wx.current?.weather_code ?? 0, 1);
        const diff = weatherData?.current ? Math.round(t - weatherData.current.temperature_2m) : 0;
        rightEl.innerHTML = `<strong>${icon} ${other.name} (${diff >= 0 ? '+' : ''}${diff}°)</strong><br/>🌡️ ${fmtTemp(t)} • 💨 ${fmtWind(w)} • AQI ${aqi}`;
      } catch { rightEl.innerHTML = `<strong>${other.name}</strong><br/>--`; }
    }

    function renderFavorites() {
      const bar = document.getElementById('favBar');
      if (!bar) return;
      const d = tDict();
      const exists = favorites.some(f => Math.abs(f.lat - currentCoords.lat) < 0.08 && Math.abs(f.lon - currentCoords.lon) < 0.08);
      bar.innerHTML =
        favorites.map(f => `<button type="button" class="map-btn" data-fav="${f.lat},${f.lon},${f.name}">★ ${f.name}</button>`).join('') +
        `<button type="button" class="map-btn ${exists ? 'active' : ''}" id="btnToggleFav">${exists ? d.favSaved : d.favSave}</button>`;
      bar.querySelectorAll('[data-fav]').forEach(btn => btn.addEventListener('click', () => {
        const [lat, lon, ...parts] = btn.dataset.fav.split(',');
        loadWeather(Number(lat), Number(lon), parts.join(','), true);
      }));
      document.getElementById('btnToggleFav')?.addEventListener('click', () => {
        const idx = favorites.findIndex(f => Math.abs(f.lat - currentCoords.lat) < 0.08 && Math.abs(f.lon - currentCoords.lon) < 0.08);
        if (idx >= 0) favorites.splice(idx, 1);
        else favorites.push({ name: currentCoords.label.split(',')[0].trim(), lat: currentCoords.lat, lon: currentCoords.lon });
        localStorage.setItem('wx_favs', JSON.stringify(favorites.slice(0, 6)));
        renderFavorites();
      });
    }

    function formatDayHour(isoStr) {
      if (!isoStr) return '--';
      const dt = new Date(isoStr);
      if (Number.isNaN(dt.getTime())) return isoStr;
      return `${tDict().days[dt.getDay()]} (${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}) ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
    }

    function switchTab(tab) {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      ['home', 'cities', 'news', 'settings'].forEach(t => document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab));
      if (tab === 'cities') { initMap(); setTimeout(() => { map.invalidateSize(); MapFX.resize(); }, 150); }
      if (tab === 'news') buildAutoNewsFeed();
    }

    const WeatherFX = (() => {
      const canvas = document.getElementById('weatherFx'), ctx = canvas.getContext('2d');
      let w = 0, h = 0, dpr = 1, mode = 'night', drops = [], flashAlpha = 0;
      function resize() { dpr = Math.min(window.devicePixelRatio || 1, 2); w = canvas.width = Math.floor(window.innerWidth * dpr); h = canvas.height = Math.floor(window.innerHeight * dpr); }
      function seed(n, type) {
        if (batterySaver) { drops = []; return; }
        drops = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, len: type === 'snow' ? 4 : 16, spd: type === 'snow' ? 1.4 : 12, drift: type === 'snow' ? 0.5 : -2.2, r: 2.5, a: 0.45 }));
      }
      function setWeather(code = 0, isDay = 1) {
        document.body.classList.remove('wx-day-clear', 'wx-day-rain', 'wx-rain', 'wx-snow', 'wx-storm', 'wx-night');
        if (code >= 95) { mode = 'storm'; document.body.classList.add('wx-storm'); seed(130, 'rain'); }
        else if ((code >= 71 && code <= 77) || code === 85 || code === 86) { mode = 'snow'; document.body.classList.add('wx-snow'); seed(95, 'snow'); }
        else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) { mode = isDay ? 'sun-rain' : 'rain'; document.body.classList.add(isDay ? 'wx-day-rain' : 'wx-rain'); seed(115, 'rain'); }
        else if (isDay) { mode = 'sun'; document.body.classList.add('wx-day-clear'); drops = []; }
        else { mode = 'night'; document.body.classList.add('wx-night'); seed(40, 'stars'); }
      }
      function loop() {
        ctx.clearRect(0, 0, w, h);
        if (!batterySaver) {
          if (mode === 'rain' || mode === 'sun-rain' || mode === 'storm') {
            ctx.strokeStyle = 'rgba(180,220,255,0.42)'; ctx.lineWidth = 1.2 * dpr;
            for (const p of drops) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.drift * dpr, p.y + p.len * dpr); ctx.stroke(); p.x += p.drift * dpr; p.y += p.spd * dpr; if (p.y > h) { p.x = Math.random() * w; p.y = -20; } }
          } else if (mode === 'snow') {
            ctx.fillStyle = 'rgba(255,255,255,0.82)';
            for (const p of drops) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2); ctx.fill(); p.x += p.drift * dpr; p.y += p.spd * dpr; if (p.y > h) { p.x = Math.random() * w; p.y = -10; } }
          } else if (mode === 'night') {
            for (const p of drops) { ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 * dpr, 0, Math.PI * 2); ctx.fill(); }
          }
          if (mode === 'storm' && Math.random() < 0.004) flashAlpha = 0.35;
          if (flashAlpha > 0) { ctx.fillStyle = `rgba(220,235,255,${flashAlpha})`; ctx.fillRect(0, 0, w, h); flashAlpha *= 0.86; }
        }
        requestAnimationFrame(loop);
      }
      window.addEventListener('resize', resize); resize(); setWeather(0, 1); loop();
      return { setWeather };
    })();

    const MapFX = (() => {
      const canvas = document.getElementById('mapFxCanvas'), ctx = canvas.getContext('2d');
      let enabled = true, fxMode = 'none', items = [], boltAlpha = 0;
      function resize() { const r = canvas.parentElement?.getBoundingClientRect(); if (!r) return; canvas.width = Math.max(1, Math.floor(r.width)); canvas.height = Math.max(1, Math.floor(r.height)); }
      function drawHeart(x, y, s, color) {
        ctx.save(); ctx.translate(x, y); ctx.fillStyle = color; ctx.beginPath();
        ctx.moveTo(0, s * 0.35); ctx.bezierCurveTo(-s * 0.6, -s * 0.35, -s * 1.1, s * 0.3, 0, s);
        ctx.bezierCurveTo(s * 1.1, s * 0.3, s * 0.6, -s * 0.35, 0, s * 0.35); ctx.fill(); ctx.restore();
      }
      function setMode(code = 0) {
        if (!enabled || batterySaver) { fxMode = 'none'; items = []; return; }
        if (code >= 95) fxMode = 'storm'; else if ((code >= 71 && code <= 77) || code === 85 || code === 86) fxMode = 'snow'; else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) fxMode = 'rain'; else { fxMode = 'none'; items = []; return; }
        items = Array.from({ length: 30 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: 5 + Math.random() * 5, vy: 1.6 + Math.random() * 2.2 }));
      }
      function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (enabled && !batterySaver && fxMode !== 'none') {
          for (const it of items) {
            const col = fxMode === 'snow' ? 'rgba(240,249,255,0.85)' : fxMode === 'storm' ? 'rgba(250,204,21,0.78)' : 'rgba(56,189,248,0.72)';
            drawHeart(it.x, it.y, it.s, col); it.y += it.vy; if (it.y > canvas.height + 14) { it.y = -14; it.x = Math.random() * canvas.width; }
          }
          if (fxMode === 'storm' && Math.random() < 0.015) boltAlpha = 0.9;
          if (boltAlpha > 0) { ctx.strokeStyle = `rgba(250,204,21,${boltAlpha})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(canvas.width * 0.55, 0); ctx.lineTo(canvas.width * 0.52, 75); ctx.lineTo(canvas.width * 0.57, 130); ctx.stroke(); boltAlpha *= 0.84; }
        }
        requestAnimationFrame(loop);
      }
      resize(); loop();
      return { setMode, resize, setEnabled(v) { enabled = v; if (!v) ctx.clearRect(0, 0, canvas.width, canvas.height); } };
    })();

    function showToast(msg) {
      const b = document.getElementById('toastBanner');
      document.getElementById('toastText').textContent = msg;
      b.classList.remove('hidden');
      clearTimeout(showToast._t); showToast._t = setTimeout(() => b.classList.add('hidden'), 6500);
    }

    function openAlertTarget(target) {
      if (!target) { switchTab('news'); return; }
      loadWeather(target.lat, target.lon, target.label, false);
      switchTab('cities');
      setTimeout(() => { if (map) map.setView([target.lat, target.lon], 8); }, 200);
    }

    function sendMobileAlert(key, title, body, target = null) {
      if (!alertsEnabled) return;
      const seenKey = `wx_alert_${key}`;
      if (Date.now() - Number(localStorage.getItem(seenKey) || 0) < 6 * 60 * 60 * 1000) return;
      localStorage.setItem(seenKey, String(Date.now()));
      pendingAlertTarget = target;
      showToast(`${title} — ${body}`);
      if ('Notification' in window && Notification.permission === 'granted' && !quietHours) {
        try { const n = new Notification(title, { body, icon: './icon.svg' }); n.onclick = () => { window.focus(); openAlertTarget(target); }; } catch {}
      }
      if (autoJumpToNews) { clearTimeout(sendMobileAlert._j); sendMobileAlert._j = setTimeout(() => switchTab('news'), 1800); }
    }

    function distanceKm(lat1, lon1, lat2, lon2) {
      const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function codeInfo(code, isDay = 1) {
      const c = tDict().cond;
      if (code === 0) return [isDay ? '☀️' : '🌙', isDay ? c.clear : c.nightClear];
      if (code <= 3) return [isDay ? '⛅' : '☁️', c.cloud];
      if (code <= 48) return ['🌫️', c.fog];
      if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return ['🌧️', c.rain];
      if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['❄️', c.snow];
      if (code >= 95) return ['⛈️', c.storm];
      return ['☁️', c.overcast];
    }

    function applyLanguage(lang) {
      currentLang = TRANSLATIONS[lang] ? lang : 'badini';
      localStorage.setItem('wx_lang', currentLang);
      const d = tDict();
      document.documentElement.lang = d.lang; document.documentElement.dir = d.dir;
      const keyMap = {
        nowLabel:'now', hourlyTitle:'hourlyTitle', summaryTitleLabel:'summaryTitle', feelsTitle:'feels',
        humidityTitle:'humidity', windTitle:'wind', gustsTitle:'gusts', rainTitle:'rain', aqiTitle:'aqi',
        uvTitle:'uv', visTitle:'vis', sunriseTitle:'sunrise', sunsetTitle:'sunset',
        compareCitiesTitle:'compareCitiesTitle', routeCheckTitle:'routeCheckTitle', crowdTitle:'crowdTitle',
        mapTitleLabel:'mapTitle', quakesTitleLabel:'quakesTitle', newsTitleLabel:'newsTitle',
        settingsTitle:'settings', langLabel:'language'
      };
      Object.entries(keyMap).forEach(([id, key]) => { const el = document.getElementById(id); if (el) el.textContent = d[key]; });
      document.getElementById('citySearchInput').placeholder = d.searchPlaceholder;
      document.getElementById('btnLocate').textContent = d.gps;
      document.getElementById('btnEnableNotif').textContent = d.notifBtn;
      document.getElementById('btnAlertsToggle').textContent = alertsEnabled ? d.alertsOn : d.alertsOff;
      document.getElementById('btnAutoJumpToggle').textContent = autoJumpToNews ? d.autoJumpOn : d.autoJumpOff;
      document.getElementById('btnToggleFlood').textContent = floodEnabled ? d.floodOn : d.floodOff;
      document.getElementById('btnToggleDustWind').textContent = dustWindEnabled ? d.dustWindOn : d.dustWindOff;
      document.getElementById('btnToggleFog').textContent = fogEnabled ? d.fogOn : d.fogOff;
      document.getElementById('pwaUpdateText').textContent = d.pwaUpdateText;
      document.getElementById('btnApplyUpdate').textContent = d.pwaUpdateBtn;
      document.getElementById('btnShareWeather').textContent = d.shareBtn;
      document.getElementById('btnMountainZones').textContent = d.mountainBtn;
      document.getElementById('btnToggleRadar').textContent = radarEnabled ? d.radarOn : d.radarOff;
      document.getElementById('btnPlayRadar').textContent = radarTimer ? d.pauseBtn : d.playBtn;
      document.getElementById('btnToggleFx').textContent = document.getElementById('btnToggleFx').classList.contains('active') ? d.fxOn : d.fxOff;
      document.getElementById('btnToggleQuakes').textContent = quakesEnabled ? d.quakesOn : d.quakesOff;
      document.getElementById('btnMapTheme').textContent = d.darkMapBtn;
      document.getElementById('btnScanArea').textContent = d.scanBtn;
      document.querySelector('.news-filter[data-filter="all"]').textContent = d.filterAll;
      document.querySelector('.news-filter[data-filter="flood"]').textContent = d.filterFlood;
      document.querySelector('.news-filter[data-filter="quake"]').textContent = d.filterQuake;
      document.querySelector('.news-filter[data-filter="weather"]').textContent = d.filterWeather;
      document.getElementById('legendFlood').textContent = d.legendFlood;
      document.getElementById('legendQuake').textContent = d.legendQuake;
      document.getElementById('legendDustWind').textContent = d.legendDustWind;
      document.getElementById('legendFog').textContent = d.legendFog;
      document.getElementById('legendRadar').textContent = d.legendRadar;
      document.getElementById('legendMountain').textContent = d.legendMountain;
      const navMap = { home: d.tabHome, cities: d.tabCities, news: d.tabNews, settings: d.tabSettings };
      document.querySelectorAll('.nav-btn').forEach(btn => { if (navMap[btn.dataset.tab]) btn.textContent = navMap[btn.dataset.tab]; });
      document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));
      applyVisualModes();
      renderFavorites();
      if (weatherData) renderDay(selectedDay);
      renderQuakesList(); buildAutoNewsFeed(); refreshCityComparison(); renderCrowdFeed();
      if (map) {
        if (floodEnabled) refreshFloodMarkers();
        if (dustWindEnabled) refreshDustWindAlerts();
        if (fogEnabled) refreshFogAlerts();
        if (pmLayerEnabled) refreshPmLayer();
      }
    }

    async function loadRadarFrames() {
      try {
        const data = await (await fetch('https://api.rainviewer.com/public/weather-maps.json')).json();
        radarHost = data.host || radarHost;
        const past = data.radar?.past || [], nowcast = data.radar?.nowcast || [];
        radarFrames = [...past, ...nowcast];
        if (radarFrames.length) { radarIndex = Math.max(0, past.length - 1); showRadarFrame(radarIndex); }
      } catch {}
    }

    function showRadarFrame(idx) {
      if (!map || !radarFrames.length) return;
      radarIndex = (idx + radarFrames.length) % radarFrames.length;
      const frame = radarFrames[radarIndex];
      if (radarLayer) map.removeLayer(radarLayer);
      if (radarEnabled) radarLayer = L.tileLayer(`${radarHost}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`, { opacity: radarOpacity, zIndex: 450 }).addTo(map);
      document.getElementById('radarTimeLabel').textContent = new Date(frame.time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function toggleRadarPlay() {
      const btn = document.getElementById('btnPlayRadar'), d = tDict();
      if (radarTimer) { clearInterval(radarTimer); radarTimer = null; btn.textContent = d.playBtn; btn.classList.remove('active'); }
      else { btn.textContent = d.pauseBtn; btn.classList.add('active'); radarTimer = setInterval(() => showRadarFrame(radarIndex + 1), 650); }
    }

    function findFirstEventTime(hourly, predicate) {
      if (!hourly?.time || !hourly?.weather_code) return null;
      for (let i = 0; i < hourly.time.length; i++) if (predicate(hourly.weather_code[i], hourly.precipitation?.[i] ?? 0)) return hourly.time[i];
      return null;
    }

    function computeStopRainText(hourly) {
      const d = tDict();
      if (!hourly?.time || !hourly?.precipitation) return d.stopRainNo;
      const now = Date.now();
      let started = false;
      for (let i = 0; i < hourly.time.length; i++) {
        if (new Date(hourly.time[i]).getTime() < now) continue;
        const wet = (hourly.precipitation[i] ?? 0) >= 0.4 || (hourly.weather_code?.[i] ?? 0) >= 51;
        if (wet) started = true;
        else if (started) { const dt = new Date(hourly.time[i]); return d.stopRainYes(`${String(dt.getHours()).padStart(2, '0')}:00`); }
      }
      return d.stopRainNo;
    }

    function renderSparkline(temps, startIdx) {
      const svg = document.getElementById('hourlySparkSvg');
      if (!svg || !temps?.length) return;
      const slice = temps.slice(startIdx, startIdx + 12);
      const min = Math.min(...slice), max = Math.max(...slice), span = Math.max(1, max - min);
      const pts = slice.map((v, i) => {
        const x = (i / Math.max(1, slice.length - 1)) * 580 + 10;
        const y = 50 - ((v - min) / span) * 38;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      svg.innerHTML = `<polyline fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" points="${pts}" />`;
    }

    function renderDays() {
      const d = weatherData.daily, dict = tDict(), row = document.getElementById('daysRow');
      const startIdx = Math.max(0, d.time.length - 7);
      todayIndex = startIdx;
      row.innerHTML = '';
      for (let idx = startIdx; idx < d.time.length; idx++) {
        const dt = new Date(d.time[idx] + 'T12:00:00');
        const maxT = fmtTemp(d.temperature_2m_max[idx]), minT = fmtTemp(d.temperature_2m_min[idx]);
        const [dIcon] = codeInfo(d.weather_code[idx], 1), [nIcon] = codeInfo(d.weather_code[idx], 0);
        const el = document.createElement('div');
        el.className = `day-card ${idx === selectedDay ? 'active' : ''}`;
        el.innerHTML = `<div class="day-split"><div class="mini-box">${dIcon}${maxT}</div><div class="mini-box">${nIcon}${minT}</div></div><div class="day-name">${dict.days[dt.getDay()]}</div>`;
        el.onclick = () => renderDay(idx);
        row.appendChild(el);
      }
    }

    function renderHourly() {
      const h = weatherData?.hourly, row = document.getElementById('hourlyRow');
      if (!h?.time || !row) return;
      const now = Date.now();
      let startIdx = h.time.findIndex(t => new Date(t).getTime() >= now);
      if (startIdx < 0) startIdx = 0;
      renderSparkline(h.temperature_2m || [], startIdx);
      row.innerHTML = h.time.slice(startIdx, startIdx + 12).map((iso, i) => {
        const idx = startIdx + i, dt = new Date(iso);
        const [icon] = codeInfo(h.weather_code?.[idx] ?? 0, 1);
        return `<div class="hour-chip"><div>${String(dt.getHours()).padStart(2, '0')}:00</div><div style="font-size:18px;margin:3px 0;">${icon}</div><div><strong>${fmtTemp(h.temperature_2m?.[idx] ?? 0)}</strong></div><div style="color:#93c5fd;">💧 ${h.precipitation_probability?.[idx] ?? 0}%</div></div>`;
      }).join('');
    }

    function renderDay(idx) {
      selectedDay = idx; renderDays(); renderHourly();
      const dict = tDict(), d = weatherData.daily, c = weatherData.current, isDay = c.is_day ?? 1;
      const [cIcon, cText] = codeInfo(c.weather_code, isDay), [dIcon, dText] = codeInfo(d.weather_code[idx], 1);
      const activeCode = idx === todayIndex ? c.weather_code : d.weather_code[idx];
      WeatherFX.setWeather(activeCode, idx === todayIndex ? isDay : 1);
      MapFX.setMode(activeCode);
      WeatherSound.playForCode(activeCode, (d.precipitation_sum?.[todayIndex] ?? 0) >= 30);

      const dayTemp = fmtTemp(d.temperature_2m_max[idx]), nightTemp = fmtTemp(d.temperature_2m_min[idx]);
      document.getElementById('heroTemp').textContent = idx === todayIndex ? fmtTemp(c.temperature_2m) : dayTemp;
      document.getElementById('heroIcon').textContent = idx === todayIndex ? cIcon : dIcon;
      document.getElementById('nowCond').textContent = `${cIcon} ${cText}`;
      document.getElementById('nowTemp').textContent = fmtTemp(c.temperature_2m);
      document.getElementById('summaryText').textContent = `${dText} — ${dict.max} ${dayTemp} / ${dict.min} ${nightTemp}`;
      document.getElementById('feelsVal').textContent = fmtTemp(c.apparent_temperature ?? c.temperature_2m);
      document.getElementById('humidityVal').textContent = (c.relative_humidity_2m ?? '--') + '%';
      const windVal = Math.round(c.wind_speed_10m ?? 0), gustVal = Math.round(c.wind_gusts_10m ?? windVal);
      document.getElementById('windVal').textContent = fmtWind(windVal);
      document.getElementById('gustsVal').textContent = fmtWind(gustVal);
      const rainProb = d.precipitation_probability_max[idx] ?? 0;
      document.getElementById('rainVal').textContent = `${rainProb}%`;
      document.getElementById('sunriseVal').textContent = (d.sunrise[idx] || '').slice(11, 16) || '--';
      document.getElementById('sunsetVal').textContent = (d.sunset[idx] || '').slice(11, 16) || '--';

      const diff = Math.round((d.temperature_2m_max[todayIndex] ?? 0) - (d.temperature_2m_max[0] ?? 0));
      document.getElementById('compareLabel').textContent = diff > 0 ? dict.diffWarmer(diff) : diff < 0 ? dict.diffCooler(Math.abs(diff)) : dict.diffSame;
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      document.getElementById('updatedLabel').textContent = navigator.onLine ? dict.updated(nowTime) : dict.offlineUpdated(nowTime);

      const aqiTxt = aqiValue == null ? '--' : aqiValue <= 50 ? dict.aqiGood : aqiValue <= 100 ? dict.aqiMod : dict.aqiBad;
      document.getElementById('aqiPill').textContent = `🌫️ AQI ${aqiValue ?? '--'}`;
      document.getElementById('aqiVal').textContent = aqiValue != null ? `${aqiValue} (${aqiTxt})` : '--';

      const uvVal = uvMaxValue != null ? Math.round(uvMaxValue) : null;
      document.getElementById('uvPill').textContent = `☀️ UV ${uvVal ?? '--'}`;
      document.getElementById('uvVal').textContent = uvVal != null ? `${uvVal}` : '--';
      document.getElementById('uvTipText').textContent = uvVal == null ? '' : uvVal >= 7 ? dict.uvHigh : uvVal >= 3 ? dict.uvMod : dict.uvLow;

      const visVal = visibilityKm != null ? Number(visibilityKm.toFixed(1)) : null;
      document.getElementById('visPill').textContent = `👁️ ${visVal != null ? visVal + ' km' : '--'}`;
      document.getElementById('visVal').textContent = visVal != null ? `${visVal} km` : '--';
      const isFoggy = (visVal != null && visVal <= 2.0) || (activeCode >= 45 && activeCode <= 48);
      document.getElementById('fogTipText').textContent = isFoggy ? dict.fogLow : dict.fogOk;

      let tip = dict.tipClear;
      if (activeCode >= 95) tip = dict.tipStorm;
      else if ((activeCode >= 71 && activeCode <= 77) || activeCode === 85 || activeCode === 86) tip = dict.tipSnow;
      else if ((activeCode >= 51 && activeCode <= 67) || (activeCode >= 80 && activeCode <= 82)) tip = dict.tipRain;
      document.getElementById('smartTipText').textContent = tip;
      document.getElementById('bestWindowText').textContent = '🕒 باشترین دەم بۆ گەڕیانێ: ١٦:٠٠ - ١٨:٠٠';
      document.getElementById('healthCardText').textContent = `💧 ئاڤڤەخوارن: ${c.temperature_2m >= 28 ? 'زۆر پێدڤی یە' : 'ئاسایی'} • 🧴 پێست: ${uvVal >= 6 ? 'پاراستن پێدڤی یە' : 'ئاسایی'}`;
      document.getElementById('stopRainText').textContent = computeStopRainText(weatherData.hourly);

      const isWet = activeCode >= 51 || rainProb >= 60;
      document.getElementById('actTrip').textContent = (activeCode >= 95 || gustVal >= 55 || (uvVal != null && uvVal >= 10)) ? dict.actTripNo : dict.actTripOk;
      document.getElementById('actDrive').textContent = (isFoggy || isWet || gustVal >= 50) ? dict.actDriveWarn : dict.actDriveOk;
      document.getElementById('actLaundry').textContent = isWet ? dict.actLaundryNo : dict.actLaundryOk;
    }

    async function shareWeatherCard() {
      const text = `${currentCoords.label}: ${document.getElementById('heroTemp').textContent} | ${document.getElementById('summaryText').textContent} | ${document.getElementById('smartTipText').textContent}`;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1080; canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 1080, 1080);
        g.addColorStop(0, '#0b1730'); g.addColorStop(1, '#2563eb');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080);
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 64px system-ui, sans-serif';
        ctx.fillText(currentCoords.label, 80, 180);
        ctx.font = 'bold 180px system-ui, sans-serif';
        ctx.fillText(document.getElementById('heroTemp').textContent, 80, 420);
        ctx.font = '44px system-ui, sans-serif';
        ctx.fillText(document.getElementById('summaryText').textContent, 80, 560);
        ctx.fillText(document.getElementById('aqiPill').textContent + '  |  ' + document.getElementById('uvPill').textContent, 80, 650);
        ctx.font = '34px system-ui, sans-serif'; ctx.fillStyle = '#bae6fd';
        ctx.fillText('Weather Map • Open-Meteo & USGS', 80, 960);
        const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
        const file = new File([blob], 'weather-card.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ title: 'Weather Map', text, files: [file] }); return; }
      } catch {}
      if (navigator.share) { try { await navigator.share({ title: 'Weather Map', text }); return; } catch {} }
      await navigator.clipboard?.writeText(text); showToast('📋 کۆپی بوو');
    }

    async function loadAqi(lat, lon) {
      try { const data = await (await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`)).json(); aqiValue = data.current?.us_aqi ?? null; } catch { aqiValue = null; }
    }

    async function loadWeather(lat, lon, label, switchToHome = true) {
      currentCoords = { lat, lon, label };
      document.getElementById('placeLabel').textContent = label;
      renderFavorites();
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&past_days=1&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_gusts_10m,visibility&hourly=temperature_2m,weather_code,precipitation,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,sunrise,sunset&timezone=auto`;
        weatherData = await (await fetch(url)).json();
        localStorage.setItem('wx_last_cache', JSON.stringify({ coords: currentCoords, weatherData, ts: Date.now() }));
      } catch {
        const cached = JSON.parse(localStorage.getItem('wx_last_cache') || 'null');
        if (cached?.weatherData) weatherData = cached.weatherData;
      }
      await loadAqi(lat, lon);
      if (weatherData?.daily?.time) {
        todayIndex = Math.max(0, weatherData.daily.time.length - 7);
        uvMaxValue = weatherData.daily.uv_index_max?.[todayIndex] ?? null;
        visibilityKm = weatherData.current?.visibility != null ? weatherData.current.visibility / 1000 : null;
        renderDay(todayIndex);
      }
      refreshCityComparison(); loadEarthquakes();
      if (map) { map.setView([lat, lon], 7); if (marker) map.removeLayer(marker); marker = L.marker([lat, lon]).addTo(map).bindPopup(`${label} — ${fmtTemp(weatherData?.current?.temperature_2m ?? 0)}`); }
      if (switchToHome) switchTab('home');
    }

    function toggleMountainZones() {
      if (!map) return;
      mountainVisible = !mountainVisible;
      document.getElementById('btnMountainZones').classList.toggle('active', mountainVisible);
      if (mountainLayer) { map.removeLayer(mountainLayer); mountainLayer = null; }
      if (!mountainVisible) return;
      mountainLayer = L.layerGroup().addTo(map);
      MOUNTAIN_ZONES.forEach(z => L.circleMarker([z.lat, z.lon], { radius: 13, color: '#e2e8f0', fillColor: '#60a5fa', fillOpacity: 0.7, weight: 2 }).bindPopup(`⛰️ ${z.name}`).on('click', () => loadWeather(z.lat, z.lon, z.name, false)).addTo(mountainLayer));
      map.setView([36.35, 44.3], 7);
    }

    async function refreshPmLayer() {
      if (!map) return;
      if (pmLayer) { map.removeLayer(pmLayer); pmLayer = null; }
      if (!pmLayerEnabled) return;
      const lats = KURDISTAN_ALERT_CITIES.map(p => p.lat).join(','), lons = KURDISTAN_ALERT_CITIES.map(p => p.lon).join(',');
      try {
        const res = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=pm2_5,pm10`);
        const json = await res.json(), list = Array.isArray(json) ? json : [json];
        pmLayer = L.layerGroup().addTo(map);
        KURDISTAN_ALERT_CITIES.forEach((city, i) => {
          const pm25 = Math.round(list[i]?.current?.pm2_5 ?? 0), pm10 = Math.round(list[i]?.current?.pm10 ?? 0);
          const color = pm25 >= 55 || pm10 >= 150 ? '#ef4444' : pm25 >= 25 || pm10 >= 80 ? '#f59e0b' : '#22c55e';
          L.circleMarker([city.lat, city.lon], { radius: 9, color, fillColor: color, fillOpacity: 0.5, weight: 2 }).bindPopup(`🧪 ${city.name}<br/>PM2.5: ${pm25} • PM10: ${pm10}`).addTo(pmLayer);
        });
      } catch {}
    }

    function renderQuakesList() {
      const d = tDict(), nearest = latestQuakes[0];
      document.getElementById('nearestQuakePill').textContent = nearest ? `🌋 ${nearest.mag} (${nearest.distKm} km)` : '🌋 --';
      const el = document.getElementById('quakesList');
      if (el) el.innerHTML = latestQuakes.slice(0, 6).map(q => `<div class="quake-item"><strong>M ${q.mag}</strong> — ${q.place}<br/><span style="color:var(--muted)">${d.newsDist(q.distKm)} • ${formatDayHour(q.time)}</span></div>`).join('') || d.newsEmpty;
    }

    async function loadEarthquakes() {
      try {
        const data = await (await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')).json();
        latestQuakes = (data.features || []).map(f => ({ id: f.id, mag: Number(f.properties?.mag ?? 0).toFixed(1), place: f.properties?.place || 'Unknown', time: f.properties?.time, lon: f.geometry?.coordinates?.[0], lat: f.geometry?.coordinates?.[1] })).filter(q => typeof q.lat === 'number');
        latestQuakes.forEach(q => { q.distKm = distanceKm(currentCoords.lat, currentCoords.lon, q.lat, q.lon); });
        latestQuakes.sort((a, b) => a.distKm - b.distKm);
        const nearest = latestQuakes[0];
        if (nearest && nearest.distKm <= 600 && Number(nearest.mag) >= 3.0) {
          const d = tDict();
          sendMobileAlert(`quake_${nearest.id}`, d.newsQuake(nearest.mag, nearest.place), `${d.newsDist(nearest.distKm)} | ${formatDayHour(nearest.time)}`, { lat: nearest.lat, lon: nearest.lon, label: nearest.place });
        }
        renderQuakesList();
        if (map) {
          if (quakeLayer) map.removeLayer(quakeLayer);
          if (quakesEnabled) {
            quakeLayer = L.layerGroup().addTo(map);
            latestQuakes.slice(0, 80).forEach(q => L.circleMarker([q.lat, q.lon], { radius: Math.max(5, Math.min(18, Number(q.mag) * 3.2)), color: '#f97316', fillColor: '#ef4444', fillOpacity: 0.65, weight: 2 }).bindPopup(`🌋 M ${q.mag} — ${q.place}`).addTo(quakeLayer));
          }
        }
      } catch {}
    }

    async function refreshFloodMarkers() {
      if (!map || !floodEnabled) return;
      if (floodLayer) map.removeLayer(floodLayer);
      const sample = GLOBAL_PLACES.slice(0, 30);
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${sample.map(p => p.lat).join(',')}&longitude=${sample.map(p => p.lon).join(',')}&hourly=weather_code,precipitation&daily=precipitation_sum,precipitation_probability_max,time&timezone=auto`);
        const json = await res.json(), list = Array.isArray(json) ? json : [json];
        floodLayer = L.layerGroup().addTo(map);
        const d = tDict();
        list.forEach((entry, i) => {
          const p = sample[i], daily = entry?.daily;
          if (!p || !daily?.precipitation_sum) return;
          const rainSum = Number((daily.precipitation_sum[0] ?? 0).toFixed(1)), rainProb = daily.precipitation_probability_max?.[0] ?? 0;
          if (rainSum < 22 && !(rainSum >= 15 && rainProb >= 85)) return;
          const whenText = formatDayHour(findFirstEventTime(entry?.hourly, (c, mm) => mm >= 3 || (c >= 51 && c <= 82)) || `${daily.time[0]}T12:00`);
          L.circleMarker([p.lat, p.lon], { radius: rainSum >= 35 ? 16 : 11, color: '#38bdf8', fillColor: '#0284c7', fillOpacity: 0.55, weight: 2.5 }).bindPopup(d.floodPopup(p.name, p.country, rainSum, whenText)).addTo(floodLayer);
          if (distanceKm(currentCoords.lat, currentCoords.lon, p.lat, p.lon) <= 180) WeatherSound.playTone('flood');
        });
      } catch {}
    }

    async function refreshDustWindAlerts() {
      if (dustWindLayer && map) { map.removeLayer(dustWindLayer); dustWindLayer = null; }
      if (!dustWindEnabled) return [];
      const lats = KURDISTAN_ALERT_CITIES.map(p => p.lat).join(','), lons = KURDISTAN_ALERT_CITIES.map(p => p.lon).join(',');
      try {
        const [wxRes, aqRes] = await Promise.all([
          fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=wind_speed_10m,wind_gusts_10m&timezone=auto`),
          fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=us_aqi,pm10`)
        ]);
        const wxJson = await wxRes.json(), aqJson = await aqRes.json();
        const wxList = Array.isArray(wxJson) ? wxJson : [wxJson], aqList = Array.isArray(aqJson) ? aqJson : [aqJson];
        if (map) dustWindLayer = L.layerGroup().addTo(map);
        const alerts = [];
        KURDISTAN_ALERT_CITIES.forEach((city, i) => {
          const wind = Math.round(wxList[i]?.current?.wind_speed_10m ?? 0), gust = Math.round(wxList[i]?.current?.wind_gusts_10m ?? wind);
          const aqi = Math.round(aqList[i]?.current?.us_aqi ?? 0), pm10 = Math.round(aqList[i]?.current?.pm10 ?? 0);
          const isWindy = gust >= 40 || wind >= 32, isDusty = aqi >= 100 || pm10 >= 90;
          if (!isWindy && !isDusty) return;
          const color = isDusty ? '#f59e0b' : '#38bdf8';
          const label = isDusty && isWindy ? `💨 تۆز و با: ${city.name}` : isDusty ? `🌫️ تۆز: ${city.name}` : `🌬️ با: ${city.name}`;
          if (map && dustWindLayer) L.circleMarker([city.lat, city.lon], { radius: isDusty && isWindy ? 17 : 13, color, fillColor: color, fillOpacity: 0.45, weight: 2.5 }).bindPopup(`<strong>${label}</strong><br/>با: ${fmtWind(wind)} (Gust: ${fmtWind(gust)})<br/>AQI: ${aqi} | PM10: ${pm10}`).on('click', () => loadWeather(city.lat, city.lon, `${city.name}, ${city.country}`, false)).addTo(dustWindLayer);
          alerts.push({ type: 'weather', lat: city.lat, lon: city.lon, label: `${city.name}, ${city.country}`, title: `${label} — AQI ${aqi} | Wind ${fmtWind(gust)}`, meta: `PM10: ${pm10} µg/m³ • با: ${fmtWind(wind)}`, when: tDict().newsWhen(formatDayHour(new Date().toISOString())) });
        });
        if (alerts.length) {
          const top = alerts[0];
          if (distanceKm(currentCoords.lat, currentCoords.lon, top.lat, top.lon) <= 250) sendMobileAlert(`dust_wind_${top.label}`, top.title, top.meta, { lat: top.lat, lon: top.lon, label: top.label });
        }
        return alerts;
      } catch { return []; }
    }

    async function refreshFogAlerts() {
      if (fogLayer && map) { map.removeLayer(fogLayer); fogLayer = null; }
      if (!fogEnabled) return [];
      const lats = KURDISTAN_ALERT_CITIES.map(p => p.lat).join(','), lons = KURDISTAN_ALERT_CITIES.map(p => p.lon).join(',');
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=visibility,weather_code&timezone=auto`);
        const json = await res.json(), list = Array.isArray(json) ? json : [json];
        if (map) fogLayer = L.layerGroup().addTo(map);
        const d = tDict(), alerts = [];
        KURDISTAN_ALERT_CITIES.forEach((city, i) => {
          const visKm = Number(((list[i]?.current?.visibility ?? 10000) / 1000).toFixed(1)), code = list[i]?.current?.weather_code ?? 0;
          if (visKm > 2.0 && !(code >= 45 && code <= 48)) return;
          if (map && fogLayer) L.circleMarker([city.lat, city.lon], { radius: 12, color: '#cbd5e1', fillColor: '#94a3b8', fillOpacity: 0.45, weight: 2 }).bindPopup(`🌫️ ${city.name} — Visibility: ${visKm} km`).on('click', () => loadWeather(city.lat, city.lon, `${city.name}, ${city.country}`, false)).addTo(fogLayer);
          alerts.push({ type: 'weather', lat: city.lat, lon: city.lon, label: `${city.name}, ${city.country}`, title: d.newsFog(city.name, visKm), meta: d.fogLow, when: d.newsWhen(formatDayHour(new Date().toISOString())) });
        });
        if (alerts.length) {
          const top = alerts[0];
          if (distanceKm(currentCoords.lat, currentCoords.lon, top.lat, top.lon) <= 250) sendMobileAlert(`fog_${top.label}`, top.title, top.meta, { lat: top.lat, lon: top.lon, label: top.label });
        }
        return alerts;
      } catch { return []; }
    }

    async function buildAutoNewsFeed() {
      const d = tDict(), items = [];
      latestQuakes.slice(0, 4).forEach(q => items.push({ type: 'quake', lat: q.lat, lon: q.lon, label: q.place, title: d.newsQuake(q.mag, q.place), meta: d.newsDist(q.distKm), when: d.newsWhen(formatDayHour(q.time)) }));
      const [dustAlerts, fogAlerts] = await Promise.all([refreshDustWindAlerts(), refreshFogAlerts()]);
      items.push(...dustAlerts, ...fogAlerts);

      const sample = GLOBAL_PLACES.slice(0, 24);
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${sample.map(p => p.lat).join(',')}&longitude=${sample.map(p => p.lon).join(',')}&hourly=weather_code,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,time&timezone=auto`);
        const json = await res.json(), list = Array.isArray(json) ? json : [json];
        list.forEach((entry, i) => {
          const p = sample[i], daily = entry?.daily;
          if (!p || !daily?.weather_code) return;
          const activeCode = Math.max(daily.weather_code[0] ?? 0, daily.weather_code[1] ?? 0);
          const maxT = Math.round(daily.temperature_2m_max?.[0] ?? 0), minT = Math.round(daily.temperature_2m_min?.[0] ?? 0);
          const rainSum = Number((daily.precipitation_sum?.[0] ?? 0).toFixed(1)), rainProb = daily.precipitation_probability_max?.[0] ?? 0;
          const isNear = p.name === 'Duhok' || distanceKm(currentCoords.lat, currentCoords.lon, p.lat, p.lon) < 250;
          const target = { lat: p.lat, lon: p.lon, label: `${p.name}, ${p.country}` };
          if (rainSum >= 35 || (rainSum >= 22 && rainProb >= 80)) {
            const whenStr = formatDayHour(findFirstEventTime(entry?.hourly, (c, mm) => mm >= 3 || (c >= 51 && c <= 82)) || `${daily.time?.[0]}T12:00`);
            const title = d.newsFlood(p.name, p.country, rainSum);
            items.push({ type: 'flood', ...target, title, meta: d.newsTempRange(minT, maxT), when: d.newsWhen(whenStr) });
            if (isNear) sendMobileAlert(`flood_${p.name}_${daily.time?.[0]}`, title, d.newsWhen(whenStr), target);
          }
          if (activeCode >= 95) {
            const tIso = findFirstEventTime(entry?.hourly, c => c >= 95) || `${daily.time?.[0]}T15:00`;
            items.push({ type: 'weather', ...target, title: d.newsStorm(p.name, p.country), meta: d.newsTempRange(minT, maxT), when: d.newsWhen(formatDayHour(tIso)) });
          } else if ((activeCode >= 71 && activeCode <= 77) || activeCode === 85 || activeCode === 86) {
            const tIso = findFirstEventTime(entry?.hourly, c => (c >= 71 && c <= 77) || c === 85 || c === 86) || `${daily.time?.[0]}T10:00`;
            items.push({ type: 'weather', ...target, title: d.newsSnow(p.name, p.country), meta: d.newsTempRange(minT, maxT), when: d.newsWhen(formatDayHour(tIso)) });
          } else if ((activeCode >= 51 && activeCode <= 67) || (activeCode >= 80 && activeCode <= 82)) {
            const tIso = findFirstEventTime(entry?.hourly, c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82)) || `${daily.time?.[0]}T12:00`;
            items.push({ type: 'weather', ...target, title: d.newsRain(p.name, p.country), meta: d.newsTempRange(minT, maxT), when: d.newsWhen(formatDayHour(tIso)) });
          } else if (rainSum >= 6) {
            items.push({ type: 'weather', ...target, title: `👀 Watch: ${p.name} (${rainSum} mm)`, meta: d.newsTempRange(minT, maxT), when: d.newsWhen(formatDayHour(`${daily.time?.[0]}T14:00`)) });
          } else if (maxT - minT >= 14) {
            items.push({ type: 'weather', ...target, title: d.newsTempSwing(p.name), meta: d.newsTempRange(minT, maxT), when: d.newsWhen(formatDayHour(`${daily.time?.[0]}T13:00`)) });
          }
        });
      } catch {}
      allNewsItems = items;
      const el = document.getElementById('autoNewsFeed');
      const filtered = newsFilter === 'all' ? items : items.filter(x => x.type === newsFilter);
      el.innerHTML = filtered.length ? filtered.slice(0, 28).map((it, idx) => `<div class="news-card" data-i="${idx}"><div class="news-head"><span>${it.title}</span><span>🗺️</span></div><div class="news-meta">${it.meta}</div><div class="news-time">${it.when}</div></div>`).join('') : `<div class="news-card">${d.newsEmpty}</div>`;
      el.querySelectorAll('[data-i]').forEach(c => c.addEventListener('click', () => openAlertTarget(filtered[Number(c.dataset.i)])));
    }

    async function refreshNearbyCities(force = false) {
      if (!map || !cityMarkersLayer) return;
      const zoom = map.getZoom();
      const bounds = map.getBounds().pad(0.12);
      const visible = GLOBAL_PLACES.filter(p => bounds.contains([p.lat, p.lon])).slice(0, zoom <= 5 ? 14 : 50);
      if (!visible.length) return;
      const missing = visible.filter(p => { const c = tempCache.get(`${p.lat},${p.lon}`); return force || !c || (Date.now() - c.ts > 10 * 60 * 1000); });
      if (missing.length) {
        try {
          const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${missing.map(p => p.lat).join(',')}&longitude=${missing.map(p => p.lon).join(',')}&current=temperature_2m,weather_code`);
          const json = await r.json(), list = Array.isArray(json) ? json : [json];
          list.forEach((item, i) => { const p = missing[i]; if (p) tempCache.set(`${p.lat},${p.lon}`, { temp: Math.round(item.current?.temperature_2m ?? 0), code: item.current?.weather_code ?? 0, ts: Date.now() }); });
        } catch {}
      }
      cityMarkersLayer.clearLayers();
      let maxCode = 0;
      for (const p of visible) {
        const cached = tempCache.get(`${p.lat},${p.lon}`); if (!cached) continue;
        if (cached.code > maxCode) maxCode = cached.code;
        const [icon] = codeInfo(cached.code, 1);
        const tag = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: 'city-tag', html: `<div class="city-badge">${icon} ${p.name} ${fmtTemp(cached.temp)}</div>` }) });
        tag.on('click', () => {
          if (measureMode) {
            measurePoints.push([p.lat, p.lon]);
            if (measurePoints.length > 2) measurePoints = [measurePoints[measurePoints.length - 1]];
            if (measureLine) map.removeLayer(measureLine);
            if (measurePoints.length === 2) {
              measureLine = L.polyline(measurePoints, { color: '#38bdf8', weight: 3, dashArray: '6,6' }).addTo(map);
              const km = distanceKm(measurePoints[0][0], measurePoints[0][1], measurePoints[1][0], measurePoints[1][1]);
              document.getElementById('measureBanner').textContent = `📏 Distance: ${km} km`;
            } else {
              document.getElementById('measureBanner').textContent = `📏 Selected 1st city (${p.name}), tap 2nd city...`;
            }
            return;
          }
          WeatherSound.playForCode(cached.code, false);
          loadWeather(p.lat, p.lon, `${p.name}, ${p.country}`, false);
        });
        tag.addTo(cityMarkersLayer);
      }
      MapFX.setMode(maxCode);
      WeatherSound.playForCode(maxCode, floodEnabled && Boolean(floodLayer));
    }

    async function searchAnyCity() {
      const q = document.getElementById('citySearchInput').value.trim(); if (!q) return;
      try {
        const data = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en`)).json();
        const r = data.results?.[0]; if (!r) return;
        await loadWeather(r.latitude, r.longitude, `${r.name}, ${r.country || ''}`.trim(), false);
        if (map) { map.setView([r.latitude, r.longitude], 7); refreshNearbyCities(true); }
      } catch {}
    }

    function initMap() {
      if (map) return;
      map = L.map('map').setView([currentCoords.lat, currentCoords.lon], 6);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map);
      cityMarkersLayer = L.layerGroup().addTo(map);
      document.body.classList.toggle('dark-tiles', darkMapTiles);
      map.on('moveend', () => refreshNearbyCities(false));
      loadRadarFrames(); loadEarthquakes(); refreshFloodMarkers(); refreshDustWindAlerts(); refreshFogAlerts(); refreshPmLayer(); refreshNearbyCities(true);
      MapFX.resize();
    }

    async function runHttpsPwaAudit() {
      const httpsOk = location.protocol === 'https:' || location.hostname === 'localhost';
      const swOk = 'serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);
      let manifestOk = false;
      try { const r = await fetch('./manifest.json'); manifestOk = r.ok; } catch {}
      const out = `HTTPS: ${httpsOk ? '✅' : '⚠️'} | SW: ${swOk ? '✅' : '⏳'} | Manifest: ${manifestOk ? '✅' : '⚠️'} | Online: ${navigator.onLine ? '✅' : '❌'}`;
      document.getElementById('auditResult').textContent = out; showToast(out);
    }

    document.getElementById('btnShareWeather').addEventListener('click', shareWeatherCard);
    document.getElementById('btnCheckRoute').addEventListener('click', checkRouteWeather);
    document.querySelectorAll('.crowd-btn').forEach(btn => btn.addEventListener('click', () => {
      crowdReports.unshift({ text: btn.dataset.crowd, city: currentCoords.label.split(',')[0], time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
      crowdReports = crowdReports.slice(0, 12);
      localStorage.setItem('wx_crowd', JSON.stringify(crowdReports));
      renderCrowdFeed(); showToast('✅ ڕاپۆرت هاتە پاشکەفتن');
    }));
    document.getElementById('btnMapCenterGps').addEventListener('click', () => {
      navigator.geolocation?.getCurrentPosition(p => { loadWeather(p.coords.latitude, p.coords.longitude, 'GPS Location', false); if (map) map.setView([p.coords.latitude, p.coords.longitude], 8); }, () => showToast('⚠️ GPS نەهاتە وەرگرتن'));
    });
    document.getElementById('btnMeasureDist').addEventListener('click', e => {
      measureMode = !measureMode; measurePoints = [];
      if (!measureMode && measureLine && map) { map.removeLayer(measureLine); measureLine = null; }
      e.currentTarget.classList.toggle('active', measureMode);
      document.getElementById('measureBanner').textContent = measureMode ? '📏 Tap 2 cities on map to measure distance' : '';
    });
    document.getElementById('radarOpacityRange').addEventListener('input', e => {
      radarOpacity = Number(e.target.value) / 100;
      localStorage.setItem('wx_radar_opacity', String(e.target.value));
      if (radarLayer) radarLayer.setOpacity(radarOpacity);
    });
    document.getElementById('btnToggleSound').addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('wx_sound', soundEnabled ? 'on' : 'off');
      applyVisualModes();
      if (!soundEnabled) WeatherSound.stop();
      else if (weatherData) WeatherSound.playForCode(weatherData.current.weather_code, (weatherData.daily?.precipitation_sum?.[todayIndex] ?? 0) >= 30);
    });
    document.getElementById('soundVolumeRange').addEventListener('input', e => {
      const pct = Number(e.target.value);
      soundVolume = pct / 100;
      localStorage.setItem('wx_sound_volume', String(pct));
      if (pct > 0 && !soundEnabled) {
        soundEnabled = true;
        localStorage.setItem('wx_sound', 'on');
        applyVisualModes();
      }
      WeatherSound.setVolume(soundVolume);
    });
    document.querySelectorAll('.sound-test').forEach(btn => btn.addEventListener('click', () => {
      const mode = btn.dataset.sound;
      if (mode === 'stop') { WeatherSound.stop(); return; }
      soundEnabled = true;
      localStorage.setItem('wx_sound', 'on');
      applyVisualModes();
      WeatherSound.playTone(mode);
    }));
    document.getElementById('btnTogglePmLayer').addEventListener('click', e => { pmLayerEnabled = !pmLayerEnabled; e.currentTarget.classList.toggle('active', pmLayerEnabled); refreshPmLayer(); });
    document.getElementById('btnUnitToggle').addEventListener('click', () => { tempUnit = tempUnit === 'C' ? 'F' : 'C'; localStorage.setItem('wx_unit', tempUnit); applyVisualModes(); if (weatherData) renderDay(selectedDay); refreshCityComparison(); });
    document.getElementById('btnWindUnitToggle').addEventListener('click', () => { windUnitMode = windUnitMode === 'kmh' ? 'ms' : windUnitMode === 'ms' ? 'mph' : 'kmh'; localStorage.setItem('wx_wind_unit', windUnitMode); applyVisualModes(); if (weatherData) renderDay(selectedDay); refreshCityComparison(); });
    document.getElementById('btnCalmNightToggle').addEventListener('click', () => { calmNight = !calmNight; localStorage.setItem('wx_calm_night', calmNight ? 'on' : 'off'); applyVisualModes(); });
    document.getElementById('btnQuietHoursToggle').addEventListener('click', () => { quietHours = !quietHours; localStorage.setItem('wx_quiet_hours', quietHours ? 'on' : 'off'); applyVisualModes(); if (quietHours) WeatherSound.stop(); });
    document.getElementById('btnBatterySaverToggle').addEventListener('click', () => { batterySaver = !batterySaver; localStorage.setItem('wx_battery_saver', batterySaver ? 'on' : 'off'); applyVisualModes(); if (batterySaver) WeatherSound.stop(); if (weatherData) WeatherFX.setWeather(weatherData.current.weather_code, weatherData.current.is_day); });
    document.getElementById('btnResetCache').addEventListener('click', async () => {
      localStorage.clear();
      if ('caches' in window) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); }
      showToast('🗑️ Cache هاتە پاقژکرن'); setTimeout(() => location.reload(), 600);
    });
    document.getElementById('compareCitySelect').addEventListener('change', refreshCityComparison);
    document.getElementById('btnRefreshCompare').addEventListener('click', refreshCityComparison);
    document.getElementById('btnMountainZones').addEventListener('click', toggleMountainZones);
    document.getElementById('btnCloseToast').addEventListener('click', () => document.getElementById('toastBanner').classList.add('hidden'));
    document.getElementById('toastText').addEventListener('click', () => { document.getElementById('toastBanner').classList.add('hidden'); openAlertTarget(pendingAlertTarget); });
    document.getElementById('btnEnableNotif').addEventListener('click', () => Notification?.requestPermission?.().then(p => showToast(p === 'granted' ? '🔔 ON' : '🔕 OFF')));
    document.getElementById('btnRunAudit').addEventListener('click', runHttpsPwaAudit);
    document.getElementById('btnAlertsToggle').addEventListener('click', e => { alertsEnabled = !alertsEnabled; localStorage.setItem('wx_alerts', alertsEnabled ? 'on' : 'off'); e.currentTarget.classList.toggle('active', alertsEnabled); e.currentTarget.textContent = alertsEnabled ? tDict().alertsOn : tDict().alertsOff; });
    document.getElementById('btnAutoJumpToggle').addEventListener('click', e => { autoJumpToNews = !autoJumpToNews; localStorage.setItem('wx_auto_jump', autoJumpToNews ? 'on' : 'off'); e.currentTarget.classList.toggle('active', autoJumpToNews); e.currentTarget.textContent = autoJumpToNews ? tDict().autoJumpOn : tDict().autoJumpOff; });
    document.querySelectorAll('.pin-city').forEach(b => b.addEventListener('click', async () => { await loadWeather(Number(b.dataset.lat), Number(b.dataset.lon), b.dataset.label, false); if (map) { map.setView([Number(b.dataset.lat), Number(b.dataset.lon)], 7); refreshNearbyCities(true); } }));
    document.getElementById('btnSearchCity').addEventListener('click', searchAnyCity);
    document.getElementById('citySearchInput').addEventListener('keydown', e => { if (e.key === 'Enter') searchAnyCity(); });
    document.getElementById('btnToggleRadar').addEventListener('click', e => { radarEnabled = !radarEnabled; e.currentTarget.classList.toggle('active', radarEnabled); e.currentTarget.textContent = radarEnabled ? tDict().radarOn : tDict().radarOff; showRadarFrame(radarIndex); });
    document.getElementById('btnPlayRadar').addEventListener('click', toggleRadarPlay);
    document.getElementById('btnToggleFx').addEventListener('click', e => { const on = !e.currentTarget.classList.contains('active'); e.currentTarget.classList.toggle('active', on); e.currentTarget.textContent = on ? tDict().fxOn : tDict().fxOff; MapFX.setEnabled(on); if (weatherData) MapFX.setMode(weatherData.current.weather_code); });
    document.getElementById('btnToggleQuakes').addEventListener('click', e => { quakesEnabled = !quakesEnabled; e.currentTarget.classList.toggle('active', quakesEnabled); e.currentTarget.textContent = quakesEnabled ? tDict().quakesOn : tDict().quakesOff; loadEarthquakes(); });
    document.getElementById('btnToggleFlood').addEventListener('click', e => { floodEnabled = !floodEnabled; e.currentTarget.classList.toggle('active', floodEnabled); e.currentTarget.textContent = floodEnabled ? tDict().floodOn : tDict().floodOff; if (floodEnabled) refreshFloodMarkers(); else if (floodLayer) { map.removeLayer(floodLayer); floodLayer = null; } });
    document.getElementById('btnToggleDustWind').addEventListener('click', e => { dustWindEnabled = !dustWindEnabled; e.currentTarget.classList.toggle('active', dustWindEnabled); e.currentTarget.textContent = dustWindEnabled ? tDict().dustWindOn : tDict().dustWindOff; refreshDustWindAlerts(); });
    document.getElementById('btnToggleFog').addEventListener('click', e => { fogEnabled = !fogEnabled; e.currentTarget.classList.toggle('active', fogEnabled); e.currentTarget.textContent = fogEnabled ? tDict().fogOn : tDict().fogOff; refreshFogAlerts(); });
    document.getElementById('btnMapTheme').addEventListener('click', () => { darkMapTiles = !darkMapTiles; localStorage.setItem('wx_dark_map', darkMapTiles ? 'on' : 'off'); document.body.classList.toggle('dark-tiles', darkMapTiles); });
    document.getElementById('btnScanArea').addEventListener('click', () => { refreshNearbyCities(true); refreshFloodMarkers(); refreshDustWindAlerts(); refreshFogAlerts(); refreshPmLayer(); });
    document.getElementById('btnRefreshNews').addEventListener('click', async () => { await loadEarthquakes(); await buildAutoNewsFeed(); refreshFloodMarkers(); });
    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => applyLanguage(b.dataset.lang)));
    document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.querySelectorAll('.news-filter').forEach(b => b.addEventListener('click', () => { newsFilter = b.dataset.filter; document.querySelectorAll('.news-filter').forEach(x => x.classList.toggle('active', x === b)); buildAutoNewsFeed(); }));
    document.getElementById('btnLocate').addEventListener('click', () => {
      navigator.geolocation?.getCurrentPosition(p => loadWeather(p.coords.latitude, p.coords.longitude, 'GPS Location', true), () => loadWeather(currentCoords.lat, currentCoords.lon, currentCoords.label, true));
    });
    document.getElementById('btnApplyUpdate').addEventListener('click', () => { if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' }); location.reload(); });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then(reg => {
          if (reg.waiting) { waitingWorker = reg.waiting; document.getElementById('pwaUpdateBar').classList.remove('hidden'); }
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            nw?.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) { waitingWorker = nw; document.getElementById('pwaUpdateBar').classList.remove('hidden'); } });
          });
        }).catch(() => {});
      });
    }

    populateCompareSelect();
    populateRouteSelects();
    applyLanguage(currentLang);
    loadWeather(currentCoords.lat, currentCoords.lon, currentCoords.label, false);
    setInterval(() => {
      if (batterySaver) return;
      loadWeather(currentCoords.lat, currentCoords.lon, currentCoords.label, false);
      loadEarthquakes().then(buildAutoNewsFeed);
      refreshFloodMarkers();
      refreshPmLayer();
    }, 15 * 60 * 1000);
  </script>
</body>
</html>
