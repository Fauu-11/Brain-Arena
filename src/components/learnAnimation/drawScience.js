import { ROSE, ROSE_DARK, BLUE, GREEN, SLATE, lerp, roundRect } from './helpers.js';

export function drawScienceVisual(ctx, w, h, visual, params, time) {
  switch (visual) {
    case 'circuit': {
      const { sw, bulbs } = params;
      const lx = w * 0.22;
      const rx = w * 0.78;
      const ty = h * 0.24;
      const by = h * 0.74;
      // Wire loop
      ctx.strokeStyle = sw ? '#d97706' : '#94a3b8';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.strokeRect(lx, ty, rx - lx, by - ty);

      // Battery on left
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(lx - 22, h * 0.42, 44, 52);
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(lx - 22, h * 0.42, 44, 52);
      ctx.fillStyle = ROSE_DARK;
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('+', lx, h * 0.42 + 16);
      ctx.fillText('−', lx, h * 0.42 + 44);

      // Switch on top
      const sx1 = w * 0.42;
      const sx2 = w * 0.58;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx1 - 6, ty - 14, sx2 - sx1 + 12, 28);
      ctx.strokeStyle = sw ? GREEN : ROSE;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sx1, ty);
      ctx.lineTo(sx2, sw ? ty : ty - 22);
      ctx.stroke();
      ctx.fillStyle = SLATE;
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(sw ? 'Sakelar Tertutup' : 'Sakelar Terbuka', w * 0.5, ty - 28);

      // Bulbs on right / bottom
      const count = Math.min(2, bulbs);
      for (let b = 0; b < count; b++) {
        const bx = count === 1 ? rx : w * (0.38 + b * 0.24);
        const bulbY = count === 1 ? h * 0.49 : by;
        if (sw) {
          const glow = 24 + Math.sin(time * 6 + b) * 4;
          const grad = ctx.createRadialGradient(bx, bulbY, 4, bx, bulbY, glow);
          grad.addColorStop(0, 'rgba(250, 204, 21, 0.95)');
          grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(bx, bulbY, glow, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = sw ? '#fde047' : '#e2e8f0';
        ctx.strokeStyle = SLATE;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(bx, bulbY, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Flowing electrons when switch is closed
      if (sw) {
        const perim = 2 * ((rx - lx) + (by - ty));
        for (let i = 0; i < 10; i++) {
          const d = ((time * 110 + (i * perim) / 10) % perim);
          let ex, ey;
          if (d < rx - lx) { ex = lx + d; ey = ty; }
          else if (d < (rx - lx) + (by - ty)) { ex = rx; ey = ty + (d - (rx - lx)); }
          else if (d < 2 * (rx - lx) + (by - ty)) { ex = rx - (d - (rx - lx) - (by - ty)); ey = by; }
          else { ex = lx; ey = by - (d - 2 * (rx - lx) - (by - ty)); }
          ctx.fillStyle = BLUE;
          ctx.beginPath();
          ctx.arc(ex, ey, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'watercycle': {
      const { evap, cloud, rain } = params;
      // Sun
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(w * 0.16, h * 0.22, 22, 0, Math.PI * 2);
      ctx.fill();
      // Ocean
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(24, h * 0.74, w - 48, h * 0.2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Laut / Sumber Air', w * 0.5, h * 0.86);

      // Evaporation arrows
      if (evap > 0) {
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 3; i++) {
          const ax = w * (0.28 + i * 0.1);
          const off = (time * 38 + i * 16) % 44;
          const ay = h * 0.72 - off;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ax, ay - 22);
          ctx.lineTo(ax - 5, ay - 15);
          ctx.moveTo(ax, ay - 22);
          ctx.lineTo(ax + 5, ay - 15);
          ctx.stroke();
        }
        ctx.fillStyle = '#0369a1';
        ctx.fillText('Penguapan', w * 0.38, h * 0.67);
      }

      // Clouds
      if (cloud > 0) {
        const cx = w * 0.62;
        const cy = h * 0.26;
        ctx.fillStyle = rain > 0 ? '#94a3b8' : '#e2e8f0';
        for (const [dx, dy, r] of [[-26, 4, 18], [0, -6, 24], [26, 4, 18], [0, 8, 20]]) {
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = SLATE;
        ctx.fillText('Kondensasi (Awan)', cx, cy - 34);
      }

      // Rain
      if (rain > 0) {
        ctx.strokeStyle = BLUE;
        ctx.lineWidth = 2.2;
        for (let i = 0; i < 12; i++) {
          const rx = w * 0.5 + (i % 4) * 24;
          const ry = h * 0.36 + ((time * 95 + i * 27) % (h * 0.36));
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + 10);
          ctx.stroke();
        }
        ctx.fillStyle = BLUE;
        ctx.fillText('Presipitasi (Hujan)', w * 0.72, h * 0.55);
      }
      break;
    }

    case 'solar': {
      const { planets, speed, focus } = params;
      const cx = w * 0.5;
      const cy = h * 0.52;
      // Deep space cosmic backdrop + twinkling stars
      const spaceGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(w, h) * 0.7);
      spaceGrad.addColorStop(0, '#1e1b4b');
      spaceGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = spaceGrad;
      ctx.fillRect(0, 0, w, h);
      for (let s = 0; s < 28; s++) {
        const sx = ((s * 97 + 31) % 100) * 0.01 * w;
        const sy = ((s * 53 + 17) % 100) * 0.01 * h;
        const alpha = 0.35 + 0.5 * Math.abs(Math.sin(time * 1.6 + s));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (s % 2) + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sun + Corona
      const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
      sunGrad.addColorStop(0, '#fef9c3');
      sunGrad.addColorStop(0.55, '#f59e0b');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fill();

      const palette = ['#cbd5e1', '#fbbf24', '#38bdf8', '#f87171', '#fb923c', '#facc15', '#22d3ee', '#818cf8'];
      const count = Math.min(8, Math.max(1, planets));
      const maxR = Math.min(w * 0.42, h * 0.42);
      for (let i = 0; i < count; i++) {
        const orbitR = 32 + ((maxR - 32) * (i + 1)) / count;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
        ctx.stroke();

        const ang = time * (0.7 + (count - i) * 0.16) * (speed * 0.5) + i * 1.1;
        const px = cx + Math.cos(ang) * orbitR;
        const py = cy + Math.sin(ang) * orbitR;
        ctx.fillStyle = palette[i % palette.length];
        ctx.beginPath();
        ctx.arc(px, py, i === 4 ? 8 : 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (focus === 3 && i === 2) {
          const mx = px + Math.cos(time * 3.5) * 14;
          const my = py + Math.sin(time * 3.5) * 14;
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(mx, my, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'particles': {
      const { state, temp, count } = params;
      const bw = Math.min(w * 0.62, 260);
      const bh = h * 0.66;
      const bx = (w - bw) / 2;
      const by = h * 0.14;
      ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
      ctx.strokeStyle = SLATE;
      ctx.lineWidth = 2.5;
      roundRect(ctx, bx, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();

      const cols = 4;
      const n = Math.min(16, Math.max(4, count));
      const color = state === 1 ? BLUE : state === 2 ? GREEN : ROSE;
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        let px, py;
        if (state === 1) {
          // Solid: tight vibrating lattice at bottom
          px = bx + bw * 0.28 + c * 28 + Math.sin(time * 12 * temp + i) * 1.8;
          py = by + bh - 26 - r * 26 + Math.cos(time * 11 * temp + i * 2) * 1.8;
        } else if (state === 2) {
          // Liquid: flowing in lower half
          px = bx + 24 + ((c * 54 + Math.sin(time * 2.5 * temp + i) * 18 + bw) % (bw - 48));
          py = by + bh * 0.55 + r * 20 + Math.cos(time * 3 * temp + i) * 4;
        } else {
          // Gas: fast motion throughout box
          px = bx + 18 + ((Math.sin(time * (1.8 + (i % 3) * 0.5) * temp + i * 1.7) * 0.5 + 0.5) * (bw - 36));
          py = by + 18 + ((Math.cos(time * (1.5 + (i % 4) * 0.4) * temp + i * 2.3) * 0.5 + 0.5) * (bh - 36));
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 8.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = SLATE;
      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      const stateLabel = state === 1 ? 'Padat: partikel rapat & bergetar' : state === 2 ? 'Cair: partikel renggang & mengalir' : 'Gas: partikel bebas & menyebar';
      ctx.fillText(stateLabel, w * 0.5, by + bh + 24);
      break;
    }

    case 'organ': {
      const { mode, rate } = params;
      const cx = w * 0.5;
      const cy = h * 0.48;
      ctx.textAlign = 'center';
      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      if (mode === 1) {
        // Pulsing Heart + Blood circulation loop
        const beat = 1 + Math.sin(time * 4 * rate) * 0.1;
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.28, h * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const ang = time * 1.8 * rate + (i * Math.PI) / 3;
          ctx.fillStyle = i % 2 === 0 ? ROSE : BLUE;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * h * 0.26, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(beat, beat);
        ctx.fillStyle = ROSE;
        ctx.beginPath();
        ctx.arc(-10, -6, 14, 0, Math.PI * 2);
        ctx.arc(10, -6, 14, 0, Math.PI * 2);
        ctx.moveTo(-23, -1);
        ctx.lineTo(0, 24);
        ctx.lineTo(23, -1);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = ROSE_DARK;
        ctx.fillText('Jantung memompa darah ke seluruh tubuh', cx, h * 0.88);
      } else if (mode === 2) {
        // Breathing Lungs
        const expand = 1 + Math.sin(time * 2.5 * rate) * 0.14;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.16);
        ctx.lineTo(cx, cy - 16);
        ctx.stroke();
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(cx + side * 38, cy + 8);
          ctx.scale(expand, expand);
          ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
          ctx.strokeStyle = ROSE;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, 26, 40, side * 0.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = SLATE;
        ctx.fillText('Paru-paru mengembang saat menghirup O₂', cx, h * 0.88);
      } else {
        // Digestive flow
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.18);
        ctx.lineTo(cx, h * 0.36);
        ctx.quadraticCurveTo(cx + 46, h * 0.48, cx, h * 0.58);
        ctx.quadraticCurveTo(cx - 46, h * 0.68, cx + 22, h * 0.76);
        ctx.stroke();
        const prog = (time * 0.45 * rate) % 1;
        const bx = cx + Math.sin(prog * Math.PI * 2) * 26;
        const by = lerp(h * 0.18, h * 0.76, prog);
        ctx.fillStyle = GREEN;
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = SLATE;
        ctx.fillText('Pencernaan mengolah makanan menjadi sari nutrisi', cx, h * 0.9);
      }
      break;
    }

    default:
      return false;
  }
  return true;
}
