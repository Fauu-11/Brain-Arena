import { drawNumberlineScene } from './drawNumberline.js';
import { drawFractionScene } from './drawFraction.js';
import { drawGridOrDecimalScene } from './drawGridDecimal.js';
import { drawMathShape } from './drawMathShapes.js';
import { drawScienceVisual } from './drawScience.js';

export function drawMainCanvas(ctx, w, h, frame, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, customState, prevParams, destParams) {
  ctx.clearRect(0, 0, w, h);
  const visual = frame.visual || 'grid';

  if (visual !== 'solar') {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#ffffff');
    bgGrad.addColorStop(1, '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle modern lab dot-grid
    ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
    for (let gx = 20; gx < w; gx += 24) {
      for (let gy = 20; gy < h; gy += 24) {
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }
    }
  }
  if (visual === 'numberline') {
    drawNumberlineScene(ctx, w, h, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, prevParams, destParams);
    return;
  }
  if (visual === 'fraction') {
    drawFractionScene(ctx, w, h, params, rawT, smoothT, time, customState?.fraction, prevParams, destParams);
    return;
  }
  if (visual === 'grid') {
    if (Number.isFinite(params?.coordX) && Number.isFinite(params?.coordY)) {
      drawMathShape(ctx, w, h, 'coordinate', frame, { points: [{ x: params.coordX, y: params.coordY }] }, rawT, smoothT, time);
    } else {
      drawGridOrDecimalScene(ctx, w, h, params, rawT, customState?.decimal);
    }
    return;
  }
  if (drawMathShape(ctx, w, h, visual, frame, params, rawT, smoothT, time)) return;
  if (drawScienceVisual(ctx, w, h, visual, params, time)) return;
  drawGridOrDecimalScene(ctx, w, h, params, rawT, null);
}
