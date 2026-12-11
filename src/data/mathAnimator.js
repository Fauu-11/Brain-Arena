// mathAnimator.js
// Mesin Animasi Pembelajaran Bergerak & Modul Belajar Lengkap (SD Kelas 1–6)
// Mendukung semua visual: numberline, dots, bars, fraction, shapes, clock, coins, grid

const STYLES = `
.ml-app {
  --bg: #f4f7fb;
  --card: #ffffff;
  --ink: #1e293b;
  --muted: #64748b;
  --primary: #2563eb;
  --primary-soft: #dbeafe;
  --accent: #f59e0b;
  --success: #10b981;
  --danger: #ef4444;
  --border: #e2e8f0;
  font-family: 'Nunito', 'Segoe UI', system-ui, sans-serif;
  color: var(--ink);
  background: var(--bg);
  padding: 20px;
  border-radius: 20px;
  max-width: 1080px;
  margin: 0 auto;
  box-sizing: border-box;
}
.ml-app * { box-sizing: border-box; }

.ml-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
  color: #fff;
  padding: 20px 24px;
  border-radius: 16px;
  margin-bottom: 18px;
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.2);
}
.ml-header h1 { margin: 0 0 4px; font-size: 1.4rem; }
.ml-header p { margin: 0; opacity: 0.9; font-size: 0.92rem; }

.ml-grade-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.ml-pill {
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--ink);
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.ml-pill:hover { border-color: var(--primary); transform: translateY(-1px); }
.ml-pill.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
}

.ml-layout {
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 16px;
}
@media (max-width: 820px) {
  .ml-layout { grid-template-columns: 1fr; }
}

.ml-sidebar {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
  height: fit-content;
}
.ml-sidebar h3 { margin: 4px 6px 10px; font-size: 0.95rem; color: var(--muted); }
.ml-ch-btn {
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background: transparent;
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  margin-bottom: 6px;
  transition: all 0.2s;
  color: var(--ink);
}
.ml-ch-btn:hover { background: #f1f5f9; }
.ml-ch-btn.active {
  background: var(--primary-soft);
  border-color: #93c5fd;
  color: #1e40af;
  font-weight: 700;
}
.ml-ch-num {
  display: inline-block;
  font-size: 0.72rem;
  background: #e2e8f0;
  color: #334155;
  padding: 2px 7px;
  border-radius: 999px;
  margin-bottom: 4px;
}
.ml-ch-btn.active .ml-ch-num { background: var(--primary); color: #fff; }

.ml-main {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
}
.ml-ch-title { margin: 0 0 6px; font-size: 1.35rem; }
.ml-ch-summary { margin: 0 0 16px; color: var(--muted); font-size: 0.95rem; }

.ml-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 12px;
  margin-bottom: 18px;
}
.ml-tab {
  border: none;
  background: #f1f5f9;
  color: var(--ink);
  padding: 8px 14px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  font-size: 0.88rem;
  transition: all 0.2s;
}
.ml-tab.active { background: var(--primary); color: #fff; }

/* STAGE ANIMASI BERGERAK */
.ml-anim-card {
  background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%);
  border: 2px solid #bfdbfe;
  border-radius: 16px;
  padding: 18px;
}
.ml-anim-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.ml-anim-top h3 { margin: 0; color: #1e3a8a; }
.ml-anim-story { margin: 0 0 14px; color: #334155; font-size: 0.95rem; }

.ml-stage {
  background: #ffffff;
  border: 1px solid #dbeafe;
  border-radius: 14px;
  min-height: 270px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 2px 10px rgba(15, 23, 42, 0.04);
}
.ml-stage svg { width: 100%; max-width: 620px; height: auto; overflow: visible; }

.ml-caption-box {
  margin-top: 14px;
  background: #fff;
  border-left: 5px solid var(--primary);
  padding: 12px 16px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}
.ml-step-badge {
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.ml-caption-text { margin: 4px 0 0; font-size: 1.02rem; font-weight: 700; }

.ml-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}
.ml-btn {
  border: 1px solid var(--border);
  background: #fff;
  color: var(--ink);
  padding: 8px 14px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s;
}
.ml-btn:hover { background: #f1f5f9; }
.ml-btn.primary { background: var(--primary); color: #fff; border-color: var(--primary); }
.ml-btn.primary:hover { background: #1d4ed8; }
.ml-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }

.ml-dots-nav {
  display: flex;
  gap: 6px;
  margin-left: auto;
}
.ml-dot-step {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #cbd5e1;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: transform 0.2s, background 0.2s;
}
.ml-dot-step.active { background: var(--primary); transform: scale(1.25); }

/* KEYFRAMES ANIMASI */
@keyframes mlPopIn {
  0% { opacity: 0; transform: scale(0.3) translateY(16px); }
  70% { opacity: 1; transform: scale(1.12) translateY(-3px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes mlFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}
@keyframes mlSlideGrow {
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
@keyframes mlBarRise {
  0% { transform: scaleY(0); }
  100% { transform: scaleY(1); }
}
@keyframes mlPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12); }
}
@keyframes mlSpinSlow {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes mlRoll {
  0% { transform: translateX(-60px) rotate(0deg); }
  50% { transform: translateX(60px) rotate(360deg); }
  100% { transform: translateX(-60px) rotate(0deg); }
}
@keyframes mlCoinDrop {
  0% { opacity: 0; transform: translateY(-35px) scale(0.8); }
  70% { opacity: 1; transform: translateY(4px) scale(1.05); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes mlBounceMarker {
  0% { transform: translateY(-24px); opacity: 0; }
  60% { transform: translateY(3px); opacity: 1; }
  100% { transform: translateY(0); opacity: 1; }
}

.anim-pop { animation: mlPopIn 0.55s cubic-bezier(.22,1,.36,1) both; transform-box: fill-box; transform-origin: center; }
.anim-float { animation: mlFloat 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.anim-bar-rise { animation: mlBarRise 0.7s cubic-bezier(.22,1,.36,1) both; transform-box: fill-box; transform-origin: bottom; }
.anim-pulse { animation: mlPulse 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.anim-roll { animation: mlRoll 4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.anim-spin { animation: mlSpinSlow 7s linear infinite; transform-box: fill-box; transform-origin: center; }
.anim-coin { animation: mlCoinDrop 0.6s cubic-bezier(.22,1,.36,1) both; transform-box: fill-box; transform-origin: center; }
.anim-marker { animation: mlBounceMarker 0.65s cubic-bezier(.22,1,.36,1) both; transform-box: fill-box; transform-origin: center; }

/* MATERI, CONTOH, CARA CEPAT, KUIS */
.ml-sec {
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 12px;
}
.ml-sec h4 { margin: 0 0 8px; color: #1e3a8a; }
.ml-sec ul { margin: 0; padding-left: 20px; }
.ml-sec li { margin-bottom: 6px; line-height: 1.5; }

.ml-tip {
  background: #fffbeb;
  border: 1px solid #fde68a;
  border-left: 5px solid #f59e0b;
  padding: 12px 14px;
  border-radius: 10px;
  margin-bottom: 10px;
  font-weight: 600;
}

.ml-q-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;
  background: #fff;
}
.ml-opt-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
  margin-top: 10px;
}
.ml-opt-btn {
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: #f8fafc;
  cursor: pointer;
  font-weight: 600;
  color: var(--ink);
}
.ml-opt-btn:hover { border-color: var(--primary); background: #eff6ff; }
.ml-opt-btn.correct { background: #d1fae5; border-color: #10b981; color: #065f46; }
.ml-opt-btn.wrong { background: #fee2e2; border-color: #ef4444; color: #991b1b; }
.ml-explain {
  margin-top: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #f1f5f9;
  font-size: 0.88rem;
}
`;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseNums(str) {
  const m = String(str).match(/-?\d+(?:[.,]\d+)?/g);
  return m ? m.map((s) => Number(s.replace(/\./g, '').replace(',', '.'))) : [];
}

// =====================================================================
// RENDERER 8 TIPE VISUAL ANIMASI BERGERAK (SVG + CSS)
// =====================================================================
export function renderAnimatedVisual(visual, rawValue, caption = '', _frameIndex = 0) {
  const val = String(rawValue ?? '').trim();

  // 1. NUMBERLINE: contoh "-10-10:-4", "0-20:15", "45000-47000:46000"
  if (visual === 'numberline') {
    const match = val.match(/^(-?\d+)\s*-\s*(-?\d+)\s*:\s*(-?\d+)$/);
    const min = match ? Number(match[1]) : 0;
    const max = match ? Number(match[2]) : 20;
    const target = match ? Number(match[3]) : 10;
    const span = Math.max(1, max - min);
    const ratio = Math.max(0, Math.min(1, (target - min) / span));
    const xPos = 60 + ratio * 480;
    const tickCount = span <= 20 && span >= 4 ? span : 5;
    let ticks = '';
    for (let i = 0; i <= tickCount; i++) {
      const tv = Math.round(min + (span * i) / tickCount);
      const tx = 60 + (480 * i) / tickCount;
      const isZero = tv === 0;
      ticks += `
        <line x1="${tx}" y1="${isZero ? 105 : 112}" x2="${tx}" y2="${isZero ? 135 : 128}"
              stroke="${isZero ? '#ef4444' : '#64748b'}" stroke-width="${isZero ? 3 : 2}" />
        <text x="${tx}" y="152" text-anchor="middle" font-size="12" font-weight="${isZero ? '800' : '600'}"
              fill="${isZero ? '#ef4444' : '#334155'}">${tv.toLocaleString('id-ID')}</text>
      `;
    }
    const zeroRatio = min <= 0 && max >= 0 ? (0 - min) / span : 0;
    const xStart = 60 + zeroRatio * 480;
    const arcMidX = (xStart + xPos) / 2;
    return `
      <svg viewBox="0 0 600 220" aria-label="Garis bilangan">
        <defs>
          <marker id="arrowNL" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/>
          </marker>
        </defs>
        <text x="300" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">Garis Bilangan: Posisi ${target.toLocaleString('id-ID')}</text>
        <line x1="40" y1="120" x2="560" y2="120" stroke="#334155" stroke-width="3" marker-end="url(#arrowNL)"/>
        ${ticks}
        ${Math.abs(xPos - xStart) > 4 ? `
          <path d="M ${xStart} 118 Q ${arcMidX} 45 ${xPos} 110" fill="none" stroke="#3b82f6" stroke-width="3" stroke-dasharray="6 4">
            <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.2s" repeatCount="indefinite"/>
          </path>` : ''}
        <g class="anim-marker">
          <circle cx="${xPos}" cy="120" r="11" fill="#f59e0b" stroke="#fff" stroke-width="3"/>
          <rect x="${xPos - 36}" y="54" width="72" height="30" rx="15" fill="#2563eb"/>
          <text x="${xPos}" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${target.toLocaleString('id-ID')}</text>
        </g>
      </svg>`;
  }

  // 2. DOTS: contoh '5', 'merah-biru', '1, 3, 5, 7', '3/5', '275 kelereng'
  if (visual === 'dots') {
    if (val.includes('merah-biru') || val.includes('merah')) {
      const colors = val.includes('biru')
        ? ['#ef4444', '#3b82f6', '#ef4444', '#3b82f6', '#ef4444', '#3b82f6']
        : ['#ef4444', '#3b82f6', '#ef4444', '#3b82f6', '#ef4444'];
      const items = colors.map((c, i) => `
        <g class="anim-pop" style="animation-delay:${i * 0.12}s">
          <circle cx="${110 + i * 75}" cy="115" r="24" fill="${c}" stroke="#fff" stroke-width="3"/>
          <circle cx="${102 + i * 75}" cy="107" r="6" fill="rgba(255,255,255,0.45)"/>
        </g>`).join('');
      return `
        <svg viewBox="0 0 600 220">
          <text x="300" y="36" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">Pola Kelereng: ${esc(val)}</text>
          ${items}
          <text x="300" y="180" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">Pola warna berulang selang-seling!</text>
        </svg>`;
    }

    if (val.includes('/')) {
      const [num, den] = val.split('/').map(Number);
      const total = Math.min(12, Math.max(1, den || 5));
      const hit = Math.min(total, num || 1);
      const balls = Array.from({ length: total }, (_, i) => {
        const isHit = i < hit;
        const cx = 300 - ((total - 1) * 65) / 2 + i * 65;
        return `
          <g class="anim-pop ${isHit ? 'anim-float' : ''}" style="animation-delay:${i * 0.1}s">
            <circle cx="${cx}" cy="115" r="24" fill="${isHit ? '#ef4444' : '#3b82f6'}" stroke="#fff" stroke-width="3"/>
            <text x="${cx}" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${isHit ? 'Merah' : 'Biru'}</text>
          </g>`;
      }).join('');
      return `
        <svg viewBox="0 0 600 220">
          <text x="300" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">Peluang Kantong Kelereng = ${esc(val)}</text>
          ${balls}
        </svg>`;
    }

    const nums = parseNums(val);
    if (nums.length > 1 && val.includes(',')) {
      let y = 55;
      const rows = nums.slice(0, 4).map((n, r) => {
        const circles = Array.from({ length: Math.min(10, n) }, (_, c) => `
          <circle class="anim-pop" style="animation-delay:${(r * 4 + c) * 0.06}s"
                  cx="${140 + c * 36}" cy="${y + r * 38}" r="12" fill="#8b5cf6"/>`).join('');
        return `<text x="60" y="${y + r * 38 + 5}" font-size="14" font-weight="800" fill="#334155">Baris ${r + 1}: ${n}</text>${circles}`;
      }).join('');
      return `<svg viewBox="0 0 600 220"><text x="300" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">Pola Bertambah: ${esc(val)}</text>${rows}</svg>`;
    }

    const count = nums[0] || 6;
    if (count > 24 || val.includes('=') || val.includes('+') || val.includes('KPK')) {
      return `
        <svg viewBox="0 0 600 220">
          <g class="anim-pop">
            <rect x="90" y="55" width="420" height="110" rx="22" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/>
            <text x="300" y="108" text-anchor="middle" font-size="26" font-weight="900" fill="#1d4ed8">${esc(val)}</text>
            <text x="300" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${esc(caption)}</text>
          </g>
        </svg>`;
    }

    const cols = Math.min(10, count);
    const items = Array.from({ length: count }, (_, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const cx = 300 - ((cols - 1) * 44) / 2 + c * 44;
      const cy = 95 + r * 44;
      return `
        <g class="anim-pop" style="animation-delay:${i * 0.05}s">
          <circle cx="${cx}" cy="${cy}" r="16" fill="#10b981" stroke="#fff" stroke-width="2.5"/>
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${i + 1}</text>
        </g>`;
    }).join('');
    return `
      <svg viewBox="0 0 600 220">
        <text x="300" y="35" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">Jumlah Benda: ${count}</text>
        ${items}
      </svg>`;
  }

  // 3. BARS: contoh '10', '3-5', '4, 8, 12, 16', '275 - 150 = 125'
  if (visual === 'bars') {
    const nums = parseNums(val);
    if (nums.length >= 2 && (val.includes('-') || val.includes(','))) {
      const arr = nums.slice(0, 6);
      const maxV = Math.max(...arr, 1);
      const palette = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
      const bw = 60;
      const gap = 28;
      const startX = 300 - ((arr.length * bw + (arr.length - 1) * gap) / 2);
      const bars = arr.map((v, i) => {
        const h = Math.max(20, (v / maxV) * 120);
        const x = startX + i * (bw + gap);
        const y = 175 - h;
        return `
          <g>
            <rect class="anim-bar-rise" style="animation-delay:${i * 0.12}s" x="${x}" y="${y}" width="${bw}" height="${h}" rx="8" fill="${palette[i % palette.length]}"/>
            <text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">${v}</text>
          </g>`;
      }).join('');
      return `
        <svg viewBox="0 0 600 220">
          <text x="300" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">Diagram Batang: ${esc(val)}</text>
          <line x1="60" y1="176" x2="540" y2="176" stroke="#94a3b8" stroke-width="3"/>
          ${bars}
        </svg>`;
    }

    const single = nums[0] || 0;
    const isFormula = val.includes('=') || val.includes('+') || val.includes('KPK') || val.includes('cm') || val.includes('kg') || val.includes('Rp');
    const barW = single > 0 ? Math.min(440, Math.max(80, (single % 100 || 50) * 4.2)) : 320;
    return `
      <svg viewBox="0 0 600 220">
        <text x="300" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">Perbandingan Nilai</text>
        <rect x="80" y="75" width="440" height="54" rx="14" fill="#e2e8f0"/>
        <rect class="anim-pop" x="80" y="75" width="${isFormula ? 440 : barW}" height="54" rx="14" fill="#2563eb"/>
        <text x="300" y="109" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">${esc(val)}</text>
        <text x="300" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">${esc(caption)}</text>
      </svg>`;
  }

  // 4. FRACTION: contoh '1', '1/2', '3/4', '5/8', '0,375', '2 loyang pizza'
  if (visual === 'fraction') {
    let num = 1, den = 4;
    if (val.includes('/')) {
      const p = val.split('/');
      num = Number(p[0]) || 1;
      den = Number(p[1]) || 2;
    } else if (val === '1') {
      num = 4; den = 4;
    } else if (val === '2') {
      num = 1; den = 2;
    } else if (val === '0,375') {
      num = 3; den = 8;
    } else {
      const n = parseNums(val);
      if (n.length >= 2) { num = n[0]; den = n[1]; }
      else if (n.length === 1) { num = n[0]; den = Math.max(n[0], 4); }
    }
    const cx = 210, cy = 115, r = 72;
    let slices = '';
    for (let i = 0; i < den; i++) {
      const a1 = (i * 2 * Math.PI) / den - Math.PI / 2;
      const a2 = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy + r * Math.sin(a2);
      const large = a2 - a1 > Math.PI ? 1 : 0;
      const filled = i < num;
      slices += `
        <path class="anim-pop" style="animation-delay:${i * 0.1}s"
              d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z"
              fill="${filled ? '#f59e0b' : '#fef3c7'}" stroke="#fff" stroke-width="3"/>`;
    }
    const pct = Math.round((num / den) * 100);
    return `
      <svg viewBox="0 0 600 220">
        ${slices}
        <g class="anim-pop">
          <rect x="330" y="55" width="210" height="115" rx="18" fill="#fffbeb" stroke="#f59e0b" stroke-width="3"/>
          <text x="435" y="102" text-anchor="middle" font-size="28" font-weight="900" fill="#b45309">${esc(val)}</text>
          <text x="435" y="134" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">${num} dari ${den} bagian (${pct}%)</text>
        </g>
      </svg>`;
  }

  // 5. CLOCK: contoh '7', '12', '10:30'
  if (visual === 'clock') {
    let hour = 7, min = 0;
    if (val.includes(':')) {
      const [h, m] = val.split(':').map(Number);
      hour = h || 12; min = m || 0;
    } else {
      hour = Number(val) || 12;
    }
    const minAngle = min * 6;
    const hourAngle = ((hour % 12) + min / 60) * 30;
    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * (Math.PI / 180);
      nums += `<text x="${220 + 62 * Math.cos(a)}" y="${115 + 62 * Math.sin(a) + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">${i}</text>`;
    }
    return `
      <svg viewBox="0 0 600 220">
        <circle cx="220" cy="115" r="82" fill="#fff" stroke="#2563eb" stroke-width="6"/>
        ${nums}
        <line x1="220" y1="115" x2="220" y2="72" stroke="#1e293b" stroke-width="6" stroke-linecap="round"
              transform="rotate(${hourAngle} 220 115)">
          <animateTransform attributeName="transform" type="rotate" from="${hourAngle - 30} 220 115" to="${hourAngle} 220 115" dur="0.8s" fill="freeze"/>
        </line>
        <line x1="220" y1="115" x2="220" y2="54" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"
              transform="rotate(${minAngle} 220 115)">
          <animateTransform attributeName="transform" type="rotate" from="${minAngle - 90} 220 115" to="${minAngle} 220 115" dur="0.8s" fill="freeze"/>
        </line>
        <circle cx="220" cy="115" r="5" fill="#2563eb"/>
        <rect x="340" y="75" width="190" height="80" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="435" y="124" text-anchor="middle" font-size="26" font-weight="900" fill="#1d4ed8">Pukul ${String(hour).padStart(2,'0')}:${String(min).padStart(2,'0')}</text>
      </svg>`;
  }

  // 6. COINS: contoh 'Rp5.000', 'Rp3.000', '6000', 'Rp4.000 + Rp2.500'
  if (visual === 'coins') {
    const nums = parseNums(val);
    const total = nums[0] || 1000;
    const coinCount = Math.min(5, Math.max(2, Math.round(total / 2000) + 1));
    const coins = Array.from({ length: coinCount }, (_, i) => `
      <g class="anim-coin" style="animation-delay:${i * 0.12}s">
        <circle cx="${120 + i * 50}" cy="115" r="32" fill="#f59e0b" stroke="#b45309" stroke-width="4"/>
        <circle cx="${120 + i * 50}" cy="115" r="24" fill="none" stroke="#fef3c7" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="${120 + i * 50}" y="120" text-anchor="middle" font-size="12" font-weight="900" fill="#78350f">Rp</text>
      </g>`).join('');
    return `
      <svg viewBox="0 0 600 220">
        ${coins}
        <g class="anim-pop">
          <rect x="360" y="68" width="200" height="90" rx="16" fill="#ecfdf5" stroke="#10b981" stroke-width="3"/>
          <text x="460" y="110" text-anchor="middle" font-size="22" font-weight="900" fill="#065f46">${esc(val)}</text>
          <text x="460" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Nilai Uang</text>
        </g>
      </svg>`;
  }

  // 7. GRID: contoh '(3, 4)', '9 kubus', '200 m persegi', '4 x 12.500'
  if (visual === 'grid') {
    const coord = val.match(/\((\d+)\s*,\s*(\d+)\)/);
    if (coord) {
      const px = Number(coord[1]);
      const py = Number(coord[2]);
      const ox = 160, oy = 180, step = 28;
      let lines = '';
      for (let i = 0; i <= 5; i++) {
        lines += `<line x1="${ox + i * step}" y1="${oy - 5 * step}" x2="${ox + i * step}" y2="${oy}" stroke="#cbd5e1" stroke-width="1.5"/>`;
        lines += `<line x1="${ox}" y1="${oy - i * step}" x2="${ox + 5 * step}" y2="${oy - i * step}" stroke="#cbd5e1" stroke-width="1.5"/>`;
        lines += `<text x="${ox + i * step}" y="${oy + 16}" text-anchor="middle" font-size="11" fill="#475569">${i}</text>`;
        if (i > 0) lines += `<text x="${ox - 12}" y="${oy - i * step + 4}" text-anchor="end" font-size="11" fill="#475569">${i}</text>`;
      }
      const tx = ox + px * step;
      const ty = oy - py * step;
      return `
        <svg viewBox="0 0 600 220">
          ${lines}
          <line x1="${ox}" y1="${oy}" x2="${ox + 5 * step + 10}" y2="${oy}" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 5 * step - 10}" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M ${ox} ${oy} L ${tx} ${oy} L ${tx} ${ty}" fill="none" stroke="#3b82f6" stroke-width="3" stroke-dasharray="5 4"/>
          <g class="anim-marker">
            <circle cx="${tx}" cy="${ty}" r="9" fill="#ef4444" stroke="#fff" stroke-width="3"/>
            <text x="${tx + 14}" y="${ty - 6}" font-size="14" font-weight="900" fill="#dc2626">${esc(val)}</text>
          </g>
          <text x="430" y="105" text-anchor="middle" font-size="22" font-weight="900" fill="#1e3a8a">Titik ${esc(val)}</text>
          <text x="430" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">x = ${px} kanan, y = ${py} atas</text>
        </svg>`;
    }

    let cells = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        cells += `<rect class="anim-pop" style="animation-delay:${(r * 4 + c) * 0.05}s" x="${90 + c * 42}" y="${48 + r * 42}" width="36" height="36" rx="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>`;
      }
    }
    return `
      <svg viewBox="0 0 600 220">
        ${cells}
        <rect x="300" y="65" width="240" height="90" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/>
        <text x="420" y="114" text-anchor="middle" font-size="22" font-weight="900" fill="#0369a1">${esc(val)}</text>
        <text x="420" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Petak Satuan</text>
      </svg>`;
  }

  // 8. SHAPES: segitiga, persegi, kubus, balok, bola, kerucut, lingkaran/roda, dll.
  const low = val.toLowerCase();
  let shapeSvg = '';
  if (low.includes('segitiga')) {
    shapeSvg = `<polygon class="anim-float" points="190,45 110,175 270,175" fill="#fde047" stroke="#ca8a04" stroke-width="4"/>`;
  } else if (low.includes('bola')) {
    shapeSvg = `
      <g class="anim-roll">
        <circle cx="190" cy="115" r="56" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/>
        <path d="M 134 115 Q 190 85 246 115" fill="none" stroke="#dbeafe" stroke-width="3"/>
        <ellipse cx="172" cy="95" rx="14" ry="8" fill="rgba(255,255,255,0.4)"/>
      </g>`;
  } else if (low.includes('kerucut')) {
    shapeSvg = `
      <g class="anim-float">
        <polygon points="190,40 125,165 255,165" fill="#fb7185" stroke="#be123c" stroke-width="4"/>
        <ellipse cx="190" cy="165" rx="65" ry="16" fill="#f43f5e" stroke="#be123c" stroke-width="3"/>
      </g>`;
  } else if (low.includes('kubus') || low.includes('balok') || low.includes('kotak')) {
    const w = low.includes('balok') ? 130 : 95;
    shapeSvg = `
      <g class="anim-float">
        <rect x="135" y="75" width="${w}" height="95" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
        <polygon points="135,75 ${135 + 32},45 ${135 + w + 32},45 ${135 + w},75" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/>
        <polygon points="${135 + w},75 ${135 + w + 32},45 ${135 + w + 32},140 ${135 + w},170" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
      </g>`;
  } else if (low.includes('putar')) {
    shapeSvg = `
      <g class="anim-spin">
        <polygon points="150,75 260,75 230,155 120,155" fill="#a78bfa" stroke="#6d28d9" stroke-width="4"/>
      </g>`;
  } else if (caption.toLowerCase().includes('roda') || caption.toLowerCase().includes('lingkaran')) {
    shapeSvg = `
      <g class="anim-spin">
        <circle cx="190" cy="115" r="56" fill="none" stroke="#2563eb" stroke-width="8"/>
        <line x1="134" y1="115" x2="246" y2="115" stroke="#64748b" stroke-width="3"/>
        <line x1="190" y1="59" x2="190" y2="171" stroke="#64748b" stroke-width="3"/>
      </g>`;
  } else {
    shapeSvg = `<rect class="anim-pulse" x="115" y="65" width="150" height="100" rx="8" fill="#34d399" stroke="#059669" stroke-width="4"/>`;
  }

  return `
    <svg viewBox="0 0 600 220">
      ${shapeSvg}
      <g class="anim-pop">
        <rect x="315" y="65" width="235" height="92" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="3"/>
        <text x="432" y="110" text-anchor="middle" font-size="22" font-weight="900" fill="#1e3a8a">${esc(val)}</text>
        <text x="432" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Bangun & Ukuran</text>
      </g>
    </svg>`;
}

// =====================================================================
// APLIKASI PEMBELAJARAN LENGKAP + PEMUTAR ANIMASI
// =====================================================================
export function mountMathLearningApp(container, tracks) {
  if (!document.getElementById('ml-styles')) {
    const s = document.createElement('style');
    s.id = 'ml-styles';
    s.textContent = STYLES;
    document.head.appendChild(s);
  }

  const state = {
    gradeIdx: 0,
    chapterIdx: 0,
    tab: 'animasi', // 'animasi' | 'materi' | 'contoh' | 'cepat' | 'latihan' | 'kuis'
    frameIdx: 0,
    playing: true,
    speedMs: 2600,
    speak: false,
    practiceAnswers: {},
    quizQuestions: [],
    quizAnswers: {},
  };

  let timer = null;

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function startTimer() {
    stopTimer();
    if (!state.playing || state.tab !== 'animasi') return;
    timer = setInterval(() => {
      const ch = tracks[state.gradeIdx].chapters[state.chapterIdx];
      const len = ch.animation?.frames?.length || 1;
      state.frameIdx = (state.frameIdx + 1) % len;
      renderStageOnly();
    }, state.speedMs);
  }

  function speakText(text) {
    if (!state.speak || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function pickQuiz() {
    const ch = tracks[state.gradeIdx].chapters[state.chapterIdx];
    const pool = [...(ch.bank || [])];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.quizQuestions = pool.slice(0, 10);
    state.quizAnswers = {};
  }

  function renderStageOnly() {
    const ch = tracks[state.gradeIdx].chapters[state.chapterIdx];
    const anim = ch.animation;
    if (!anim) return;
    const frame = anim.frames[state.frameIdx] || anim.frames[0];
    const stageEl = container.querySelector('.ml-stage');
    const stepEl = container.querySelector('.ml-step-badge');
    const capEl = container.querySelector('.ml-caption-text');
    const dots = container.querySelectorAll('.ml-dot-step');
    if (stageEl) stageEl.innerHTML = renderAnimatedVisual(frame.visual, frame.value, frame.caption, state.frameIdx);
    if (stepEl) stepEl.textContent = `Langkah ${state.frameIdx + 1} dari ${anim.frames.length}`;
    if (capEl) capEl.textContent = frame.caption;
    dots.forEach((d, i) => d.classList.toggle('active', i === state.frameIdx));
    speakText(frame.caption);
  }

  function render() {
    const track = tracks[state.gradeIdx];
    const ch = track.chapters[state.chapterIdx];

    const gradePills = tracks.map((t, i) => `
      <button class="ml-pill ${i === state.gradeIdx ? 'active' : ''}" data-grade="${i}">
        Kelas ${t.grade}
      </button>`).join('');

    const chapterList = track.chapters.map((c, i) => `
      <button class="ml-ch-btn ${i === state.chapterIdx ? 'active' : ''}" data-ch="${i}">
        <span class="ml-ch-num">Bab ${i + 1}</span><br>${esc(c.title)}
      </button>`).join('');

    let bodyHtml = '';

    if (state.tab === 'animasi') {
      const anim = ch.animation;
      const frame = anim.frames[state.frameIdx] || anim.frames[0];
      bodyHtml = `
        <div class="ml-anim-card">
          <div class="ml-anim-top">
            <h3>🎬 ${esc(anim.title)}</h3>
            <span style="font-size:0.82rem;font-weight:700;color:#1d4ed8;">Animasi Kehidupan Sehari-hari</span>
          </div>
          <p class="ml-anim-story">${esc(anim.story)}</p>
          <div class="ml-stage">
            ${renderAnimatedVisual(frame.visual, frame.value, frame.caption, state.frameIdx)}
          </div>
          <div class="ml-caption-box">
            <div class="ml-step-badge">Langkah ${state.frameIdx + 1} dari ${anim.frames.length}</div>
            <p class="ml-caption-text">${esc(frame.caption)}</p>
          </div>
          <div class="ml-controls">
            <button class="ml-btn" id="ml-prev">⏮ Sebelumnya</button>
            <button class="ml-btn primary" id="ml-play">${state.playing ? '⏸ Jeda' : '▶ Putar'}</button>
            <button class="ml-btn" id="ml-next">Berikutnya ⏭</button>
            <select class="ml-btn" id="ml-speed" aria-label="Kecepatan animasi">
              <option value="3500" ${state.speedMs === 3500 ? 'selected' : ''}>0.75x Lambat</option>
              <option value="2600" ${state.speedMs === 2600 ? 'selected' : ''}>1x Normal</option>
              <option value="1500" ${state.speedMs === 1500 ? 'selected' : ''}>1.5x Cepat</option>
            </select>
            <button class="ml-btn ${state.speak ? 'accent' : ''}" id="ml-speak">
              ${state.speak ? '🔊 Suara Aktif' : '🔈 Aktifkan Suara'}
            </button>
            <div class="ml-dots-nav">
              ${anim.frames.map((_, i) => `<button class="ml-dot-step ${i === state.frameIdx ? 'active' : ''}" data-frame="${i}" title="Langkah ${i + 1}"></button>`).join('')}
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'materi') {
      bodyHtml = ch.material.map((m, i) => `
        <div class="ml-sec">
          <h4>${i + 1}. ${esc(m.heading)}</h4>
          <ul>${m.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>`).join('');
    } else if (state.tab === 'contoh') {
      bodyHtml = (ch.examples || []).map((ex) => `
        <div class="ml-sec">
          <h4>📝 ${esc(ex.q)}</h4>
          <ul>${ex.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <p style="margin:8px 0 0;font-weight:800;color:#059669;">Jawaban: ${esc(ex.answer)}</p>
        </div>`).join('');
    } else if (state.tab === 'cepat') {
      bodyHtml = (ch.quickTips || []).map((t, i) => `
        <div class="ml-tip">⚡ Trik ${i + 1}: ${esc(t)}</div>`).join('');
    } else if (state.tab === 'latihan' || state.tab === 'kuis') {
      const list = state.tab === 'latihan' ? ch.practice : state.quizQuestions;
      const ansMap = state.tab === 'latihan' ? state.practiceAnswers : state.quizAnswers;
      const score = list.reduce((acc, q, idx) => acc + (ansMap[idx] === q.answer ? 1 : 0), 0);
      const answeredCount = Object.keys(ansMap).length;

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <strong>${state.tab === 'latihan' ? '5 Soal Latihan Utama' : '10 Soal Kuis Acak (dari Bank 50 Soal)'}</strong>
          <div>
            <span style="font-weight:800;color:#1d4ed8;margin-right:10px;">Skor: ${score} / ${list.length} (${answeredCount} terjawab)</span>
            ${state.tab === 'kuis' ? '<button class="ml-btn primary" id="ml-reshuffle">🎲 Acak Soal Baru</button>' : ''}
          </div>
        </div>
        ${list.map((q, idx) => {
          const picked = ansMap[idx];
          return `
            <div class="ml-q-card">
              <div><strong>${idx + 1}. ${esc(q.q)}</strong></div>
              <div class="ml-opt-grid">
                ${q.options.map((opt, oi) => {
                  let cls = 'ml-opt-btn';
                  if (picked !== undefined) {
                    if (oi === q.answer) cls += ' correct';
                    else if (oi === picked) cls += ' wrong';
                  }
                  return `<button class="${cls}" data-qi="${idx}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                }).join('')}
              </div>
              ${picked !== undefined ? `<div class="ml-explain">💡 <strong>Pembahasan:</strong> ${esc(q.explain)}</div>` : ''}
            </div>`;
        }).join('')}`;
    }

    container.innerHTML = `
      <div class="ml-app">
        <div class="ml-header">
          <div>
            <h1>${esc(track.title)} — Animasi & Materi Lengkap</h1>
            <p>${esc(track.tagline)}</p>
          </div>
          <span style="background:rgba(255,255,255,0.2);padding:6px 12px;border-radius:999px;font-weight:800;font-size:0.85rem;">
            Kurikulum Merdeka • ${track.chapters.length} Bab
          </span>
        </div>

        <div class="ml-grade-pills">${gradePills}</div>

        <div class="ml-layout">
          <aside class="ml-sidebar">
            <h3>Daftar Bab</h3>
            ${chapterList}
          </aside>
          <main class="ml-main">
            <h2 class="ml-ch-title">${esc(ch.title)}</h2>
            <p class="ml-ch-summary">${esc(ch.summary)}</p>
            <div class="ml-tabs">
              <button class="ml-tab ${state.tab === 'animasi' ? 'active' : ''}" data-tab="animasi">🎬 Animasi Bergerak</button>
              <button class="ml-tab ${state.tab === 'materi' ? 'active' : ''}" data-tab="materi">📖 Materi Lengkap</button>
              <button class="ml-tab ${state.tab === 'contoh' ? 'active' : ''}" data-tab="contoh">📝 Contoh Soal</button>
              <button class="ml-tab ${state.tab === 'cepat' ? 'active' : ''}" data-tab="cepat">⚡ Cara Cepat</button>
              <button class="ml-tab ${state.tab === 'latihan' ? 'active' : ''}" data-tab="latihan">✏️ Latihan (5)</button>
              <button class="ml-tab ${state.tab === 'kuis' ? 'active' : ''}" data-tab="kuis">🏆 Kuis Bank 50</button>
            </div>
            ${bodyHtml}
          </main>
        </div>
      </div>`;

    bindEvents();
    startTimer();
  }

  function bindEvents() {
    container.querySelectorAll('[data-grade]').forEach((b) => {
      b.onclick = () => {
        state.gradeIdx = Number(b.dataset.grade);
        state.chapterIdx = 0;
        state.frameIdx = 0;
        state.practiceAnswers = {};
        pickQuiz();
        render();
      };
    });

    container.querySelectorAll('[data-ch]').forEach((b) => {
      b.onclick = () => {
        state.chapterIdx = Number(b.dataset.ch);
        state.frameIdx = 0;
        state.practiceAnswers = {};
        pickQuiz();
        render();
      };
    });

    container.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab;
        if (state.tab === 'kuis' && state.quizQuestions.length === 0) pickQuiz();
        render();
      };
    });

    const playBtn = container.querySelector('#ml-play');
    if (playBtn) playBtn.onclick = () => { state.playing = !state.playing; render(); };

    const prevBtn = container.querySelector('#ml-prev');
    if (prevBtn) prevBtn.onclick = () => {
      const len = tracks[state.gradeIdx].chapters[state.chapterIdx].animation.frames.length;
      state.frameIdx = (state.frameIdx - 1 + len) % len;
      renderStageOnly();
    };

    const nextBtn = container.querySelector('#ml-next');
    if (nextBtn) nextBtn.onclick = () => {
      const len = tracks[state.gradeIdx].chapters[state.chapterIdx].animation.frames.length;
      state.frameIdx = (state.frameIdx + 1) % len;
      renderStageOnly();
    };

    const speedSel = container.querySelector('#ml-speed');
    if (speedSel) speedSel.onchange = (e) => {
      state.speedMs = Number(e.target.value);
      startTimer();
    };

    const speakBtn = container.querySelector('#ml-speak');
    if (speakBtn) speakBtn.onclick = () => {
      state.speak = !state.speak;
      if (!state.speak && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      render();
    };

    container.querySelectorAll('[data-frame]').forEach((d) => {
      d.onclick = () => {
        state.frameIdx = Number(d.dataset.frame);
        renderStageOnly();
      };
    });

    container.querySelectorAll('[data-qi]').forEach((b) => {
      b.onclick = () => {
        const qi = Number(b.dataset.qi);
        const oi = Number(b.dataset.oi);
        if (state.tab === 'latihan') state.practiceAnswers[qi] = oi;
        else state.quizAnswers[qi] = oi;
        render();
      };
    });

    const reshuffle = container.querySelector('#ml-reshuffle');
    if (reshuffle) reshuffle.onclick = () => { pickQuiz(); render(); };
  }

  pickQuiz();
  render();
}