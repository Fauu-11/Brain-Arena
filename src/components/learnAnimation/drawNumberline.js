import { ROSE, ROSE_DARK, GREEN, SLATE, MUTED, lerp, roundRect } from './helpers.js';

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
export function drawNumberlineScene(ctx, w, h, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, prevParams, destParams) {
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
