import {
  ROSE, ROSE_DARK, BLUE, AMBER, SLATE, MUTED,
  clamp01, lerp, easeOutCubic, easeOutBack, gcd, lcm, roundRect
} from './helpers.js';

export function drawFractionScene(ctx, w, h, params, rawT, smoothT, time, customFrac, prevParams, destParams) {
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
