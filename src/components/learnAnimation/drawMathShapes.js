import { ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, clamp01, easeOutCubic, easeOutBack, roundRect } from './helpers.js';

export function drawMathShape(ctx, w, h, visual, frame, params, rawT, smoothT, time) {
  switch (visual) {
    case 'dots': {
      const n = params.n;
      const cols = Math.min(10, Math.max(5, n));
      const rows = Math.ceil(n / cols);
      const spacingX = Math.min(44, (w - 80) / Math.max(1, cols));
      const spacingY = Math.min(48, (h - 70) / Math.max(1, rows));
      const startX = w / 2 - ((Math.min(n, cols) - 1) * spacingX) / 2;
      const startY = h / 2 - ((rows - 1) * spacingY) / 2 + 8;

      for (let i = 0; i < n; i++) {
        const itemT = easeOutBack(clamp01(rawT * 1.8 - i * 0.055));
        if (itemT <= 0.01) continue;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bob = Math.sin(time * 3.5 + i * 0.7) * 2.5;
        const cx = startX + col * spacingX;
        const cy = startY + row * spacingY + bob;
        const rad = 15.5 * itemT;

        ctx.fillStyle = 'rgba(44, 30, 34, 0.12)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 16, rad * 0.85, 4, 0, 0, Math.PI * 2);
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
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), cx, cy + 0.5);
      }
      ctx.textBaseline = 'alphabetic';
      break;
    }

    case 'coins': {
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

    case 'clock': {
      const cx = w / 2;
      const cy = h / 2 + 8;
      const r = Math.min(w, h) * 0.34;
      const pulse = 1 + Math.sin(time * 2.5) * 0.01;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);

      ctx.fillStyle = 'rgba(44, 30, 34, 0.1)';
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

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) {
        const rad = ((i * 30 - 90) * Math.PI) / 180;
        ctx.fillText(String(i), (r - 18) * Math.cos(rad), (r - 18) * Math.sin(rad));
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
      ctx.lineTo(r * 0.52 * Math.cos(hRad), r * 0.52 * Math.sin(hRad));
      ctx.stroke();

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.74 * Math.cos(mRad), r * 0.74 * Math.sin(mRad));
      ctx.stroke();

      const secRad = ((time * 60 - 90) * Math.PI) / 180;
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.78 * Math.cos(secRad), r * 0.78 * Math.sin(secRad));
      ctx.stroke();

      ctx.fillStyle = ROSE_DARK;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.textBaseline = 'alphabetic';
      break;
    }

    case 'shapes': {
      const name = params.name;
      const cx = w / 2;
      const cy = h / 2 + 10;
      const scale = 0.84 + 0.16 * easeOutBack(rawT);
      const floatY = Math.sin(time * 3) * 4;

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

    case 'bars': {
      const data = params.nums;
      const max = Math.max(...data, 1);
      const count = data.length;
      const barW = Math.min(56, (w - 120) / Math.max(1, count * 1.45));
      const gap = barW * 0.45;
      const totalW = count * barW + (count - 1) * gap;
      const startX = (w - totalW) / 2;
      const baseY = h - 42;
      const maxH = h - 102;
      const palette = [ROSE, BLUE, AMBER, GREEN];

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX - 20, baseY);
      ctx.lineTo(startX + totalW + 20, baseY);
      ctx.stroke();

      data.forEach((n, i) => {
        // Batang tumbuh berurutan dari bawah, label ikut dihitung naik.
        const grow = easeOutCubic(clamp01(rawT * 1.4 - i * 0.08));
        const bh = Math.max(4, (n / max) * maxH * grow);
        const bx = startX + i * (barW + gap);
        const by = baseY - bh;
        ctx.fillStyle = palette[i % palette.length];
        roundRect(ctx, bx, by, barW, bh, 8);
        ctx.fill();

        ctx.fillStyle = SLATE;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(Math.round(n * grow)), bx + barW / 2, by - 8);
      });
      break;
    }

    case 'venn': {
      const cy = h * 0.54;
      const r = Math.min(w * 0.17, h * 0.31);
      const cxA = w * 0.5 - r * 0.68;
      const cxB = w * 0.5 + r * 0.68;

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

      ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = BLUE;
      ctx.fillText('A', cxA - r * 0.45, cy - r - 8);
      ctx.fillStyle = '#b45309';
      ctx.fillText('B', cxB + r * 0.45, cy - r - 8);

      ctx.fillStyle = SLATE;
      ctx.fillText(String(Math.round(params.a)), cxA - r * 0.35, cy + 5);
      ctx.fillText(String(Math.round(params.b)), cxB + r * 0.35, cy + 5);

      ctx.fillStyle = ROSE_DARK;
      ctx.font = '900 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(String(Math.round(params.ab)), w * 0.5, cy + 5);
      break;
    }

    case 'coordinate': {
      const cx = w * 0.5;
      const cy = h * 0.54;
      const stepX = Math.min(28, (w - 84) / 12);
      const stepY = Math.min(20, (h - 60) / 12);
      const px = v => cx + v * stepX;
      const py = v => cy - v * stepY;

      ctx.strokeStyle = '#e2d8da';
      ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(px(i), py(6));
        ctx.lineTo(px(i), py(-6));
        ctx.moveTo(px(-6), py(i));
        ctx.lineTo(px(6), py(i));
        ctx.stroke();
      }

      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px(-6.3), cy);
      ctx.lineTo(px(6.3), cy);
      ctx.moveTo(cx, py(-6.3));
      ctx.lineTo(cx, py(6.3));
      ctx.stroke();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = BLUE;
      ctx.fillText('X', px(6.5), cy + 4);
      ctx.fillText('Y', cx + 8, py(6.1));

      if (params.points.length > 1) {
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        params.points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        });
        ctx.stroke();
      }

      params.points.forEach(p => {
        const tx = px(p.x);
        const ty = py(p.y);
        ctx.fillStyle = 'rgba(217, 56, 90, 0.22)';
        ctx.beginPath();
        ctx.arc(tx, ty, 12 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = ROSE;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ROSE_DARK;
        ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`(${Math.round(p.x)}, ${Math.round(p.y)})`, tx, ty - 14);
      });
      break;
    }

    case 'triangle': {
      const { a, b, c } = params;
      const scale = Math.min((w * 0.45) / Math.max(a, 1), (h * 0.56) / Math.max(b, 1));
      const x0 = w * 0.5 - (a * scale) / 2;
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

      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.fillText(`a = ${Math.round(a)}`, (x0 + x1) / 2, y0 + 20);
      ctx.textAlign = 'right';
      ctx.fillText(`b = ${Math.round(b)}`, x0 - 10, (y0 + y1) / 2);
      ctx.textAlign = 'center';
      ctx.fillStyle = ROSE_DARK;
      ctx.fillText(`c = ${Math.round(c)}`, (x0 + x1) / 2 + 28, (y0 + y1) / 2 - 6);
      break;
    }

    case 'parabola': {
      const { a, b, c } = params;
      const cx = x => w * 0.5 + x * (w * 0.11);
      const cy = y => h * 0.6 - y * (h * 0.085);

      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(28, cy(0));
      ctx.lineTo(w - 28, cy(0));
      ctx.moveTo(cx(0), 26);
      ctx.lineTo(cx(0), h - 22);
      ctx.stroke();

      const vx = a !== 0 ? -b / (2 * a) : 0;
      const vy = a !== 0 ? c - (b * b) / (4 * a) : c;

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx(vx), 26);
      ctx.lineTo(cx(vx), h - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = ROSE;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      let started = false;
      for (let x = -3.2; x <= 3.201; x += 0.1) {
        const px = cx(x);
        const py = cy(a * x * x + b * x + c);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      ctx.fillStyle = ROSE_DARK;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx(vx), cy(vy), 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Puncak (${vx.toFixed(1)}, ${vy.toFixed(1)})`, cx(vx), cy(vy) - 14);
      break;
    }

    case 'angle': {
      const deg = params.deg;
      const rad = (deg * Math.PI) / 180;
      const vx = w * 0.36;
      const vy = h * 0.74;
      const len = Math.min(w * 0.44, h * 0.56);
      const ex = vx + len * Math.cos(rad);
      const ey = vy - len * Math.sin(rad);
      const arcR = 54;

      ctx.fillStyle = 'rgba(217, 56, 90, 0.14)';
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
