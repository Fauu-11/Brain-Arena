import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  clamp01, lerp, easeOutCubic, easeOutBack, gcd, lcm, fmtComma, roundRect, drawBadge, getSceneText
} from './helpers.js';

function drawPizza(ctx, cx, cy, r, slices, highlightCount = slices, cutProgress = 1) {
  // Golden crust
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.fill();
  // Cheese base
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < slices; i++) {
    const a0 = ((-90 + (i * 360) / slices) * Math.PI) / 180;
    const a1 = ((-90 + ((i + 1) * 360) / slices) * Math.PI) / 180;
    const midA = (a0 + a1) / 2;
    const active = i < highlightCount;
    ctx.fillStyle = active ? '#fbbf24' : '#fef9c3';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fill();

    // Pepperoni dot on each slice
    if (slices >= 4) {
      ctx.fillStyle = active ? ROSE : 'rgba(217, 56, 90, 0.35)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(midA) * r * 0.56, cy + Math.sin(midA) * r * 0.56, Math.max(4, r * 0.11), 0, Math.PI * 2);
      ctx.fill();
    }

    if (cutProgress > 0.05 && slices > 1) {
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * cutProgress * Math.cos(a0), cy + r * cutProgress * Math.sin(a0));
      ctx.stroke();
    }
  }
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawFractionScene(
  ctx, w, h, params, rawT, smoothT, time, customFrac, prevParams, destParams,
  frame = null, sceneMeta = null
) {
  const ctxText = getSceneText(sceneMeta, frame);
  const cap = (frame?.caption || '').toLowerCase();
  const valStr = String(frame?.value || '').trim();
  const hasCustom = Boolean(customFrac);

  // =========================================================================
  // SPECIAL SCENE: Membagi 2 Loyang Pizza (mat-sd3-kali-bagi)
  // =========================================================================
  if (!hasCustom && ctxText.includes('pizza')) {
    const r = Math.min(w * 0.14, h * 0.25);
    const py = h * 0.52;
    const cutP = valStr.includes('2 loyang') ? 0 : easeOutCubic(clamp01(rawT * 1.4));

    if (valStr.includes('16 : 8') || valStr.includes('2 potong')) {
      drawBadge(ctx, '16 Potong ÷ 8 Teman = 2 Potong Tiap Teman', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
      // 8 friend plates, each with 2 pizza wedges
      const cols = 4;
      const cellW = Math.min(126, (w - 64) / cols);
      const cellH = 98;
      const sx = (w - cols * cellW) / 2;
      const sy = 64;
      for (let i = 0; i < 8; i++) {
        const c = i % cols;
        const rIdx = Math.floor(i / cols);
        const px = sx + c * cellW + cellW / 2;
        const ppy = sy + rIdx * cellH + cellH / 2;
        const pop = easeOutBack(clamp01(rawT * 1.5 - i * 0.06));
        ctx.save();
        ctx.translate(px, ppy);
        ctx.scale(pop, pop);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#e2d8da';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, -4, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // 2 slices on plate
        for (const s of [-1, 1]) {
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s * 2, 10);
          ctx.lineTo(s * 20, -14);
          ctx.lineTo(s * 3, -20);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = SLATE;
        ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Teman ${i + 1} (2)`, 0, 38);
        ctx.restore();
      }
      return;
    }

    const slices = valStr.includes('2 loyang') ? 1 : 8;
    const badgeTxt = valStr.includes('2 loyang')
      ? '2 Loyang Pizza Utuh'
      : valStr.includes('1 loyang')
        ? 'Setiap Loyang Dipotong 8 Bagian Sama Besar'
        : '2 Loyang × 8 Potong = 16 Potong Pizza';
    drawBadge(ctx, badgeTxt, w * 0.5, 30, '#fef3c7', '#92400e', '#fcd34d');

    drawPizza(ctx, w * 0.34, py, r, slices, slices, cutP);
    drawPizza(ctx, w * 0.66, py, r, slices, slices, cutP);

    ctx.fillStyle = SLATE;
    ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(slices === 1 ? 'Loyang 1' : '8 potong', w * 0.34, py + r + 30);
    ctx.fillText(slices === 1 ? 'Loyang 2' : '8 potong', w * 0.66, py + r + 30);
    return;
  }

  // =========================================================================
  // MODE EKSPLORASI 2 PECAHAN (Coba Sendiri: n1/d1 ± n2/d2)
  // =========================================================================
  if (hasCustom) {
    const { n1, d1, n2, d2, op } = customFrac;
    const cD = lcm(d1, d2);
    const eN1 = n1 * (cD / d1);
    const eN2 = n2 * (cD / d2);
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

    const drawBar = (x, y, bw, bh, parts, filled, fillColor, label, subLabel) => {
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
    };

    const showCut = rawT > 0.3;
    drawBar(
      bar1X, topBarY, barW, barH,
      showCut ? cD : d1, showCut ? eN1 : n1, ROSE,
      showCut && d1 !== cD ? `${n1}/${d1} → ${eN1}/${cD}` : `Pecahan 1: ${n1}/${d1}`,
      `${showCut ? eN1 : n1} dari ${showCut ? cD : d1}`
    );

    ctx.font = '900 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = SLATE;
    ctx.textAlign = 'center';
    ctx.fillText(op, bar1X + barW + gap / 2, topBarY + barH / 2 + 7);

    drawBar(
      bar2X, topBarY, barW, barH,
      showCut ? cD : d2, showCut ? eN2 : n2, BLUE,
      showCut && d2 !== cD ? `${n2}/${d2} → ${eN2}/${cD}` : `Pecahan 2: ${n2}/${d2}`,
      `${showCut ? eN2 : n2} dari ${showCut ? cD : d2}`
    );

    if (rawT < 0.45 && (d1 !== cD || d2 !== cD)) {
      const bladeProgress = easeOutCubic(clamp01(rawT / 0.45));
      const bladeY = lerp(topBarY - 22, topBarY + barH + 6, bladeProgress);
      [{ bx: bar1X, origD: d1 }, { bx: bar2X, origD: d2 }].forEach(b => {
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
    return;
  }

  // =========================================================================
  // MODE PECAHAN TUNGGAL YANG KONTEKSTUAL (Lingkaran + Batang + Ekuivalensi)
  // =========================================================================
  let numer = params.numer;
  let denom = params.denom;

  // Smart interpretation of whole-cut frames:
  // e.g. "Ibu memotong kue menjadi 2 bagian sama besar" (val="2") -> 2/2
  // e.g. "Satu kue utuh dipotong menjadi 4 bagian sama besar" (val="1") -> 4/4
  if (denom === 1) {
    const cutMatch = cap.match(/menjadi\s+(\d+)\s+bagian/);
    if (cutMatch) {
      const parts = Math.max(2, Math.min(12, parseInt(cutMatch[1], 10)));
      numer = parts;
      denom = parts;
    }
  }

  // Special two-person cake eating: "Ayah makan 3 potong dan ibu makan 2 potong, jadi 5/8"
  const isAyahIbu = cap.includes('ayah makan 3') && cap.includes('ibu makan 2') && denom === 8;

  const cx = w * 0.31;
  const cy = h * 0.54;
  const r = Math.min(w * 0.2, h * 0.32);

  for (let i = 0; i < denom; i++) {
    const a0 = ((-90 + (i * 360) / denom) * Math.PI) / 180;
    const a1 = ((-90 + ((i + 1) * 360) / denom) * Math.PI) / 180;
    const midA = (a0 + a1) / 2;
    const isFilled = i < numer;
    const popOffset = isFilled ? Math.sin(clamp01(rawT) * Math.PI) * 5 : 0;

    let sliceColor = '#ffffff';
    if (isFilled) {
      if (isAyahIbu) sliceColor = i < 3 ? ROSE : BLUE;
      else if (ctxText.includes('dominan')) sliceColor = BLUE;
      else if (ctxText.includes('fraksi mol')) sliceColor = BLUE;
      else if (ctxText.includes('plastik') || ctxText.includes('3r')) sliceColor = GREEN;
      else sliceColor = AMBER;
    }

    ctx.save();
    ctx.translate(Math.cos(midA) * popOffset, Math.sin(midA) * popOffset);
    ctx.fillStyle = sliceColor;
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

  // Cutting guide animation
  if (rawT < 0.72 && denom > 1) {
    const bladeProgress = easeOutCubic(clamp01(rawT / 0.72));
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

  // Synchronized Fraction Bar on Right
  const bX = w * 0.54;
  const bW = w * 0.39;
  const bH = 44;
  const bY = cy - bH / 2 - 8;
  const pw = bW / denom;

  let topLabel = `Nilai Pecahan: ${numer}/${denom}`;
  if (ctxText.includes('dominan')) topLabel = `Fenotipe Dominan: ${numer}/${denom} (75%)`;
  else if (ctxText.includes('fraksi mol')) topLabel = `Fraksi Mol H₂: ${numer}/${denom}`;
  else if (ctxText.includes('plastik') || ctxText.includes('3r')) topLabel = `Pengurangan Plastik: ${numer}/${denom}`;
  else if (cap.includes('250 gram')) topLabel = `1/4 × 1.000 gram = 250 gram`;
  else if (isAyahIbu) topLabel = `Ayah (3/8) + Ibu (2/8) = 5/8`;

  ctx.fillStyle = SLATE;
  ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(topLabel, bX, bY - 12);

  for (let i = 0; i < denom; i++) {
    let fill = '#ffffff';
    if (i < numer) {
      if (isAyahIbu) fill = i < 3 ? ROSE : BLUE;
      else if (ctxText.includes('dominan') || ctxText.includes('fraksi mol')) fill = BLUE;
      else if (ctxText.includes('plastik') || ctxText.includes('3r')) fill = GREEN;
      else fill = ROSE;
    }
    ctx.fillStyle = fill;
    ctx.fillRect(bX + i * pw, bY, pw, bH);
    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(bX + i * pw, bY, pw, bH);
  }

  // Shimmer highlight on filled portion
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

  // Equivalence card below bar (decimal & percent)
  const decVal = numer / denom;
  const decStr = Number(decVal.toFixed(3)).toString().replace('.', ',');
  const pctStr = `${Math.round(decVal * 100)}%`;
  const eqText = ctxText.includes('desimal') || ctxText.includes('persen')
    ? `${numer}/${denom}  =  ${decStr}  =  ${pctStr}`
    : `${numer} dari ${denom} bagian (${pctStr})`;
  drawBadge(ctx, eqText, bX + bW / 2, bY + bH + 28, '#ffffff', ROSE_DARK, '#fda4af');
}
