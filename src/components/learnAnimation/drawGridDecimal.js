import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  clamp01, easeOutCubic, easeInOutCubic, easeOutBack, fmtComma, fmtIndo, roundRect, drawBadge, getSceneText
} from './helpers.js';

function drawIsoCube(ctx, cx, cy, size, topC = '#60a5fa', leftC = '#2563eb', rightC = '#1d4ed8') {
  const dx = size * 0.86;
  const dy = size * 0.45;
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#ffffff';
  // Top face
  ctx.fillStyle = topC;
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.lineTo(cx + dx, cy - size + dy);
  ctx.lineTo(cx, cy - size + dy * 2);
  ctx.lineTo(cx - dx, cy - size + dy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Left face
  ctx.fillStyle = leftC;
  ctx.beginPath();
  ctx.moveTo(cx - dx, cy - size + dy);
  ctx.lineTo(cx, cy - size + dy * 2);
  ctx.lineTo(cx, cy + dy);
  ctx.lineTo(cx - dx, cy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Right face
  ctx.fillStyle = rightC;
  ctx.beginPath();
  ctx.moveTo(cx + dx, cy - size + dy);
  ctx.lineTo(cx, cy - size + dy * 2);
  ctx.lineTo(cx, cy + dy);
  ctx.lineTo(cx + dx, cy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawGridOrDecimalScene(ctx, w, h, params, rawT, customDec, time = 0, frame = null, sceneMeta = null) {
  const ctxText = getSceneText(sceneMeta, frame);
  const valStr = String(frame?.value || '').trim();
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

  // =========================================================================
  // SPECIAL 1: Stadion 4 Tribun × 12.500 Kursi (mat-sd4-bilangan-10000)
  // =========================================================================
  if (ctxText.includes('stadion') && ctxText.includes('tribun')) {
    drawBadge(ctx, '4 Tribun × 12.500 Kursi = 50.000 Kursi', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
    const cx = w * 0.5;
    const cy = h * 0.56;
    // Green soccer pitch in center
    ctx.fillStyle = '#22c55e';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    roundRect(ctx, cx - 72, cy - 38, 144, 76, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.stroke();

    const tribunes = [
      { x: cx - 72, y: cy - 82, bw: 144, bh: 34, label: 'Tribun Utara: 12.500', c: ROSE },
      { x: cx - 72, y: cy + 48, bw: 144, bh: 34, label: 'Tribun Selatan: 12.500', c: BLUE },
      { x: cx - 178, y: cy - 38, bw: 96, bh: 76, label: 'Barat\n12.500', c: AMBER },
      { x: cx + 82, y: cy - 38, bw: 96, bh: 76, label: 'Timur\n12.500', c: '#8b5cf6' }
    ];
    tribunes.forEach((t, i) => {
      const pop = easeOutBack(clamp01(rawT * 1.5 - i * 0.1));
      ctx.save();
      ctx.globalAlpha = pop;
      ctx.fillStyle = t.c;
      roundRect(ctx, t.x, t.y, t.bw, t.bh, 9);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      const lines = t.label.split('\n');
      lines.forEach((ln, li) => {
        ctx.fillText(ln, t.x + t.bw / 2, t.y + t.bh / 2 + (li - (lines.length - 1) / 2) * 14 + 4);
      });
      ctx.restore();
    });
    return;
  }

  // =========================================================================
  // SPECIAL 2: Lapangan Persegi Panjang 20 m × 10 m = 200 m² (mat-sd3-sudut-luas)
  // =========================================================================
  if (ctxText.includes('lapangan') && valStr.includes('200')) {
    drawBadge(ctx, 'Luas Lapangan = 20 m × 10 m = 200 m²', w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
    const fw = Math.min(w * 0.58, 300);
    const fh = fw * 0.5;
    const fx = w * 0.14;
    const fy = h * 0.55 - fh / 2;
    ctx.fillStyle = '#22c55e';
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 3;
    roundRect(ctx, fx, fy, fw, fh, 8);
    ctx.fill();
    ctx.stroke();

    // Subtle 10x5 unit grid lines (representing 20x10)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    for (let c = 1; c < 10; c++) {
      ctx.beginPath();
      ctx.moveTo(fx + (fw * c) / 10, fy);
      ctx.lineTo(fx + (fw * c) / 10, fy + fh);
      ctx.stroke();
    }
    for (let r = 1; r < 5; r++) {
      ctx.beginPath();
      ctx.moveTo(fx, fy + (fh * r) / 5);
      ctx.lineTo(fx + fw, fy + (fh * r) / 5);
      ctx.stroke();
    }
    ctx.fillStyle = SLATE;
    ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Panjang = 20 m', fx + fw / 2, fy + fh + 22);
    ctx.save();
    ctx.translate(fx - 16, fy + fh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Lebar = 10 m', 0, 0);
    ctx.restore();

    const cx = fx + fw + 22;
    const cw = w - cx - 22;
    if (cw > 110) {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e5dede';
      ctx.lineWidth = 1.5;
      roundRect(ctx, cx, h * 0.55 - 52, cw, 104, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('LUAS PERSEGI PANJANG', cx + cw / 2, h * 0.55 - 26);
      ctx.fillStyle = SLATE;
      ctx.font = '800 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('20 × 10 = 200', cx + cw / 2, h * 0.55 + 8);
      ctx.fillStyle = MUTED;
      ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('200 meter persegi', cx + cw / 2, h * 0.55 + 34);
    }
    return;
  }

  // =========================================================================
  // SPECIAL 3: Luas Kebun Jajar Genjang 25 m × 12 m = 300 m² (mat-sd4-bangun-datar)
  // =========================================================================
  if (ctxText.includes('jajar genjang') && valStr.includes('300')) {
    drawBadge(ctx, 'Luas Kebun Jajar Genjang = Alas × Tinggi', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
    const bx = w * 0.14;
    const by = h * 0.72;
    const baseW = Math.min(w * 0.42, 220);
    const paraH = 112;
    const skew = 42;
    ctx.fillStyle = 'rgba(34, 197, 94, 0.25)';
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + baseW, by);
    ctx.lineTo(bx + baseW + skew, by - paraH);
    ctx.lineTo(bx + skew, by - paraH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dashed height line
    ctx.strokeStyle = ROSE;
    ctx.lineWidth = 2.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(bx + skew, by - paraH);
    ctx.lineTo(bx + skew, by);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = SLATE;
    ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Alas = 25 m', bx + baseW / 2, by + 22);
    ctx.fillStyle = ROSE_DARK;
    ctx.textAlign = 'left';
    ctx.fillText('t = 12 m', bx + skew + 6, by - paraH / 2 + 4);

    const cx = bx + baseW + skew + 22;
    const cw = w - cx - 20;
    if (cw > 110) {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e5dede';
      ctx.lineWidth = 1.5;
      roundRect(ctx, cx, h * 0.55 - 50, cw, 100, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LUAS KEBUN', cx + cw / 2, h * 0.55 - 24);
      ctx.fillStyle = SLATE;
      ctx.font = '800 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('25 × 12 = 300', cx + cw / 2, h * 0.55 + 8);
      ctx.fillStyle = MUTED;
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('300 meter persegi', cx + cw / 2, h * 0.55 + 32);
    }
    return;
  }

  // =========================================================================
  // SPECIAL 4: Lapis Kubus Satuan 3×3=9 & Balok Kubus Satuan (mat-sd4-ukur-luas-volume, mat-smp8-brsd)
  // =========================================================================
  if (ctxText.includes('kubus satuan') || valStr.includes('9 kubus')) {
    const isNineLayer = valStr.includes('9 kubus');
    const isBalok12 = ctxText.includes('12 kubus');
    const nx = isNineLayer ? 3 : isBalok12 ? 3 : 2;
    const ny = isNineLayer ? 3 : 2;
    const nz = isNineLayer ? 1 : 2;
    const totalCubes = nx * ny * nz;
    const title = isNineLayer
      ? 'Lapis Pertama: 3 × 3 = 9 Kubus Satuan'
      : isBalok12
        ? 'Balok 3 × 2 × 2 = 12 Kubus Satuan'
        : 'Balok Kecil 2 × 2 × 2 = 8 Kubus Satuan';
    drawBadge(ctx, title, w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');

    const size = 26;
    const originX = w * 0.36;
    const originY = h * 0.68;
    const totalDraw = Math.max(1, Math.round(totalCubes * easeOutCubic(clamp01(rawT * 1.4))));
    let drawn = 0;
    for (let z = 0; z < nz; z++) {
      for (let y = 0; y < ny; y++) {
        for (let x = 0; x < nx; x++) {
          if (drawn >= totalDraw) break;
          const isoX = originX + (x - y) * size * 0.86;
          const isoY = originY + (x + y) * size * 0.45 - z * size * 0.98;
          const cTop = z % 2 === 0 ? '#60a5fa' : '#fb7185';
          const cLeft = z % 2 === 0 ? BLUE : ROSE;
          const cRight = z % 2 === 0 ? '#1e40af' : ROSE_DARK;
          drawIsoCube(ctx, isoX, isoY, size, cTop, cLeft, cRight);
          drawn++;
        }
      }
    }

    const cardX = w * 0.62;
    const cardW = w - cardX - 24;
    if (cardW > 115) {
      const cardY = h * 0.54 - 50;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e5dede';
      ctx.lineWidth = 1.5;
      roundRect(ctx, cardX, cardY, cardW, 100, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KUBUS SATUAN', cardX + cardW / 2, cardY + 24);
      ctx.fillStyle = SLATE;
      ctx.font = '800 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(nz === 1 ? `${nx} × ${ny} = ${totalCubes}` : `${nx} × ${ny} × ${nz} = ${totalCubes}`, cardX + cardW / 2, cardY + 58);
      ctx.fillStyle = MUTED;
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${totalCubes} kubus satuan`, cardX + cardW / 2, cardY + 82);
    }
    return;
  }

  // =========================================================================
  // DEFAULT: Grid Perkalian / Luas (Baris × Kolom)
  // =========================================================================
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
    ctx.fillText(`${rows} × ${cols} = ${fmtIndo(total)}`, cardX + cardW / 2, cardY + 64);

    ctx.fillStyle = MUTED;
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${rows} baris × ${cols} kolom satuan`, cardX + cardW / 2, cardY + 92);
  }
}
