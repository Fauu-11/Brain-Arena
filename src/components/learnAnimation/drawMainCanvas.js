import { drawNumberlineScene } from './drawNumberline.js';
import { drawFractionScene } from './drawFraction.js';
import { drawGridOrDecimalScene } from './drawGridDecimal.js';
import { drawMathShape } from './drawMathShapes.js';
import { drawScienceVisual } from './drawScience.js';
import { drawScienceTopicScene } from './drawScienceTopics.js';

export function drawMainCanvas(
  ctx, w, h, frame, params, rawT, smoothT, time, dt, simState,
  frameIdx, totalFrames, customState, prevParams, destParams, sceneMeta = null
) {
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

  // Dedicated 5 core science renderers (circuit, watercycle, solar, particles, organ)
  if (drawScienceVisual(ctx, w, h, visual, params, time, frame, sceneMeta)) return;

  // Dedicated topic-matched IPA visuals (only when not in custom free-explore override)
  if (!customState && drawScienceTopicScene(ctx, w, h, visual, frame, params, rawT, smoothT, time, sceneMeta)) {
    return;
  }

  if (visual === 'numberline') {
    drawNumberlineScene(ctx, w, h, params, rawT, smoothT, time, dt, simState, frameIdx, totalFrames, prevParams, destParams, frame, sceneMeta);
    return;
  }
  if (visual === 'fraction') {
    drawFractionScene(ctx, w, h, params, rawT, smoothT, time, customState?.fraction, prevParams, destParams, frame, sceneMeta);
    return;
  }
  if (visual === 'grid') {
    if (Number.isFinite(params?.coordX) && Number.isFinite(params?.coordY)) {
      drawMathShape(ctx, w, h, 'coordinate', frame, { points: [{ x: params.coordX, y: params.coordY }] }, rawT, smoothT, time, sceneMeta);
    } else {
      drawGridOrDecimalScene(ctx, w, h, params, rawT, customState?.decimal, time, frame, sceneMeta);
    }
    return;
  }
  if (drawMathShape(ctx, w, h, visual, frame, params, rawT, smoothT, time, sceneMeta)) return;
  drawGridOrDecimalScene(ctx, w, h, params, rawT, null, time, frame, sceneMeta);
}
