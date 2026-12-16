import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  clamp01, lerp, easeOutCubic, easeOutBack, roundRect, drawBadge, drawArrow, getSceneText
} from './helpers.js';

function drawLabeledBars(ctx, w, h, items, rawT, opts = {}) {
  const { title = '', unit = '', maxOverride = null } = opts;
  const maxVal = maxOverride || Math.max(...items.map(it => it.value), 1);
  const count = items.length;
  const padX = Math.max(44, w * 0.1);
  const availW = w - padX * 2;
  const barW = Math.min(68, availW / Math.max(1, count * 1.55));
  const gap = Math.min(36, (availW - count * barW) / Math.max(1, count - 1 || 1));
  const totalW = count * barW + (count - 1) * gap;
  const startX = (w - totalW) / 2;
  const baseY = h - 54;
  const maxH = h - 128;

  if (title) {
    drawBadge(ctx, title, w * 0.5, 28, '#ffffff', SLATE, '#e2d8da');
  }

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX - 24, baseY);
  ctx.lineTo(startX + totalW + 24, baseY);
  ctx.stroke();

  items.forEach((it, i) => {
    const grow = easeOutCubic(clamp01(rawT * 1.45 - i * 0.1));
    const bh = Math.max(6, (it.value / maxVal) * maxH * grow);
    const bx = startX + i * (barW + gap);
    const by = baseY - bh;
    ctx.fillStyle = it.color || [ROSE, BLUE, AMBER, GREEN][i % 4];
    roundRect(ctx, bx, by, barW, bh, 8);
    ctx.fill();

    ctx.fillStyle = SLATE;
    ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    const valTxt = `${Math.round(it.value * grow)}${it.unit ?? unit}`;
    ctx.fillText(valTxt, bx + barW / 2, by - 8);

    ctx.fillStyle = MUTED;
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(it.label, bx + barW / 2, baseY + 18);
    if (it.sub) {
      ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(it.sub, bx + barW / 2, baseY + 32);
    }
  });
}

function drawLabeledVenn(ctx, w, h, aVal, bVal, abVal, labelA, labelB, labelAB, subNote = '') {
  const cy = h * 0.52;
  const r = Math.min(w * 0.17, h * 0.3);
  const cxA = w * 0.5 - r * 0.65;
  const cxB = w * 0.5 + r * 0.65;

  ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
  ctx.strokeStyle = BLUE;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(cxA, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(5, 150, 105, 0.22)';
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(cxB, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = BLUE;
  ctx.fillText(labelA, cxA - r * 0.35, cy - r - 10);
  ctx.fillStyle = '#065f46';
  ctx.fillText(labelB, cxB + r * 0.35, cy - r - 10);

  ctx.font = '900 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = SLATE;
  ctx.fillText(String(Math.round(aVal)), cxA - r * 0.36, cy + 5);
  ctx.fillText(String(Math.round(bVal)), cxB + r * 0.36, cy + 5);

  ctx.fillStyle = ROSE_DARK;
  ctx.fillText(String(Math.round(abVal)), w * 0.5, cy + 4);
  if (labelAB) {
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(labelAB, w * 0.5, cy + 20);
  }
  if (subNote) {
    drawBadge(ctx, subNote, w * 0.5, h - 22, '#ffffff', SLATE, '#e2d8da');
  }
}

export function drawScienceTopicScene(ctx, w, h, visual, frame, params, rawT, smoothT, time, sceneMeta) {
  const txt = getSceneText(sceneMeta, frame);
  const cap = (frame?.caption || '').toLowerCase();

  // =========================================================================
  // 1. IPA SD 1 — TUBUHKU & PANCAINDRA
  // =========================================================================
  if (txt.includes('pancaindra')) {
    if (cap.includes('5 pancaindra')) {
      const senses = [
        { name: 'Mata', desc: 'Melihat', color: BLUE },
        { name: 'Telinga', desc: 'Mendengar', color: AMBER },
        { name: 'Hidung', desc: 'Mencium', color: GREEN },
        { name: 'Lidah', desc: 'Mengecap', color: ROSE },
        { name: 'Kulit', desc: 'Meraba', color: '#8b5cf6' }
      ];
      drawBadge(ctx, '5 Pancaindra Manusia', w * 0.5, 30, '#fce8ed', ROSE_DARK, '#fda4af');
      const cardW = Math.min(96, (w - 64) / 5 - 8);
      const totalW = senses.length * cardW + (senses.length - 1) * 10;
      const sx = (w - totalW) / 2;
      const cy = h * 0.53;
      senses.forEach((s, i) => {
        const pop = easeOutBack(clamp01(rawT * 1.6 - i * 0.1));
        const x = sx + i * (cardW + 10);
        const bob = Math.sin(time * 3 + i * 0.9) * 3;
        ctx.save();
        ctx.translate(x + cardW / 2, cy + bob);
        ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.4;
        roundRect(ctx, -cardW / 2, -56, cardW, 112, 14);
        ctx.fill();
        ctx.stroke();

        // Simple icon per sense
        ctx.fillStyle = s.color;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.2;
        if (i === 0) { // Eye
          ctx.beginPath();
          ctx.ellipse(0, -18, 18, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, -18, 5.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (i === 1) { // Ear
          ctx.beginPath();
          ctx.arc(0, -18, 12, -1.2, 2.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(2, -18, 5, -0.8, 1.8);
          ctx.stroke();
        } else if (i === 2) { // Nose
          ctx.beginPath();
          ctx.moveTo(0, -30);
          ctx.lineTo(-6, -10);
          ctx.quadraticCurveTo(0, -5, 8, -12);
          ctx.stroke();
        } else if (i === 3) { // Tongue
          ctx.beginPath();
          ctx.arc(0, -20, 12, 0, Math.PI);
          ctx.fill();
        } else { // Hand/Skin
          ctx.beginPath();
          ctx.arc(0, -18, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('✋', 0, -14);
        }

        ctx.fillStyle = SLATE;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.name, 0, 18);
        ctx.fillStyle = MUTED;
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(s.desc, 0, 36);
        ctx.restore();
      });
      return true;
    }

    if (cap.includes('10 jari')) {
      drawBadge(ctx, '2 Tangan = 10 Jari', w * 0.5, 30, '#eff6ff', BLUE, '#93c5fd');
      let fingerNum = 1;
      for (const side of [-1, 1]) {
        const hx = w * 0.5 + side * 95;
        const hy = h * 0.62;
        // Palm
        ctx.fillStyle = '#fed7aa';
        ctx.strokeStyle = '#c2410c';
        ctx.lineWidth = 2.2;
        roundRect(ctx, hx - 34, hy - 22, 68, 58, 18);
        ctx.fill();
        ctx.stroke();
        // 5 fingers
        const offsets = [-32, -16, 0, 16, 32];
        const lengths = [34, 48, 54, 48, 38];
        offsets.forEach((ox, idx) => {
          const wave = Math.sin(time * 3.5 + fingerNum * 0.6) * 3;
          const fx = hx + ox * (side < 0 ? 1 : -1);
          const fh = lengths[idx];
          ctx.fillStyle = '#fed7aa';
          ctx.strokeStyle = '#c2410c';
          roundRect(ctx, fx - 7, hy - 18 - fh + wave, 14, fh + 6, 7);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = ROSE_DARK;
          ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(String(fingerNum), fx, hy - 22 - fh + wave);
          fingerNum++;
        });
        ctx.fillStyle = SLATE;
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(side < 0 ? 'Tangan Kiri (5)' : 'Tangan Kanan (5)', hx, hy + 54);
      }
      return true;
    }

    if (cap.includes('2 kali sehari')) {
      drawBadge(ctx, 'Gosok Gigi 2 Kali Sehari', w * 0.5, 30, '#ecfdf5', '#065f46', '#6ee7b7');
      const cx = w * 0.5;
      const cy = h * 0.54;
      const r = 74;
      // Left half: Morning sun
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, Math.PI / 2, (Math.PI * 3) / 2);
      ctx.closePath();
      ctx.fill();
      // Right half: Night sky
      ctx.fillStyle = '#312e81';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx, cy + r);
      ctx.stroke();
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#92400e';
      ctx.fillText('1× Pagi', cx - r * 0.48, cy + 4);
      ctx.fillStyle = '#e0e7ff';
      ctx.fillText('1× Malam', cx + r * 0.48, cy + 4);
      drawBadge(ctx, '1/2 Pagi + 1/2 Malam = 2× Sehari', cx, h - 22, '#ffffff', ROSE_DARK, '#fda4af');
      return true;
    }
  }

  // =========================================================================
  // 2. IPA SD 1 — MAKHLUK HIDUP DI SEKITARKU
  // =========================================================================
  if (txt.includes('makhluk hidup')) {
    if (cap.includes('3 makhluk hidup')) {
      drawLabeledBars(ctx, w, h, [
        { label: 'Makhluk Hidup', sub: 'Ayam, Pohon, Kucing', value: 3, color: GREEN },
        { label: 'Benda Tak Hidup', sub: 'Batu, Meja', value: 2, color: '#64748b' }
      ], rawT, { title: 'Makhluk Hidup vs Benda Tak Hidup' });
      return true;
    }
    if (cap.includes('bibit pohon mangga')) {
      drawBadge(ctx, 'Pertumbuhan Bibit Pohon Mangga', w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      const heights = [10, 20, 35];
      const weeks = ['Minggu 1', 'Minggu 2', 'Minggu 3'];
      const groundY = h - 46;
      ctx.fillStyle = '#92400e';
      roundRect(ctx, 36, groundY, w - 72, 16, 6);
      ctx.fill();
      heights.forEach((cm, i) => {
        const px = w * (0.24 + i * 0.26);
        const grow = easeOutCubic(clamp01(rawT * 1.4 - i * 0.12));
        const stemH = cm * 3.4 * grow;
        // Stem
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 4 + i * 1.5;
        ctx.beginPath();
        ctx.moveTo(px, groundY);
        ctx.lineTo(px, groundY - stemH);
        ctx.stroke();
        // Leaves
        const leafR = (12 + i * 8) * grow;
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(px, groundY - stemH - leafR * 0.4, leafR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(px - leafR * 0.55, groundY - stemH, leafR * 0.65, 0, Math.PI * 2);
        ctx.arc(px + leafR * 0.55, groundY - stemH, leafR * 0.65, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = SLATE;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(cm * grow)} cm`, px, groundY - stemH - leafR * 1.4 - 6);
        ctx.fillStyle = MUTED;
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(weeks[i], px, groundY + 32);
      });
      return true;
    }
    if (visual === 'venn') {
      drawLabeledVenn(ctx, w, h, params.a, params.b, params.ab, 'Hewan', 'Tumbuhan', 'Bernapas & Tumbuh', 'Ciri utama makhluk hidup');
      return true;
    }
    if (visual === 'grid') {
      drawBadge(ctx, 'Petak Kebun 3×3 (9 Tanaman)', w * 0.5, 26, '#ecfdf5', '#065f46', '#6ee7b7');
      // Sun top-left
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(54, 54, 18, 0, Math.PI * 2);
      ctx.fill();
      const cell = 58;
      const startX = (w - cell * 3) / 2;
      const startY = 66;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = startX + c * cell;
          const y = startY + r * cell;
          ctx.fillStyle = '#d6b38a';
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 2;
          roundRect(ctx, x + 3, y + 3, cell - 6, cell - 6, 8);
          ctx.fill();
          ctx.stroke();
          // Sprouting plant
          const sway = Math.sin(time * 3 + r + c) * 2;
          ctx.fillStyle = GREEN;
          ctx.beginPath();
          ctx.ellipse(x + cell / 2 - 7 + sway, y + cell / 2 - 2, 9, 5, -0.5, 0, Math.PI * 2);
          ctx.ellipse(x + cell / 2 + 7 + sway, y + cell / 2 - 2, 9, 5, 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#15803d';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x + cell / 2, y + cell / 2 + 12);
          ctx.lineTo(x + cell / 2 + sway * 0.5, y + cell / 2 - 2);
          ctx.stroke();
        }
      }
      return true;
    }
  }

  // =========================================================================
  // 3. IPA SD 1 — BENDA & SIFATNYA (TERAPUNG & TENGGELAM)
  // =========================================================================
  if (txt.includes('terapung') || txt.includes('benda keras')) {
    if (cap.includes('3 benda keras')) {
      drawBadge(ctx, 'Mengelompokkan 6 Benda', w * 0.5, 28, '#ffffff', SLATE, '#e2d8da');
      const drawGroup = (gx, title, items, bg, border, fg) => {
        ctx.fillStyle = bg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 2;
        roundRect(ctx, gx, 58, w * 0.4, h - 94, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(title, gx + w * 0.2, 82);
        items.forEach((item, idx) => {
          const iy = 114 + idx * 46;
          ctx.fillStyle = '#ffffff';
          roundRect(ctx, gx + 18, iy - 16, w * 0.4 - 36, 34, 10);
          ctx.fill();
          ctx.fillStyle = SLATE;
          ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(item, gx + w * 0.2, iy + 5);
        });
      };
      drawGroup(w * 0.07, 'Benda Keras (3)', ['🪨 Batu', '🪵 Kayu', '🪙 Koin'], '#f1f5f9', '#64748b', SLATE);
      drawGroup(w * 0.53, 'Benda Lunak (3)', ['🧽 Spons', '☁️ Kapas', '🛏️ Bantal'], '#fce8ed', ROSE, ROSE_DARK);
      return true;
    }
    if (cap.includes('perbandingan berat')) {
      drawLabeledBars(ctx, w, h, [
        { label: 'Kapas', value: 5, unit: ' g', color: '#38bdf8' },
        { label: 'Kayu', value: 40, unit: ' g', color: AMBER },
        { label: 'Batu', value: 90, unit: ' g', color: '#475569' }
      ], rawT, { title: 'Perbandingan Berat Benda (gram)' });
      return true;
    }
    if (cap.includes('terapung') || cap.includes('tenggelam')) {
      // Water tank with floating leaf & cork and sinking stone & coin
      const tx = w * 0.14;
      const tw = w * 0.72;
      const ty = 56;
      const th = h - 96;
      const waterY = ty + 48;
      drawBadge(ctx, 'Uji Benda di Air: Terapung vs Tenggelam', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');

      ctx.save();
      roundRect(ctx, tx, ty, tw, th, 14);
      ctx.clip();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(tx, ty, tw, th);
      const wg = ctx.createLinearGradient(0, waterY, 0, ty + th);
      wg.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
      wg.addColorStop(1, 'rgba(2, 132, 199, 0.85)');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(tx, ty + th);
      for (let x = tx; x <= tx + tw; x += 8) {
        ctx.lineTo(x, waterY + Math.sin(x * 0.04 + time * 3.5) * 3);
      }
      ctx.lineTo(tx + tw, ty + th);
      ctx.closePath();
      ctx.fill();

      // Floating leaf
      const bob1 = Math.sin(time * 3) * 3;
      ctx.fillStyle = GREEN;
      ctx.beginPath();
      ctx.ellipse(tx + tw * 0.24, waterY - 2 + bob1, 22, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = SLATE;
      ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Daun (Terapung)', tx + tw * 0.24, waterY - 18 + bob1);

      // Floating cork
      const bob2 = Math.sin(time * 3.2 + 1.4) * 3;
      ctx.fillStyle = '#d97706';
      roundRect(ctx, tx + tw * 0.5 - 18, waterY - 10 + bob2, 36, 18, 5);
      ctx.fill();
      ctx.fillStyle = SLATE;
      ctx.fillText('Gabus (Terapung)', tx + tw * 0.5, waterY - 18 + bob2);

      // Sinking stone
      const sinkY = lerp(waterY + 12, ty + th - 26, easeOutCubic(clamp01(rawT)));
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.ellipse(tx + tw * 0.76, sinkY, 22, 14, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText('Batu (Tenggelam)', tx + tw * 0.76, sinkY - 20);
      ctx.restore();

      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      roundRect(ctx, tx, ty, tw, th, 14);
      ctx.stroke();
      return true;
    }
  }

  // =========================================================================
  // 4. IPA SD 2 — BAGIAN TUMBUHAN & FOTOSINTESIS
  // =========================================================================
  if (txt.includes('bagian tumbuhan')) {
    const cx = w * 0.44;
    const groundY = h * 0.76;

    if (cap.includes('5 bagian utama') || cap.includes('akar menyerap')) {
      const isWater = cap.includes('akar menyerap');
      drawBadge(
        ctx,
        isWater ? 'Penyerapan Air: Akar → Batang → Daun' : '5 Bagian Utama Tumbuhan',
        w * 0.5, 26, '#ecfdf5', '#065f46', '#6ee7b7'
      );
      // Soil
      ctx.fillStyle = '#d6b38a';
      roundRect(ctx, 28, groundY, w - 56, h - groundY - 16, 10);
      ctx.fill();
      // Roots
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3.5;
      for (const dx of [-36, -16, 0, 18, 36]) {
        ctx.beginPath();
        ctx.moveTo(cx, groundY);
        ctx.quadraticCurveTo(cx + dx * 0.5, groundY + 18, cx + dx, groundY + 34);
        ctx.stroke();
      }
      // Stem
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(cx, groundY);
      ctx.lineTo(cx, h * 0.32);
      ctx.stroke();
      // Leaves
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx - 32, h * 0.52, 26, 11, -0.45, 0, Math.PI * 2);
      ctx.ellipse(cx + 32, h * 0.46, 26, 11, 0.45, 0, Math.PI * 2);
      ctx.fill();
      // Flower on top
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + time * 0.3;
        ctx.fillStyle = ROSE;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 14, h * 0.28 + Math.sin(a) * 14, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx, h * 0.28, 8, 0, Math.PI * 2);
      ctx.fill();
      // Fruit
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(cx + 22, h * 0.6, 11, 0, Math.PI * 2);
      ctx.fill();

      if (isWater) {
        // Animated blue water droplets rising up
        for (let i = 0; i < 5; i++) {
          const p = (time * 0.55 + i * 0.2) % 1;
          const wy = lerp(groundY + 24, h * 0.44, p);
          ctx.fillStyle = '#0ea5e9';
          ctx.beginPath();
          ctx.arc(cx, wy, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.textAlign = 'left';
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#0369a1';
        ctx.fillText('1. Akar serap air (10)', cx + 56, groundY + 18);
        ctx.fillText('2. Batang salurkan (25)', cx + 56, h * 0.58);
        ctx.fillText('3. Daun olah air (40)', cx + 56, h * 0.42);
      } else {
        const labels = [
          { y: h * 0.28, txt: '1. Bunga' },
          { y: h * 0.46, txt: '2. Daun' },
          { y: h * 0.60, txt: '3. Buah' },
          { y: h * 0.70, txt: '4. Batang' },
          { y: groundY + 22, txt: '5. Akar' }
        ];
        ctx.textAlign = 'left';
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        labels.forEach(l => {
          ctx.fillStyle = SLATE;
          ctx.fillText(l.txt, cx + 64, l.y + 4);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.4;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(cx + 38, l.y);
          ctx.lineTo(cx + 58, l.y);
          ctx.stroke();
          ctx.setLineDash([]);
        });
      }
      return true;
    }

    if (cap.includes('12:00') || cap.includes('membuat makanan')) {
      drawBadge(ctx, 'Fotosintesis Pukul 12:00 Siang', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
      // Bright sun
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(w * 0.24, h * 0.34, 28, 0, Math.PI * 2);
      ctx.fill();
      // Sun rays to leaf
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        drawArrow(ctx, w * 0.31, h * 0.36 + i * 14, w * 0.48, h * 0.48 + i * 8, '#f59e0b', 2.4, 8);
      }
      // Big green leaf
      const lx = w * 0.62;
      const ly = h * 0.54;
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 58, 30, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Daun Hijau', lx, ly + 4);
      drawBadge(ctx, 'Cahaya + Air + CO₂ → Makanan + O₂', w * 0.5, h - 24, '#ecfdf5', '#065f46', '#6ee7b7');
      return true;
    }

    if (visual === 'angle') {
      drawBadge(ctx, 'Daun Tumbuh 45° ke Arah Cahaya', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
      // Sun top-right
      const sx = w * 0.74;
      const sy = h * 0.28;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, Math.PI * 2);
      ctx.fill();
      // Pot & stem curving 45 deg
      const px = w * 0.32;
      const py = h * 0.76;
      ctx.fillStyle = '#c2410c';
      roundRect(ctx, px - 26, py, 52, 34, 6);
      ctx.fill();
      // Horizontal baseline + 45 deg ray
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + 120, py);
      ctx.stroke();
      ctx.setLineDash([]);
      // Stem at 45 deg
      const len = 115;
      const rad = (45 * Math.PI) / 180;
      const ex = px + Math.cos(rad) * len;
      const ey = py - Math.sin(rad) * len;
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(ex + 6, ey - 4, 22, 10, -rad, 0, Math.PI * 2);
      ctx.fill();
      // Angle arc
      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(px, py, 44, -rad, 0);
      ctx.stroke();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('45°', px + 52, py - 14);
      return true;
    }
  }

  // =========================================================================
  // 5. IPA SD 2 — HEWAN & LINGKUNGANNYA
  // =========================================================================
  if (txt.includes('alat gerak hewan') || txt.includes('hewan yang hidup di darat')) {
    if (visual === 'venn') {
      drawLabeledVenn(ctx, w, h, params.a, params.b, params.ab, 'Hewan Darat', 'Hewan Air', 'Katak (2)', 'Pengelompokan Habitat Hewan');
      return true;
    }
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Siput', value: 5, color: AMBER },
        { label: 'Kura-kura', value: 15, color: GREEN },
        { label: 'Kuda Berlari', value: 60, color: ROSE }
      ], rawT, { title: 'Perbandingan Kecepatan Gerak Hewan' });
      return true;
    }
    if (cap.includes('lebah')) {
      drawBadge(ctx, 'Pukul 08:00 • Lebah Membantu Penyerbukan', w * 0.5, 28, '#fef3c7', '#92400e', '#fcd34d');
      // Two flowers
      for (const fx of [w * 0.28, w * 0.72]) {
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(fx, h * 0.86);
        ctx.lineTo(fx, h * 0.62);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.fillStyle = fx < w * 0.5 ? ROSE : '#a855f7';
          ctx.beginPath();
          ctx.arc(fx + Math.cos(a) * 14, h * 0.58 + Math.sin(a) * 14, 9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(fx, h * 0.58, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      // Flying bee along figure path
      const bx = w * 0.5 + Math.cos(time * 2) * (w * 0.2);
      const by = h * 0.44 + Math.sin(time * 4) * 16;
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(bx, by, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bx - 3, by - 8);
      ctx.lineTo(bx - 3, by + 8);
      ctx.moveTo(bx + 3, by - 8);
      ctx.lineTo(bx + 3, by + 8);
      ctx.stroke();
      // Wings
      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.beginPath();
      ctx.ellipse(bx - 2, by - 12 + Math.sin(time * 24) * 2, 7, 5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    if (cap.includes('12 ikan')) {
      // School of 12 fish swimming underwater
      ctx.save();
      roundRect(ctx, 16, 16, w - 32, h - 32, 16);
      ctx.clip();
      const wg = ctx.createLinearGradient(0, 16, 0, h - 16);
      wg.addColorStop(0, '#38bdf8');
      wg.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = wg;
      ctx.fillRect(16, 16, w - 32, h - 32);
      for (let i = 0; i < 12; i++) {
        const row = Math.floor(i / 4);
        const col = i % 4;
        const fx = 80 + ((col * 115 + time * 42 + row * 30) % (w - 110));
        const fy = 90 + row * 68 + Math.sin(time * 3 + i) * 7;
        ctx.fillStyle = i % 2 === 0 ? '#fb7185' : '#fbbf24';
        ctx.beginPath();
        ctx.ellipse(fx, fy, 15, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(fx - 13, fy);
        ctx.lineTo(fx - 22, fy - 7);
        ctx.lineTo(fx - 22, fy + 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(fx + 7, fy - 2, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      drawBadge(ctx, '12 Ikan Berenang Menggunakan Sirip & Ekor', w * 0.5, 34, 'rgba(255,255,255,0.92)', '#0c4a6e', '#7dd3fc');
      return true;
    }
  }

  // =========================================================================
  // 6. IPA SD 3 — EKOSISTEM & RANTAI MAKANAN
  // =========================================================================
  if (txt.includes('rantai makanan')) {
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Padi', sub: 'Produsen', value: 16, color: GREEN },
        { label: 'Belalang', sub: 'Konsumen I', value: 8, color: '#84cc16' },
        { label: 'Katak', sub: 'Konsumen II', value: 4, color: BLUE },
        { label: 'Ular', sub: 'Konsumen III', value: 2, color: ROSE }
      ], rawT, { title: 'Piramida Populasi Ekosistem Sawah' });
      return true;
    }
    if (visual === 'dots') {
      const isPadi = !cap.includes('belalang');
      drawBadge(ctx, isPadi ? 'Produsen: 16 Rumpun Padi' : 'Konsumen I: 8 Belalang', w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      const count = isPadi ? 16 : 8;
      const cols = isPadi ? 8 : 4;
      const rows = Math.ceil(count / cols);
      const sx = w / 2 - ((cols - 1) * 52) / 2;
      const sy = h / 2 - ((rows - 1) * 62) / 2 + 12;
      for (let i = 0; i < count; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = sx + c * 52;
        const y = sy + r * 62;
        const sway = Math.sin(time * 3 + i) * 3;
        if (isPadi) {
          ctx.strokeStyle = '#15803d';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x, y + 18);
          ctx.quadraticCurveTo(x + sway, y, x - 6 + sway, y - 16);
          ctx.moveTo(x, y + 18);
          ctx.quadraticCurveTo(x + sway, y, x + 6 + sway, y - 16);
          ctx.stroke();
          ctx.fillStyle = '#eab308';
          ctx.beginPath();
          ctx.arc(x - 6 + sway, y - 17, 4, 0, Math.PI * 2);
          ctx.arc(x + 6 + sway, y - 17, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#65a30d';
          ctx.beginPath();
          ctx.ellipse(x, y + sway * 0.5, 16, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#365314';
          ctx.beginPath();
          ctx.arc(x + 12, y - 2 + sway * 0.5, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return true;
    }
    if (visual === 'fraction') {
      drawBadge(ctx, 'Pengurai (Jamur & Bakteri): 3/4 Zat Hara Kembali ke Tanah', w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      const cx = w * 0.34;
      const cy = h * 0.56;
      const r = 64;
      for (let i = 0; i < 4; i++) {
        const a0 = ((-90 + i * 90) * Math.PI) / 180;
        const a1 = ((-90 + (i + 1) * 90) * Math.PI) / 180;
        ctx.fillStyle = i < 3 ? GREEN : '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, a0, a1);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      // Mushroom illustration on right
      const mx = w * 0.68;
      const my = h * 0.6;
      ctx.fillStyle = '#fef3c7';
      roundRect(ctx, mx - 12, my - 4, 24, 38, 6);
      ctx.fill();
      ctx.fillStyle = ROSE;
      ctx.beginPath();
      ctx.arc(mx, my, 32, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = SLATE;
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('3/4 = 75% Zat Hara', mx, my + 56);
      return true;
    }
  }

  // =========================================================================
  // 7. IPA SD 3 — GAYA & GERAK
  // =========================================================================
  if (txt.includes('gaya dorong') || txt.includes('gaya otot menggerakkan bola')) {
    if (visual === 'numberline') {
      const targetM = params.mark ?? 0;
      const padX = 52;
      const trackY = h * 0.68;
      const span = Math.max(1, params.max - params.min);
      const valToX = v => padX + ((v - params.min) / span) * (w - padX * 2);
      const bx = valToX(targetM);

      drawBadge(ctx, targetM > 0 ? `Bola Menggelinding ke ${Math.round(targetM)} meter` : 'Bola Diam di 0 meter', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
      // Ground
      ctx.fillStyle = '#dcfce7';
      ctx.fillRect(24, trackY, w - 48, 34);
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(24, trackY);
      ctx.lineTo(w - 24, trackY);
      ctx.stroke();
      for (let m = 0; m <= 20; m += 4) {
        const tx = valToX(m);
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, trackY);
        ctx.lineTo(tx, trackY + 9);
        ctx.stroke();
        ctx.fillStyle = SLATE;
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${m}m`, tx, trackY + 24);
      }
      // Force push arrow
      if (targetM > 0) {
        drawArrow(ctx, Math.max(30, bx - 74), trackY - 22, bx - 26, trackY - 22, ROSE, 3.5, 10);
        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Gaya Dorong (F)', Math.max(60, bx - 50), trackY - 34);
      }
      // Rolling soccer ball
      ctx.save();
      ctx.translate(bx, trackY - 20);
      ctx.rotate(bx * 0.08);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = SLATE;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Lantai Licin', sub: 'Gesek kecil', value: 10, color: '#38bdf8' },
        { label: 'Rumput Kasar', sub: 'Gesek besar', value: 40, color: GREEN }
      ], rawT, { title: 'Perbandingan Besar Gaya Gesek' });
      return true;
    }
    if (visual === 'angle') {
      drawBadge(ctx, 'Gaya Mengubah Arah Gerak Bola (45°)', w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');
      const vx = w * 0.44;
      const vy = h * 0.68;
      drawArrow(ctx, w * 0.14, vy, vx - 18, vy, BLUE, 3.2, 10);
      const rad = (45 * Math.PI) / 180;
      const ex = vx + Math.cos(rad) * 130;
      const ey = vy - Math.sin(rad) * 130;
      drawArrow(ctx, vx + 12, vy - 12, ex, ey, ROSE, 3.2, 10);
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(vx + 110, vy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(vx, vy, 46, -rad, 0);
      ctx.stroke();
      // Ball at impact
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(vx, vy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('45°', vx + 64, vy - 14);
      return true;
    }
  }

  // =========================================================================
  // 8. IPA SD 3 — ENERGI & PERUBAHANNYA
  // =========================================================================
  if (txt.includes('perubahan energi dalam sehari')) {
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Kipas Angin', value: 30, unit: '°C', color: '#38bdf8' },
        { label: 'Lampu', value: 50, unit: '°C', color: AMBER },
        { label: 'Setrika Panas', value: 100, unit: '°C', color: ROSE }
      ], rawT, { title: 'Perbandingan Suhu Alat Listrik' });
      return true;
    }
    if (visual === 'fraction') {
      drawBadge(ctx, 'Hemat 1/2 Energi Listrik di Siang Hari', w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      // 2 bulbs: 1 ON, 1 OFF
      const drawBulb = (bx, on, lbl) => {
        if (on) {
          const g = ctx.createRadialGradient(bx, h * 0.48, 6, bx, h * 0.48, 46);
          g.addColorStop(0, 'rgba(250, 204, 21, 0.9)');
          g.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, h * 0.48, 46, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = on ? '#fde047' : '#e2e8f0';
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(bx, h * 0.48, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        roundRect(ctx, bx - 12, h * 0.48 + 24, 24, 14, 4);
        ctx.fill();
        ctx.fillStyle = SLATE;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lbl, bx, h * 0.48 + 56);
      };
      drawBulb(w * 0.34, true, '1 Lampu Menyala');
      drawBulb(w * 0.66, false, '1 Lampu Dimatikan (Hemat 1/2)');
      return true;
    }
  }

  // =========================================================================
  // 9. IPA SD 5 — PERUBAHAN LINGKUNGAN
  // =========================================================================
  if (txt.includes('menjaga udara') || txt.includes('gerakan menanam pohon')) {
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Plastik', value: 40, color: ROSE },
        { label: 'Kertas', value: 25, color: BLUE },
        { label: 'Sisa Daun', value: 15, color: GREEN }
      ], rawT, { title: 'Komposisi Sampah Sebelum Dipilah' });
      return true;
    }
    if (visual === 'grid') {
      drawBadge(ctx, 'Menanam 16 Bibit Pohon (4×4) Penyerap CO₂', w * 0.5, 26, '#ecfdf5', '#065f46', '#6ee7b7');
      const cell = 52;
      const sx = (w - cell * 4) / 2;
      const sy = 56;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const x = sx + c * cell + cell / 2;
          const y = sy + r * cell + cell / 2;
          const pop = easeOutBack(clamp01(rawT * 1.5 - (r * 4 + c) * 0.04));
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(pop, pop);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(-3, 4, 6, 14);
          ctx.fillStyle = '#16a34a';
          ctx.beginPath();
          ctx.arc(0, -4, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.arc(-4, -8, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      return true;
    }
    if (visual === 'numberline') {
      // Thermometer showing 28 °C on 0-50 °C scale
      const tempC = params.mark ?? 28;
      drawBadge(ctx, `Suhu Taman Rindang: ${Math.round(tempC)} °C`, w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      const barX = w * 0.16;
      const barW = w * 0.68;
      const barY = h * 0.54;
      ctx.fillStyle = '#e2e8f0';
      roundRect(ctx, barX, barY - 12, barW, 24, 12);
      ctx.fill();
      const frac = clamp01(tempC / 50);
      const tGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      tGrad.addColorStop(0, '#38bdf8');
      tGrad.addColorStop(0.55, '#22c55e');
      tGrad.addColorStop(1, '#ef4444');
      ctx.fillStyle = tGrad;
      roundRect(ctx, barX, barY - 12, barW * frac, 24, 12);
      ctx.fill();
      for (let t = 0; t <= 50; t += 10) {
        const tx = barX + (t / 50) * barW;
        ctx.fillStyle = SLATE;
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${t}°C`, tx, barY + 32);
      }
      const px = barX + frac * barW;
      ctx.fillStyle = ROSE_DARK;
      ctx.beginPath();
      ctx.arc(px, barY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(String(Math.round(tempC)), px, barY + 3.5);
      return true;
    }
  }

  // =========================================================================
  // 10. IPA SD 6 — GAYA, GERAK, ENERGI (BIDANG MIRING)
  // =========================================================================
  if (txt.includes('bidang miring')) {
    if (visual === 'angle' || visual === 'triangle') {
      const isTri = visual === 'triangle';
      drawBadge(
        ctx,
        isTri ? 'Bidang Miring: Tinggi 3 m, Alas 4 m, Miring 5 m' : 'Bidang Miring Sudut 30°',
        w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd'
      );
      const x0 = w * 0.2;
      const y0 = h * 0.78;
      const baseLen = w * 0.58;
      const height = isTri ? baseLen * 0.45 : baseLen * Math.tan((30 * Math.PI) / 180) * 0.78;
      const x1 = x0 + baseLen;
      const y1 = y0 - height;

      // Ramp triangle
      ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.lineTo(x1, y1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sliding crate going up the ramp
      const slide = (Math.sin(time * 1.4) * 0.5 + 0.5) * 0.65 + 0.15;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const cx = lerp(x0, x1, slide);
      const cy = lerp(y0, y1, slide);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = AMBER;
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 2.2;
      roundRect(ctx, -18, -32, 36, 30, 5);
      ctx.fill();
      ctx.stroke();
      drawArrow(ctx, -44, -17, -20, -17, ROSE, 3, 8);
      ctx.restore();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      if (isTri) {
        ctx.fillText('Alas = 4 m', (x0 + x1) / 2, y0 + 20);
        ctx.textAlign = 'left';
        ctx.fillText('Tinggi = 3 m', x1 + 10, (y0 + y1) / 2);
        ctx.fillStyle = ROSE_DARK;
        ctx.textAlign = 'center';
        ctx.fillText('Sisi Miring = 5 m', (x0 + x1) / 2 - 28, (y0 + y1) / 2 - 14);
      } else {
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x0, y0, 44, ang, 0);
        ctx.stroke();
        ctx.fillStyle = ROSE_DARK;
        ctx.fillText('30°', x0 + 62, y0 - 12);
      }
      return true;
    }
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Karpet Kasar', sub: 'Gesek besar', value: 20, unit: ' cm', color: ROSE },
        { label: 'Lantai Licin', sub: 'Gesek kecil', value: 60, unit: ' cm', color: BLUE }
      ], rawT, { title: 'Jarak Luncur Mobil Mainan' });
      return true;
    }
  }

  // =========================================================================
  // 11. IPA SMA — GERAK & GAYA (GLB, GLBB, RESULTAN GAYA, NEWTON II)
  // =========================================================================
  if (txt.includes('kinematika') || txt.includes('hukum ii newton')) {
    if (visual === 'triangle') {
      drawBadge(ctx, 'Resultan Dua Gaya Tegak Lurus (Pythagoras)', w * 0.5, 28, '#fce8ed', ROSE_DARK, '#fda4af');
      const ox = w * 0.34;
      const oy = h * 0.78;
      const scale = Math.min(w * 0.08, h * 0.11);
      const fx = ox + 4 * scale;
      const fy = oy - 3 * scale;
      // Dashed projection rectangle
      ctx.strokeStyle = '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.strokeRect(ox, fy, fx - ox, oy - fy);
      ctx.setLineDash([]);
      // Vectors F1, F2, R
      drawArrow(ctx, ox, oy, fx, oy, BLUE, 3.5, 11);
      drawArrow(ctx, ox, oy, ox, fy, GREEN, 3.5, 11);
      drawArrow(ctx, ox, oy, fx, fy, ROSE, 4, 12);
      ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = BLUE;
      ctx.textAlign = 'center';
      ctx.fillText('F₁ = 4 N', (ox + fx) / 2, oy + 20);
      ctx.fillStyle = GREEN;
      ctx.textAlign = 'right';
      ctx.fillText('F₂ = 3 N', ox - 12, (oy + fy) / 2);
      ctx.fillStyle = ROSE_DARK;
      ctx.textAlign = 'left';
      ctx.fillText('R = √(3² + 4²) = 5 N', (ox + fx) / 2 + 8, (oy + fy) / 2 - 10);
      return true;
    }
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'F = 10 N', sub: 'm = 2 kg', value: 5, unit: ' m/s²', color: BLUE },
        { label: 'F = 20 N', sub: 'm = 2 kg', value: 10, unit: ' m/s²', color: AMBER },
        { label: 'F = 30 N', sub: 'm = 2 kg', value: 15, unit: ' m/s²', color: ROSE }
      ], rawT, { title: 'Hukum II Newton (a = F / m)' });
      return true;
    }
  }

  // =========================================================================
  // 12. IPA SMA — REAKSI KIMIA & STOIKIOMETRI
  // =========================================================================
  if (txt.includes('stoikiometri') || txt.includes('perbandingan mol') || txt.includes('skala ph') || txt.includes('2h₂ + o₂')) {
    if (visual === 'dots') {
      drawBadge(ctx, 'Hukum Kekekalan Massa: 2H₂ + O₂ → 2H₂O', w * 0.5, 28, '#eff6ff', BLUE, '#93c5fd');
      const cy = h * 0.54;
      const drawAtom = (x, y, r, color, lbl) => {
        ctx.fillStyle = color;
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = color === '#f8fafc' ? SLATE : '#ffffff';
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, x, y + 0.5);
        ctx.textBaseline = 'alphabetic';
      };
      // Left: 2 H2 + O2
      for (const dy of [-26, 26]) {
        drawAtom(w * 0.16, cy + dy, 13, '#f8fafc', 'H');
        drawAtom(w * 0.16 + 22, cy + dy, 13, '#f8fafc', 'H');
      }
      ctx.fillStyle = SLATE;
      ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('+', w * 0.29, cy + 6);
      drawAtom(w * 0.36, cy, 17, ROSE, 'O');
      drawAtom(w * 0.36 + 28, cy, 17, ROSE, 'O');

      // Arrow
      drawArrow(ctx, w * 0.48, cy, w * 0.57, cy, SLATE, 3.2, 10);

      // Right: 2 H2O
      for (const dy of [-30, 30]) {
        const ox = w * 0.74;
        const oy = cy + dy;
        drawAtom(ox, oy, 17, ROSE, 'O');
        drawAtom(ox - 20, oy + 12, 12, '#f8fafc', 'H');
        drawAtom(ox + 20, oy + 12, 12, '#f8fafc', 'H');
      }
      drawBadge(ctx, 'Kiri: 4 Atom H, 2 Atom O  =  Kanan: 4 Atom H, 2 Atom O', w * 0.5, h - 22, '#ecfdf5', '#065f46', '#6ee7b7');
      return true;
    }
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'H₂', sub: 'Pereaksi', value: 2, unit: ' mol', color: BLUE },
        { label: 'O₂', sub: 'Pereaksi', value: 1, unit: ' mol', color: ROSE },
        { label: 'H₂O', sub: 'Produk', value: 2, unit: ' mol', color: GREEN }
      ], rawT, { title: 'Perbandingan Koefisien Mol (2 : 1 : 2)' });
      return true;
    }
    if (visual === 'numberline') {
      // Rainbow pH scale 0-14 with marker at pH = 7
      const ph = params.mark ?? 7;
      drawBadge(ctx, `Skala pH Larutan (Air Murni: pH = ${Math.round(ph)} Netral)`, w * 0.5, 28, '#ecfdf5', '#065f46', '#6ee7b7');
      const padX = 36;
      const barW = w - padX * 2;
      const barY = h * 0.52;
      const colors = ['#dc2626', '#ef4444', '#f97316', '#fb923c', '#f59e0b', '#facc15', '#a3e635', '#22c55e', '#14b8a6', '#06b6d4', '#0ea5e9', '#2563eb', '#4f46e5', '#7c3aed', '#6b21a8'];
      const segW = barW / 15;
      for (let i = 0; i <= 14; i++) {
        ctx.fillStyle = colors[i];
        roundRect(ctx, padX + i * segW + 1, barY - 18, segW - 2, 36, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(i), padX + i * segW + segW / 2, barY + 4);
      }
      // Pointer at pH
      const px = padX + (ph + 0.5) * segW;
      drawArrow(ctx, px, barY - 48, px, barY - 22, SLATE, 3, 9);
      ctx.fillStyle = SLATE;
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Netral (pH 7)', px, barY - 54);
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#dc2626';
      ctx.textAlign = 'left';
      ctx.fillText('← Asam (pH < 7)', padX, barY + 40);
      ctx.fillStyle = '#6b21a8';
      ctx.textAlign = 'right';
      ctx.fillText('Basa (pH > 7) →', padX + barW, barY + 40);
      return true;
    }
  }

  // =========================================================================
  // 13. IPA SMA — SEL & GENETIKA (MITOSIS, PUNNETT, VENN ORGANEL)
  // =========================================================================
  if (txt.includes('mitosis') || txt.includes('punnett')) {
    if (visual === 'bars') {
      drawLabeledBars(ctx, w, h, [
        { label: 'Awal', value: 1, unit: ' sel', color: BLUE },
        { label: 'Siklus 1', value: 2, unit: ' sel', color: '#0ea5e9' },
        { label: 'Siklus 2', value: 4, unit: ' sel', color: GREEN },
        { label: 'Siklus 3', value: 8, unit: ' sel', color: ROSE }
      ], rawT, { title: 'Penggandaan Sel pada Pembelahan Mitosis' });
      return true;
    }
    if (visual === 'grid') {
      // Punnett square 2x2: Aa x Aa -> AA, Aa, Aa, aa
      drawBadge(ctx, 'Kotak Punnett Monohibrid: Aa × Aa', w * 0.5, 26, '#fce8ed', ROSE_DARK, '#fda4af');
      const cell = 72;
      const gx = w * 0.5 - cell;
      const gy = 80;
      const headers = ['A', 'a'];
      const cells = [
        [{ g: 'AA', dom: true }, { g: 'Aa', dom: true }],
        [{ g: 'Aa', dom: true }, { g: 'aa', dom: false }]
      ];
      ctx.font = '900 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      headers.forEach((hd, i) => {
        ctx.fillStyle = ROSE_DARK;
        ctx.fillText(hd, gx + i * cell + cell / 2, gy - 12);
        ctx.fillText(hd, gx - 20, gy + i * cell + cell / 2 + 5);
      });
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          const item = cells[r][c];
          const cx = gx + c * cell;
          const cy = gy + r * cell;
          ctx.fillStyle = item.dom ? '#dbeafe' : '#fef3c7';
          ctx.strokeStyle = item.dom ? BLUE : AMBER;
          ctx.lineWidth = 2.4;
          roundRect(ctx, cx + 3, cy + 3, cell - 6, cell - 6, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = SLATE;
          ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(item.g, cx + cell / 2, cy + cell / 2 + 1);
          ctx.fillStyle = MUTED;
          ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(item.dom ? 'Dominan' : 'Resesif', cx + cell / 2, cy + cell / 2 + 18);
        }
      }
      drawBadge(ctx, 'Rasio Fenotipe F2 = 3 Dominan : 1 Resesif', w * 0.5, h - 22, '#ffffff', SLATE, '#e2d8da');
      return true;
    }
    if (visual === 'venn') {
      drawLabeledVenn(
        ctx, w, h, params.a, params.b, params.ab,
        'Sel Tumbuhan', 'Sel Hewan', 'Membran, Inti, Mitokondria',
        'Kloroplas & Dinding Sel khas Sel Tumbuhan'
      );
      return true;
    }
  }

  return false;
}
