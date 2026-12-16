import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  clamp, lerp, roundRect, fmtIndo, drawBadge, getSceneText
} from './helpers.js';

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
    ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
    const bw = Math.max(36, ctx.measureText(label).width + 14);
    ctx.fillStyle = color;
    roundRect(ctx, midX - bw / 2, badgeY - 8, bw, 16, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(label, midX, badgeY + 3);
  }
  ctx.restore();
}

function niceStep(span, maxTicks = 10) {
  if (span <= maxTicks) return 1;
  const raw = span / maxTicks;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / pow;
  if (norm <= 1) return pow;
  if (norm <= 2) return 2 * pow;
  if (norm <= 5) return 5 * pow;
  return 10 * pow;
}

function drawMountainThermometerWorld(ctx, w, h, currentVal, min, max, time, sceneTop, sceneH, frameIdx, totalFrames, rawT, startVal, endVal) {
  ctx.save();
  roundRect(ctx, 12, sceneTop, w - 24, sceneH, 16);
  ctx.clip();

  // Sky shifts from crisp winter twilight (cold) to warm sunrise (warm)
  const warmT = clamp((currentVal + 6) / 12, 0, 1);
  const skyGrad = ctx.createLinearGradient(0, sceneTop, 0, sceneTop + sceneH);
  skyGrad.addColorStop(0, warmT > 0.55 ? '#fed7aa' : '#1e3a8a');
  skyGrad.addColorStop(0.55, warmT > 0.55 ? '#fef3c7' : '#38bdf8');
  skyGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(12, sceneTop, w - 24, sceneH);

  // Rising sun when warm
  if (currentVal > 0) {
    const sunX = w * 0.76;
    const sunY = lerp(sceneTop + sceneH * 0.55, sceneTop + 34, warmT);
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 34);
    sunGrad.addColorStop(0, '#fef08a');
    sunGrad.addColorStop(0.55, '#fbbf24');
    sunGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mountain peaks
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(w * 0.16, sceneTop + sceneH);
  ctx.lineTo(w * 0.44, sceneTop + 26);
  ctx.lineTo(w * 0.74, sceneTop + sceneH);
  ctx.closePath();
  ctx.fill();

  // Snow cap on peak
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(w * 0.44, sceneTop + 26);
  ctx.lineTo(w * 0.36, sceneTop + 72);
  ctx.lineTo(w * 0.41, sceneTop + 62);
  ctx.lineTo(w * 0.45, sceneTop + 74);
  ctx.lineTo(w * 0.49, sceneTop + 62);
  ctx.lineTo(w * 0.53, sceneTop + 72);
  ctx.closePath();
  ctx.fill();

  // Foreground green slope (kaki gunung)
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.moveTo(12, sceneTop + sceneH);
  ctx.quadraticCurveTo(w * 0.25, sceneTop + sceneH - 42, w * 0.52, sceneTop + sceneH);
  ctx.closePath();
  ctx.fill();

  // Falling snow flakes when <= 0°C
  if (currentVal <= 0) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 16; i++) {
      const sx = 24 + ((i * 57 + Math.sin(time + i) * 14) % (w - 48));
      const sy = sceneTop + ((time * 28 + i * 29) % sceneH);
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Vertical thermometer tube on left
  const tx = 66;
  const tubeTop = sceneTop + 20;
  const tubeH = sceneH - 54;
  const tMin = Math.min(-10, min);
  const tMax = Math.max(10, max);
  const tempToY = v => tubeTop + ((tMax - clamp(v, tMin, tMax)) / (tMax - tMin)) * tubeH;
  const zeroY = tempToY(0);
  const curY = tempToY(currentVal);

  // Thermometer backing card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  roundRect(ctx, tx - 38, sceneTop + 10, 76, sceneH - 20, 12);
  ctx.fill();

  ctx.fillStyle = '#e2e8f0';
  roundRect(ctx, tx - 6, tubeTop, 12, tubeH + 14, 6);
  ctx.fill();

  // Mercury level
  const mercColor = currentVal <= 0 ? BLUE : ROSE;
  ctx.fillStyle = mercColor;
  roundRect(ctx, tx - 4, curY, 8, tubeTop + tubeH + 14 - curY, 4);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(tx, tubeTop + tubeH + 16, 11, 0, Math.PI * 2);
  ctx.fill();

  // Tick marks on thermometer (-10, 0, 10)
  for (const deg of [-10, -5, 0, 5, 10]) {
    const ty = tempToY(deg);
    ctx.strokeStyle = deg === 0 ? ROSE_DARK : '#64748b';
    ctx.lineWidth = deg === 0 ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(tx + 8, ty);
    ctx.lineTo(tx + 14, ty);
    ctx.stroke();
    ctx.fillStyle = deg === 0 ? ROSE_DARK : SLATE;
    ctx.font = `${deg === 0 ? '800' : '600'} 9.5px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`${deg}°`, tx + 16, ty + 3);
  }

  // Zero-degree dashed line
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tx + 38, zeroY);
  ctx.lineTo(w - 24, zeroY);
  ctx.stroke();
  ctx.restore();

  // Climber indicator on mountain corresponding to temperature
  const altT = clamp((5 - currentVal) / 9, 0, 1);
  const climberX = lerp(w * 0.25, w * 0.44, altT);
  const climberY = lerp(sceneTop + sceneH - 22, sceneTop + 40, altT);
  ctx.fillStyle = ROSE;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(climberX, climberY, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Live temperature pill
  const tempDisplay = Number(currentVal.toFixed(1));
  drawBadge(
    ctx,
    `Suhu: ${tempDisplay} °C${currentVal < 0 ? ' (Di bawah 0°)' : currentVal === 0 ? ' (Titik Beku)' : ''}`,
    w * 0.68,
    sceneTop + sceneH - 26,
    'rgba(255, 255, 255, 0.94)',
    currentVal < 0 ? BLUE : ROSE_DARK,
    currentVal < 0 ? '#93c5fd' : '#fda4af'
  );

  // Delta card on last step
  if (frameIdx === totalFrames - 1 && startVal !== endVal && rawT > 0.25) {
    const delta = Math.round(endVal - startVal);
    const dStr = delta >= 0 ? `+ ${delta}°C` : `${delta}°C`;
    drawBadge(ctx, `${Math.round(startVal)}°C ${dStr} = ${Math.round(endVal)}°C`, w * 0.72, sceneTop + 26, 'rgba(255,255,255,0.95)', ROSE_DARK, '#fda4af');
  }

  ctx.restore();
}

// -------------------------------------------------------------------------
// RENDERER 1: DUAL-LAYER SYNCHRONIZED NUMBER LINE (OCEAN / MOUNTAIN / POSITIVE)
// -------------------------------------------------------------------------
export function drawNumberlineScene(
  ctx, w, h, params, rawT, smoothT, time, dt, simState,
  frameIdx, totalFrames, prevParams, destParams, frame = null, sceneMeta = null
) {
  const { min, max, mark } = params;
  const prevMark = prevParams && prevParams.mark !== null && prevParams.mark !== undefined ? prevParams.mark : null;
  const targetMark = destParams && destParams.mark !== null && destParams.mark !== undefined ? destParams.mark : mark;
  const hasNegative = min < 0;
  const ctxText = getSceneText(sceneMeta, frame);

  if (!hasNegative) {
    const nlY = h * 0.57;
    const padX = Math.max(44, w * 0.085);
    const nlLeft = padX;
    const nlRight = w - padX;
    const span = Math.max(1, max - min);
    const valToX = v => nlLeft + ((v - min) / span) * (nlRight - nlLeft);

    // Contextual header badge for specific math topics
    if (ctxText.includes('kpk') || ctxText.includes('kelipatan')) {
      drawBadge(ctx, `Kelipatan Bersama pada Garis Bilangan (→ ${fmtIndo(targetMark ?? mark ?? 0)})`, w * 0.5, 30, '#eff6ff', BLUE, '#93c5fd');
    } else if (ctxText.includes('dibulatkan') || ctxText.includes('stadion')) {
      drawBadge(ctx, 'Pembulatan ke Ribuan Terdekat: 45.750 → 46.000', w * 0.5, 30, '#fef3c7', '#92400e', '#fcd34d');
    } else if (ctxText.includes('keliling')) {
      drawBadge(ctx, `Total Keliling = ${fmtIndo(targetMark ?? mark ?? 0)} m`, w * 0.5, 30, '#ecfdf5', '#065f46', '#6ee7b7');
    } else if (ctxText.includes('melompat 10')) {
      drawBadge(ctx, 'Lompat 10-an: 10 → 20 → 30 → 40 → 50', w * 0.5, 30, '#fce8ed', ROSE_DARK, '#fda4af');
    }

    // Multi-jump arcs for skip-counting by 10 (mat-sd2-bilangan-100)
    if (ctxText.includes('melompat 10') && max === 100 && targetMark === 50) {
      for (let k = 0; k < 5; k++) {
        const segP = clamp((smoothT * 5) - k, 0, 1);
        if (segP > 0) {
          drawNumberLineArc(ctx, valToX(k * 10), valToX((k + 1) * 10), nlY - 14, segP, GREEN, '+10', false);
        }
      }
    } else if (ctxText.includes('kelipatan 12') && max === 40 && targetMark === 36) {
      // KPK 12 and 18 jump arcs
      for (let k = 0; k < 3; k++) {
        drawNumberLineArc(ctx, valToX(k * 12), valToX((k + 1) * 12), nlY - 14, smoothT, ROSE, '+12', false);
      }
      for (let k = 0; k < 2; k++) {
        drawNumberLineArc(ctx, valToX(k * 18), valToX((k + 1) * 18), nlY - 36, smoothT, BLUE, '+18', true);
      }
    } else if (mark !== null && prevMark !== null && prevMark !== targetMark) {
      const delta = targetMark - prevMark;
      const lbl = delta >= 0 ? `+${fmtIndo(delta)}` : `${fmtIndo(delta)}`;
      drawNumberLineArc(ctx, valToX(prevMark), valToX(targetMark), nlY - 14, smoothT, delta >= 0 ? GREEN : ROSE, lbl, false);
    }

    // Main horizontal line
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(nlLeft - 12, nlY);
    ctx.lineTo(nlRight + 12, nlY);
    ctx.stroke();

    const step = niceStep(span, w >= 500 ? 10 : 6);
    const firstTick = Math.ceil(min / step) * step;

    for (let v = firstTick; v <= max + 0.0001; v += step) {
      const tx = valToX(v);
      const isCur = mark !== null && Math.abs(v - mark) < step * 0.15;
      ctx.strokeStyle = isCur ? ROSE : '#1d4ed8';
      ctx.lineWidth = isCur ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(tx, nlY - (isCur ? 11 : 7));
      ctx.lineTo(tx, nlY + (isCur ? 11 : 7));
      ctx.stroke();

      ctx.font = `${isCur ? '800' : '600'} 11.5px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = isCur ? ROSE_DARK : SLATE;
      ctx.textAlign = 'center';
      ctx.fillText(fmtIndo(v), tx, nlY + 26);
    }

    // Extra reference marker for rounding (45.750 -> 46.000)
    if (ctxText.includes('45.750') && min <= 45750 && max >= 45750) {
      const rx = valToX(45750);
      ctx.fillStyle = AMBER;
      ctx.beginPath();
      ctx.arc(rx, nlY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('45.750', rx, nlY + 42);
    }

    if (mark !== null) {
      const mx = valToX(clamp(mark, min, max));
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

      const lbl = fmtIndo(Math.round(mark));
      ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
      const pillW = Math.max(44, ctx.measureText(lbl).width + 18);
      ctx.fillStyle = SLATE;
      roundRect(ctx, mx - pillW / 2, nlY - 40, pillW, 21, 7);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, mx, nlY - 25);
    }
    return;
  }

  // === DUAL-LAYER: TOP NUMBER LINE + CONTEXTUAL WORLD (MOUNTAIN OR OCEAN) ===
  const currentVal = mark !== null ? mark : 0;
  const startVal = prevMark !== null ? prevMark : currentVal;
  const endVal = targetMark !== null ? targetMark : currentVal;
  const velocity = (endVal - startVal) * (rawT < 0.96 ? 1 : 0);
  const isTemperature = ctxText.includes('suhu') || ctxText.includes('gunung') || ctxText.includes('derajat') || ctxText.includes('termometer');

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

  // Top numberline card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  roundRect(ctx, 12, 10, w - 24, 90, 14);
  ctx.fill();

  const anchor = simState.firstAnchor;
  if (!isTemperature && anchor !== null && anchor !== 0) {
    if (frameIdx === 1) {
      drawNumberLineArc(ctx, valToX(0), valToX(anchor), nlY - 10, smoothT, MUTED, `${anchor}`, true);
    } else if (frameIdx >= 2) {
      drawNumberLineArc(ctx, valToX(0), valToX(anchor), nlY - 10, 1, MUTED, `${anchor}`, true);
    }
  }

  if (startVal !== endVal && !(!isTemperature && frameIdx === 1 && anchor === endVal)) {
    const delta = endVal - startVal;
    const arcColor = delta >= 0 ? GREEN : ROSE;
    const lbl = delta >= 0 ? `+${delta}` : `${delta}`;
    drawNumberLineArc(ctx, valToX(startVal), valToX(endVal), nlY - 12, smoothT, arcColor, lbl, false);
  }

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

  const sceneTop = 110;
  const sceneH = h - sceneTop - 12;

  // Route to Mountain + Thermometer scene for temperature chapters!
  if (isTemperature) {
    drawMountainThermometerWorld(ctx, w, h, currentVal, min, max, time, sceneTop, sceneH, frameIdx, totalFrames, rawT, startVal, endVal);
    return;
  }

  // === DUNIA BAWAH LAUT (untuk materi ikan/laut/kedalaman) ===
  ctx.save();
  roundRect(ctx, 12, sceneTop, w - 24, sceneH, 16);
  ctx.clip();

  const topVal = Math.max(2, Math.min(4, max));
  const botVal = Math.min(-8, min);
  const vSpan = Math.max(1, topVal - botVal);
  const valToY = v => sceneTop + 14 + ((topVal - v) / vSpan) * (sceneH - 28);
  const surfaceY = valToY(0);

  const skyGrad = ctx.createLinearGradient(0, sceneTop, 0, surfaceY);
  skyGrad.addColorStop(0, '#fff7ed');
  skyGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(12, sceneTop, w - 24, Math.max(0, surfaceY - sceneTop + 10));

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

  ctx.fillStyle = '#0369a1';
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Permukaan Laut (0 m)', w - 24, surfaceY - 7);

  const fishBaseX = w * 0.47;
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

  const bobY = Math.sin(time * 4) * 2.4;
  const tailWag = Math.sin(time * (Math.abs(velocity) > 0.1 ? 18 : 7)) * 0.35;

  ctx.save();
  ctx.translate(fishX, fishY + bobY);
  ctx.rotate(tiltAngle);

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

  ctx.fillStyle = '#be123c';
  ctx.beginPath();
  ctx.moveTo(-4, -9);
  ctx.quadraticCurveTo(2, -18, 8, -8);
  ctx.closePath();
  ctx.fill();

  const fishGrad = ctx.createLinearGradient(0, -11, 0, 11);
  fishGrad.addColorStop(0, '#fb7185');
  fishGrad.addColorStop(0.5, ROSE);
  fishGrad.addColorStop(1, '#9f1239');
  ctx.fillStyle = fishGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-2, 0, 7.5, -0.8, 0.8);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(10.5, -2.8, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1b18';
  ctx.beginPath();
  ctx.arc(11.6, -2.8, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const displayVal = Number(currentVal.toFixed(1));
  ctx.fillStyle = SLATE;
  roundRect(ctx, fishX + 24, fishY + bobY - 11, 50, 21, 8);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${displayVal} m`, fishX + 49, fishY + bobY + 3);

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
