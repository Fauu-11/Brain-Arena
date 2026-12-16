export const ROSE = '#d9385a';
export const ROSE_DARK = '#a8183b';
export const BLUE = '#2563eb';
export const AMBER = '#f59e0b';
export const GREEN = '#059669';
export const SLATE = '#2c1e22';
export const MUTED = '#6b5a5f';

export const TRANSITION_MS = 950;
export const HOLD_MS = 2300;

export const clamp01 = v => Math.max(0, Math.min(1, v));
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = t => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function fmtComma(num) {
  return Number(Number(num).toFixed(2)).toString().replace('.', ',');
}

// =========================================================================
// 1. WEB AUDIO API SYNTHESIZER (Gelembung Laut, Pisau Potong, Pop, Chime)
// =========================================================================
export const SoundFX = {
  ctx: null,
  init() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  playBubble(enabled) {
    if (!enabled) return;
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 320 + Math.random() * 180;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.14);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  },
  playSlice(enabled) {
    if (!enabled) return;
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.11);
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  },
  playPop(enabled) {
    if (!enabled) return;
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  },
  playChime(enabled) {
    if (!enabled) return;
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.07;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.055, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }
};

// =========================================================================
// 2. PARSING & INTERPOLASI PARAMETER (Kompatibel Penuh dengan 55 Bab)
// =========================================================================
function parseCount(value, fallback, max) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(n, max);
}

export function parseIndoNumber(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  const s = String(raw ?? '').trim().replace(/^Rp\s*/i, '');
  if (!s) return NaN;
  const m = s.match(/-?\d{1,3}(?:\.\d{3})+(?:,\d+)?|-?\d+(?:[.,]\d+)?/);
  if (!m) return NaN;
  let t = m[0];
  while (/(\d)\.(\d{3})(?!\d)/.test(t)) t = t.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');
  t = t.replace(',', '.');
  const num = Number(t);
  return Number.isFinite(num) ? num : NaN;
}

export function extractIndoNumbers(raw) {
  const s = String(raw ?? '');
  const matches = s.match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g);
  if (!matches) return [];
  return matches.map(m => parseIndoNumber(m)).filter(n => Number.isFinite(n));
}

export function fmtIndo(num) {
  if (!Number.isFinite(num)) return '0';
  const rounded = Number(Number(num).toFixed(2));
  const [intPart, decPart] = String(rounded).split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decPart ? `${formattedInt},${decPart}` : formattedInt;
}

export function getSceneText(sceneMeta, frame) {
  const parts = [
    sceneMeta?.animation?.title || '',
    sceneMeta?.animation?.story || '',
    frame?.caption || '',
    frame?.value || ''
  ];
  return parts.join(' ').toLowerCase();
}

export function parseAnimParams(visual, value) {
  const v = typeof value === 'string' ? value.trim() : '';
  switch (visual) {
    case 'dots':
    case 'coins':
      return { n: parseCount(v, 5, 20) };
    case 'clock': {
      const parts = v.split(':');
      return {
        hour: parseCount(parts[0], 7, 12) % 12,
        minute: parts[1] ? parseCount(parts[1], 0, 59) : 0
      };
    }
    case 'shapes':
      return { name: v.toLowerCase() };
    case 'bars': {
      // Handle comma-separated lists, dash pairs ("3-5"), Indonesian thousands ("50.000"),
      // Rupiah ("Rp6.500"), units ("15 cm"), and equations ("275 - 150 = 125").
      let nums = [];
      if (v.includes(',')) {
        nums = v.split(',').map(s => parseIndoNumber(s)).filter(n => Number.isFinite(n) && n > 0);
      } else if (/^\d+\s*-\s*\d+$/.test(v)) {
        nums = v.split('-').map(s => parseIndoNumber(s)).filter(n => Number.isFinite(n) && n > 0);
      } else if (v.includes('=')) {
        const rhs = v.split('=').pop();
        const rhsNum = parseIndoNumber(rhs);
        const all = extractIndoNumbers(v).filter(n => n > 0);
        if (all.length >= 2 && all.length <= 4 && !v.includes('/')) {
          nums = all;
        } else if (Number.isFinite(rhsNum) && rhsNum > 0) {
          nums = [rhsNum];
        } else {
          nums = all;
        }
      } else {
        const single = parseIndoNumber(v);
        if (Number.isFinite(single) && single > 0) nums = [single];
        else nums = extractIndoNumbers(v).filter(n => n > 0);
      }
      return { nums: nums.length > 0 ? nums.slice(0, 8) : [3, 5, 2] };
    }
    case 'numberline': {
      const [range, marker] = v.split(':');
      const m = /^(-?\d+)-(-?\d+)$/.exec(range || '');
      const min = m ? parseInt(m[1], 10) : 0;
      const max = m ? parseInt(m[2], 10) : 10;
      const mark = marker !== undefined && marker !== '' ? parseInt(marker, 10) : null;
      return { min, max, mark: Number.isFinite(mark) ? mark : null };
    }
    case 'fraction': {
      if (!v.includes('/')) {
        // Handle decimal fraction strings like "0,375" -> 3/8
        if (/^0[.,]\d+$/.test(v)) {
          const dec = parseFloat(v.replace(',', '.'));
          if (Number.isFinite(dec) && dec > 0 && dec < 1) {
            const denomBase = Math.pow(10, (v.split(/[.,]/)[1] || '').length);
            const rawN = Math.round(dec * denomBase);
            const g = gcd(rawN, denomBase);
            const simpD = denomBase / g;
            if (simpD <= 16) return { numer: rawN / g, denom: simpD };
            return { numer: Math.round(dec * 10), denom: 10 };
          }
        }
        const whole = parseCount(v, 1, 12);
        return { numer: whole, denom: 1 };
      }
      const [a, b] = v.split('/').map(s => parseCount(s, 1, 12));
      return { numer: Math.min(a || 1, b || 2), denom: Math.max(1, b || 2) };
    }
    case 'venn': {
      const [a, b, ab] = v.split(',').map(s => parseCount(s, 0, 30));
      return { a, b, ab };
    }
    case 'coordinate': {
      const points = v.split(';').map(p => {
        const [x, y] = p.split(',').map(s => parseInt(s, 10));
        return { x: Number.isFinite(x) ? x : 0, y: Number.isFinite(y) ? y : 0 };
      });
      return { points: points.length > 0 ? points : [{ x: 0, y: 0 }] };
    }
    case 'triangle': {
      const [a, b, c] = v.split(',').map(s => parseCount(s, 1, 20));
      return { a, b, c };
    }
    case 'parabola': {
      const [a, b, c] = v.split(',').map(s => parseInt(s, 10));
      return {
        a: Number.isFinite(a) ? a : 1,
        b: Number.isFinite(b) ? b : 0,
        c: Number.isFinite(c) ? c : 0
      };
    }
    case 'angle': {
      const deg = parseInt(v, 10);
      return { deg: Number.isFinite(deg) ? Math.max(0, Math.min(180, deg)) : 90 };
    }
    case 'circuit': {
      const [sw, bulbs, level] = v.split(',').map(s => parseCount(s, 0, 5));
      return { sw: sw ? 1 : 0, bulbs: Math.max(1, bulbs || 1), level };
    }
    case 'watercycle': {
      const [evap, cloud, rain] = v.split(',').map(s => parseCount(s, 0, 5));
      return { evap, cloud, rain };
    }
    case 'solar': {
      const [planets, speed, focus] = v.split(',').map(s => parseCount(s, 1, 8));
      return { planets, speed, focus };
    }
    case 'particles': {
      const [state, temp, count] = v.split(',').map(s => parseCount(s, 1, 20));
      return { state: clamp(state || 1, 1, 3), temp: clamp(temp || 1, 1, 3), count: clamp(count || 12, 4, 20) };
    }
    case 'organ': {
      const [mode, rate, level] = v.split(',').map(s => parseCount(s, 1, 5));
      return { mode: clamp(mode || 1, 1, 3), rate: clamp(rate || 1, 1, 3), level };
    }
    case 'grid':
    default: {
      const cm = v.match(/^\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/);
      if (cm) return { rows: 1, cols: 1, coordX: Number(cm[1]), coordY: Number(cm[2]) };
      const [r, c] = v.split('x').map(s => parseCount(s, 3, 10));
      return { rows: Math.max(1, r || 3), cols: Math.max(1, c || 3) };
    }
  }
}

// Interpolasi parameter antar-frame sejenis; ganti visual = tanpa interpolasi.
// Bentuk hasil sama seperti sebelum upgrade canvas (tanpa field tambahan) agar
// semua bab dan test lama tetap cocok. Adegan yang butuh nilai awal & tujuan
// (busur lompatan garis bilangan, pecahan antar-frame) membaca prevParams &
// destParams yang dikirim terpisah oleh komponen, bukan dari sini.
export function interpAnimParams(visual, prev, curr, t) {
  if (!prev || prev.visual !== curr.visual) return parseAnimParams(visual, curr.value);
  const a = parseAnimParams(visual, prev.value);
  const b = parseAnimParams(visual, curr.value);
  switch (visual) {
    case 'dots':
    case 'coins':
      return { n: Math.round(lerp(a.n, b.n, t)) };
    case 'clock':
      return { hour: lerp(a.hour, b.hour, t), minute: lerp(a.minute, b.minute, t) };
    case 'bars': {
      const len = Math.max(a.nums.length, b.nums.length);
      return {
        nums: Array.from({ length: len }, (_, i) => lerp(a.nums[i] ?? 0, b.nums[i] ?? 0, t))
      };
    }
    case 'numberline':
      return {
        min: b.min,
        max: b.max,
        mark: a.mark === null || b.mark === null ? b.mark : lerp(a.mark, b.mark, t)
      };
    case 'fraction':
      return { numer: Math.round(lerp(a.numer, b.numer, t)), denom: b.denom };
    case 'venn':
      return { a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t), ab: lerp(a.ab, b.ab, t) };
    case 'coordinate': {
      const len = Math.max(a.points.length, b.points.length);
      return {
        points: Array.from({ length: len }, (_, i) => ({
          x: lerp(a.points[i]?.x ?? b.points[i]?.x ?? 0, b.points[i]?.x ?? a.points[i]?.x ?? 0, t),
          y: lerp(a.points[i]?.y ?? b.points[i]?.y ?? 0, b.points[i]?.y ?? a.points[i]?.y ?? 0, t)
        }))
      };
    }
    case 'triangle':
      return { a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t), c: lerp(a.c, b.c, t) };
    case 'parabola':
      return { a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t), c: lerp(a.c, b.c, t) };
    case 'angle':
      return { deg: lerp(a.deg, b.deg, t) };
    case 'circuit':
    case 'watercycle':
    case 'solar':
    case 'particles':
    case 'organ':
      return b;
    default:
      return b;
  }
}

// =========================================================================
// 3. CANVAS DRAWING HELPERS & SCENES
// =========================================================================
export function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.max(0, Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function drawBadge(ctx, text, cx, cy, bg = '#ffffff', fg = SLATE, borderColor = '#e2d8da') {
  ctx.save();
  ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 18;
  const ph = 24;
  ctx.fillStyle = bg;
  roundRect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 12);
  ctx.fill();
  if (borderColor) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  ctx.restore();
}

export function drawArrow(ctx, x1, y1, x2, y2, color = SLATE, width = 2.5, headLen = 9) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(ang - Math.PI / 6), y2 - headLen * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(ang + Math.PI / 6), y2 - headLen * Math.sin(ang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}


