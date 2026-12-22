// ./space-and-trends.js
const CAPSULES_KEY = 'wx_capsules_v14';

const SolarMap = (() => {
  const PLANETS = [
    { id: 'mercury', name: 'Mercury', ku: 'عوتارد', r: 42, size: 5, speed: 0.041, color: '#9ca3af', angle: 0.8, info: 'نێزیکترین هەسارە ژ ڕۆژێ' },
    { id: 'venus', name: 'Venus', ku: 'زوهەرە', r: 66, size: 8, speed: 0.016, color: '#f59e0b', angle: 2.1, info: 'گەرمترین هەسارە' },
    { id: 'earth', name: 'Earth', ku: 'عەرد', r: 96, size: 9.5, speed: 0.01, color: '#38bdf8', angle: 3.6, moon: true, info: 'عەرد + هەیڤ (Live)' },
    { id: 'mars', name: 'Mars', ku: 'مەریخ', r: 126, size: 7, speed: 0.0053, color: '#ef4444', angle: 5.0, info: 'هەسارا سوور' },
    { id: 'jupiter', name: 'Jupiter', ku: 'مووشتەری', r: 164, size: 16, speed: 0.0022, color: '#eab308', angle: 1.4, info: 'مەزنترین هەسارە' },
    { id: 'saturn', name: 'Saturn', ku: 'زوحەل', r: 204, size: 13.5, speed: 0.0011, color: '#fcd34d', angle: 4.3, rings: true, info: 'هەسارا ب ئەڵقە' },
    { id: 'uranus', name: 'Uranus', ku: 'ئۆرانۆس', r: 238, size: 10, speed: 0.0007, color: '#67e8f9', angle: 2.8, info: 'هەسارا شین-سەوز' },
    { id: 'neptune', name: 'Neptune', ku: 'نێپتۆن', r: 268, size: 10, speed: 0.0004, color: '#3b82f6', angle: 5.6, info: 'دویرترین هەسارا سەرەکی' }
  ];
  let playing = true, speed = 0.6, showOrbits = true, raf = null, mounted = false, positions = [];

  function mount() {
    const canvas = document.getElementById('solarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!mounted) {
      mounted = true;
      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        for (const p of positions) {
          if (Math.hypot(x - p.x, y - p.y) <= Math.max(14, p.r + 8)) {
            const info = document.getElementById('planetInfoCard');
            if (info) info.textContent = `${p.name} (${p.ku}) — ${p.info}${p.moon ? ' • 🌕 Moon' : ''}`;
            break;
          }
        }
      });
    }
    if (raf) cancelAnimationFrame(raf);
    const draw = () => {
      const box = canvas.parentElement?.getBoundingClientRect();
      if (box) {
        canvas.width = Math.max(1, Math.floor(box.width));
        canvas.height = Math.max(1, Math.floor(box.height));
      }
      const cx = canvas.width / 2, cy = canvas.height / 2;
      const scale = Math.min(canvas.width, canvas.height) / 565;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const sun = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24 * scale);
      sun.addColorStop(0, '#fffbeb');
      sun.addColorStop(0.5, '#facc15');
      sun.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * scale, 0, Math.PI * 2);
      ctx.fill();

      positions = [];
      for (const p of PLANETS) {
        const rad = p.r * scale;
        if (showOrbits) {
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (playing) p.angle += p.speed * speed;
        const x = cx + Math.cos(p.angle) * rad;
        const y = cy + Math.sin(p.angle) * rad;
        const r = Math.max(3.5, p.size * scale);
        if (p.rings) {
          ctx.strokeStyle = 'rgba(253,224,71,0.75)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x, y, r * 1.9, r * 0.65, -0.35, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        if (p.moon) {
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(x + Math.cos(p.angle * 9) * (r + 7), y + Math.sin(p.angle * 9) * (r + 7), 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        positions.push({ ...p, x, y, r });
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
  }

  return {
    mount,
    setPlaying: (v) => { playing = Boolean(v); },
    setSpeed: (v) => { speed = Number(v) || 0.6; },
    setShowOrbits: (v) => { showOrbits = Boolean(v); }
  };
})();

window.SolarMap = SolarMap;
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnSolarPlayPause')?.addEventListener('click', (e) => {
    const active = !e.currentTarget.classList.contains('active');
    SolarMap.setPlaying(active);
    e.currentTarget.classList.toggle('active', active);
    e.currentTarget.textContent = active ? '⏸️ Pause' : '▶️ Play';
  });
  document.getElementById('btnSolarOrbits')?.addEventListener('click', (e) => {
    const active = !e.currentTarget.classList.contains('active');
    SolarMap.setShowOrbits(active);
    e.currentTarget.classList.toggle('active', active);
    e.currentTarget.textContent = active ? '⭕ Orbits: ON' : '⭕ Orbits: OFF';
  });
  document.getElementById('solarSpeedRange')?.addEventListener('input', (e) => {
    SolarMap.setSpeed(Number(e.target.value));
  });
  document.querySelectorAll('.nav-btn[data-tab="space"]').forEach((btn) => {
    btn.addEventListener('click', () => setTimeout(() => SolarMap.mount(), 50));
  });
  setInterval(() => {
    if (!document.getElementById('tab-space')?.classList.contains('hidden')) SolarMap.mount();
  }, 60000);
});
