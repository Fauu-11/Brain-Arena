import { ROSE, ROSE_DARK, BLUE, AMBER, SLATE, MUTED, clamp01, easeInOutCubic, easeOutBack, fmtComma, roundRect } from './helpers.js';

export function drawGridOrDecimalScene(ctx, w, h, params, rawT, customDec) {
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
