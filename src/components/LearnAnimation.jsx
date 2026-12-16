// Pemutar animasi Belajar — mesin animasi interaktif 60 FPS + fisika + suara
// untuk SEMUA bab Matematika SD Kelas 1-6 (32 bab) dan Matematika SMP Kelas 7-9 (23 bab).
// Tiap bab membawa `animation: { title, story, frames: [{ caption, visual, value }] }`
// dengan visual dari: dots, coins, clock, shapes, bars, numberline, fraction,
// grid, venn, coordinate, triangle, parabola, angle.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const ROSE = '#d9385a';
const ROSE_DARK = '#a8183b';
const BLUE = '#2563eb';
const AMBER = '#f59e0b';
const GREEN = '#059669';
const SLATE = '#2c1e22';
const MUTED = '#6b5a5f';

const TRANSITION_MS = 950;
const HOLD_MS = 2300;

export const clamp01 = v => Math.max(0, Math.min(1, v));
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = t => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function fmtComma(num) {
  return Number(Number(num).toFixed(2)).toString().replace('.', ',');
}

// =========================================================================
// 1. WEB AUDIO API SYNTHESIZER (Gelembung Laut, Pisau Potong, Pop, Chime)
// =========================================================================
const SoundFX = {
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
      const nums = v.split(',').map(s => parseCount(s, 0, 20)).filter(n => n > 0);
      return { nums: nums.length > 0 ? nums : [3, 5, 2] };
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
    default:
      return b;
  }
}

// =========================================================================
// 3. CANVAS DRAWING HELPERS & SCENES (Identik dengan Kualitas Video)
// =========================================================================
function roundRect(ctx, x, y, width, height, radius) {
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

function drawNumberLineArc(ctx, x1, x2, y, progress, color, label, isDashed) {
  if (progress <= 0.01 || Math.abs(x2 - x1) < 2) return;
  const curX = lerp(x1, x2, progress);
  const midX = (x1 + curX) / 2;
  const height = Math.min(34, Math.abs(curX - x1) * 0.22 + 13);
  const ctrlY = y - height;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = isDashed ? 2 : 2.6;
  if (isDashed) ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.quadraticCurveTo(midX, ctrlY, curX, y);
  ctx.stroke();
  ctx.setLineDash([]);

  const dir = x2 >= x1 ? 1 : -1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(curX, y);
  ctx.lineTo(curX - dir * 7, y - 6);
  ctx.lineTo(curX - dir * 3, y - 1);
  ctx.closePath();
  ctx.fill();

  if (progress > 0.35 && label) {
    const badgeY = ctrlY + height * 0.38 - 7;
    ctx.fillStyle = color;
    roundRect(ctx, midX - 18, badgeY - 8, 36, 16, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(label, midX, badgeY + 3);
  }
  ctx.restore();
}

// -------------------------------------------------------------------------
// RENDERER 1: DUAL-LAYER SYNCHRONIZED NUMBER LINE + OCEAN FISH WORLD
// -------------------------------------------------------------------------
function drawNumberlineScene(ctx, w, h, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, prevParams, destParams) {
  const { min, max, mark } = params;
  const prevMark = prevParams && prevParams.mark !== null && prevParams.mark !== undefined ? prevParams.mark : null;
  const targetMark = destParams && destParams.mark !== null && destParams.mark !== undefined ? destParams.mark : mark;
  const hasNegative = min < 0;

  if (!hasNegative) {
    // Garis bilangan positif dengan lintasan lompatan & penanda hidup
    const nlY = h * 0.56;
    const padX = Math.max(36, w * 0.08);
    const nlLeft = padX;
    const nlRight = w - padX;
    const span = Math.max(1, max - min);
    const valToX = v => nlLeft + ((v - min) / span) * (nlRight - nlLeft);

    if (mark !== null && prevMark !== null && prevMark !== targetMark) {
      const delta = targetMark - prevMark;
      const lbl = delta >= 0 ? `+${delta}` : `${delta}`;
      drawNumberLineArc(ctx, valToX(prevMark), valToX(targetMark), nlY - 14, smoothT, delta >= 0 ? GREEN : ROSE, lbl, false);
    }

    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(nlLeft - 12, nlY);
    ctx.lineTo(nlRight + 12, nlY);
    ctx.stroke();

    const step = Math.max(1, Math.ceil(span / 20));
    const count = Math.floor(span / step) + 1;
    const labelEvery = count > 12 ? Math.ceil(count / 7) : 1;

    for (let i = 0; i < count; i++) {
      const v = min + i * step;
      const tx = valToX(v);
      const isCur = mark !== null && Math.abs(v - mark) < 0.5;
      ctx.strokeStyle = isCur ? ROSE : '#1d4ed8';
      ctx.lineWidth = isCur ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(tx, nlY - (isCur ? 11 : 7));
      ctx.lineTo(tx, nlY + (isCur ? 11 : 7));
      ctx.stroke();

      if (i % labelEvery === 0 || isCur) {
        ctx.font = `${isCur ? '800' : '600'} 12px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = isCur ? ROSE_DARK : SLATE;
        ctx.textAlign = 'center';
        ctx.fillText(String(v), tx, nlY + 26);
      }
    }

    if (mark !== null) {
      const mx = valToX(mark);
      ctx.fillStyle = 'rgba(217, 56, 90, 0.22)';
      ctx.beginPath();
      ctx.arc(mx, nlY, 15 + Math.sin(time * 6) * 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = ROSE;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(mx, nlY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = SLATE;
      roundRect(ctx, mx - 22, nlY - 40, 44, 21, 7);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(Math.round(mark)), mx, nlY - 25);
    }
    return;
  }

  // === DUAL-LAYER: TOP NUMBER LINE + BOTTOM DEEP OCEAN WORLD (Seperti Video!) ===
  const currentVal = mark !== null ? mark : 0;
  const startVal = prevMark !== null ? prevMark : currentVal;
  const endVal = targetMark !== null ? targetMark : currentVal;
  const velocity = (endVal - startVal) * (rawT < 0.96 ? 1 : 0);

  // Simpan riwayat lompatan pertama (0 -> startVal) agar busur tetap terlihat
  if (frameIdx === 1 && startVal === 0 && endVal !== 0) {
    simState.firstAnchor = endVal;
  } else if (frameIdx === 0) {
    simState.firstAnchor = null;
  }

  const nlY = 66;
  const padX = Math.max(26, w * 0.06);
  const nlLeft = padX;
  const nlRight = w - padX;
  const span = Math.max(1, max - min);
  const valToX = v => nlLeft + ((v - min) / span) * (nlRight - nlLeft);

  // Kartu latar garis bilangan atas
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  roundRect(ctx, 12, 10, w - 24, 90, 14);
  ctx.fill();

  // Busur 1 (dari 0 ke titik awal menyelam)
  const anchor = simState.firstAnchor;
  if (anchor !== null && anchor !== 0) {
    if (frameIdx === 1) {
      drawNumberLineArc(ctx, valToX(0), valToX(anchor), nlY - 10, smoothT, MUTED, `${anchor}`, true);
    } else if (frameIdx >= 2) {
      drawNumberLineArc(ctx, valToX(0), valToX(anchor), nlY - 10, 1, MUTED, `${anchor}`, true);
    }
  }

  // Busur 2 (perpindahan aktif antar frame)
  if (startVal !== endVal && !(frameIdx === 1 && anchor === endVal)) {
    const delta = endVal - startVal;
    const arcColor = delta >= 0 ? GREEN : ROSE;
    const lbl = delta >= 0 ? `+${delta}` : `${delta}`;
    drawNumberLineArc(ctx, valToX(startVal), valToX(endVal), nlY - 12, smoothT, arcColor, lbl, false);
  }

  // Garis sumbu utama
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(nlLeft - 8, nlY);
  ctx.lineTo(nlRight + 8, nlY);
  ctx.stroke();

  const step = Math.max(1, Math.ceil(span / 20));
  const count = Math.floor(span / step) + 1;
  const labelEvery = count > 12 ? Math.ceil(count / 7) : 1;

  for (let i = 0; i < count; i++) {
    const v = min + i * step;
    const tx = valToX(v);
    const isZero = v === 0;
    const dist = Math.abs(v - currentVal);
    const glow = dist < 0.65 ? 1 - dist / 0.65 : 0;

    ctx.strokeStyle = isZero ? ROSE_DARK : glow > 0.2 ? ROSE : '#1d4ed8';
    ctx.lineWidth = isZero ? 3 : 2 + glow;
    ctx.beginPath();
    ctx.moveTo(tx, nlY - (isZero ? 10 : 6 + glow * 2.5));
    ctx.lineTo(tx, nlY + (isZero ? 10 : 6 + glow * 2.5));
    ctx.stroke();

    if (w >= 460 || i % labelEvery === 0 || isZero || v === Math.round(endVal)) {
      ctx.font = `${isZero || glow > 0.4 ? '800' : '600'} ${isZero ? 11.5 : 10.5}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = isZero ? ROSE_DARK : glow > 0.4 ? ROSE : SLATE;
      ctx.textAlign = 'center';
      ctx.fillText(String(v), tx, nlY + 22);
    }
  }

  // Penanda merah berdenyut pada garis bilangan
  const markerX = valToX(currentVal);
  ctx.fillStyle = 'rgba(217, 56, 90, 0.22)';
  ctx.beginPath();
  ctx.arc(markerX, nlY, 9.5 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ROSE;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(markerX, nlY, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // === DUNIA BAWAH LAUT ===
  const sceneTop = 110;
  const sceneH = h - sceneTop - 12;
  ctx.save();
  roundRect(ctx, 12, sceneTop, w - 24, sceneH, 16);
  ctx.clip();

  const topVal = Math.max(2, Math.min(4, max));
  const botVal = Math.min(-8, min);
  const vSpan = Math.max(1, topVal - botVal);
  const valToY = v => sceneTop + 14 + ((topVal - v) / vSpan) * (sceneH - 28);
  const surfaceY = valToY(0);

  // Langit hangat di atas permukaan laut
  const skyGrad = ctx.createLinearGradient(0, sceneTop, 0, surfaceY);
  skyGrad.addColorStop(0, '#fff7ed');
  skyGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(12, sceneTop, w - 24, Math.max(0, surfaceY - sceneTop + 10));

  // Air laut dalam dengan gelombang sinus hidup
  const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, sceneTop + sceneH);
  waterGrad.addColorStop(0, '#38bdf8');
  waterGrad.addColorStop(0.45, '#0284c7');
  waterGrad.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = waterGrad;

  ctx.beginPath();
  ctx.moveTo(12, sceneTop + sceneH);
  for (let x = 12; x <= w - 12; x += 8) {
    const wave = Math.sin(x * 0.035 + time * 3.2) * 3.2 + Math.cos(x * 0.02 - time * 2.1) * 1.8;
    ctx.lineTo(x, surfaceY + wave);
  }
  ctx.lineTo(w - 12, sceneTop + sceneH);
  ctx.closePath();
  ctx.fill();

  // Berkas sinar matahari menembus laut
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let i = 0; i < 3; i++) {
    const beamX = w * (0.28 + i * 0.22) + Math.sin(time + i) * 10;
    ctx.beginPath();
    ctx.moveTo(beamX - 16, surfaceY);
    ctx.lineTo(beamX + 16, surfaceY);
    ctx.lineTo(beamX + 60, sceneTop + sceneH);
    ctx.lineTo(beamX - 42, sceneTop + sceneH);
    ctx.closePath();
    ctx.fill();
  }

  // Rumput laut bergoyang di dasar laut
  for (let i = 0; i < 5; i++) {
    const sx = w * (0.22 + i * 0.16);
    const sway = Math.sin(time * 2.5 + i * 1.4) * 6.5;
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.58)';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sceneTop + sceneH);
    ctx.quadraticCurveTo(sx + sway, sceneTop + sceneH - 20, sx - sway * 0.5, sceneTop + sceneH - 38);
    ctx.stroke();
  }

  // Penggaris kedalaman vertikal di kiri (2m, 0m, -2m, -4m, -6m, -8m, -10m)
  const rulerX = 52;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(rulerX, sceneTop + 10);
  ctx.lineTo(rulerX, sceneTop + sceneH - 8);
  ctx.stroke();

  for (let m = Math.ceil(topVal / 2) * 2; m >= botVal; m -= 2) {
    const ry = valToY(m);
    if (ry < sceneTop + 8 || ry > sceneTop + sceneH - 6) continue;
    const isZero = m === 0;
    ctx.strokeStyle = isZero ? '#fde047' : 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = isZero ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(rulerX - 5, ry);
    ctx.lineTo(rulerX + 5, ry);
    ctx.stroke();

    ctx.font = `${isZero ? '800' : '700'} 10px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = isZero ? '#0c4a6e' : '#e0f2fe';
    ctx.textAlign = 'right';
    ctx.fillText(`${m}m`, rulerX - 9, ry + 3.5);
  }

  // Label Permukaan Laut (0 m)
  ctx.fillStyle = '#0369a1';
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Permukaan Laut (0 m)', w - 24, surfaceY - 7);

  // Lintasan putus-putus & titik Awal
  const fishBaseX = w * 0.47;
  // Ikan dijepit di dalam dunia laut: nilai di atas permukaan (mis. suhu 5)
  // berenang tepat di permukaan, bukan terpotong di tepi atas kartu.
  const fishVal = clamp(currentVal, botVal, topVal);
  const fishY = valToY(fishVal);
  let fishX = fishBaseX - 30;
  let tiltAngle = 0;

  if (frameIdx === 1) {
    fishX = lerp(fishBaseX - 30, fishBaseX, smoothT);
    tiltAngle = velocity < 0 ? 0.42 * Math.sin(smoothT * Math.PI) : -0.42 * Math.sin(smoothT * Math.PI);
  } else if (frameIdx >= 2) {
    fishX = frameIdx === 2 ? lerp(fishBaseX, fishBaseX + 42, smoothT) : fishBaseX + 42;
    tiltAngle = frameIdx === 2 ? (velocity > 0 ? -0.4 * Math.sin(smoothT * Math.PI) : 0.4 * Math.sin(smoothT * Math.PI)) : 0;
  }

  if (anchor !== null && anchor !== 0 && frameIdx >= 1) {
    const aY = valToY(anchor);
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(fishBaseX - 30, surfaceY);
    ctx.lineTo(fishBaseX, frameIdx === 1 ? fishY : aY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(fishBaseX, aY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#e0f2fe';
    ctx.textAlign = 'right';
    ctx.fillText(`Awal (${anchor}m)`, fishBaseX - 10, aY + 3);

    if (frameIdx >= 2) {
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(fishBaseX, aY);
      ctx.lineTo(fishX, fishY);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Gelembung udara fisika dari mulut ikan
  if (Math.random() < 0.09) {
    simState.bubbles.push({
      x: fishX + 18,
      y: fishY - 2,
      r: 2 + Math.random() * 2.4,
      vy: 28 + Math.random() * 24,
      wobble: Math.random() * 6,
      alpha: 0.8
    });
  }
  for (let i = simState.bubbles.length - 1; i >= 0; i--) {
    const b = simState.bubbles[i];
    b.y -= b.vy * dt;
    b.x += Math.sin(time * 5 + b.wobble) * 14 * dt;
    if (b.y <= surfaceY) {
      simState.bubbles.splice(i, 1);
      continue;
    }
    ctx.strokeStyle = `rgba(255, 255, 255, ${b.alpha})`;
    ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.35})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Gambar Karakter Ikan Hidup
  const bobY = Math.sin(time * 4) * 2.4;
  const tailWag = Math.sin(time * (Math.abs(velocity) > 0.1 ? 18 : 7)) * 0.35;

  ctx.save();
  ctx.translate(fishX, fishY + bobY);
  ctx.rotate(tiltAngle);

  // Ekor mengibas
  ctx.save();
  ctx.translate(-17, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = ROSE_DARK;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-13, -9);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-13, 9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Sirip punggung
  ctx.fillStyle = '#be123c';
  ctx.beginPath();
  ctx.moveTo(-4, -9);
  ctx.quadraticCurveTo(2, -18, 8, -8);
  ctx.closePath();
  ctx.fill();

  // Badan ikan gradien
  const fishGrad = ctx.createLinearGradient(0, -11, 0, 11);
  fishGrad.addColorStop(0, '#fb7185');
  fishGrad.addColorStop(0.5, ROSE);
  fishGrad.addColorStop(1, '#9f1239');
  ctx.fillStyle = fishGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Garis insang halus
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-2, 0, 7.5, -0.8, 0.8);
  ctx.stroke();

  // Mata ikan
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(10.5, -2.8, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1b18';
  ctx.beginPath();
  ctx.arc(11.6, -2.8, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pill posisi langsung di samping ikan
  const displayVal = Number(currentVal.toFixed(1));
  ctx.fillStyle = SLATE;
  roundRect(ctx, fishX + 24, fishY + bobY - 11, 50, 21, 8);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${displayVal} m`, fishX + 49, fishY + bobY + 3);

  // Kartu hasil akhir di sudut kanan bawah pada langkah terakhir
  if (frameIdx === totalFrames - 1 && anchor !== null && rawT > 0.25) {
    const delta = Math.round(endVal) - anchor;
    const dStr = delta >= 0 ? `+ ${delta}` : `+ (${delta})`;
    ctx.save();
    ctx.globalAlpha = clamp((rawT - 0.25) / 0.5, 0, 1);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    roundRect(ctx, w - 180, sceneTop + sceneH - 44, 154, 32, 10);
    ctx.fill();
    ctx.fillStyle = ROSE_DARK;
    ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Posisi: ${anchor} ${dStr} = ${Math.round(endVal)}m`, w - 103, sceneTop + sceneH - 24);
    ctx.restore();
  }

  ctx.restore();
}

// -------------------------------------------------------------------------
// RENDERER 2: MECHANICAL FRACTION SLICING & FLYING PIECES (Seperti Video!)
// -------------------------------------------------------------------------
function drawFractionScene(ctx, w, h, params, rawT, smoothT, time, customFrac, prevParams, destParams) {
  // Jika dalam mode eksplorasi 2 pecahan (n1/d1 + n2/d2) atau antar-frame berpenyebut sama
  const hasCustom = Boolean(customFrac);
  const n1 = hasCustom ? customFrac.n1 : (prevParams ? prevParams.numer : params.numer);
  const d1 = hasCustom ? customFrac.d1 : (prevParams ? prevParams.denom : params.denom);
  const n2 = hasCustom
    ? customFrac.n2
    : Math.max(0, (destParams ? destParams.numer : params.numer) - (prevParams ? prevParams.numer : 0));
  const d2 = hasCustom ? customFrac.d2 : params.denom;
  const op = hasCustom ? customFrac.op : '+';

  const isTwoFractionMode = hasCustom || (prevParams && prevParams.denom === params.denom && n2 > 0 && n1 > 0);
  const cD = isTwoFractionMode ? lcm(d1, d2) : params.denom;
  const eN1 = isTwoFractionMode ? n1 * (cD / d1) : params.numer;
  const eN2 = isTwoFractionMode ? n2 * (cD / d2) : 0;
  const resN = op === '+' ? eN1 + eN2 : Math.max(0, eN1 - eN2);
  const g = gcd(resN, cD);
  const simpStr = resN > 0 && cD / g !== cD ? ` = ${resN / g}/${cD / g}` : '';

  const marginX = Math.max(22, w * 0.055);
  const gap = 34;
  const barW = (w - marginX * 2 - gap) / 2;
  const barH = 44;
  const topBarY = 58;
  const bar1X = marginX;
  const bar2X = marginX + barW + gap;

  function drawBar(x, y, bw, bh, parts, filled, fillColor, label, subLabel) {
    ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = SLATE;
    ctx.textAlign = 'left';
    ctx.fillText(label, x, y - 9);

    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(subLabel, x + bw, y - 9);

    const pw = bw / parts;
    for (let i = 0; i < parts; i++) {
      ctx.fillStyle = i < filled ? fillColor : '#ffffff';
      ctx.fillRect(x + i * pw, y, pw, bh);
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x + i * pw, y, pw, bh);
    }
  }

  if (isTwoFractionMode) {
    const showCut = rawT > 0.3;
    drawBar(
      bar1X,
      topBarY,
      barW,
      barH,
      showCut ? cD : d1,
      showCut ? eN1 : n1,
      ROSE,
      showCut && d1 !== cD ? `${n1}/${d1} → ${eN1}/${cD}` : `Pecahan 1: ${n1}/${d1}`,
      `${showCut ? eN1 : n1} dari ${showCut ? cD : d1} bagian`
    );

    ctx.font = '900 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = SLATE;
    ctx.textAlign = 'center';
    ctx.fillText(op, bar1X + barW + gap / 2, topBarY + barH / 2 + 7);

    drawBar(
      bar2X,
      topBarY,
      barW,
      barH,
      showCut ? cD : d2,
      showCut ? eN2 : n2,
      BLUE,
      showCut && d2 !== cD ? `${n2}/${d2} → ${eN2}/${cD}` : `Pecahan 2: ${n2}/${d2}`,
      `${showCut ? eN2 : n2} dari ${showCut ? cD : d2} bagian`
    );

    // Pisau pemotong vertikal dengan ujung merah menyala saat membelah penyebut
    if (rawT < 0.45 && (d1 !== cD || d2 !== cD)) {
      const bladeProgress = easeOutCubic(clamp01(rawT / 0.45));
      const bladeY = lerp(topBarY - 22, topBarY + barH + 6, bladeProgress);
      [
        { bx: bar1X, origD: d1 },
        { bx: bar2X, origD: d2 }
      ].forEach(b => {
        const subW = barW / cD;
        const mult = cD / b.origD;
        for (let k = 1; k < cD; k++) {
          if (k % mult !== 0) {
            const lx = b.bx + k * subW;
            ctx.strokeStyle = ROSE_DARK;
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(lx, topBarY - 10);
            ctx.lineTo(lx, Math.min(bladeY, topBarY + barH));
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = ROSE;
            ctx.beginPath();
            ctx.arc(lx, bladeY, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
    }

    // Batang Hasil di Bawah
    const resBarW = Math.min(w - marginX * 2, 460);
    const resBarX = (w - resBarW) / 2;
    const resBarY = topBarY + barH + 68;
    const resPartW = resBarW / cD;

    ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = ROSE_DARK;
    ctx.textAlign = 'left';
    ctx.fillText(`Batang Hasil (Penyebut ${cD}):`, resBarX, resBarY - 9);

    ctx.textAlign = 'right';
    ctx.fillText(`Total: ${resN}/${cD}${simpStr}`, resBarX + resBarW, resBarY - 9);

    for (let i = 0; i < cD; i++) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(resBarX + i * resPartW, resBarY, resPartW, barH);
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(resBarX + i * resPartW, resBarY, resPartW, barH);
    }

    // Kepingan melayang masuk ke batang hasil
    const flyRaw = clamp01((rawT - 0.2) / 0.65);
    const flyT = easeOutBack(flyRaw);

    if (op === '+') {
      const srcW1 = barW / cD;
      for (let i = 0; i < eN1; i++) {
        const cx = lerp(bar1X + i * srcW1, resBarX + i * resPartW, flyT);
        const cy = lerp(topBarY, resBarY, flyT);
        const cw = lerp(srcW1, resPartW, flyT);
        ctx.fillStyle = ROSE;
        ctx.fillRect(cx, cy, cw, barH);
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx, cy, cw, barH);
      }

      const srcW2 = barW / cD;
      for (let j = 0; j < eN2; j++) {
        const arcLift = Math.sin(flyRaw * Math.PI) * -22;
        const cx = lerp(bar2X + j * srcW2, resBarX + (eN1 + j) * resPartW, flyT);
        const cy = lerp(topBarY, resBarY, flyT) + arcLift;
        const cw = lerp(srcW2, resPartW, flyT);
        ctx.fillStyle = BLUE;
        ctx.fillRect(cx, cy, cw, barH);
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx, cy, cw, barH);
      }
    } else {
      for (let i = 0; i < resN; i++) {
        ctx.fillStyle = ROSE;
        ctx.fillRect(resBarX + i * resPartW, resBarY, resPartW, barH);
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(resBarX + i * resPartW, resBarY, resPartW, barH);
      }
    }

    // Efek kilau cahaya setelah menyatu
    if (flyRaw >= 0.95 && resN > 0) {
      const filledW = resN * resPartW;
      const shimmerX = resBarX + ((time * 170) % (filledW + 60)) - 30;
      ctx.save();
      ctx.beginPath();
      ctx.rect(resBarX, resBarY, filledW, barH);
      ctx.clip();
      const grad = ctx.createLinearGradient(shimmerX - 24, 0, shimmerX + 24, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.48)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(resBarX, resBarY, filledW, barH);
      ctx.restore();
    }
    return;
  }

  // Mode pecahan tunggal / penyederhanaan (Kiri: Lingkaran Potong, Kanan: Batang Pecahan)
  const { numer, denom } = params;
  const cx = w * 0.33;
  const cy = h * 0.54;
  const r = Math.min(w * 0.21, h * 0.33);

  for (let i = 0; i < denom; i++) {
    const a0 = ((-90 + (i * 360) / denom) * Math.PI) / 180;
    const a1 = ((-90 + ((i + 1) * 360) / denom) * Math.PI) / 180;
    const midA = (a0 + a1) / 2;
    const isFilled = i < numer;
    const popOffset = isFilled ? Math.sin(clamp01(rawT) * Math.PI) * 5 : 0;

    ctx.save();
    ctx.translate(Math.cos(midA) * popOffset, Math.sin(midA) * popOffset);
    ctx.fillStyle = isFilled ? AMBER : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Pisau pemotong animasi
  if (rawT < 0.75) {
    const bladeProgress = easeOutCubic(clamp01(rawT / 0.75));
    for (let i = 0; i < denom; i++) {
      const rad = ((-90 + (i * 360) / denom) * Math.PI) / 180;
      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * bladeProgress * Math.cos(rad), cy + r * bladeProgress * Math.sin(rad));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Batang pecahan sinkron di kanan
  const bX = w * 0.55;
  const bW = w * 0.37;
  const bH = 44;
  const bY = cy - bH / 2;
  const pw = bW / denom;

  ctx.fillStyle = SLATE;
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Nilai Pecahan: ${numer}/${denom}`, bX, bY - 12);

  for (let i = 0; i < denom; i++) {
    ctx.fillStyle = i < numer ? ROSE : '#ffffff';
    ctx.fillRect(bX + i * pw, bY, pw, bH);
    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(bX + i * pw, bY, pw, bH);
  }

  if (numer > 0) {
    const filledW = numer * pw;
    const shimmerX = bX + ((time * 160) % (filledW + 50)) - 25;
    ctx.save();
    ctx.beginPath();
    ctx.rect(bX, bY, filledW, bH);
    ctx.clip();
    const grad = ctx.createLinearGradient(shimmerX - 22, 0, shimmerX + 22, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(bX, bY, filledW, bH);
    ctx.restore();
  }
}

// -------------------------------------------------------------------------
// RENDERER 3: GRID 10x10 PERSERATUSAN + LURUSKAN TANDA KOMA (Seperti Video!)
// -------------------------------------------------------------------------
function drawGridOrDecimalScene(ctx, w, h, params, rawT, customDec) {
  const isDecimalMode = Boolean(customDec) || (params.rows === 10 && params.cols === 10);

  if (isDecimalMode) {
    const val1 = customDec ? customDec.val1 : 0.45;
    const val2 = customDec ? customDec.val2 : 0.38;
    const op = customDec ? customDec.op : '+';
    const c1 = Math.round(val1 * 100);
    const c2 = Math.round(val2 * 100);
    const cRes = op === '+' ? c1 + c2 : c1 - c2;

    const s1 = fmtComma(val1);
    const s2 = fmtComma(val2);
    const sRes = fmtComma(cRes / 100);
    const h1 = c1 % 10;
    const h2 = c2 % 10;
    const hasCarry = op === '+' && h1 + h2 >= 10;

    const gridSize = Math.min(198, h - 84);
    const cell = gridSize / 10;
    const gx = Math.max(22, w * 0.06);
    const gy = 58;

    ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = SLATE;
    ctx.textAlign = 'left';
    ctx.fillText('Grid 10×10 (1 kotak = 0,01)', gx, gy - 10);

    const fillProgress = easeInOutCubic(clamp01(rawT));
    const addCount = Math.floor(c2 * fillProgress);

    for (let col = 0; col < 10; col++) {
      for (let row = 0; row < 10; row++) {
        const idx = col * 10 + row;
        let fill = '#ffffff';
        if (op === '+') {
          if (idx < c1) fill = ROSE;
          else if (idx < c1 + addCount) fill = BLUE;
          if (hasCarry && fillProgress > 0.65 && idx >= c1 - h1 && idx < c1 - h1 + 10) {
            const flash = Math.sin((fillProgress - 0.65) * 28) * 0.5 + 0.5;
            fill = flash > 0.5 ? AMBER : '#fbbf24';
          }
        } else {
          if (idx < c1 - addCount) fill = ROSE;
          else if (idx < c1) fill = '#fecdd3';
        }
        const cx = gx + col * cell;
        const cy = gy + row * cell;
        ctx.fillStyle = fill;
        ctx.fillRect(cx, cy, cell, cell);
        ctx.strokeStyle = '#dfd5d8';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(cx, cy, cell, cell);
      }
    }

    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 2;
    ctx.strokeRect(gx, gy, gridSize, gridSize);

    if (hasCarry) {
      ctx.fillStyle = '#fef3c7';
      roundRect(ctx, gx, gy + gridSize + 9, gridSize, 22, 7);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('10 perseratusan → 1 batang persepuluhan!', gx + gridSize / 2, gy + gridSize + 23);
    }

    // Kartu Perhitungan Bersusun di Kanan
    const rightX = gx + gridSize + Math.max(18, w * 0.04);
    const rightW = w - rightX - Math.max(20, w * 0.05);
    const rightY = 48;
    const rightH = h - 68;

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#e5dede';
    ctx.lineWidth = 1.5;
    roundRect(ctx, rightX, rightY, rightW, rightH, 16);
    ctx.fill();
    ctx.stroke();

    const centerColX = rightX + rightW * 0.54;

    ctx.save();
    ctx.strokeStyle = 'rgba(217, 56, 90, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(centerColX, rightY + 32);
    ctx.lineTo(centerColX, rightY + rightH - 16);
    ctx.stroke();
    ctx.restore();

    ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = ROSE_DARK;
    ctx.textAlign = 'center';
    ctx.fillText('LURUSKAN TANDA KOMA (,)', rightX + rightW / 2, rightY + 21);

    if (hasCarry && fillProgress > 0.45) {
      const jumpY = rightY + 48 - Math.sin(clamp01((fillProgress - 0.45) / 0.55) * Math.PI) * 10;
      ctx.fillStyle = AMBER;
      ctx.beginPath();
      ctx.arc(centerColX + 14, jumpY - 5, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('1', centerColX + 14, jumpY - 1);
    }

    const drawAligned = (str, yPos, color) => {
      const [intPart, decPart = '00'] = str.split(',');
      ctx.font = '800 21px monospace';
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.fillText(',', centerColX, yPos);
      ctx.textAlign = 'right';
      ctx.fillText(intPart, centerColX - 6, yPos);
      ctx.textAlign = 'left';
      ctx.fillText(decPart.padEnd(2, '0'), centerColX + 6, yPos);
    };

    drawAligned(s1, rightY + 76, ROSE);
    drawAligned(s2, rightY + 106, BLUE);
    ctx.font = '900 19px monospace';
    ctx.fillStyle = SLATE;
    ctx.textAlign = 'left';
    ctx.fillText(op, centerColX + 40, rightY + 106);

    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(centerColX - 36, rightY + 118);
    ctx.lineTo(centerColX + 52, rightY + 118);
    ctx.stroke();

    if (fillProgress > 0.75) {
      drawAligned(sRes, rightY + 148, ROSE_DARK);
    } else {
      ctx.font = '800 18px monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.fillText('?,??', centerColX + 4, rightY + 146);
    }
    return;
  }

  // Grid Perkalian / Luas (Baris × Kolom) dengan Kartu Ringkasan di Kanan
  const { rows, cols } = params;
  const total = rows * cols;
  const maxGridW = w * 0.48;
  const maxGridH = h - 76;
  const cellW = Math.min(44, maxGridW / cols);
  const cellH = Math.min(38, maxGridH / rows);
  const gW = cols * cellW;
  const gH = rows * cellH;
  const startX = Math.max(28, w * 0.08);
  const startY = (h - gH) / 2 + 8;

  for (let i = 0; i < total; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const popT = easeOutBack(clamp01(rawT * 1.65 - (i / total) * 0.45));
    const cx = startX + c * cellW;
    const cy = startY + r * cellH;

    ctx.save();
    ctx.translate(cx + cellW / 2, cy + cellH / 2);
    ctx.scale(0.84 + 0.16 * popT, 0.84 + 0.16 * popT);
    ctx.fillStyle = (r + c) % 2 === 0 ? ROSE : BLUE;
    roundRect(ctx, -cellW / 2 + 2, -cellH / 2 + 2, cellW - 4, cellH - 4, 6);
    ctx.fill();
    ctx.restore();
  }

  // Kartu Info di Sisi Kanan
  const cardX = startX + gW + 24;
  const cardW = w - cardX - 24;
  if (cardW > 120) {
    const cardY = h / 2 - 58;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#e5dede';
    ctx.lineWidth = 1.5;
    roundRect(ctx, cardX, cardY, cardW, 116, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = ROSE_DARK;
    ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PERKALIAN & LUAS GRID', cardX + cardW / 2, cardY + 26);

    ctx.fillStyle = SLATE;
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${rows} × ${cols} = ${total}`, cardX + cardW / 2, cardY + 64);

    ctx.fillStyle = MUTED;
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${rows} baris × ${cols} kolom satuan`, cardX + cardW / 2, cardY + 92);
  }
}

// -------------------------------------------------------------------------
// RENDERER UTAMA UNTUK SEMUA 13 JENIS VISUAL
// -------------------------------------------------------------------------
function drawMainCanvas(ctx, w, h, frame, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, customState, prevParams, destParams) {
  ctx.clearRect(0, 0, w, h);

  // Latar kanvas lembut (#f5efef)
  ctx.fillStyle = '#f5efef';
  ctx.fillRect(0, 0, w, h);

  switch (frame.visual) {
    case 'numberline':
      drawNumberlineScene(ctx, w, h, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, prevParams, destParams);
      break;

    case 'fraction':
      drawFractionScene(ctx, w, h, params, rawT, smoothT, time, customState?.fraction, prevParams, destParams);
      break;

    case 'grid':
      drawGridOrDecimalScene(ctx, w, h, params, rawT, customState?.decimal);
      break;

    case 'dots': {
      const n = params.n;
      const cols = Math.min(10, Math.max(5, n));
      const rows = Math.ceil(n / cols);
      const spacingX = Math.min(44, (w - 80) / Math.max(1, cols));
      const spacingY = Math.min(48, (h - 70) / Math.max(1, rows));
      const startX = w / 2 - ((Math.min(n, cols) - 1) * spacingX) / 2;
      const startY = h / 2 - ((rows - 1) * spacingY) / 2 + 8;

      for (let i = 0; i < n; i++) {
        const itemT = easeOutBack(clamp01(rawT * 1.8 - i * 0.055));
        if (itemT <= 0.01) continue;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bob = Math.sin(time * 3.5 + i * 0.7) * 2.5;
        const cx = startX + col * spacingX;
        const cy = startY + row * spacingY + bob;
        const rad = 15.5 * itemT;

        ctx.fillStyle = 'rgba(44, 30, 34, 0.12)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 16, rad * 0.85, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        const grad = ctx.createRadialGradient(cx - rad * 0.35, cy - rad * 0.35, 2, cx, cy, rad);
        if (i % 2 === 0) {
          grad.addColorStop(0, '#fb7185');
          grad.addColorStop(0.65, ROSE);
          grad.addColorStop(1, ROSE_DARK);
        } else {
          grad.addColorStop(0, '#fde047');
          grad.addColorStop(0.65, AMBER);
          grad.addColorStop(1, '#b45309');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), cx, cy + 0.5);
      }
      ctx.textBaseline = 'alphabetic';
      break;
    }

    case 'coins': {
      const n = params.n;
      const cols = Math.min(8, Math.max(4, n));
      const rows = Math.ceil(n / cols);
      const spacingX = Math.min(48, (w - 80) / Math.max(1, cols));
      const spacingY = Math.min(52, (h - 70) / Math.max(1, rows));
      const startX = w / 2 - ((Math.min(n, cols) - 1) * spacingX) / 2;
      const startY = h / 2 - ((rows - 1) * spacingY) / 2 + 10;

      for (let i = 0; i < n; i++) {
        const itemT = easeOutBack(clamp01(rawT * 1.9 - i * 0.07));
        if (itemT <= 0.01) continue;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bounce = Math.abs(Math.sin(time * 3.2 + i * 0.65)) * 3.5;
        const cx = startX + col * spacingX;
        const cy = startY + row * spacingY - bounce;
        const rad = 18 * itemT;

        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(cx, cy + 3, rad, 0, Math.PI * 2);
        ctx.fill();

        const cGrad = ctx.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad);
        cGrad.addColorStop(0, '#fef08a');
        cGrad.addColorStop(0.5, AMBER);
        cGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.fillStyle = '#78350f';
        ctx.font = '900 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Rp', cx, cy + 0.5);
      }
      ctx.textBaseline = 'alphabetic';
      break;
    }

    case 'clock': {
      const cx = w / 2;
      const cy = h / 2 + 8;
      const r = Math.min(w, h) * 0.34;
      const pulse = 1 + Math.sin(time * 2.5) * 0.01;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);

      ctx.fillStyle = 'rgba(44, 30, 34, 0.1)';
      ctx.beginPath();
      ctx.arc(0, 6, r + 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) {
        const rad = ((i * 30 - 90) * Math.PI) / 180;
        ctx.fillText(String(i), (r - 18) * Math.cos(rad), (r - 18) * Math.sin(rad));
      }

      const hourAngle = ((params.hour + params.minute / 60) / 12) * 360;
      const minuteAngle = (params.minute / 60) * 360;
      const hRad = ((hourAngle - 90) * Math.PI) / 180;
      const mRad = ((minuteAngle - 90) * Math.PI) / 180;

      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.52 * Math.cos(hRad), r * 0.52 * Math.sin(hRad));
      ctx.stroke();

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.74 * Math.cos(mRad), r * 0.74 * Math.sin(mRad));
      ctx.stroke();

      const secRad = ((time * 60 - 90) * Math.PI) / 180;
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.78 * Math.cos(secRad), r * 0.78 * Math.sin(secRad));
      ctx.stroke();

      ctx.fillStyle = ROSE_DARK;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.textBaseline = 'alphabetic';
      break;
    }

    case 'shapes': {
      const name = params.name;
      const cx = w / 2;
      const cy = h / 2 + 10;
      const scale = 0.84 + 0.16 * easeOutBack(rawT);
      const floatY = Math.sin(time * 3) * 4;

      ctx.save();
      ctx.translate(cx, cy + floatY);
      ctx.scale(scale, scale);

      if (name.includes('lingkaran')) {
        const g = ctx.createRadialGradient(-18, -18, 6, 0, 0, 68);
        g.addColorStop(0, '#4ade80');
        g.addColorStop(1, GREEN);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 66, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (name.includes('persegi panjang')) {
        ctx.fillStyle = BLUE;
        roundRect(ctx, -100, -48, 200, 96, 12);
        ctx.fill();
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (name.includes('persegi')) {
        ctx.fillStyle = BLUE;
        roundRect(ctx, -64, -64, 128, 128, 12);
        ctx.fill();
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (name.includes('jajar')) {
        ctx.fillStyle = AMBER;
        ctx.beginPath();
        ctx.moveTo(-70, 54);
        ctx.lineTo(56, 54);
        ctx.lineTo(88, -54);
        ctx.lineTo(-38, -54);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (name.includes('trapesium')) {
        ctx.fillStyle = AMBER;
        ctx.beginPath();
        ctx.moveTo(-84, 54);
        ctx.lineTo(84, 54);
        ctx.lineTo(50, -48);
        ctx.lineTo(-50, -48);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.fillStyle = ROSE;
        ctx.beginPath();
        ctx.moveTo(0, -68);
        ctx.lineTo(78, 56);
        ctx.lineTo(-78, 56);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = ROSE_DARK;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();
      break;
    }

    case 'bars': {
      const data = params.nums;
      const max = Math.max(...data, 1);
      const count = data.length;
      const barW = Math.min(56, (w - 120) / Math.max(1, count * 1.45));
      const gap = barW * 0.45;
      const totalW = count * barW + (count - 1) * gap;
      const startX = (w - totalW) / 2;
      const baseY = h - 42;
      const maxH = h - 102;
      const palette = [ROSE, BLUE, AMBER, GREEN];

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX - 20, baseY);
      ctx.lineTo(startX + totalW + 20, baseY);
      ctx.stroke();

      data.forEach((n, i) => {
        // Batang tumbuh berurutan dari bawah, label ikut dihitung naik.
        const grow = easeOutCubic(clamp01(rawT * 1.4 - i * 0.08));
        const bh = Math.max(4, (n / max) * maxH * grow);
        const bx = startX + i * (barW + gap);
        const by = baseY - bh;
        ctx.fillStyle = palette[i % palette.length];
        roundRect(ctx, bx, by, barW, bh, 8);
        ctx.fill();

        ctx.fillStyle = SLATE;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(Math.round(n * grow)), bx + barW / 2, by - 8);
      });
      break;
    }

    case 'venn': {
      const cy = h * 0.54;
      const r = Math.min(w * 0.17, h * 0.31);
      const cxA = w * 0.5 - r * 0.68;
      const cxB = w * 0.5 + r * 0.68;

      ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cxA, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
      ctx.strokeStyle = AMBER;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cxB, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = BLUE;
      ctx.fillText('A', cxA - r * 0.45, cy - r - 8);
      ctx.fillStyle = '#b45309';
      ctx.fillText('B', cxB + r * 0.45, cy - r - 8);

      ctx.fillStyle = SLATE;
      ctx.fillText(String(Math.round(params.a)), cxA - r * 0.35, cy + 5);
      ctx.fillText(String(Math.round(params.b)), cxB + r * 0.35, cy + 5);

      ctx.fillStyle = ROSE_DARK;
      ctx.font = '900 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(String(Math.round(params.ab)), w * 0.5, cy + 5);
      break;
    }

    case 'coordinate': {
      const cx = w * 0.5;
      const cy = h * 0.54;
      const stepX = Math.min(28, (w - 84) / 12);
      const stepY = Math.min(20, (h - 60) / 12);
      const px = v => cx + v * stepX;
      const py = v => cy - v * stepY;

      ctx.strokeStyle = '#e2d8da';
      ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(px(i), py(6));
        ctx.lineTo(px(i), py(-6));
        ctx.moveTo(px(-6), py(i));
        ctx.lineTo(px(6), py(i));
        ctx.stroke();
      }

      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px(-6.3), cy);
      ctx.lineTo(px(6.3), cy);
      ctx.moveTo(cx, py(-6.3));
      ctx.lineTo(cx, py(6.3));
      ctx.stroke();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = BLUE;
      ctx.fillText('X', px(6.5), cy + 4);
      ctx.fillText('Y', cx + 8, py(6.1));

      if (params.points.length > 1) {
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        params.points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        });
        ctx.stroke();
      }

      params.points.forEach(p => {
        const tx = px(p.x);
        const ty = py(p.y);
        ctx.fillStyle = 'rgba(217, 56, 90, 0.22)';
        ctx.beginPath();
        ctx.arc(tx, ty, 12 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = ROSE;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`(${Math.round(p.x)}, ${Math.round(p.y)})`, tx, ty - 14);
      });
      break;
    }

    case 'triangle': {
      const { a, b, c } = params;
      const scale = Math.min((w * 0.45) / Math.max(a, 1), (h * 0.56) / Math.max(b, 1));
      const x0 = w * 0.5 - (a * scale) / 2;
      const y0 = h * 0.78;
      const x1 = x0 + a * scale;
      const y1 = y0 - b * scale;

      ctx.fillStyle = 'rgba(37, 99, 235, 0.16)';
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.lineTo(x0, y1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeRect(x0, y0 - 14, 14, 14);

      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.fillText(`a = ${Math.round(a)}`, (x0 + x1) / 2, y0 + 20);
      ctx.textAlign = 'right';
      ctx.fillText(`b = ${Math.round(b)}`, x0 - 10, (y0 + y1) / 2);
      ctx.textAlign = 'center';
      ctx.fillStyle = ROSE_DARK;
      ctx.fillText(`c = ${Math.round(c)}`, (x0 + x1) / 2 + 28, (y0 + y1) / 2 - 6);
      break;
    }

    case 'parabola': {
      const { a, b, c } = params;
      const cx = x => w * 0.5 + x * (w * 0.11);
      const cy = y => h * 0.6 - y * (h * 0.085);

      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(28, cy(0));
      ctx.lineTo(w - 28, cy(0));
      ctx.moveTo(cx(0), 26);
      ctx.lineTo(cx(0), h - 22);
      ctx.stroke();

      const vx = a !== 0 ? -b / (2 * a) : 0;
      const vy = a !== 0 ? c - (b * b) / (4 * a) : c;

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx(vx), 26);
      ctx.lineTo(cx(vx), h - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      let started = false;
      for (let x = -3.2; x <= 3.201; x += 0.1) {
        const px = cx(x);
        const py = cy(a * x * x + b * x + c);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      ctx.fillStyle = ROSE_DARK;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx(vx), cy(vy), 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Puncak (${vx.toFixed(1)}, ${vy.toFixed(1)})`, cx(vx), cy(vy) - 14);
      break;
    }

    case 'angle': {
      const deg = params.deg;
      const rad = (deg * Math.PI) / 180;
      const vx = w * 0.36;
      const vy = h * 0.74;
      const len = Math.min(w * 0.44, h * 0.56);
      const ex = vx + len * Math.cos(rad);
      const ey = vy - len * Math.sin(rad);
      const arcR = 54;

      ctx.fillStyle = 'rgba(217, 56, 90, 0.14)';
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.arc(vx, vy, arcR, -rad, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(vx, vy, arcR, -rad, 0);
      ctx.stroke();

      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(vx + len, vy);
      ctx.moveTo(vx, vy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      if (Math.abs(deg - 90) < 0.5) {
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(vx, vy - 16, 16, 16);
      }

      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${Math.round(deg)}°`, vx + arcR + 12, vy - 14);
      break;
    }

    default:
      if (Number.isFinite(params?.coordX) && Number.isFinite(params?.coordY)) {
        drawMainCanvas(ctx, w, h, 'coordinate', { points: [{ x: params.coordX, y: params.coordY }] }, prevParams, destParams, rawT, time);
      } else {
        drawGridOrDecimalScene(ctx, w, h, params, rawT, null);
      }
      break;
  }
}

// =========================================================================
// 4. KOMPONEN REACT UTAMA (JSX) — IDENTIK DENGAN TAMPILAN VIDEO
// =========================================================================
export default function LearnAnimation({ animation }) {
  const frames = useMemo(() => (Array.isArray(animation?.frames) ? animation.frames : []), [animation?.frames]);
  const [frame, setFrame] = useState(0);
  const [prev, setPrev] = useState(frames[0] || null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Mode Coba Sendiri & Kuis Mini
  const [exploreMode, setExploreMode] = useState(false);
  const [customVal, setCustomVal] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(null);

  const canvasRef = useRef(null);
  const confettiRef = useRef(null);
  const liveRef = useRef({
    frame: 0,
    prev: frames[0] || null,
    progress: 0,
    time: 0,
    lastTs: 0,
    bubbles: [],
    confetti: [],
    firstAnchor: null,
    customState: null
  });
  const progressBarRef = useRef(null);

  liveRef.current.frame = frame;
  liveRef.current.prev = prev;
  liveRef.current.progress = progress;
  liveRef.current.customState = exploreMode ? customVal : null;

  const baseFrame = frames[frame] || frames[0];

  // Susun frame efektif (mendukung Coba Sendiri secara langsung)
  const effectiveFrame = useMemo(() => {
    if (!baseFrame) return null;
    if (!exploreMode || !customVal) return baseFrame;
    if (customVal.rawValue !== undefined) {
      return { ...baseFrame, value: customVal.rawValue };
    }
    return baseFrame;
  }, [baseFrame, exploreMode, customVal]);

  const effectivePrev = useMemo(() => {
    if (!prev) return null;
    if (!exploreMode || !customVal) return prev;
    if (customVal.prevRawValue !== undefined) {
      return { ...prev, value: customVal.prevRawValue };
    }
    return effectiveFrame;
  }, [prev, exploreMode, customVal, effectiveFrame]);

  // Buat soal Kuis Mini otomatis dari frame bab aktif
  const quizQuestions = useMemo(() => {
    if (frames.length === 0) return [];
    const list = [];
    const f0 = frames[0];
    const fLast = frames[frames.length - 1];

    if (fLast && fLast.value) {
      const rawVal = String(fLast.value);
      const ansVal = rawVal.includes(':') && /^-?\d+-\d+:-?\d+$/.test(rawVal) ? rawVal.split(':')[1] : rawVal;
      const distractors = [
        ansVal.replace(/-?\d+/, m => String(Number(m) + 2)),
        ansVal.replace(/-?\d+/, m => String(Number(m) - 1)),
        '0'
      ].filter((v, idx, arr) => v !== ansVal && arr.indexOf(v) === idx);
      const rawOptions = [ansVal, ...distractors.slice(0, 3)];
      const padPool = frames.map(f => String(f.value)).concat(['1', '2', '3', '4', '5', '10']);
      while (rawOptions.length < 4) {
        const cand = padPool.find(v => !rawOptions.includes(v));
        if (!cand) break;
        rawOptions.push(cand);
      }
      const shift = frames.length % rawOptions.length;
      const options = rawOptions.map((_, i) => rawOptions[(i + shift) % rawOptions.length]);
      list.push({
        q: `Berdasarkan simulasi "${animation?.title || 'materi ini'}", berapakah nilai visual pada langkah akhir?`,
        options,
        ans: options.indexOf(ansVal),
        explain: fLast.caption
      });
    }

    if (frames.length >= 2) {
      const target = frames[Math.min(1, frames.length - 1)];
      const others = frames
        .filter((_, idx) => idx !== Math.min(1, frames.length - 1))
        .map(f => f.caption)
        .slice(0, 2);
      const options = [target.caption, ...others];
      if (options.length >= 2) {
        list.push({
          q: `Apa yang terjadi pada Langkah ${Math.min(2, frames.length)} dalam simulasi ini?`,
          options,
          ans: 0,
          explain: `Tepat sekali! ${target.caption}`
        });
      }
    }

    if (f0) {
      list.push({
        q: `Pada langkah pertama simulasi, pernyataan mana yang benar?`,
        options: [
          f0.caption,
          'Simulasi langsung melompat ke hasil akhir tanpa proses.',
          'Semua nilai pada garis atau bidang dimulai dari tak hingga.'
        ],
        ans: 0,
        explain: f0.caption
      });
    }
    return list;
  }, [frames, animation?.title]);

  const playStepSound = useCallback(targetIdx => {
    const tf = frames[targetIdx];
    if (!tf) return;
    if (tf.visual === 'numberline' && String(tf.value).includes('-')) {
      SoundFX.playBubble(soundEnabled);
    } else if (tf.visual === 'fraction') {
      SoundFX.playSlice(soundEnabled);
    } else if (targetIdx === frames.length - 1) {
      SoundFX.playChime(soundEnabled);
    } else {
      SoundFX.playPop(soundEnabled);
    }
  }, [frames, soundEnabled]);

  const goTo = useCallback(next => {
    const i = Math.max(0, Math.min(next, frames.length - 1));
    setPrev(frames[frame] || null);
    setFrame(i);
    setProgress(0);
    liveRef.current.bubbles = [];
    playStepSound(i);
  }, [frames, frame, playStepSound]);

  // Transisi antar-frame
  useEffect(() => {
    if (typeof requestAnimationFrame !== 'function') return undefined;
    if (typeof performance === 'undefined' || typeof performance.now !== 'function') return undefined;
    let raf = 0;
    const start = performance.now();
    const dur = TRANSITION_MS / speed;
    const tick = now => {
      const p = Math.min(1, (now - start) / dur);
      liveRef.current.progress = p;
      if (progressBarRef.current && frames.length > 0) {
        progressBarRef.current.style.width = `${((frame + p) / frames.length) * 100}%`;
      }
      if (p < 1) raf = requestAnimationFrame(tick);
      else setProgress(1);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf);
    };
  }, [frame, speed, exploreMode, customVal]);

  // Putar otomatis
  useEffect(() => {
    if (!playing || quizMode || frame >= frames.length - 1) return undefined;
    const id = setTimeout(() => {
      if (frame + 1 >= frames.length - 1) setPlaying(false);
      goTo(frame + 1);
    }, HOLD_MS / speed);
    return () => clearTimeout(id);
  }, [playing, quizMode, frame, frames.length, speed, goTo]);

  // Loop Canvas 60 FPS
  useEffect(() => {
    const canvas = canvasRef.current;
    // Di lingkungan tanpa canvas sungguhan (mis. test renderer) ref bukan
    // elemen canvas: jangan panggil getContext supaya tidak crash.
    if (!canvas || typeof canvas.getContext !== 'function' || frames.length === 0 || quizMode) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent || parent.clientWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const loop = ts => {
      const st = liveRef.current;
      if (!st.lastTs) st.lastTs = ts;
      const dt = Math.min((ts - st.lastTs) / 1000, 0.05);
      st.lastTs = ts;
      st.time += dt;

      const cur = effectiveFrame || frames[st.frame] || frames[0];
      const prv = effectivePrev || st.prev;
      const rawT = clamp01(st.progress);
      const smoothT = easeInOutCubic(rawT);
      const params = interpAnimParams(cur.visual, prv, cur, smoothT);
      const prevParams = parseAnimParams(cur.visual, prv ? prv.value : undefined);
      const destParams = parseAnimParams(cur.visual, cur.value);

      drawMainCanvas(
        ctx,
        canvas.clientWidth,
        canvas.clientHeight,
        cur,
        params,
        rawT,
        smoothT,
        st.time,
        dt,
        st,
        st.frame,
        frames.length,
        st.customState,
        prevParams,
        destParams
      );
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [frames, effectiveFrame, effectivePrev, quizMode]);

  // Loop Konfeti Kuis Mini
  useEffect(() => {
    const cCanvas = confettiRef.current;
    if (!cCanvas || typeof cCanvas.getContext !== 'function' || !quizMode || liveRef.current.confetti.length === 0) return undefined;
    const cCtx = cCanvas.getContext('2d');
    if (!cCtx) return undefined;

    const resize = () => {
      const parent = cCanvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cCanvas.width = parent.clientWidth * dpr;
      cCanvas.height = parent.clientHeight * dpr;
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let raf = 0;
    let last = 0;
    const loop = ts => {
      if (!last) last = ts;
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      cCtx.clearRect(0, 0, cCanvas.clientWidth, cCanvas.clientHeight);
      liveRef.current.confetti = liveRef.current.confetti.filter(p => p.y < cCanvas.clientHeight + 30);
      liveRef.current.confetti.forEach(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 520 * dt;
        p.rot += p.vRot * dt;
        cCtx.save();
        cCtx.translate(p.x, p.y);
        cCtx.rotate(p.rot);
        cCtx.fillStyle = p.color;
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        cCtx.restore();
      });
      if (liveRef.current.confetti.length > 0) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [quizMode, quizIdx, quizAnswered]);

  if (frames.length === 0) return null;
  const current = effectiveFrame || frames[frame];
  const atEnd = frame >= frames.length - 1;
  const overall = (frame + clamp01(progress)) / frames.length;

  // Hitung teks persamaan live untuk pill di pojok kanan atas
  let equationDisplay = current.value || '';
  if (exploreMode && customVal) {
    if (customVal.type === 'numberline') {
      const end = customVal.start + customVal.delta;
      const dStr = customVal.delta >= 0 ? `+ ${customVal.delta}` : `+ (${customVal.delta})`;
      equationDisplay = `${customVal.start} ${dStr} = ${end}`;
    } else if (customVal.type === 'fraction') {
      const { n1, d1, n2, d2, op } = customVal.fraction;
      const cD = lcm(d1, d2);
      const r = op === '+' ? n1 * (cD / d1) + n2 * (cD / d2) : n1 * (cD / d1) - n2 * (cD / d2);
      equationDisplay = `${n1}/${d1} ${op} ${n2}/${d2} = ${r}/${cD}`;
    } else if (customVal.type === 'decimal') {
      const { val1, val2, op } = customVal.decimal;
      equationDisplay = `${fmtComma(val1)} ${op} ${fmtComma(val2)} = ${fmtComma(op === '+' ? val1 + val2 : val1 - val2)}`;
    }
  } else if (current.visual === 'numberline' && String(current.value).includes('-')) {
    const pFirst = parseAnimParams('numberline', frames[1]?.value || '');
    const pLast = parseAnimParams('numberline', frames[frames.length - 1]?.value || '');
    if (pFirst.mark !== null && pLast.mark !== null && pFirst.mark !== pLast.mark) {
      const delta = pLast.mark - pFirst.mark;
      const dStr = delta >= 0 ? `+ ${delta}` : `+ (${delta})`;
      equationDisplay = `${pFirst.mark} ${dStr} = ${pLast.mark}`;
    }
  }

  // Aktifkan mode Coba Sendiri sesuai jenis visual bab
  const handleToggleExplore = () => {
    if (quizMode) setQuizMode(false);
    const next = !exploreMode;
    setExploreMode(next);
    if (!next) {
      setCustomVal(null);
      setProgress(0);
      return;
    }
    setPlaying(false);
    const v = baseFrame.visual;
    if (v === 'numberline') {
      const p = parseAnimParams('numberline', baseFrame.value);
      const start = p.min < 0 ? -6 : 2;
      const delta = p.min < 0 ? 4 : 5;
      setCustomVal({
        type: 'numberline',
        start,
        delta,
        prevRawValue: `${p.min}-${p.max}:${start}`,
        rawValue: `${p.min}-${p.max}:${start + delta}`
      });
    } else if (v === 'fraction') {
      setCustomVal({
        type: 'fraction',
        fraction: { n1: 1, d1: 2, n2: 1, d2: 3, op: '+' }
      });
    } else if (v === 'grid') {
      setCustomVal({
        type: 'decimal',
        decimal: { val1: 0.45, val2: 0.38, op: '+' }
      });
    } else if (v === 'clock') {
      const p = parseAnimParams('clock', baseFrame.value);
      const h = p.hour === 0 ? 12 : p.hour || 7;
      setCustomVal({
        type: 'clock',
        hour: h,
        minute: p.minute || 30,
        rawValue: `${h}:${String(p.minute || 30).padStart(2, '0')}`
      });
    } else if (v === 'angle') {
      const p = parseAnimParams('angle', baseFrame.value);
      setCustomVal({ type: 'angle', deg: p.deg || 60, rawValue: String(p.deg || 60) });
    } else {
      const p = parseAnimParams(v, baseFrame.value);
      const count = p.n || 6;
      setCustomVal({ type: 'count', count, rawValue: String(count) });
    }
    setProgress(0);
  };

  const handleToggleQuiz = () => {
    const next = !quizMode;
    setQuizMode(next);
    if (next) {
      setPlaying(false);
      setQuizIdx(0);
      setQuizScore(0);
      setQuizAnswered(null);
      liveRef.current.confetti = [];
    }
  };

  return (
    <section className="learn-animation" aria-label={animation.title || 'Animasi'}>
      <style>{`
        .learn-animation {
          background: #ffffff;
          border: 1px solid #e5dede;
          border-radius: 1.15rem;
          padding: 1.25rem 1.35rem;
          box-shadow: 0 1px 3px rgba(44, 30, 34, 0.04);
          color: #2c1e22;
        }
        .la-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
        }
        .la-title-row {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
        }
        .la-title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #2c1e22;
        }
        .la-badge {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
          background: #fce8ed;
          color: #a8183b;
        }
        .la-story {
          margin: 0.35rem 0 0;
          font-size: 0.88rem;
          color: #6b5a5f;
          line-height: 1.5;
        }
        .la-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
        }
        .la-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.42rem 0.78rem;
          border-radius: 0.72rem;
          border: 1px solid #d9385a;
          background: #ffffff;
          color: #d9385a;
          cursor: pointer;
          transition: all 0.16s ease;
        }
        .la-btn-outline:hover {
          background: #fce8ed;
        }
        .la-btn-soft {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.42rem 0.78rem;
          border-radius: 0.72rem;
          border: 1px solid transparent;
          background: #fce8ed;
          color: #a8183b;
          cursor: pointer;
          transition: all 0.16s ease;
        }
        .la-btn-soft:hover {
          background: #f9d2dc;
        }
        .la-btn-soft.active {
          background: #d9385a;
          color: #ffffff;
        }
        .la-explore-box {
          margin-bottom: 0.85rem;
          padding: 0.8rem 0.95rem;
          border-radius: 0.85rem;
          background: #fdfbfb;
          border: 1px solid #e5dede;
        }
        .la-explore-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 0.6rem;
          align-items: end;
          margin-top: 0.45rem;
        }
        .la-input {
          width: 100%;
          padding: 0.38rem 0.55rem;
          border-radius: 0.65rem;
          border: 1px solid #e5dede;
          font-weight: 800;
          font-size: 0.84rem;
          color: #2c1e22;
          background: #ffffff;
        }
        .la-stage {
          position: relative;
          border-radius: 1rem;
          overflow: hidden;
          border: 1px solid #e7dddd;
          background: #f5efef;
        }
        .la-eq-pill {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 10;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid #e5dede;
          padding: 0.28rem 0.72rem;
          border-radius: 0.7rem;
          boxShadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }
        .la-caption {
          margin: 0.75rem 0 0.85rem;
          padding: 0.65rem 0.9rem;
          border-radius: 0.78rem;
          background: #fdfbfb;
          border: 1px solid #efe9e9;
          font-size: 0.9rem;
          color: #2c1e22;
          line-height: 1.5;
        }
        .la-controls-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .la-play-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.52rem 1rem;
          border-radius: 0.75rem;
          border: none;
          background: #d9385a;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: background 0.16s ease;
        }
        .la-play-btn:hover {
          background: #a8183b;
        }
        .la-dot-btn {
          padding: 0.25rem;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .la-dot {
          display: block;
          width: 11px;
          height: 11px;
          border-radius: 999px;
          border: 2px solid #a8183b;
          transition: all 0.25s ease;
        }
        .la-dot.past {
          background: rgba(217, 56, 90, 0.55);
        }
        .la-dot.selected {
          background: #a8183b;
          transform: scale(1.15);
          box-shadow: 0 0 0 3px rgba(168, 24, 59, 0.22);
        }
      `}</style>

      {/* HEADER & ACTION BUTTONS */}
      <div className="la-header">
        <div style={{ flex: '1 1 280px' }}>
          <div className="la-title-row">
            <h3 className="la-title">{animation.title || 'Animasi'}</h3>
            <span className="la-badge">
              {exploreMode ? 'Eksplorasi Bebas' : 'Simulasi Interaktif'}
            </span>
          </div>
          {animation.story && <p className="la-story">{animation.story}</p>}
        </div>

        <div className="la-actions">
          <button
            type="button"
            className="la-btn-outline"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) SoundFX.playPop(true);
            }}
            title="Aktifkan/Matikan Suara"
          >
            <Icon name={soundEnabled ? 'sound' : 'muted'} size={15} /> {soundEnabled ? 'Suara' : 'Diam'}
          </button>
          {(exploreMode || (baseFrame && ['numberline', 'fraction', 'grid', 'clock', 'angle', 'count'].includes(baseFrame.visual) && !/^\(\s*-?\d+\s*,\s*-?\d+\s*\)$/.test(String(baseFrame.value || '')))) && (
            <button type="button" className="la-btn-outline" onClick={handleToggleExplore}>
              {exploreMode ? 'Selesai Eksplorasi' : 'Coba Sendiri'}
            </button>
          )}
          {quizQuestions.length > 0 && (
            <button
              type="button"
              className={`la-btn-soft${quizMode ? ' active' : ''}`}
              onClick={handleToggleQuiz}
            >
              {quizMode ? 'Kembali ke Animasi' : 'Kuis Mini'}
            </button>
          )}
        </div>
      </div>

      {/* PANEL COBA SENDIRI */}
      {exploreMode && customVal && (
        <div className="la-explore-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: ROSE_DARK }}>
              Eksplorasi Angka Sendiri
            </span>
            <button
              type="button"
              onClick={handleToggleExplore}
              style={{ fontSize: '0.75rem', fontWeight: 700, color: MUTED, background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
            >
              Tutup
            </button>
          </div>

          {customVal.type === 'numberline' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Posisi Awal (-9 s.d. 9)</label>
                <input
                  type="number"
                  min="-9"
                  max="9"
                  value={customVal.start}
                  className="la-input"
                  onChange={e => {
                    const s = clamp(parseInt(e.target.value || '0', 10), -9, 9);
                    const p = parseAnimParams('numberline', baseFrame.value);
                    const d = clamp(customVal.delta, p.min - s, p.max - s);
                    setCustomVal({ ...customVal, start: s, delta: d, prevRawValue: `${p.min}-${p.max}:${s}`, rawValue: `${p.min}-${p.max}:${s + d}` });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Naik (+) / Turun (-)</label>
                <input
                  type="number"
                  min="-10"
                  max="10"
                  value={customVal.delta}
                  className="la-input"
                  onChange={e => {
                    const p = parseAnimParams('numberline', baseFrame.value);
                    const d = clamp(parseInt(e.target.value || '0', 10), p.min - customVal.start, p.max - customVal.start);
                    setCustomVal({ ...customVal, delta: d, prevRawValue: `${p.min}-${p.max}:${customVal.start}`, rawValue: `${p.min}-${p.max}:${customVal.start + d}` });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'fraction' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Pecahan 1 (a/b)</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={customVal.fraction.n1}
                    className="la-input"
                    onChange={e => {
                      const d1 = customVal.fraction.d1;
                      const n1 = clamp(parseInt(e.target.value || '1', 10), 1, d1 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n1 } });
                      setProgress(0);
                    }}
                  />
                  <input
                    type="number"
                    min="2"
                    max="8"
                    value={customVal.fraction.d1}
                    className="la-input"
                    onChange={e => {
                      const d1 = clamp(parseInt(e.target.value || '2', 10), 2, 8);
                      const n1 = clamp(customVal.fraction.n1, 1, d1 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n1, d1 } });
                      setProgress(0);
                    }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Pecahan 2 (c/d)</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={customVal.fraction.n2}
                    className="la-input"
                    onChange={e => {
                      const d2 = customVal.fraction.d2;
                      const n2 = clamp(parseInt(e.target.value || '1', 10), 1, d2 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n2 } });
                      setProgress(0);
                    }}
                  />
                  <input
                    type="number"
                    min="2"
                    max="8"
                    value={customVal.fraction.d2}
                    className="la-input"
                    onChange={e => {
                      const d2 = clamp(parseInt(e.target.value || '3', 10), 2, 8);
                      const n2 = clamp(customVal.fraction.n2, 1, d2 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n2, d2 } });
                      setProgress(0);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {customVal.type === 'decimal' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Desimal 1</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.05"
                  max="0.90"
                  value={customVal.decimal.val1}
                  className="la-input"
                  onChange={e => {
                    const v1 = clamp(parseFloat(e.target.value || '0.45'), 0.05, 0.9);
                    const v2 = Math.min(customVal.decimal.val2, Number((1 - v1).toFixed(2)));
                    setCustomVal({ ...customVal, decimal: { ...customVal.decimal, val1: v1, val2: v2 } });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Desimal 2</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.05"
                  max="0.90"
                  value={customVal.decimal.val2}
                  className="la-input"
                  onChange={e => {
                    const v2 = clamp(parseFloat(e.target.value || '0.38'), 0.05, Number((1 - customVal.decimal.val1).toFixed(2)));
                    setCustomVal({ ...customVal, decimal: { ...customVal.decimal, val2: v2 } });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'clock' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Jam (1–12)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={customVal.hour}
                  className="la-input"
                  onChange={e => {
                    const h = clamp(parseInt(e.target.value || '7', 10), 1, 12);
                    setCustomVal({ ...customVal, hour: h, rawValue: `${h}:${String(customVal.minute).padStart(2, '0')}` });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Menit (0–59)</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={customVal.minute}
                  className="la-input"
                  onChange={e => {
                    const m = clamp(parseInt(e.target.value || '0', 10), 0, 59);
                    setCustomVal({ ...customVal, minute: m, rawValue: `${customVal.hour}:${String(m).padStart(2, '0')}` });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'angle' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Besar Sudut (10°–180°)</label>
                <input
                  type="number"
                  min="10"
                  max="180"
                  value={customVal.deg}
                  className="la-input"
                  onChange={e => {
                    const d = clamp(parseInt(e.target.value || '60', 10), 10, 180);
                    setCustomVal({ ...customVal, deg: d, rawValue: String(d) });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'count' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Jumlah Benda (1–20)</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={customVal.count}
                  className="la-input"
                  onChange={e => {
                    const c = clamp(parseInt(e.target.value || '5', 10), 1, 20);
                    setCustomVal({ ...customVal, count: c, rawValue: String(c) });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* PANGGUNG KANVAS INTERAKTIF / KUIS MINI */}
      <div className="learn-animation-stage la-stage">
        {!quizMode ? (
          <>
            {equationDisplay && (
              <div className="la-eq-pill">
                <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', color: MUTED }}>
                  Persamaan:
                </span>
                <span style={{ fontSize: '0.84rem', fontWeight: 800, color: ROSE_DARK, fontFamily: 'monospace' }}>
                  {equationDisplay}
                </span>
              </div>
            )}

            <div style={{ width: '100%', height: '330px', position: 'relative' }}>
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={current.caption}
                style={{ display: 'block', width: '100%', height: '100%' }}
              />
            </div>

            <div className="learn-animation-progress" style={{ width: '100%', height: '6px', background: '#e7dddd' }}>
              <div
                ref={progressBarRef}
                className="learn-animation-progress-fill"
                style={{
                  width: `${overall * 100}%`,
                  height: '100%',
                  background: ROSE,
                  transition: 'width 120ms linear'
                }}
              />
            </div>
          </>
        ) : (
          <div style={{ minHeight: '330px', padding: '1.5rem', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <canvas ref={confettiRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5 }} />
            <div style={{ position: 'relative', zIndex: 10, maxWidth: '520px', width: '100%', background: '#ffffff', border: '1px solid #e5dede', borderRadius: '1rem', padding: '1.35rem', textAlign: quizIdx >= quizQuestions.length ? 'center' : 'left' }}>
              {quizIdx >= quizQuestions.length ? (
                <>
                  <div style={{ width: '52px', height: '52px', borderRadius: '0.9rem', background: '#fce8ed', color: ROSE, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.65rem' }}>
                    <Icon name="star" size={26} filled />
                  </div>
                  <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>Kuis Selesai!</h4>
                  <p style={{ margin: '0.35rem 0 1rem', fontSize: '0.88rem', color: MUTED }}>
                    Skor kamu: <strong style={{ color: ROSE_DARK }}>{quizScore} dari {quizQuestions.length}</strong> jawaban benar.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem' }}>
                    <button
                      type="button"
                      className="la-btn-soft"
                      onClick={() => {
                        setQuizIdx(0);
                        setQuizScore(0);
                        setQuizAnswered(null);
                        liveRef.current.confetti = [];
                      }}
                    >
                      Ulangi Kuis
                    </button>
                    <button type="button" className="la-play-btn" onClick={handleToggleQuiz}>
                      Kembali ke Simulasi
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: ROSE_DARK, marginBottom: '0.45rem' }}>
                    <span>Soal {quizIdx + 1} dari {quizQuestions.length}</span>
                    <span>Skor: {quizScore}</span>
                  </div>
                  <p style={{ margin: '0 0 0.9rem', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.45 }}>
                    {quizQuestions[quizIdx].q}
                  </p>
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    {quizQuestions[quizIdx].options.map((opt, idx) => {
                      let border = '#e5dede';
                      let bg = '#fdfbfb';
                      let col = SLATE;
                      if (quizAnswered !== null) {
                        if (idx === quizQuestions[quizIdx].ans) {
                          border = GREEN;
                          bg = '#ecfdf5';
                          col = '#065f46';
                        } else if (idx === quizAnswered) {
                          border = ROSE;
                          bg = '#fce8ed';
                          col = ROSE_DARK;
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={quizAnswered !== null}
                          onClick={() => {
                            setQuizAnswered(idx);
                            if (idx === quizQuestions[quizIdx].ans) {
                              setQuizScore(s => s + 1);
                              SoundFX.playChime(soundEnabled);
                            } else {
                              SoundFX.playSlice(soundEnabled);
                            }
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '0.65rem 0.85rem',
                            borderRadius: '0.75rem',
                            border: `2px solid ${border}`,
                            background: bg,
                            color: col,
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            cursor: quizAnswered === null ? 'pointer' : 'default'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizAnswered !== null && (
                    <div style={{ marginTop: '0.85rem', padding: '0.65rem 0.85rem', borderRadius: '0.75rem', background: '#f5efef', fontSize: '0.82rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span><strong>Pembahasan:</strong> {quizQuestions[quizIdx].explain}</span>
                      <button
                        type="button"
                        className="la-play-btn"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}
                        onClick={() => {
                          const next = quizIdx + 1;
                          if (next >= quizQuestions.length) {
                            SoundFX.playChime(soundEnabled);
                            const palette = [ROSE, ROSE_DARK, BLUE, GREEN, AMBER];
                            liveRef.current.confetti = Array.from({ length: 65 }, () => ({
                              x: 260 + (Math.random() - 0.5) * 180,
                              y: 120,
                              vx: (Math.random() - 0.5) * 340,
                              vy: -140 - Math.random() * 210,
                              size: 5 + Math.random() * 6,
                              rot: Math.random() * Math.PI * 2,
                              vRot: (Math.random() - 0.5) * 10,
                              color: palette[Math.floor(Math.random() * palette.length)]
                            }));
                          }
                          setQuizIdx(next);
                          setQuizAnswered(null);
                        }}
                      >
                        Lanjut →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* KETERANGAN LANGKAH & KONTROL PEMUTAR */}
      {!quizMode && (
        <>
          <p className="learn-animation-caption la-caption">
            <strong>{`Langkah ${frame + 1} dari ${frames.length}: `}</strong>
            {exploreMode
              ? `Eksplorasi aktif: amati perubahan animasi dan persamaan (${equationDisplay}).`
              : current.caption}
          </p>

          <div className="la-controls-row">
            <div className="learn-animation-controls" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              {playing ? (
                <button type="button" className="la-play-btn" onClick={() => setPlaying(false)}>
                  <Icon name="pause" size={16} /> Jeda
                </button>
              ) : (
                <button
                  type="button"
                  className="la-play-btn"
                  onClick={() => {
                    if (atEnd) goTo(0);
                    setPlaying(true);
                  }}
                >
                  <Icon name="play" size={16} /> {atEnd ? 'Putar lagi' : 'Putar'}
                </button>
              )}
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(frame - 1);
                  setPlaying(false);
                }}
                aria-label="Langkah sebelumnya"
              >
                <Icon name="back" size={16} />
              </button>
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(atEnd ? 0 : frame + 1);
                  setPlaying(false);
                }}
              >
                Lanjut
              </button>
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(0);
                  setPlaying(true);
                }}
              >
                <Icon name="refresh" size={16} /> Ulangi
              </button>
              <span className="bpsim-speed" role="group" aria-label="Kecepatan">
                {[0.75, 1, 1.5].map(s => (
                  <button
                    key={s}
                    type="button"
                    className={`bpsim-speed-btn${speed === s ? ' selected' : ''}`}
                    onClick={() => setSpeed(s)}
                  >
                    {s}x
                  </button>
                ))}
              </span>
            </div>

            <div className="learn-animation-dots" role="group" aria-label="Pindah frame" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {frames.map((f, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Frame ${i + 1}: ${f.caption}`}
                  className="learn-animation-dot la-dot-btn"
                  onClick={() => {
                    goTo(i);
                    setPlaying(false);
                  }}
                >
                  <span className={`la-dot${i === frame ? ' selected' : i < frame ? ' past' : ''}`} />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
