import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED,
  lerp, roundRect, drawBadge, drawArrow, getSceneText
} from './helpers.js';

export function drawScienceVisual(ctx, w, h, visual, params, time, frame = null, sceneMeta = null) {
  const ctxText = getSceneText(sceneMeta, frame);

  switch (visual) {
    case 'circuit': {
      const { sw, bulbs } = params;
      const lx = w * 0.2;
      const rx = w * 0.8;
      const ty = h * 0.25;
      const by = h * 0.74;
      const count = Math.min(2, Math.max(1, bulbs));

      // Main circuit wire loop
      ctx.save();
      ctx.strokeStyle = sw ? '#d97706' : '#94a3b8';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, ty);
      ctx.lineTo(w * 0.42, ty);
      ctx.moveTo(w * 0.58, ty);
      ctx.lineTo(rx, ty);
      ctx.lineTo(rx, by);
      ctx.lineTo(lx, by);
      ctx.lineTo(lx, ty);
      ctx.stroke();

      // Battery on left
      const batY = h * 0.41;
      const batH = 60;
      ctx.fillStyle = '#fef3c7';
      roundRect(ctx, lx - 22, batY, 44, batH, 8);
      ctx.fill();
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      // Battery positive cap
      ctx.fillStyle = ROSE;
      roundRect(ctx, lx - 10, batY - 7, 20, 7, 3);
      ctx.fill();
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '900 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('+', lx, batY + 18);
      ctx.fillStyle = BLUE;
      ctx.fillText('−', lx, batY + batH - 10);
      ctx.fillStyle = SLATE;
      ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Baterai', lx, batY + batH + 16);

      // Switch terminals & lever on top
      const sx1 = w * 0.42;
      const sx2 = w * 0.58;
      ctx.strokeStyle = sw ? GREEN : ROSE;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx1, ty);
      ctx.lineTo(sx2, sw ? ty : ty - 24);
      ctx.stroke();
      for (const tx of [sx1, sx2]) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(tx, ty, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      drawBadge(
        ctx,
        sw ? 'Sakelar Tertutup • Arus Mengalir' : 'Sakelar Terbuka • I = 0 A',
        w * 0.5,
        ty - 32,
        sw ? '#ecfdf5' : '#fce8ed',
        sw ? '#065f46' : ROSE_DARK,
        sw ? '#6ee7b7' : '#fda4af'
      );

      // Light bulbs cleanly placed along circuit
      const bulbPositions = count === 1
        ? [{ x: rx, y: h * 0.495 }]
        : [{ x: w * 0.4, y: by }, { x: w * 0.64, y: by }];

      bulbPositions.forEach((pos, idx) => {
        if (sw) {
          const glowR = 32 + Math.sin(time * 6 + idx) * 4;
          const grad = ctx.createRadialGradient(pos.x, pos.y, 4, pos.x, pos.y, glowR);
          grad.addColorStop(0, 'rgba(250, 204, 21, 0.95)');
          grad.addColorStop(0.55, 'rgba(253, 224, 71, 0.45)');
          grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = sw ? '#fef08a' : '#e2e8f0';
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Filament inside bulb
        ctx.strokeStyle = sw ? '#d97706' : '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pos.x - 6, pos.y + 6);
        ctx.lineTo(pos.x - 3, pos.y - 3);
        ctx.lineTo(pos.x, pos.y + 2);
        ctx.lineTo(pos.x + 3, pos.y - 3);
        ctx.lineTo(pos.x + 6, pos.y + 6);
        ctx.stroke();

        ctx.fillStyle = SLATE;
        ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        const lblY = count === 1 ? pos.y + 30 : pos.y + 30;
        ctx.fillText(count === 1 ? 'Lampu' : `Lampu ${idx + 1}`, pos.x, lblY);
      });

      // Animated flowing charges when switch is closed
      if (sw) {
        const segW = rx - lx;
        const segH = by - ty;
        const perim = 2 * (segW + segH);
        for (let i = 0; i < 12; i++) {
          const d = (time * 105 + (i * perim) / 12) % perim;
          let ex, ey;
          if (d < segW) { ex = lx + d; ey = ty; }
          else if (d < segW + segH) { ex = rx; ey = ty + (d - segW); }
          else if (d < 2 * segW + segH) { ex = rx - (d - segW - segH); ey = by; }
          else { ex = lx; ey = by - (d - 2 * segW - segH); }
          ctx.fillStyle = BLUE;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(ex, ey, 4.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
      break;
    }

    case 'watercycle': {
      const { evap, cloud, rain } = params;
      ctx.save();
      roundRect(ctx, 14, 14, w - 28, h - 28, 16);
      ctx.clip();

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 14, 0, h * 0.72);
      sky.addColorStop(0, '#bae6fd');
      sky.addColorStop(1, '#f0f9ff');
      ctx.fillStyle = sky;
      ctx.fillRect(14, 14, w - 28, h - 28);

      // Sun with animated rays
      const sunX = w * 0.16;
      const sunY = h * 0.24;
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(time * 0.45);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.6;
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI * 2) / 10;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
        ctx.lineTo(Math.cos(a) * 33, Math.sin(a) * 33);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
      ctx.fill();

      // Mountain & green hill on right
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(w * 0.56, h * 0.76);
      ctx.lineTo(w * 0.75, h * 0.44);
      ctx.lineTo(w * 0.96, h * 0.76);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.moveTo(w * 0.48, h * 0.96);
      ctx.quadraticCurveTo(w * 0.66, h * 0.62, w - 14, h * 0.68);
      ctx.lineTo(w - 14, h - 14);
      ctx.closePath();
      ctx.fill();

      // River runoff back to ocean when raining
      if (rain > 0) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.74, h * 0.66);
        ctx.quadraticCurveTo(w * 0.64, h * 0.72, w * 0.54, h * 0.76);
        ctx.stroke();
      }

      // Animated Ocean on left
      const oceanTop = h * 0.72;
      const oceanGrad = ctx.createLinearGradient(0, oceanTop, 0, h - 14);
      oceanGrad.addColorStop(0, '#38bdf8');
      oceanGrad.addColorStop(1, '#0369a1');
      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.moveTo(14, h - 14);
      for (let x = 14; x <= w * 0.62; x += 8) {
        ctx.lineTo(x, oceanTop + Math.sin(x * 0.04 + time * 3.2) * 3);
      }
      ctx.lineTo(w * 0.62, h - 14);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Laut / Sumber Air', w * 0.28, h * 0.85);
      ctx.fillText('Daratan', w * 0.78, h * 0.85);

      // Evaporation wavy rising arrows
      if (evap > 0) {
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 3; i++) {
          const ax = w * (0.21 + i * 0.11);
          const off = (time * 36 + i * 18) % 52;
          const ay = oceanTop - 4 - off;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.quadraticCurveTo(ax - 6, ay - 10, ax, ay - 20);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(ax - 5, ay - 14);
          ctx.lineTo(ax, ay - 22);
          ctx.lineTo(ax + 5, ay - 14);
          ctx.stroke();
        }
        drawBadge(ctx, '1. Evaporasi (Menguap)', w * 0.31, h * 0.64, 'rgba(255,255,255,0.92)', '#0369a1', '#7dd3fc');
      }

      // Clouds (Kondensasi)
      if (cloud > 0) {
        const cx = w * 0.63 + Math.sin(time * 0.9) * 6;
        const cy = h * 0.25;
        ctx.fillStyle = rain > 0 ? '#64748b' : '#ffffff';
        ctx.strokeStyle = rain > 0 ? '#475569' : '#cbd5e1';
        ctx.lineWidth = 1.5;
        for (const [dx, dy, r] of [[-28, 6, 19], [-4, -8, 25], [24, -2, 22], [38, 8, 16], [4, 10, 20]]) {
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(ctx, '2. Kondensasi (Awan)', cx + 4, cy - 34, 'rgba(255,255,255,0.94)', SLATE, '#cbd5e1');
      }

      // Rain (Presipitasi)
      if (rain > 0) {
        ctx.strokeStyle = BLUE;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        for (let i = 0; i < 14; i++) {
          const rx = w * 0.53 + (i % 5) * 20 + Math.floor(i / 5) * 6;
          const ry = h * 0.35 + ((time * 105 + i * 23) % (h * 0.31));
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + 10);
          ctx.stroke();
        }
        drawBadge(ctx, '3. Presipitasi (Hujan)', w * 0.72, h * 0.5, 'rgba(239,246,255,0.95)', BLUE, '#93c5fd');
      }
      ctx.restore();
      break;
    }

    case 'solar': {
      const { planets, speed, focus } = params;
      const cx = w * 0.5;
      const cy = h * 0.53;
      // Deep space backdrop
      const spaceGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(w, h) * 0.72);
      spaceGrad.addColorStop(0, '#1e1b4b');
      spaceGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = spaceGrad;
      ctx.fillRect(0, 0, w, h);

      for (let s = 0; s < 36; s++) {
        const sx = ((s * 97 + 31) % 100) * 0.01 * w;
        const sy = ((s * 53 + 17) % 100) * 0.01 * h;
        const alpha = 0.3 + 0.6 * Math.abs(Math.sin(time * 1.6 + s));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (s % 2) + 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sun + pulsing corona
      const coronaR = 32 + Math.sin(time * 3) * 3;
      const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coronaR);
      sunGrad.addColorStop(0, '#fef9c3');
      sunGrad.addColorStop(0.55, '#f59e0b');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coronaR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx, cy, 15, 0, Math.PI * 2);
      ctx.fill();

      const planetMeta = [
        { name: 'Merkurius', color: '#cbd5e1', r: 4.5 },
        { name: 'Venus', color: '#fbbf24', r: 5.8 },
        { name: 'Bumi', color: '#38bdf8', r: 6.5 },
        { name: 'Mars', color: '#f87171', r: 5.2 },
        { name: 'Jupiter', color: '#fb923c', r: 9 },
        { name: 'Saturnus', color: '#facc15', r: 7.5, ring: true },
        { name: 'Uranus', color: '#22d3ee', r: 6.2 },
        { name: 'Neptunus', color: '#818cf8', r: 6.2 }
      ];
      const count = Math.min(8, Math.max(1, planets));
      const maxRx = Math.min(w * 0.43, h * 0.44);

      for (let i = 0; i < count; i++) {
        const pm = planetMeta[i];
        const orbitR = 30 + ((maxRx - 30) * (i + 1)) / count;
        const isFocus = focus === i + 1;
        ctx.strokeStyle = isFocus ? 'rgba(56, 189, 248, 0.72)' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = isFocus ? 2 : 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
        ctx.stroke();

        const ang = time * (0.55 + (count - i) * 0.14) * (speed * 0.48) + i * 1.15;
        const px = cx + Math.cos(ang) * orbitR;
        const py = cy + Math.sin(ang) * orbitR;

        if (pm.ring) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(-0.35);
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(0, 0, pm.r * 1.9, pm.r * 0.6, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = pm.color;
        ctx.beginPath();
        ctx.arc(px, py, pm.r, 0, Math.PI * 2);
        ctx.fill();

        // Label key planets cleanly
        if (count <= 4 || isFocus || i === 0 || i === 4 || i === 5 || i === 7) {
          ctx.fillStyle = isFocus ? '#7dd3fc' : 'rgba(226, 232, 240, 0.85)';
          ctx.font = `${isFocus ? '800' : '600'} 10px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(pm.name, px, py - pm.r - 5);
        }

        // Earth's Moon when Bumi is highlighted
        if (focus === 3 && i === 2) {
          ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(px, py, 16, 0, Math.PI * 2);
          ctx.stroke();
          const mx = px + Math.cos(time * 3.5) * 16;
          const my = py + Math.sin(time * 3.5) * 16;
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Bulan', mx + 14, my + 3);
        }
      }

      drawBadge(
        ctx,
        focus === 3 ? 'Matahari • Bumi & Bulan' : count <= 4 ? `${count} Planet Dalam Tata Surya` : '8 Planet Mengorbit Matahari',
        w * 0.5,
        h - 20,
        'rgba(15, 23, 42, 0.78)',
        '#f8fafc',
        'rgba(148, 163, 184, 0.45)'
      );
      break;
    }

    case 'particles': {
      const { state, temp, count } = params;
      const bw = Math.min(w * 0.52, 240);
      const bh = h * 0.56;
      const bx = w * 0.44 - bw / 2;
      const by = h * 0.14;

      // Glass container
      ctx.fillStyle = state === 2 ? 'rgba(224, 242, 254, 0.55)' : 'rgba(241, 245, 249, 0.85)';
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.6;
      roundRect(ctx, bx, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();

      // Liquid surface wave for state === 2
      if (state === 2) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.beginPath();
        ctx.moveTo(bx + 2, by + bh - 2);
        for (let x = bx + 2; x <= bx + bw - 2; x += 8) {
          ctx.lineTo(x, by + bh * 0.46 + Math.sin(x * 0.06 + time * 4) * 3);
        }
        ctx.lineTo(bx + bw - 2, by + bh - 2);
        ctx.closePath();
        ctx.fill();
      }

      // Particles
      const cols = 4;
      const n = Math.min(16, Math.max(4, count));
      const color = state === 1 ? BLUE : state === 2 ? GREEN : ROSE;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        let px, py;
        if (state === 1) {
          const gridW = (cols - 1) * 28;
          px = bx + (bw - gridW) / 2 + c * 28 + Math.sin(time * 13 * temp + i) * 1.7;
          py = by + bh - 24 - r * 26 + Math.cos(time * 12 * temp + i * 2) * 1.7;
        } else if (state === 2) {
          px = bx + 24 + ((c * ((bw - 48) / 3.2) + Math.sin(time * 2.6 * temp + i) * 16 + bw) % (bw - 48));
          py = by + bh * 0.55 + (r % 3) * 22 + Math.cos(time * 3.1 * temp + i) * 5;
        } else {
          px = bx + 18 + ((Math.sin(time * (1.8 + (i % 3) * 0.55) * temp + i * 1.7) * 0.5 + 0.5) * (bw - 36));
          py = by + 18 + ((Math.cos(time * (1.6 + (i % 4) * 0.45) * temp + i * 2.3) * 0.5 + 0.5) * (bh - 36));
        }
        pts.push({ x: px, y: py });
      }

      // Draw lattice bonds for solid
      if (state === 1) {
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.28)';
        ctx.lineWidth = 2;
        for (let i = 0; i < pts.length; i++) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          if (c + 1 < cols && i + 1 < pts.length) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
            ctx.stroke();
          }
          if (i + cols < pts.length) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[i + cols].x, pts[i + cols].y);
            ctx.stroke();
          }
        }
      }

      pts.forEach(p => {
        const g = ctx.createRadialGradient(p.x - 3, p.y - 3, 1.5, p.x, p.y, 9);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, color);
        g.addColorStop(1, color);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Heat source below container (cold/warm/hot flame)
      const heatY = by + bh + 18;
      if (temp >= 2) {
        const flames = temp === 3 ? 3 : 1;
        for (let f = 0; f < flames; f++) {
          const fx = bx + bw / 2 + (f - (flames - 1) / 2) * 28;
          const flick = Math.sin(time * 12 + f * 2) * 3;
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(fx - 9, heatY + 6);
          ctx.quadraticCurveTo(fx, heatY - 14 - flick, fx + 9, heatY + 6);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.moveTo(fx - 4, heatY + 6);
          ctx.quadraticCurveTo(fx, heatY - 5 - flick * 0.5, fx + 4, heatY + 6);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Thermometer gauge on right
      const tx = bx + bw + 44;
      const tTop = by + 16;
      const tH = bh - 30;
      ctx.fillStyle = '#e2e8f0';
      roundRect(ctx, tx - 6, tTop, 12, tH, 6);
      ctx.fill();
      const fillFrac = temp === 1 ? 0.25 : temp === 2 ? 0.58 : 0.92;
      const fillColor = temp === 1 ? '#38bdf8' : temp === 2 ? AMBER : ROSE;
      ctx.fillStyle = fillColor;
      roundRect(ctx, tx - 4, tTop + tH * (1 - fillFrac), 8, tH * fillFrac, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, tTop + tH + 6, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = SLATE;
      ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(temp === 1 ? 'Dingin' : temp === 2 ? 'Hangat' : 'Panas', tx, tTop - 8);

      const stateLabel = state === 1
        ? 'Padat: partikel rapat, teratur & bergetar'
        : state === 2
          ? 'Cair: partikel renggang & mengalir'
          : 'Gas: partikel bebas & bergerak cepat';
      drawBadge(ctx, stateLabel, w * 0.5, h - 22, '#ffffff', SLATE, '#e2d8da');
      break;
    }

    case 'organ': {
      const { mode, rate } = params;
      const cx = w * 0.5;
      const cy = h * 0.46;
      ctx.textAlign = 'center';

      if (mode === 1) {
        // Double circulation loop + beating heart
        const beat = 1 + Math.pow(Math.max(0, Math.sin(time * 3.8 * rate)), 4) * 0.14;
        const loopRx = Math.min(w * 0.29, 160);
        const loopRy = h * 0.27;

        // Left half (O2-rich red) and Right half (CO2-rich blue)
        ctx.lineWidth = 6;
        ctx.strokeStyle = 'rgba(217, 56, 90, 0.72)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, loopRx, loopRy, 0, -Math.PI / 2, Math.PI / 2, true);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(37, 99, 235, 0.65)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, loopRx, loopRy, 0, -Math.PI / 2, Math.PI / 2, false);
        ctx.stroke();

        // Top & bottom organ nodes
        drawBadge(ctx, 'Paru-paru (+O₂)', cx, cy - loopRy - 2, '#ecfeff', '#0369a1', '#7dd3fc');
        drawBadge(ctx, 'Seluruh Tubuh', cx, cy + loopRy + 2, '#fef2f2', ROSE_DARK, '#fda4af');

        // Flowing blood cells
        for (let i = 0; i < 8; i++) {
          const ang = -time * 1.4 * rate + (i * Math.PI * 2) / 8;
          const px = cx + Math.cos(ang) * loopRx;
          const py = cy + Math.sin(ang) * loopRy;
          const isLeft = px < cx;
          ctx.fillStyle = isLeft ? ROSE : BLUE;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(px, py, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Stylized beating heart in center
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(beat, beat);
        ctx.fillStyle = ROSE;
        ctx.strokeStyle = ROSE_DARK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 22);
        ctx.bezierCurveTo(-28, 6, -28, -20, -10, -20);
        ctx.bezierCurveTo(-3, -20, 0, -12, 0, -10);
        ctx.bezierCurveTo(0, -12, 3, -20, 10, -20);
        ctx.bezierCurveTo(28, -20, 28, 6, 0, 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawBadge(ctx, 'Jantung memompa darah kaya O₂ & nutrisi', cx, h - 20, '#ffffff', ROSE_DARK, '#fda4af');
      } else if (mode === 2) {
        // Breathing Lungs + Diaphragm + O2/CO2 particles
        const breathPhase = Math.sin(time * 2.4 * rate);
        const expand = 1 + breathPhase * 0.13;
        const isAlveolus = ctxText.includes('alveolus');

        // Trachea with rings
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.15);
        ctx.lineTo(cx, cy - 16);
        ctx.stroke();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        for (let y = h * 0.18; y < cy - 18; y += 8) {
          ctx.beginPath();
          ctx.moveTo(cx - 5, y);
          ctx.lineTo(cx + 5, y);
          ctx.stroke();
        }

        // Bronchi + Lungs
        for (const side of [-1, 1]) {
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 16);
          ctx.lineTo(cx + side * 34, cy);
          ctx.stroke();

          ctx.save();
          ctx.translate(cx + side * 42, cy + 6);
          ctx.scale(expand, expand);
          const lGrad = ctx.createRadialGradient(0, -10, 6, 0, 0, 48);
          lGrad.addColorStop(0, '#fbcfe8');
          lGrad.addColorStop(1, '#f472b6');
          ctx.fillStyle = lGrad;
          ctx.strokeStyle = ROSE;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(0, 0, 28, 44, side * 0.14, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Diaphragm curving below lungs
        const diaDip = breathPhase * 8;
        ctx.strokeStyle = ROSE_DARK;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 78, cy + 62);
        ctx.quadraticCurveTo(cx, cy + 44 + diaDip, cx + 78, cy + 62);
        ctx.stroke();

        // Animated O2 particles entering during inhale
        const particleY = h * 0.12 + ((time * 42) % 34);
        ctx.fillStyle = BLUE;
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(breathPhase >= 0 ? 'O₂ ↓' : 'CO₂ ↑', cx + 26, particleY);

        if (isAlveolus) {
          drawBadge(ctx, 'Alveolus: O₂ masuk darah ↔ CO₂ keluar', cx, h - 20, '#eff6ff', BLUE, '#93c5fd');
        } else {
          drawBadge(
            ctx,
            breathPhase >= 0 ? 'Inspirasi: Paru-paru mengembang (O₂ masuk)' : 'Ekspirasi: Paru-paru mengempis (CO₂ keluar)',
            cx,
            h - 20,
            '#ffffff',
            SLATE,
            '#e2d8da'
          );
        }
      } else {
        // Digestive tract: Kerongkongan -> Lambung -> Usus Halus
        const pathPts = [
          { x: cx - 10, y: h * 0.14 },
          { x: cx - 10, y: h * 0.34 },
          { x: cx + 24, y: h * 0.44 },
          { x: cx - 22, y: h * 0.56 },
          { x: cx + 24, y: h * 0.66 },
          { x: cx - 8, y: h * 0.76 }
        ];
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pathPts[0].x, pathPts[0].y);
        for (let i = 1; i < pathPts.length; i++) {
          ctx.lineTo(pathPts[i].x, pathPts[i].y);
        }
        ctx.stroke();

        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Labels on sides
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = SLATE;
        ctx.textAlign = 'left';
        ctx.fillText('1. Kerongkongan', cx + 38, h * 0.25);
        ctx.fillText('2. Lambung', cx + 44, h * 0.45);
        ctx.fillText('3. Usus Halus (serap nutrisi)', cx + 44, h * 0.66);

        // Animated food bolus transforming into green nutrient particles
        const prog = (time * 0.38 * rate) % 1;
        const segFloat = prog * (pathPts.length - 1);
        const segIdx = Math.min(pathPts.length - 2, Math.floor(segFloat));
        const segT = segFloat - segIdx;
        const bx = lerp(pathPts[segIdx].x, pathPts[segIdx + 1].x, segT);
        const by = lerp(pathPts[segIdx].y, pathPts[segIdx + 1].y, segT);

        ctx.fillStyle = prog > 0.55 ? GREEN : ROSE;
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
        ctx.fill();
        if (prog > 0.55) {
          for (let k = 0; k < 3; k++) {
            const ang = time * 4 + k * 2.1;
            ctx.fillStyle = 'rgba(5, 150, 105, 0.75)';
            ctx.beginPath();
            ctx.arc(bx + Math.cos(ang) * 16, by + Math.sin(ang) * 12, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        drawBadge(
          ctx,
          ctxText.includes('usus halus')
            ? 'Usus halus menyerap sari nutrisi ke darah'
            : 'Pencernaan mengolah makanan menjadi sari nutrisi',
          cx,
          h - 20,
          '#ecfdf5',
          '#065f46',
          '#6ee7b7'
        );
      }
      break;
    }

    default:
      return false;
  }
  return true;
}
