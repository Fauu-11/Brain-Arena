import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  clamp01, lerp, easeOutCubic, easeOutBack, parseIndoNumber, extractIndoNumbers, fmtIndo,
  roundRect, drawBadge, drawArrow, getSceneText
} from './helpers.js';

function drawIsoBox(ctx, cx, cy, bw, bh, bd, topC, leftC, rightC, strokeC = '#1e3a8a') {
  const dx = bd * 0.72;
  const dy = bd * 0.42;
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = strokeC;
  // Front face
  ctx.fillStyle = leftC;
  ctx.beginPath();
  ctx.rect(cx - bw / 2, cy - bh / 2, bw, bh);
  ctx.fill();
  ctx.stroke();
  // Top face
  ctx.fillStyle = topC;
  ctx.beginPath();
  ctx.moveTo(cx - bw / 2, cy - bh / 2);
  ctx.lineTo(cx - bw / 2 + dx, cy - bh / 2 - dy);
  ctx.lineTo(cx + bw / 2 + dx, cy - bh / 2 - dy);
  ctx.lineTo(cx + bw / 2, cy - bh / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Right face
  ctx.fillStyle = rightC;
  ctx.beginPath();
  ctx.moveTo(cx + bw / 2, cy - bh / 2);
  ctx.lineTo(cx + bw / 2 + dx, cy - bh / 2 - dy);
  ctx.lineTo(cx + bw / 2 + dx, cy + bh / 2 - dy);
  ctx.lineTo(cx + bw / 2, cy + bh / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawRupiahNote(ctx, x, y, nw, nh, label, bg, accent) {
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, nw, nh, 8);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 1.2;
  roundRect(ctx, x + 4, y + 4, nw - 8, nh - 8, 5);
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.font = '900 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + nw / 2, y + nh / 2 + 0.5);
  ctx.textBaseline = 'alphabetic';
}

export function drawMathShape(ctx, w, h, visual, frame, params, rawT, smoothT, time, sceneMeta = null) {
  const ctxText = getSceneText(sceneMeta, frame);
  const cap = (frame?.caption || '').toLowerCase();
  const valStr = String(frame?.value || '').trim();

  switch (visual) {
    // =======================================================================
    // DOTS
    // =======================================================================
    case 'dots': {
      // 1) Alternating marble pattern (mat-sd1-pola-diagram)
      if (valStr.toLowerCase().includes('merah')) {
        const isNext = !valStr.toLowerCase().includes('biru');
        drawBadge(ctx, isNext ? 'Pola Berikutnya: Merah!' : 'Pola Selang-Seling: Merah - Biru', w * 0.5, 30, '#fce8ed', ROSE_DARK, '#fda4af');
        const seq = ['R', 'B', 'R', 'B', 'R', 'B', 'R'];
        const count = isNext ? 7 : 6;
        const sp = Math.min(64, (w - 80) / count);
        const sx = w / 2 - ((count - 1) * sp) / 2;
        const cy = h * 0.56;
        for (let i = 0; i < count; i++) {
          const isRed = seq[i] === 'R';
          const isHighlight = isNext && i === count - 1;
          const rad = (isHighlight ? 22 + Math.sin(time * 6) * 2 : 18) * easeOutBack(clamp01(rawT * 1.6 - i * 0.08));
          const cx = sx + i * sp;
          const grad = ctx.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, rad);
          if (isRed) {
            grad.addColorStop(0, '#fb7185');
            grad.addColorStop(1, ROSE_DARK);
          } else {
            grad.addColorStop(0, '#60a5fa');
            grad.addColorStop(1, '#1d4ed8');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(2, rad), 0, Math.PI * 2);
          ctx.fill();
          if (isHighlight) {
            ctx.strokeStyle = AMBER;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          ctx.fillStyle = SLATE;
          ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(isRed ? 'Merah' : 'Biru', cx, cy + 34);
        }
        break;
      }

      // 2) Place-value bags for 275 / 125 kelereng (mat-sd3-bilangan-1000)
      if (ctxText.includes('275') || (ctxText.includes('125') && ctxText.includes('kelereng'))) {
        const num = valStr.includes('125') ? 125 : 275;
        const ratusan = Math.floor(num / 100);
        const puluhan = Math.floor((num % 100) / 10);
        const satuan = num % 10;
        drawBadge(ctx, `${num} = ${ratusan * 100} + ${puluhan * 10} + ${satuan}`, w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');

        // Ratusan bags
        const col1X = w * 0.2;
        ctx.fillStyle = SLATE;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Ratusan (${ratusan}×100)`, col1X, 66);
        for (let i = 0; i < ratusan; i++) {
          const bx = col1X + (i - (ratusan - 1) / 2) * 58;
          ctx.fillStyle = ROSE;
          roundRect(ctx, bx - 24, 96, 48, 56, 12);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('100', bx, 128);
        }

        // Puluhan bags
        const col2X = w * 0.53;
        ctx.fillStyle = SLATE;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Puluhan (${puluhan}×10)`, col2X, 66);
        for (let i = 0; i < puluhan; i++) {
          const r = Math.floor(i / 4);
          const c = i % 4;
          const bx = col2X - 54 + c * 36;
          const by = 92 + r * 44;
          ctx.fillStyle = BLUE;
          roundRect(ctx, bx - 14, by, 28, 34, 8);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('10', bx, by + 21);
        }

        // Satuan marbles
        const col3X = w * 0.84;
        ctx.fillStyle = SLATE;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Satuan (${satuan})`, col3X, 66);
        for (let i = 0; i < satuan; i++) {
          const r = Math.floor(i / 3);
          const c = i % 3;
          ctx.fillStyle = AMBER;
          ctx.beginPath();
          ctx.arc(col3X - 24 + c * 24, 108 + r * 28, 9.5, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(ctx, `Total: ${num} kelereng`, w * 0.5, h - 24, '#ffffff', ROSE_DARK, '#fda4af');
        break;
      }

      // 3) Stadium remaining empty seats (mat-sd4-bilangan-10000: 4.250)
      if (ctxText.includes('kursi kosong') || valStr === '4.250') {
        drawBadge(ctx, 'Sisa Kursi Stadion: 50.000 − 45.750 = 4.250', w * 0.5, 30, '#eff6ff', BLUE, '#93c5fd');
        const bx = w * 0.12;
        const bw = w * 0.76;
        const by = h * 0.48;
        const filledW = bw * (45750 / 50000);
        ctx.fillStyle = BLUE;
        roundRect(ctx, bx, by, filledW, 44, 10);
        ctx.fill();
        ctx.fillStyle = AMBER;
        roundRect(ctx, bx + filledW + 4, by, bw - filledW - 4, 44, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Penonton Terisi: 45.750', bx + filledW / 2, by + 26);
        ctx.fillStyle = '#92400e';
        ctx.fillText('Kosong: 4.250', bx + filledW + (bw - filledW) / 2, by + 64);
        break;
      }

      // 4) Commutative queue swap: Rani & Budi (mat-sd4-operasi-sifat)
      if (ctxText.includes('antrean') && (valStr.includes('Rani') || valStr.includes('Budi'))) {
        const budiFirst = valStr.startsWith('Budi');
        drawBadge(ctx, budiFirst ? 'Budi + Rani = 2 anak (Urutan Ditukar!)' : 'Rani + Budi = 2 anak', w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');
        const xLeft = w * 0.36;
        const xRight = w * 0.64;
        const raniX = budiFirst ? lerp(xLeft, xRight, smoothT) : xLeft;
        const budiX = budiFirst ? lerp(xRight, xLeft, smoothT) : xRight;
        const cy = h * 0.56;
        const drawKid = (kx, name, color) => {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(kx, cy - 26, 18, 0, Math.PI * 2);
          ctx.fill();
          roundRect(ctx, kx - 20, cy - 4, 40, 46, 12);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(name, kx, cy + 24);
        };
        drawKid(raniX, 'Rani', ROSE);
        drawKid(budiX, 'Budi', BLUE);
        drawBadge(ctx, 'Sifat Komutatif: Hasil Tetap 2 Anak', w * 0.5, h - 22, '#ecfdf5', '#065f46', '#6ee7b7');
        break;
      }

      // 5) Blinking garden lamps for KPK 4 & 6 = 12 (mat-sd4-kpk-fpb, mat-sd5-kpk-perbandingan)
      if (ctxText.includes('lampu') && ctxText.includes('berkedip')) {
        const valN = parseIndoNumber(valStr);
        const showRed = valN === 4 || valN === 12 || valStr.includes('12');
        const showBlue = valN === 6 || valN === 12 || valStr.includes('12');
        const showBoth = valN === 12 || valStr.includes('12');
        drawBadge(
          ctx,
          showBoth ? 'KPK 4 dan 6 = 12 detik (Menyala Bersama!)' : `Kelipatan ${valN} detik`,
          w * 0.5, 28, showBoth ? '#ecfdf5' : '#eff6ff', showBoth ? '#065f46' : BLUE, showBoth ? '#6ee7b7' : '#93c5fd'
        );
        const padX = 48;
        const lineW = w - padX * 2;
        const drawLane = (ly, step, color, lbl, active) => {
          ctx.fillStyle = SLATE;
          ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(lbl, padX, ly - 16);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(padX, ly);
          ctx.lineTo(padX + lineW, ly);
          ctx.stroke();
          for (let t = 0; t <= 18; t += 2) {
            const tx = padX + (t / 18) * lineW;
            const isHit = active && t > 0 && t % step === 0;
            if (isHit) {
              const pulse = t === 12 && showBoth ? 13 + Math.sin(time * 7) * 2.5 : 10;
              ctx.fillStyle = t === 12 && showBoth ? AMBER : color;
              ctx.beginPath();
              ctx.arc(tx, ly, pulse, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#ffffff';
              ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(String(t), tx, ly + 3.5);
            } else {
              ctx.fillStyle = MUTED;
              ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(String(t), tx, ly + 16);
            }
          }
        };
        drawLane(h * 0.44, 4, ROSE, 'Lampu Merah (tiap 4 detik)', showRed);
        drawLane(h * 0.72, 6, BLUE, 'Lampu Biru/Hijau (tiap 6 detik)', showBlue);
        if (showBoth) {
          const x12 = padX + (12 / 18) * lineW;
          ctx.strokeStyle = AMBER;
          ctx.lineWidth = 2.4;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(x12, h * 0.36);
          ctx.lineTo(x12, h * 0.8);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        break;
      }

      // 6) Odd-row pattern 1, 3, 5, 7 (mat-sd4-pecahan-desimal)
      if (valStr === '1, 3, 5, 7') {
        drawBadge(ctx, 'Pola Barisan: 1, 3, 5, 7 (+2 tiap baris)', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
        const rows = [1, 3, 5, 7];
        rows.forEach((cnt, r) => {
          const ry = 78 + r * 54;
          const sx = w * 0.5 - ((cnt - 1) * 34) / 2;
          for (let c = 0; c < cnt; c++) {
            const cx = sx + c * 34;
            ctx.fillStyle = r % 2 === 0 ? ROSE : AMBER;
            ctx.beginPath();
            ctx.arc(cx, ry, 12, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = SLATE;
          ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(`= ${cnt}`, w * 0.5 + 130, ry + 4);
        });
        break;
      }

      // 7) Probability marble bag: 3 merah + 2 biru (mat-sd6-statistika)
      if (ctxText.includes('peluang') && ctxText.includes('kelereng')) {
        const highlightRed = valStr === '3' || valStr === '3/5';
        drawBadge(
          ctx,
          valStr === '3/5' ? 'Peluang Kelereng Merah = 3 / 5' : 'Kantong: 3 Merah + 2 Biru = 5 Kelereng',
          w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af'
        );
        // Translucent pouch
        const cx = w * 0.5;
        const cy = h * 0.58;
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.5;
        roundRect(ctx, cx - 120, cy - 64, 240, 128, 36);
        ctx.fill();
        ctx.stroke();

        const marbles = [
          { x: cx - 72, y: cy - 10, red: true },
          { x: cx - 24, y: cy + 12, red: true },
          { x: cx + 22, y: cy - 14, red: true },
          { x: cx + 68, y: cy + 10, red: false },
          { x: cx + 20, y: cy + 28, red: false }
        ];
        marbles.forEach((m, i) => {
          const bob = Math.sin(time * 3 + i) * 3;
          ctx.save();
          ctx.globalAlpha = highlightRed && !m.red ? 0.35 : 1;
          ctx.fillStyle = m.red ? ROSE : BLUE;
          ctx.beginPath();
          ctx.arc(m.x, m.y + bob, 19, 0, Math.PI * 2);
          ctx.fill();
          if (highlightRed && m.red) {
            ctx.strokeStyle = AMBER;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(m.red ? 'M' : 'B', m.x, m.y + bob + 3.5);
          ctx.restore();
        });
        break;
      }

      // 8) Triangular number pattern (mat-smp8-pola-bilangan: 1, 3, 6, 10)
      if (ctxText.includes('membentuk segitiga')) {
        const n = params.n;
        const rows = n <= 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4;
        drawBadge(ctx, `Pola Bilangan Segitiga: ${n} Kelereng`, w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
        let idx = 0;
        const sp = 42;
        const startY = h * 0.56 - ((rows - 1) * sp * 0.86) / 2;
        for (let r = 0; r < rows; r++) {
          const rowCount = r + 1;
          const sx = w * 0.5 - ((rowCount - 1) * sp) / 2;
          for (let c = 0; c < rowCount && idx < n; c++) {
            idx++;
            const cx = sx + c * sp;
            const cy = startY + r * sp * 0.86;
            const pop = easeOutBack(clamp01(rawT * 1.6 - idx * 0.05));
            ctx.fillStyle = r === rows - 1 ? ROSE : BLUE;
            ctx.beginPath();
            ctx.arc(cx, cy, 15 * pop, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(String(idx), cx, cy + 4);
          }
        }
        break;
      }

      // 9) Bacteria exponential division (mat-smp9-pangkat-akar: 2, 4, 8)
      if (ctxText.includes('bakteri')) {
        const n = params.n;
        const exp = Math.round(Math.log2(Math.max(1, n)));
        drawBadge(ctx, `Pembelahan Bakteri: 2^${exp} = ${n}`, w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
        const cols = Math.min(4, n);
        const rows = Math.ceil(n / cols);
        const spX = 88;
        const spY = 74;
        const sx = w / 2 - ((cols - 1) * spX) / 2;
        const sy = h * 0.55 - ((rows - 1) * spY) / 2;
        for (let i = 0; i < n; i++) {
          const cx = sx + (i % cols) * spX + Math.sin(time * 2.5 + i) * 3;
          const cy = sy + Math.floor(i / cols) * spY + Math.cos(time * 2.2 + i) * 3;
          const pop = easeOutBack(clamp01(rawT * 1.5 - i * 0.06));
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(pop, pop);
          ctx.fillStyle = '#4ade80';
          ctx.strokeStyle = '#15803d';
          ctx.lineWidth = 2.4;
          roundRect(ctx, -24, -14, 48, 28, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#166534';
          ctx.beginPath();
          ctx.arc(-8, 0, 5, 0, Math.PI * 2);
          ctx.arc(8, 0, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        break;
      }

      // 10) Default dots — allow exact count up to 40 (e.g., 25 or 36) without silently clamping to 20
      const parsedExact = parseIndoNumber(valStr);
      const n = Number.isFinite(parsedExact) && parsedExact > 20 && parsedExact <= 40 ? Math.round(parsedExact) : params.n;
      const cols = n > 20 ? Math.min(10, Math.ceil(Math.sqrt(n * 1.6))) : Math.min(10, Math.max(5, n));
      const rows = Math.ceil(n / cols);
      const radBase = n > 24 ? 11.5 : 15.5;
      const spacingX = Math.min(n > 24 ? 34 : 44, (w - 80) / Math.max(1, cols));
      const spacingY = Math.min(n > 24 ? 38 : 48, (h - 90) / Math.max(1, rows));
      const startX = w / 2 - ((Math.min(n, cols) - 1) * spacingX) / 2;
      const startY = h / 2 - ((rows - 1) * spacingY) / 2 + 12;

      if (n > 20) {
        drawBadge(ctx, `Total: ${n}`, w * 0.5, 26, '#eff6ff', BLUE, '#93c5fd');
      }

      for (let i = 0; i < n; i++) {
        const itemT = easeOutBack(clamp01(rawT * 1.8 - i * (n > 20 ? 0.02 : 0.055)));
        if (itemT <= 0.01) continue;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bob = Math.sin(time * 3.5 + i * 0.7) * 2.2;
        const cx = startX + col * spacingX;
        const cy = startY + row * spacingY + bob;
        const rad = radBase * itemT;

        ctx.fillStyle = 'rgba(44, 30, 34, 0.12)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + rad, rad * 0.85, 3.5, 0, 0, Math.PI * 2);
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
        ctx.font = `800 ${n > 24 ? 9.5 : 11}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), cx, cy + 0.5);
      }
      ctx.textBaseline = 'alphabetic';
      break;
    }

    // =======================================================================
    // COINS / RUPIAH / COUNTERS
    // =======================================================================
    case 'coins': {
      // 1) Large number 3-digit grouping (mat-sd4-bilangan-10000: "50.000")
      if (ctxText.includes('tiga-tiga') && valStr === '50.000') {
        drawBadge(ctx, 'Mengelompokkan 3 Angka dari Kanan', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
        const digits = ['5', '0', '.', '0', '0', '0'];
        const sx = w * 0.5 - 145;
        const cy = h * 0.54;
        digits.forEach((d, i) => {
          const x = sx + i * 52;
          if (d === '.') {
            ctx.fillStyle = ROSE;
            ctx.font = '900 36px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('.', x + 16, cy + 12);
          } else {
            const isThousands = i < 2;
            ctx.fillStyle = isThousands ? '#dbeafe' : '#fef3c7';
            ctx.strokeStyle = isThousands ? BLUE : AMBER;
            ctx.lineWidth = 2.4;
            roundRect(ctx, x, cy - 30, 44, 60, 10);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = SLATE;
            ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(d, x + 22, cy + 9);
          }
        });
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = BLUE;
        ctx.fillText('Ribuan (50)', sx + 48, cy + 54);
        ctx.fillStyle = '#b45309';
        ctx.fillText('3 Angka Satuan (000)', sx + 228, cy + 54);
        break;
      }

      // 2) Commutative addition 9 + 4 = 4 + 9 (mat-sd4-operasi-sifat)
      if (valStr.includes('9 + 4')) {
        drawBadge(ctx, 'Sifat Komutatif: 9 + 4 = 4 + 9 = 13', w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');
        const drawRow = (ry, leftN, rightN, leftC, rightC, label) => {
          const total = leftN + rightN;
          const sp = 28;
          const sx = w * 0.5 - ((total - 1) * sp) / 2;
          for (let i = 0; i < total; i++) {
            ctx.fillStyle = i < leftN ? leftC : rightC;
            ctx.beginPath();
            ctx.arc(sx + i * sp, ry, 10.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = SLATE;
          ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, w * 0.5, ry + 26);
        };
        drawRow(h * 0.42, 9, 4, ROSE, BLUE, '9 + 4 = 13');
        drawRow(h * 0.72, 4, 9, BLUE, ROSE, '4 + 9 = 13 (Tetap Sama!)');
        break;
      }

      // 3) 9 pencils in ratio lesson (mat-sd6-rasio-skala)
      if (ctxText.includes('9 pensil') && valStr === '9') {
        drawBadge(ctx, '9 Pensil × Rp2.000 = Rp18.000', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
        const sp = Math.min(46, (w - 80) / 9);
        const sx = w * 0.5 - 4 * sp;
        for (let i = 0; i < 9; i++) {
          const px = sx + i * sp;
          const py = h * 0.56 + Math.sin(time * 3 + i * 0.5) * 3;
          ctx.fillStyle = AMBER;
          roundRect(ctx, px - 6, py - 42, 12, 72, 3);
          ctx.fill();
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.moveTo(px - 6, py - 42);
          ctx.lineTo(px, py - 56);
          ctx.lineTo(px + 6, py - 42);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = ROSE;
          roundRect(ctx, px - 6, py + 28, 12, 10, 2);
          ctx.fill();
        }
        break;
      }

      // 4) Indonesian Rupiah bills/coins (Rp3.000, Rp5.000, Rp10.000, Rp6.000, Rp18.000, Rp80.000, Rp60.000)
      const isRp = /rp/i.test(valStr) || /rp/i.test(cap) || parseIndoNumber(valStr) >= 1000;
      if (isRp) {
        const nums = extractIndoNumbers(valStr);
        let amount = nums.reduce((a, b) => a + b, 0);
        // Handle mat-smp7-aritmetika-sosial where val="8" for Rp80.000 and "6" for Rp60.000
        if (amount < 100 && cap.includes('80.000')) amount = 80000;
        else if (amount < 100 && cap.includes('60.000')) amount = 60000;

        // Break into clean Rupiah notes
        const notes = [];
        let rem = amount;
        const denoms = [
          { v: 10000, label: 'Rp10.000', bg: '#f3e8ff', accent: '#7e22ce' },
          { v: 5000, label: 'Rp5.000', bg: '#fef3c7', accent: '#b45309' },
          { v: 2000, label: 'Rp2.000', bg: '#e0f2fe', accent: '#0369a1' },
          { v: 1000, label: 'Rp1.000', bg: '#dcfce7', accent: '#15803d' },
          { v: 500, label: 'Rp500', bg: '#fef9c3', accent: '#a16207' }
        ];
        for (const d of denoms) {
          while (rem >= d.v && notes.length < 8) {
            notes.push(d);
            rem -= d.v;
          }
        }
        if (notes.length === 0) notes.push({ v: amount, label: `Rp${fmtIndo(amount)}`, bg: '#fef3c7', accent: '#b45309' });

        drawBadge(ctx, `Nilai Uang: Rp${fmtIndo(amount)}`, w * 0.5, 30, '#fef3c7', '#92400e', '#fcd34d');
        const cols = Math.min(4, notes.length);
        const rows = Math.ceil(notes.length / cols);
        const nw = 104;
        const nh = 50;
        const gapX = 14;
        const gapY = 14;
        const totalW = cols * nw + (cols - 1) * gapX;
        const totalH = rows * nh + (rows - 1) * gapY;
        const sx = (w - totalW) / 2;
        const sy = h * 0.54 - totalH / 2;
        notes.forEach((nt, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          const pop = easeOutBack(clamp01(rawT * 1.6 - i * 0.08));
          const x = sx + c * (nw + gapX);
          const y = sy + r * (nh + gapY) - Math.abs(Math.sin(time * 2.5 + i)) * 2.5;
          ctx.save();
          ctx.translate(x + nw / 2, y + nh / 2);
          ctx.scale(pop, pop);
          drawRupiahNote(ctx, -nw / 2, -nh / 2, nw, nh, nt.label, nt.bg, nt.accent);
          ctx.restore();
        });
        break;
      }

      // Default generic gold coins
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

    // =======================================================================
    // CLOCK
    // =======================================================================
    case 'clock': {
      const cx = w / 2;
      const cy = h / 2 + 2;
      const r = Math.min(w, h) * 0.32;

      ctx.save();
      ctx.translate(cx, cy);

      ctx.fillStyle = 'rgba(44, 30, 34, 0.09)';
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

      // Minute ticks
      for (let m = 0; m < 60; m++) {
        const rad = ((m * 6 - 90) * Math.PI) / 180;
        const isHour = m % 5 === 0;
        ctx.strokeStyle = isHour ? SLATE : '#cbd5e1';
        ctx.lineWidth = isHour ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo((r - (isHour ? 10 : 6)) * Math.cos(rad), (r - (isHour ? 10 : 6)) * Math.sin(rad));
        ctx.lineTo((r - 3) * Math.cos(rad), (r - 3) * Math.sin(rad));
        ctx.stroke();
      }

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) {
        const rad = ((i * 30 - 90) * Math.PI) / 180;
        ctx.fillText(String(i), (r - 20) * Math.cos(rad), (r - 20) * Math.sin(rad));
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
      ctx.lineTo(r * 0.5 * Math.cos(hRad), r * 0.5 * Math.sin(hRad));
      ctx.stroke();

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.72 * Math.cos(mRad), r * 0.72 * Math.sin(mRad));
      ctx.stroke();

      ctx.fillStyle = ROSE_DARK;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.textBaseline = 'alphabetic';

      const dispH = Math.round(params.hour) === 0 ? 12 : Math.round(params.hour);
      const dispM = Math.round(params.minute);
      const timeStr = `${String(dispH).padStart(2, '0')}:${String(dispM).padStart(2, '0')}`;
      const suffix = cap.includes('pagi') ? ' Pagi ☀️' : cap.includes('siang') ? ' Siang ☀️' : '';
      drawBadge(ctx, `Pukul ${timeStr}${suffix}`, cx, h - 22, '#ffffff', ROSE_DARK, '#fda4af');
      break;
    }

    // =======================================================================
    // SHAPES (2D + 3D + CONTEXTUAL MODELS)
    // =======================================================================
    case 'shapes': {
      const name = (params.name || '').toLowerCase();
      const cx = w / 2;
      const cy = h / 2 + 8;
      const scale = 0.86 + 0.14 * easeOutBack(rawT);
      const floatY = Math.sin(time * 2.8) * 3.5;

      // 1) Summary measurement card (mat-sd3-pecahan-ukur frame 5)
      if (valStr.includes('2 m, 50 cm')) {
        drawBadge(ctx, 'Ringkasan Hasil Pengukuran Meja', cx, 30, '#eff6ff', BLUE, '#93c5fd');
        const cards = [
          { k: 'Panjang', v: '2 m', c: BLUE },
          { k: 'Setengah Lebar', v: '50 cm', c: GREEN },
          { k: 'Cat (1/4 kg)', v: '250 gram', c: AMBER },
          { k: 'Waktu', v: '90 menit', c: ROSE }
        ];
        const cw = Math.min(126, (w - 64) / 4 - 8);
        const sx = (w - (cw * 4 + 30)) / 2;
        cards.forEach((cd, i) => {
          const x = sx + i * (cw + 10);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = cd.c;
          ctx.lineWidth = 2.2;
          roundRect(ctx, x, h * 0.42, cw, 86, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = MUTED;
          ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(cd.k, x + cw / 2, h * 0.42 + 30);
          ctx.fillStyle = cd.c;
          ctx.font = '900 15px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(cd.v, x + cw / 2, h * 0.42 + 60);
        });
        break;
      }

      // 2) Aquarium filling with water (mat-sd5-volume)
      if (ctxText.includes('akuarium')) {
        const fillLvl = valStr === '60' || valStr === '60000' ? easeOutCubic(clamp01(rawT)) : valStr === '40' ? 0.45 : 0.2;
        drawBadge(
          ctx,
          valStr === '60' ? 'Volume Akuarium = 60.000 cm³ = 60 Liter' : 'Akuarium Balok: 50 cm × 30 cm × 40 cm',
          cx, 28, '#eff6ff', BLUE, '#93c5fd'
        );
        const bw = 180;
        const bh = 112;
        const bx = cx - bw / 2 - 14;
        const by = cy - bh / 2 + 12;
        const dx = 42;
        const dy = 24;
        // Back glass frame
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bx + dx, by - dy, bw, bh);
        // Water inside
        const wh = bh * fillLvl;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.fillRect(bx, by + bh - wh, bw, wh);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.45)';
        ctx.beginPath();
        ctx.moveTo(bx + bw, by + bh - wh);
        ctx.lineTo(bx + bw + dx, by + bh - wh - dy);
        ctx.lineTo(bx + bw + dx, by + bh - dy);
        ctx.lineTo(bx + bw, by + bh);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
        ctx.beginPath();
        ctx.moveTo(bx, by + bh - wh);
        ctx.lineTo(bx + dx, by + bh - wh - dy);
        ctx.lineTo(bx + bw + dx, by + bh - wh - dy);
        ctx.lineTo(bx + bw, by + bh - wh);
        ctx.closePath();
        ctx.fill();
        // Front glass edges
        ctx.strokeStyle = '#0369a1';
        ctx.lineWidth = 2.6;
        ctx.strokeRect(bx, by, bw, bh);
        ctx.beginPath();
        ctx.moveTo(bx, by); ctx.lineTo(bx + dx, by - dy);
        ctx.moveTo(bx + bw, by); ctx.lineTo(bx + bw + dx, by - dy);
        ctx.moveTo(bx + bw, by + bh); ctx.lineTo(bx + bw + dx, by + bh - dy);
        ctx.moveTo(bx + dx, by - dy); ctx.lineTo(bx + bw + dx, by - dy); ctx.lineTo(bx + bw + dx, by + bh - dy);
        ctx.stroke();

        ctx.fillStyle = SLATE;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('p = 50 cm', bx + bw / 2, by + bh + 22);
        ctx.fillText('l = 30 cm', bx + bw + dx / 2 + 22, by + bh - dy / 2 + 12);
        ctx.textAlign = 'right';
        ctx.fillText('t = 40 cm', bx - 10, by + bh / 2);
        break;
      }

      // 3) Rotating bicycle wheel (mat-sd6-lingkaran-ruang)
      if (ctxText.includes('roda sepeda')) {
        const rolling = valStr === '220' || valStr === '22';
        const wx = rolling ? lerp(w * 0.28, w * 0.72, smoothT) : w * 0.5;
        const wy = h * 0.54;
        const wr = 56;
        const rot = rolling ? smoothT * Math.PI * 2 : time * 0.6;
        drawBadge(
          ctx,
          valStr === '35' ? 'Roda Berjari-jari r = 35 cm' : valStr === '22' ? '10 Putaran = 2.200 cm = 22 m' : '1 Putaran Penuh = Keliling = 220 cm',
          cx, 28, '#ecfdf5', '#065f46', '#6ee7b7'
        );
        // Road line
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(36, wy + wr + 4);
        ctx.lineTo(w - 36, wy + wr + 4);
        ctx.stroke();
        if (rolling) {
          ctx.strokeStyle = ROSE;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(w * 0.28, wy + wr + 4);
          ctx.lineTo(wx, wy + wr + 4);
          ctx.stroke();
        }
        // Wheel
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(rot);
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.6;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * (wr - 4), Math.sin(a) * (wr - 4));
          ctx.stroke();
        }
        // Highlighted radius r = 35 cm
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(wr - 4, 0);
        ctx.stroke();
        ctx.fillStyle = ROSE_DARK;
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('r = 35 cm', wx, wy - wr - 12);
        break;
      }

      // 4) Triangle park (mat-sd5-luas-bangun)
      if (ctxText.includes('taman segitiga')) {
        drawBadge(ctx, valStr === '30' ? 'Luas Taman = ½ × 10 × 6 = 30 m²' : 'Taman Segitiga (Alas 10 m, Tinggi 6 m)', cx, 28, '#ecfdf5', '#065f46', '#6ee7b7');
        const bx = cx;
        const by = h * 0.76;
        ctx.fillStyle = 'rgba(34, 197, 94, 0.28)';
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx, by - 132);
        ctx.lineTo(bx + 115, by);
        ctx.lineTo(bx - 115, by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Dashed height line
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(bx, by - 132);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = SLATE;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Alas = 10 m', bx, by + 22);
        ctx.fillStyle = ROSE_DARK;
        ctx.textAlign = 'left';
        ctx.fillText('Tinggi = 6 m', bx + 8, by - 64);
        break;
      }

      // 5) Parallelogram garden + symmetry (mat-sd4-bangun-datar)
      if (ctxText.includes('jajar genjang')) {
        const isRotate = valStr.includes('putar');
        const isFold = valStr.includes('lipat');
        const rotAng = isRotate ? smoothT * Math.PI : 0;
        drawBadge(
          ctx,
          isRotate ? 'Simetri Putar = 2 (Diputar 180° Bentuk Sama!)' : isFold ? 'Simetri Lipat = 0 (Lipatan Tidak Berimpit)' : 'Kebun Jajar Genjang (Alas 25 m, Tinggi 12 m)',
          cx, 28, '#fef3c7', '#92400e', '#fcd34d'
        );
        ctx.save();
        ctx.translate(cx, cy + 8);
        ctx.rotate(rotAng);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-90, 52);
        ctx.lineTo(66, 52);
        ctx.lineTo(96, -52);
        ctx.lineTo(-60, -52);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (isFold) {
          ctx.strokeStyle = ROSE;
          ctx.lineWidth = 2.4;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(0, -68);
          ctx.lineTo(0, 68);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
        break;
      }

      // 6) 3D Kubus
      if (name.includes('kubus') || name.includes('kotak 3') || name.includes('27 cm')) {
        drawBadge(ctx, name.includes('27') || name.includes('3 x 3') ? 'Kubus 3 × 3 × 3 = 27 cm³' : 'Bangun Ruang: Kubus (6 Sisi Sama)', cx, 28, '#eff6ff', BLUE, '#93c5fd');
        ctx.save();
        ctx.translate(0, floatY);
        drawIsoBox(ctx, cx - 18, cy + 16, 108, 108, 52, '#93c5fd', BLUE, '#1d4ed8', '#1e3a8a');
        ctx.restore();
        break;
      }

      // 7) 3D Balok
      if (name.includes('balok')) {
        drawBadge(ctx, 'Bangun Ruang: Balok (p × l × t)', cx, 28, '#eff6ff', BLUE, '#93c5fd');
        ctx.save();
        ctx.translate(0, floatY);
        drawIsoBox(ctx, cx - 20, cy + 16, 156, 86, 54, '#93c5fd', BLUE, '#1d4ed8', '#1e3a8a');
        ctx.restore();
        break;
      }

      // 8) 3D Bola (sphere)
      if (name.includes('bola') || (ctxText.includes('bola') && name.includes('lingkaran'))) {
        drawBadge(ctx, 'Bangun Ruang: Bola (Sisi Lengkung)', cx, 28, '#fce8ed', ROSE_DARK, '#fda4af');
        const bx = cx + Math.sin(time * 2) * 18;
        const by = cy + 6;
        const r = 64;
        const g = ctx.createRadialGradient(bx - 22, by - 22, 8, bx, by, r);
        g.addColorStop(0, '#fda4af');
        g.addColorStop(0.55, ROSE);
        g.addColorStop(1, '#881337');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.ellipse(bx, by, r, r * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        break;
      }

      // 9) 3D Kerucut (cone)
      if (name.includes('kerucut')) {
        drawBadge(ctx, 'Bangun Ruang: Kerucut', cx, 28, '#fef3c7', '#92400e', '#fcd34d');
        const by = cy + 56;
        const apexY = cy - 68;
        const rx = 64;
        const ry = 20;
        const grad = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy);
        grad.addColorStop(0, '#fbbf24');
        grad.addColorStop(0.5, AMBER);
        grad.addColorStop(1, '#b45309');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, apexY);
        ctx.lineTo(cx + rx, by);
        ctx.ellipse(cx, by, rx, ry, 0, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.ellipse(cx, by, rx, ry, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        break;
      }

      // 10) Standard 2D Shapes (Lingkaran, Persegi Panjang, Persegi, Jajar Genjang, Trapesium, Segitiga)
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
        // Center O & radius line
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(66, 0);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        const rTxt = cap.includes('14 cm') ? 'r = 14 cm' : cap.includes('7 cm') ? 'r = 7 cm' : 'r';
        ctx.fillText(rTxt, 33, -8);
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

    // =======================================================================
    // BARS (UN-CLAMPED + CONTEXTUAL TIMBANGAN / BASE-10 / LABELS)
    // =======================================================================
    case 'bars': {
      // 1) Timbangan Persamaan PLSV (mat-smp7-plsv)
      if (ctxText.includes('timbangan persamaan')) {
        const isStep1 = valStr === '3,5,20';
        const isStep2 = valStr === '3,15';
        const leftText = isStep1 ? '3x + 5' : isStep2 ? '3x' : 'x';
        const rightText = isStep1 ? '20' : isStep2 ? '15' : '5';
        drawBadge(ctx, `Timbangan Seimbang: ${leftText} = ${rightText}`, w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');

        const cx = w * 0.5;
        const pivotY = h * 0.52;
        const wobble = Math.sin(time * 2.5) * 0.025 * (1 - clamp01(rawT));
        // Base fulcrum
        ctx.fillStyle = SLATE;
        ctx.beginPath();
        ctx.moveTo(cx, pivotY);
        ctx.lineTo(cx - 28, h * 0.84);
        ctx.lineTo(cx + 28, h * 0.84);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.translate(cx, pivotY);
        ctx.rotate(wobble);
        // Beam
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-135, 0);
        ctx.lineTo(135, 0);
        ctx.stroke();

        // Left pan + weights
        const drawPan = (px, txt, color) => {
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px, 0); ctx.lineTo(px - 34, 46);
          ctx.moveTo(px, 0); ctx.lineTo(px + 34, 46);
          ctx.stroke();
          ctx.fillStyle = color;
          roundRect(ctx, px - 52, 16, 104, 34, 9);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 15px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(txt, px, 38);
          ctx.fillStyle = SLATE;
          roundRect(ctx, px - 58, 50, 116, 9, 4);
          ctx.fill();
        };
        drawPan(-135, leftText, ROSE);
        drawPan(135, rightText, BLUE);
        ctx.restore();
        break;
      }

      // 2) Place-value Base-10 blocks for 47 and 100 (mat-sd2-bilangan-100)
      if (ctxText.includes('puluhan') && (valStr === '47' || valStr === '100')) {
        const num = Number(valStr);
        const tens = Math.floor(num / 10);
        const ones = num % 10;
        drawBadge(ctx, num === 100 ? '10 Puluhan = 100' : '47 = 4 Puluhan + 7 Satuan', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
        const rodW = 18;
        const rodH = 128;
        const gap = 10;
        const sx = w * 0.5 - ((tens * (rodW + gap) + (ones > 0 ? 70 : 0)) / 2);
        const by = h * 0.78;
        for (let i = 0; i < tens; i++) {
          const rx = sx + i * (rodW + gap);
          ctx.fillStyle = BLUE;
          roundRect(ctx, rx, by - rodH, rodW, rodH, 4);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1;
          for (let k = 1; k < 10; k++) {
            ctx.beginPath();
            ctx.moveTo(rx, by - (rodH * k) / 10);
            ctx.lineTo(rx + rodW, by - (rodH * k) / 10);
            ctx.stroke();
          }
        }
        if (ones > 0) {
          const ox = sx + tens * (rodW + gap) + 26;
          for (let j = 0; j < ones; j++) {
            ctx.fillStyle = ROSE;
            roundRect(ctx, ox + (j % 2) * 20, by - 18 - Math.floor(j / 2) * 20, 16, 16, 3);
            ctx.fill();
          }
        }
        break;
      }

      // 3) Cumulative book sales chart (mat-sd5-data-diagram)
      let data = params.nums;
      let labels = [];
      let unit = '';
      let chartTitle = '';

      if (ctxText.includes('penjualan buku')) {
        data = [10, 15, 5];
        labels = ['Senin', 'Selasa', 'Rabu'];
        unit = ' buku';
        chartTitle = valStr === '30' ? 'Total 3 Hari = 10 + 15 + 5 = 30 Buku' : 'Diagram Batang Penjualan Buku';
      } else if (ctxText.includes('ani 3 apel')) {
        labels = ['Ani', 'Budi'];
        unit = ' apel';
        chartTitle = 'Diagram Gambar Apel';
      } else if (ctxText.includes('suku sejenis')) {
        labels = data.length === 2 ? ['5x', '3x'] : [`${Math.round(data[0])}x`];
        chartTitle = 'Menggabungkan Suku Sejenis';
      } else if (ctxText.includes('diskon')) {
        labels = data.length === 2 ? ['Harga Awal', 'Diskon 25%'] : ['Harga Bayar'];
        unit = ' rb';
        chartTitle = 'Perhitungan Diskon 25%';
      } else if (ctxText.includes('nilai ulangan')) {
        data = [6, 7, 8, 8, 9];
        labels = ['Data 1', 'Data 2', 'Modus/Med', 'Modus', 'Data 5'];
        chartTitle = 'Data Nilai: 6, 7, 8, 8, 9';
      } else if (ctxText.includes('pekerja')) {
        labels = ['Pekerja', 'Hari'];
        chartTitle = 'Perbandingan Berbalik Nilai (Hasil Kali = 72)';
      } else if (ctxText.includes('keliling bertambah')) {
        labels = ['¼ Lingk.', '½ Lingk.', 'Penuh'];
        unit = ' cm';
        chartTitle = 'Keliling Lingkaran (r = 14 cm)';
      } else if (ctxText.includes('120 lemparan')) {
        labels = ['Mata Genap', 'Total Lempar'];
        chartTitle = 'Frekuensi Harapan (P = 1/2)';
      } else if (ctxText.includes('bakteri')) {
        labels = ['2¹', '2²', '2³', '2⁴'];
        chartTitle = 'Pertumbuhan Eksponensial 2ⁿ';
      } else if (ctxText.includes('275 - 150')) {
        labels = ['Awal', 'Dibeli', 'Sisa'];
        chartTitle = '275 − 150 = 125 Kelereng';
      } else if (valStr.includes('cm')) {
        unit = ' cm';
        chartTitle = `Pengukuran Panjang: ${valStr}`;
      } else if (valStr.includes('kg')) {
        unit = ' kg';
        chartTitle = `Pengukuran Berat: ${valStr}`;
      } else if (/^Rp/i.test(valStr)) {
        chartTitle = `Total Belanja: ${valStr}`;
      } else if (valStr.includes('m') && !valStr.includes('cm')) {
        unit = ' m';
        chartTitle = `Pengukuran: ${valStr}`;
      }

      if (chartTitle) {
        drawBadge(ctx, chartTitle, w * 0.5, 26, '#ffffff', SLATE, '#e2d8da');
      }

      const max = Math.max(...data, 1);
      const count = data.length;
      const barW = Math.min(64, (w - 110) / Math.max(1, count * 1.45));
      const gap = barW * 0.45;
      const totalW = count * barW + (count - 1) * gap;
      const startX = (w - totalW) / 2;
      const baseY = h - 48;
      const maxH = h - 116;
      const palette = [ROSE, BLUE, AMBER, GREEN];

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX - 24, baseY);
      ctx.lineTo(startX + totalW + 24, baseY);
      ctx.stroke();

      data.forEach((n, i) => {
        const grow = easeOutCubic(clamp01(rawT * 1.4 - i * 0.08));
        const bh = Math.max(6, (n / max) * maxH * grow);
        const bx = startX + i * (barW + gap);
        const by = baseY - bh;
        ctx.fillStyle = palette[i % palette.length];
        roundRect(ctx, bx, by, barW, bh, 8);
        ctx.fill();

        ctx.fillStyle = SLATE;
        ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        const dispVal = fmtIndo(Math.round(n * grow));
        ctx.fillText(`${/^Rp/i.test(valStr) ? 'Rp' : ''}${dispVal}${unit}`, bx + barW / 2, by - 8);

        if (labels[i]) {
          ctx.fillStyle = MUTED;
          ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(labels[i], bx + barW / 2, baseY + 18);
        }
      });
      break;
    }

    // =======================================================================
    // VENN DIAGRAM (CONTEXTUAL LABELS)
    // =======================================================================
    case 'venn': {
      const cy = h * 0.54;
      const r = Math.min(w * 0.17, h * 0.31);
      const cxA = w * 0.5 - r * 0.68;
      const cxB = w * 0.5 + r * 0.68;

      const labelA = ctxText.includes('matematika') && ctxText.includes('ipa') ? 'Matematika (A)' : 'A';
      const labelB = ctxText.includes('matematika') && ctxText.includes('ipa') ? 'IPA (B)' : 'B';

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

      ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = BLUE;
      ctx.fillText(labelA, cxA - r * 0.4, cy - r - 10);
      ctx.fillStyle = '#b45309';
      ctx.fillText(labelB, cxB + r * 0.4, cy - r - 10);

      ctx.fillStyle = SLATE;
      ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(String(Math.round(params.a)), cxA - r * 0.35, cy + 5);
      ctx.fillText(String(Math.round(params.b)), cxB + r * 0.35, cy + 5);

      ctx.fillStyle = ROSE_DARK;
      ctx.font = '900 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(String(Math.round(params.ab)), w * 0.5, cy + 5);
      break;
    }

    // =======================================================================
    // COORDINATE PLANE (AUTO-SCALED + TREASURE MAP + PHYSICS AXES)
    // =======================================================================
    case 'coordinate': {
      const pts = params.points || [{ x: 0, y: 0 }];
      const isTreasure = ctxText.includes('harta karun');
      const isGLB = ctxText.includes('glb') || ctxText.includes('kecepatan tetap');
      const isEp = ctxText.includes('energi potensial');
      const firstQuadOnly = isTreasure || isGLB || isEp;

      const maxAbs = Math.max(
        6,
        ...pts.map(p => Math.max(Math.abs(p.x), Math.abs(p.y)) + 1)
      );
      const minX = firstQuadOnly ? 0 : -maxAbs;
      const maxX = firstQuadOnly ? Math.max(6, maxAbs) : maxAbs;
      const minY = firstQuadOnly ? 0 : -maxAbs;
      const maxY = firstQuadOnly ? Math.max(6, maxAbs) : maxAbs;

      const padL = firstQuadOnly ? 64 : 46;
      const padR = 46;
      const padT = 46;
      const padB = 42;
      const spanX = Math.max(1, maxX - minX);
      const spanY = Math.max(1, maxY - minY);
      const px = v => padL + ((v - minX) / spanX) * (w - padL - padR);
      const py = v => (h - padB) - ((v - minY) / spanY) * (h - padT - padB);

      if (isTreasure) {
        drawBadge(ctx, 'Peta Harta Karun: Titik (3, 4)', w * 0.5, 22, '#fef3c7', '#92400e', '#fcd34d');
      } else if (isGLB) {
        drawBadge(ctx, 'Grafik GLB: v = 2 m/s (Garis Lurus)', w * 0.5, 22, '#eff6ff', BLUE, '#93c5fd');
      } else if (isEp) {
        drawBadge(ctx, 'Energi Potensial Bertambah Linier terhadap Tinggi', w * 0.5, 22, '#ecfdf5', '#065f46', '#6ee7b7');
      }

      const tickStep = maxAbs > 7 ? 2 : 1;
      ctx.strokeStyle = '#e2d8da';
      ctx.lineWidth = 1;
      for (let i = Math.ceil(minX); i <= Math.floor(maxX); i += tickStep) {
        ctx.beginPath();
        ctx.moveTo(px(i), py(maxY));
        ctx.lineTo(px(i), py(minY));
        ctx.stroke();
      }
      for (let j = Math.ceil(minY); j <= Math.floor(maxY); j += tickStep) {
        ctx.beginPath();
        ctx.moveTo(px(minX), py(j));
        ctx.lineTo(px(maxX), py(j));
        ctx.stroke();
      }

      // Main X and Y axes
      const axisY = py(0);
      const axisX = px(0);
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px(minX) - 6, axisY);
      ctx.lineTo(px(maxX) + 8, axisY);
      ctx.moveTo(axisX, py(minY) + 6);
      ctx.lineTo(axisX, py(maxY) - 8);
      ctx.stroke();

      // Axis tick numbers
      ctx.fillStyle = MUTED;
      ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      for (let i = Math.ceil(minX); i <= Math.floor(maxX); i += tickStep * 2) {
        if (i !== 0) ctx.fillText(String(i), px(i), axisY + 13);
      }
      ctx.textAlign = 'right';
      for (let j = Math.ceil(minY); j <= Math.floor(maxY); j += tickStep * 2) {
        if (j !== 0) ctx.fillText(String(j), axisX - 6, py(j) + 3);
      }

      ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = BLUE;
      ctx.textAlign = 'left';
      ctx.fillText(isGLB ? 't (s)' : isEp ? 'Tinggi h' : 'X', px(maxX) + 10, axisY + 4);
      ctx.textAlign = 'center';
      ctx.fillText(isGLB ? 's (m)' : isEp ? 'Ep' : 'Y', axisX, py(maxY) - 12);

      // Treasure map path (0,0) -> (3,0) -> (3,4)
      if (isTreasure) {
        const cur = pts[0];
        ctx.strokeStyle = AMBER;
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(px(0), py(0));
        if (cur.x > 0) ctx.lineTo(px(cur.x), py(0));
        if (cur.y > 0) ctx.lineTo(px(cur.x), py(cur.y));
        ctx.stroke();
        ctx.setLineDash([]);
        // Treasure chest icon at (3, 4)
        const tx = px(3);
        const ty = py(4);
        ctx.fillStyle = AMBER;
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2;
        roundRect(ctx, tx - 12, ty - 10, 24, 18, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(tx - 3, ty - 4, 6, 6);
      }

      if (pts.length > 1) {
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        });
        ctx.stroke();
      }

      pts.forEach(p => {
        const tx = px(p.x);
        const ty = py(p.y);
        // Dashed drop projections
        ctx.strokeStyle = 'rgba(217, 56, 90, 0.35)';
        ctx.lineWidth = 1.3;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(tx, ty); ctx.lineTo(tx, axisY);
        ctx.moveTo(tx, ty); ctx.lineTo(axisX, ty);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = 'rgba(217, 56, 90, 0.22)';
        ctx.beginPath();
        ctx.arc(tx, ty, 11 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = ROSE;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tx, ty, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`(${Math.round(p.x)}, ${Math.round(p.y)})`, tx, ty - 13);
      });
      break;
    }

    // =======================================================================
    // TRIANGLE
    // =======================================================================
    case 'triangle': {
      const { a, b, c } = params;
      const isTrig = ctxText.includes('trigonometri');
      const isKerucut = ctxText.includes('kerucut');
      const isPyth = ctxText.includes('pythagoras');

      const scale = Math.min((w * 0.42) / Math.max(a, 1), (h * 0.52) / Math.max(b, 1));
      const x0 = w * 0.42 - (a * scale) / 2;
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

      ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.fillText(`${isKerucut ? 'r' : 'a'} = ${Math.round(a)}`, (x0 + x1) / 2, y0 + 20);
      ctx.textAlign = 'right';
      ctx.fillText(`${isKerucut ? 't' : 'b'} = ${Math.round(b)}`, x0 - 10, (y0 + y1) / 2);
      ctx.textAlign = 'left';
      ctx.fillStyle = ROSE_DARK;
      ctx.fillText(`${isKerucut ? 's' : 'c'} = ${Math.round(c)}`, (x0 + x1) / 2 + 12, (y0 + y1) / 2 - 8);

      // Info formula card on right
      const ra = Math.round(a);
      const rb = Math.round(b);
      const rc = Math.round(c);
      if (isTrig) {
        drawBadge(ctx, `sin = ${rb}/${rc} • cos = ${ra}/${rc} • tan = ${rb}/${ra}`, w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
      } else if (isPyth || isKerucut) {
        drawBadge(ctx, `${ra}² + ${rb}² = ${ra * ra} + ${rb * rb} = ${rc * rc} = ${rc}²`, w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');
      }
      break;
    }

    // =======================================================================
    // PARABOLA (AUTO-SCALED + GLBB PHYSICS SUPPORT)
    // =======================================================================
    case 'parabola': {
      const { a, b, c } = params;
      const isGLBB = ctxText.includes('glbb');
      const vx = a !== 0 ? -b / (2 * a) : 0;
      const vy = a !== 0 ? c - (b * b) / (4 * a) : c;

      const xMin = isGLBB ? -0.4 : Math.min(-3.5, vx - 3.2);
      const xMax = isGLBB ? 3.8 : Math.max(3.5, vx + 3.2);
      let yMin = Math.min(-2, vy - 1.5);
      let yMax = Math.max(4, vy + 6);
      if (isGLBB) { yMin = -0.8; yMax = 8; }

      const padX = 48;
      const padY = 44;
      const cx = x => padX + ((x - xMin) / (xMax - xMin)) * (w - padX * 2);
      const cy = y => (h - padY) - ((y - yMin) / (yMax - yMin)) * (h - padY * 2);

      // Axes
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padX - 10, cy(0));
      ctx.lineTo(w - padX + 10, cy(0));
      ctx.moveTo(cx(0), padY - 12);
      ctx.lineTo(cx(0), h - padY + 10);
      ctx.stroke();

      if (isGLBB) {
        drawBadge(ctx, 'Grafik GLBB: s = ½ a t² (Kurva Parabola)', w * 0.5, 24, '#eff6ff', BLUE, '#93c5fd');
        ctx.fillStyle = BLUE;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('t (s)', w - padX + 14, cy(0) + 4);
        ctx.fillText('s (m)', cx(0) + 20, padY - 10);
      } else {
        // Symmetry line
        ctx.strokeStyle = 'rgba(217, 56, 90, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(cx(vx), padY);
        ctx.lineTo(cx(vx), h - padY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Curve
      ctx.save();
      ctx.beginPath();
      ctx.rect(padX - 10, padY - 10, w - padX * 2 + 20, h - padY * 2 + 20);
      ctx.clip();
      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      let started = false;
      const startX = isGLBB ? 0 : xMin;
      for (let x = startX; x <= xMax + 0.01; x += 0.08) {
        const yVal = isGLBB ? 0.5 * a * x * x : a * x * x + b * x + c;
        const px = cx(x);
        const py = cy(yVal);
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Vertex dot
      if (!isGLBB) {
        ctx.fillStyle = ROSE_DARK;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx(vx), cy(vy), 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Puncak (${Number(vx.toFixed(1))}, ${Number(vy.toFixed(1))})`, cx(vx), cy(vy) + (a >= 0 ? 22 : -14));
      }
      break;
    }

    // =======================================================================
    // ANGLE (WITH TYPE BADGE, COMPLEMENTARY 35+55=90, AND CIRCLE CENTRAL ANGLE)
    // =======================================================================
    case 'angle': {
      // 1) Central angle 90° vs inscribed angle 45° in circle (mat-smp8-lingkaran)
      if (ctxText.includes('sudut pusat') && ctxText.includes('sudut keliling')) {
        drawBadge(ctx, 'Sudut Pusat = 90°  →  Sudut Keliling = ½ × 90° = 45°', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
        const cx = w * 0.5;
        const cy = h * 0.56;
        const r = Math.min(w * 0.22, h * 0.34);
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        const ax = cx + r;
        const ay = cy;
        const bx = cx;
        const by = cy - r;
        const px = cx - r * Math.cos(Math.PI / 4);
        const py = cy + r * Math.sin(Math.PI / 4);
        // Central angle O-A, O-B (90 deg)
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ax, ay); ctx.lineTo(cx, cy); ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.strokeRect(cx, cy - 14, 14, 14);
        // Inscribed angle P-A, P-B (45 deg)
        ctx.strokeStyle = BLUE;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(ax, ay); ctx.lineTo(px, py); ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('90° (Pusat)', cx + 18, cy - 18);
        ctx.fillStyle = BLUE;
        ctx.textAlign = 'right';
        ctx.fillText('45° (Keliling)', px - 10, py + 4);
        break;
      }

      const deg = params.deg;
      const rad = (deg * Math.PI) / 180;
      const vx = w * 0.38;
      const vy = h * 0.74;
      const len = Math.min(w * 0.4, h * 0.54);
      const ex = vx + len * Math.cos(rad);
      const ey = vy - len * Math.sin(rad);
      const arcR = 54;

      const isComplementary = cap.includes('berpenyiku');
      const kind = isComplementary
        ? 'Sudut Berpenyiku: 35° + 55° = 90°'
        : Math.abs(deg - 90) < 0.5
          ? 'Sudut Siku-Siku (90°)'
          : deg < 90
            ? `Sudut Lancip (${Math.round(deg)}° < 90°)`
            : `Sudut Tumpul (${Math.round(deg)}° > 90°)`;
      drawBadge(ctx, kind, w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');

      // Complementary vertical ray for 35° + 55° = 90°
      if (isComplementary) {
        ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.arc(vx, vy, arcR, -Math.PI / 2, -rad);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx, vy - len);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = BLUE;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('35°', vx + 16, vy - arcR - 8);
      }

      ctx.fillStyle = 'rgba(217, 56, 90, 0.16)';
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
      return false;
  }
  return true;
}
