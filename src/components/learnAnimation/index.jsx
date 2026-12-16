import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../Icon.jsx';
import {
  ROSE, ROSE_DARK, BLUE, AMBER, GREEN, SLATE, MUTED, TRANSITION_MS, HOLD_MS,
  clamp01, clamp, lcm, fmtComma, easeInOutCubic, SoundFX, parseAnimParams, interpAnimParams
} from './helpers.js';
import { drawMainCanvas } from './drawMainCanvas.js';

export default function LearnAnimation({ animation }) {
  const frames = useMemo(() => (Array.isArray(animation?.frames) ? animation.frames : []), [animation?.frames]);
  const [frame, setFrame] = useState(0);
  const [prev, setPrev] = useState(frames[0] || null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Mode Coba Sendiri & Kuis Mini
  const [exploreMode, setExploreMode] = useState(false);
  const [customVal, setCustomVal] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(null);

  const canvasRef = useRef(null);
  const confettiRef = useRef(null);
  const liveRef = useRef({
    frame: 0,
    prev: frames[0] || null,
    progress: 0,
    time: 0,
    lastTs: 0,
    bubbles: [],
    confetti: [],
    firstAnchor: null,
    customState: null
  });
  const progressBarRef = useRef(null);

  liveRef.current.frame = frame;
  liveRef.current.prev = prev;
  liveRef.current.progress = progress;
  liveRef.current.customState = exploreMode ? customVal : null;

  const baseFrame = frames[frame] || frames[0];

  // Susun frame efektif (mendukung Coba Sendiri secara langsung)
  const effectiveFrame = useMemo(() => {
    if (!baseFrame) return null;
    if (!exploreMode || !customVal) return baseFrame;
    if (customVal.rawValue !== undefined) {
      return { ...baseFrame, value: customVal.rawValue };
    }
    return baseFrame;
  }, [baseFrame, exploreMode, customVal]);

  const effectivePrev = useMemo(() => {
    if (!prev) return null;
    if (!exploreMode || !customVal) return prev;
    if (customVal.prevRawValue !== undefined) {
      return { ...prev, value: customVal.prevRawValue };
    }
    return effectiveFrame;
  }, [prev, exploreMode, customVal, effectiveFrame]);

  // Buat soal Kuis Mini otomatis dari frame bab aktif
  const quizQuestions = useMemo(() => {
    if (frames.length === 0) return [];
    const list = [];
    const f0 = frames[0];
    const fLast = frames[frames.length - 1];

    if (fLast && fLast.value) {
      const rawVal = String(fLast.value);
      const ansVal = rawVal.includes(':') && /^-?\d+-\d+:-?\d+$/.test(rawVal) ? rawVal.split(':')[1] : rawVal;
      const distractors = [
        ansVal.replace(/-?\d+/, m => String(Number(m) + 2)),
        ansVal.replace(/-?\d+/, m => String(Number(m) - 1)),
        '0'
      ].filter((v, idx, arr) => v !== ansVal && arr.indexOf(v) === idx);
      const rawOptions = [ansVal, ...distractors.slice(0, 3)];
      const padPool = frames.map(f => String(f.value)).concat(['1', '2', '3', '4', '5', '10']);
      while (rawOptions.length < 4) {
        const cand = padPool.find(v => !rawOptions.includes(v));
        if (!cand) break;
        rawOptions.push(cand);
      }
      const shift = frames.length % rawOptions.length;
      const options = rawOptions.map((_, i) => rawOptions[(i + shift) % rawOptions.length]);
      list.push({
        q: `Berdasarkan simulasi "${animation?.title || 'materi ini'}", berapakah nilai visual pada langkah akhir?`,
        options,
        ans: options.indexOf(ansVal),
        explain: fLast.caption
      });
    }

    if (frames.length >= 2) {
      const target = frames[Math.min(1, frames.length - 1)];
      const others = frames
        .filter((_, idx) => idx !== Math.min(1, frames.length - 1))
        .map(f => f.caption)
        .slice(0, 2);
      const options = [target.caption, ...others];
      if (options.length >= 2) {
        list.push({
          q: `Apa yang terjadi pada Langkah ${Math.min(2, frames.length)} dalam simulasi ini?`,
          options,
          ans: 0,
          explain: `Tepat sekali! ${target.caption}`
        });
      }
    }

    if (f0) {
      list.push({
        q: `Pada langkah pertama simulasi, pernyataan mana yang benar?`,
        options: [
          f0.caption,
          'Simulasi langsung melompat ke hasil akhir tanpa proses.',
          'Semua nilai pada garis atau bidang dimulai dari tak hingga.'
        ],
        ans: 0,
        explain: f0.caption
      });
    }
    return list;
  }, [frames, animation?.title]);

  const playStepSound = useCallback(targetIdx => {
    const tf = frames[targetIdx];
    if (!tf) return;
    if (tf.visual === 'numberline' && String(tf.value).includes('-')) {
      SoundFX.playBubble(soundEnabled);
    } else if (tf.visual === 'fraction') {
      SoundFX.playSlice(soundEnabled);
    } else if (targetIdx === frames.length - 1) {
      SoundFX.playChime(soundEnabled);
    } else {
      SoundFX.playPop(soundEnabled);
    }
  }, [frames, soundEnabled]);

  const goTo = useCallback(next => {
    const i = Math.max(0, Math.min(next, frames.length - 1));
    setPrev(frames[frame] || null);
    setFrame(i);
    setProgress(0);
    liveRef.current.bubbles = [];
    playStepSound(i);
  }, [frames, frame, playStepSound]);

  // Transisi antar-frame
  useEffect(() => {
    if (typeof requestAnimationFrame !== 'function') return undefined;
    if (typeof performance === 'undefined' || typeof performance.now !== 'function') return undefined;
    let raf = 0;
    const start = performance.now();
    const dur = TRANSITION_MS / speed;
    const tick = now => {
      const p = Math.min(1, (now - start) / dur);
      liveRef.current.progress = p;
      if (progressBarRef.current && frames.length > 0) {
        progressBarRef.current.style.width = `${((frame + p) / frames.length) * 100}%`;
      }
      if (p < 1) raf = requestAnimationFrame(tick);
      else setProgress(1);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf);
    };
  }, [frame, frames.length, speed, exploreMode, customVal]);

  // Putar otomatis
  useEffect(() => {
    if (!playing || quizMode || frame >= frames.length - 1) return undefined;
    const id = setTimeout(() => {
      if (frame + 1 >= frames.length - 1) setPlaying(false);
      goTo(frame + 1);
    }, HOLD_MS / speed);
    return () => clearTimeout(id);
  }, [playing, quizMode, frame, frames.length, speed, goTo]);

  // Loop Canvas 60 FPS
  useEffect(() => {
    const canvas = canvasRef.current;
    // Di lingkungan tanpa canvas sungguhan (mis. test renderer) ref bukan
    // elemen canvas: jangan panggil getContext supaya tidak crash.
    if (!canvas || typeof canvas.getContext !== 'function' || frames.length === 0 || quizMode) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent || parent.clientWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const loop = ts => {
      const st = liveRef.current;
      if (!st.lastTs) st.lastTs = ts;
      const dt = Math.min((ts - st.lastTs) / 1000, 0.05);
      st.lastTs = ts;
      st.time += dt;

      const cur = effectiveFrame || frames[st.frame] || frames[0];
      const prv = effectivePrev || st.prev;
      const rawT = clamp01(st.progress);
      const smoothT = easeInOutCubic(rawT);
      const params = interpAnimParams(cur.visual, prv, cur, smoothT);
      const prevParams = parseAnimParams(cur.visual, prv ? prv.value : undefined);
      const destParams = parseAnimParams(cur.visual, cur.value);

      drawMainCanvas(
        ctx,
        canvas.clientWidth,
        canvas.clientHeight,
        cur,
        params,
        rawT,
        smoothT,
        st.time,
        dt,
        st,
        st.frame,
        frames.length,
        st.customState,
        prevParams,
        destParams,
        { animation, frames, frameIdx: st.frame, totalFrames: frames.length }
      );
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [animation, frames, effectiveFrame, effectivePrev, quizMode]);

  // Loop Konfeti Kuis Mini
  useEffect(() => {
    const cCanvas = confettiRef.current;
    if (!cCanvas || typeof cCanvas.getContext !== 'function' || !quizMode || liveRef.current.confetti.length === 0) return undefined;
    const cCtx = cCanvas.getContext('2d');
    if (!cCtx) return undefined;

    const resize = () => {
      const parent = cCanvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cCanvas.width = parent.clientWidth * dpr;
      cCanvas.height = parent.clientHeight * dpr;
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let raf = 0;
    let last = 0;
    const loop = ts => {
      if (!last) last = ts;
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      cCtx.clearRect(0, 0, cCanvas.clientWidth, cCanvas.clientHeight);
      liveRef.current.confetti = liveRef.current.confetti.filter(p => p.y < cCanvas.clientHeight + 30);
      liveRef.current.confetti.forEach(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 520 * dt;
        p.rot += p.vRot * dt;
        cCtx.save();
        cCtx.translate(p.x, p.y);
        cCtx.rotate(p.rot);
        cCtx.fillStyle = p.color;
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        cCtx.restore();
      });
      if (liveRef.current.confetti.length > 0) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [quizMode, quizIdx, quizAnswered]);

  if (frames.length === 0) return null;
  const current = effectiveFrame || frames[frame];
  const atEnd = frame >= frames.length - 1;
  const overall = (frame + clamp01(progress)) / frames.length;

  // Hitung label & teks ringkasan live untuk pill di pojok kanan atas sesuai visual
  let pillLabel = 'Nilai';
  let equationDisplay = current.value || '';
  if (exploreMode && customVal) {
    pillLabel = 'Persamaan';
    if (customVal.type === 'numberline') {
      const end = customVal.start + customVal.delta;
      const dStr = customVal.delta >= 0 ? `+ ${customVal.delta}` : `+ (${customVal.delta})`;
      equationDisplay = `${customVal.start} ${dStr} = ${end}`;
    } else if (customVal.type === 'fraction') {
      const { n1, d1, n2, d2, op } = customVal.fraction;
      const cD = lcm(d1, d2);
      const r = op === '+' ? n1 * (cD / d1) + n2 * (cD / d2) : n1 * (cD / d1) - n2 * (cD / d2);
      equationDisplay = `${n1}/${d1} ${op} ${n2}/${d2} = ${r}/${cD}`;
    } else if (customVal.type === 'decimal') {
      const { val1, val2, op } = customVal.decimal;
      equationDisplay = `${fmtComma(val1)} ${op} ${fmtComma(val2)} = ${fmtComma(op === '+' ? val1 + val2 : val1 - val2)}`;
    } else if (customVal.type === 'clock') {
      pillLabel = 'Waktu';
      equationDisplay = `${String(customVal.hour).padStart(2, '0')}:${String(customVal.minute).padStart(2, '0')}`;
    } else if (customVal.type === 'angle') {
      pillLabel = 'Sudut';
      equationDisplay = `${customVal.deg}°`;
    }
  } else {
    const curParams = parseAnimParams(current.visual, current.value);
    switch (current.visual) {
      case 'circuit':
        pillLabel = 'Status';
        equationDisplay = curParams.sw ? `Tertutup • ${curParams.bulbs} Lampu` : 'Terbuka • Padam';
        break;
      case 'watercycle':
        pillLabel = 'Tahap';
        equationDisplay = curParams.rain ? 'Presipitasi (Hujan)' : curParams.cloud ? 'Kondensasi (Awan)' : 'Evaporasi';
        break;
      case 'solar':
        pillLabel = 'Orbit';
        equationDisplay = curParams.focus === 3 ? `${curParams.planets} Planet • Bumi & Bulan` : `${curParams.planets} Planet`;
        break;
      case 'particles':
        pillLabel = 'Wujud';
        equationDisplay = curParams.state === 1 ? 'Padat' : curParams.state === 2 ? 'Cair' : 'Gas';
        break;
      case 'organ':
        pillLabel = 'Organ';
        equationDisplay = curParams.mode === 1 ? 'Jantung' : curParams.mode === 2 ? 'Paru-paru' : 'Pencernaan';
        break;
      case 'clock': {
        pillLabel = 'Waktu';
        const hh = curParams.hour === 0 ? 12 : curParams.hour;
        equationDisplay = `${String(hh).padStart(2, '0')}:${String(curParams.minute).padStart(2, '0')}`;
        break;
      }
      case 'angle':
        pillLabel = 'Sudut';
        equationDisplay = `${Math.round(curParams.deg)}°`;
        break;
      case 'shapes':
        pillLabel = 'Bentuk';
        equationDisplay = current.value || '';
        break;
      case 'venn':
        pillLabel = 'Himpunan';
        equationDisplay = `${Math.round(curParams.a)} | ∩${Math.round(curParams.ab)} | ${Math.round(curParams.b)}`;
        break;
      case 'parabola': {
        pillLabel = 'Fungsi';
        const { a, b, c } = curParams;
        const tA = a === 1 ? 'x²' : a === -1 ? '-x²' : `${a}x²`;
        const tB = b === 0 ? '' : b > 0 ? ` + ${b}x` : ` - ${Math.abs(b)}x`;
        const tC = c === 0 ? '' : c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
        equationDisplay = `y = ${tA}${tB}${tC}`;
        break;
      }
      case 'numberline': {
        const isNeg = curParams.min < 0;
        if (isNeg) {
          pillLabel = 'Nilai';
          equationDisplay = curParams.mark !== null ? String(curParams.mark) : current.value || '';
        } else {
          pillLabel = 'Posisi';
          equationDisplay = curParams.mark !== null ? String(curParams.mark) : current.value || '';
        }
        break;
      }
      default:
        pillLabel = /[=+\-×÷:]/.test(String(current.value || '')) ? 'Persamaan' : 'Nilai';
        equationDisplay = current.value || '';
        break;
    }
  }

  // Aktifkan mode Coba Sendiri sesuai jenis visual bab
  const handleToggleExplore = () => {
    if (quizMode) setQuizMode(false);
    const next = !exploreMode;
    setExploreMode(next);
    if (!next) {
      setCustomVal(null);
      setProgress(0);
      return;
    }
    setPlaying(false);
    const v = baseFrame.visual;
    if (v === 'numberline') {
      const p = parseAnimParams('numberline', baseFrame.value);
      const span = Math.max(1, p.max - p.min);
      const start = p.min < 0 ? clamp(-6, p.min, p.max) : Math.round(p.min + span * 0.2);
      const delta = p.min < 0 ? clamp(4, p.min - start, p.max - start) : Math.round(span * 0.3);
      setCustomVal({
        type: 'numberline',
        start,
        delta,
        prevRawValue: `${p.min}-${p.max}:${start}`,
        rawValue: `${p.min}-${p.max}:${start + delta}`
      });
    } else if (v === 'fraction') {
      setCustomVal({
        type: 'fraction',
        fraction: { n1: 1, d1: 2, n2: 1, d2: 3, op: '+' }
      });
    } else if (v === 'grid') {
      setCustomVal({
        type: 'decimal',
        decimal: { val1: 0.45, val2: 0.38, op: '+' }
      });
    } else if (v === 'clock') {
      const p = parseAnimParams('clock', baseFrame.value);
      const h = p.hour === 0 ? 12 : p.hour || 7;
      setCustomVal({
        type: 'clock',
        hour: h,
        minute: p.minute || 30,
        rawValue: `${h}:${String(p.minute || 30).padStart(2, '0')}`
      });
    } else if (v === 'angle') {
      const p = parseAnimParams('angle', baseFrame.value);
      setCustomVal({ type: 'angle', deg: p.deg || 60, rawValue: String(p.deg || 60) });
    } else {
      const p = parseAnimParams(v, baseFrame.value);
      const count = p.n || 6;
      setCustomVal({ type: 'count', count, rawValue: String(count) });
    }
    setProgress(0);
  };

  const handleToggleQuiz = () => {
    const next = !quizMode;
    setQuizMode(next);
    if (next) {
      setPlaying(false);
      setQuizIdx(0);
      setQuizScore(0);
      setQuizAnswered(null);
      liveRef.current.confetti = [];
    }
  };

  return (
    <section className="learn-animation" aria-label={animation.title || 'Animasi'}>
      <style>{`
        .learn-animation {
          background: var(--theme-surface, #ffffff);
          border: 1px solid var(--theme-border, #e5dede);
          border-radius: 1.25rem;
          padding: 1.25rem 1.35rem;
          box-shadow: var(--theme-shadow, 0 8px 24px rgba(15, 23, 42, 0.06));
          color: var(--theme-text, #2c1e22);
        }
        .la-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
        }
        .la-title-row {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
        }
        .la-title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--theme-text, #2c1e22);
        }
        .la-badge {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.22rem 0.65rem;
          border-radius: 999px;
          background: var(--theme-accent-surface, #fce8ed);
          color: var(--theme-accent-text, #a8183b);
        }
        .la-story {
          margin: 0.35rem 0 0;
          font-size: 0.88rem;
          color: var(--theme-text-muted, #6b5a5f);
          line-height: 1.5;
        }
        .la-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
        }
        .la-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.42rem 0.78rem;
          border-radius: 0.72rem;
          border: 1px solid #d9385a;
          background: #ffffff;
          color: #d9385a;
          cursor: pointer;
          transition: all 0.16s ease;
        }
        .la-btn-outline:hover {
          background: #fce8ed;
        }
        .la-btn-soft {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.42rem 0.78rem;
          border-radius: 0.72rem;
          border: 1px solid transparent;
          background: #fce8ed;
          color: #a8183b;
          cursor: pointer;
          transition: all 0.16s ease;
        }
        .la-btn-soft:hover {
          background: #f9d2dc;
        }
        .la-btn-soft.active {
          background: #d9385a;
          color: #ffffff;
        }
        .la-explore-box {
          margin-bottom: 0.85rem;
          padding: 0.8rem 0.95rem;
          border-radius: 0.85rem;
          background: #fdfbfb;
          border: 1px solid #e5dede;
        }
        .la-explore-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 0.6rem;
          align-items: end;
          margin-top: 0.45rem;
        }
        .la-input {
          width: 100%;
          padding: 0.38rem 0.55rem;
          border-radius: 0.65rem;
          border: 1px solid #e5dede;
          font-weight: 800;
          font-size: 0.84rem;
          color: #2c1e22;
          background: #ffffff;
        }
        .la-stage {
          position: relative;
          border-radius: 1rem;
          overflow: hidden;
          border: 1px solid #e7dddd;
          background: #f5efef;
        }
        .la-eq-pill {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 10;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid #e5dede;
          padding: 0.28rem 0.72rem;
          border-radius: 0.7rem;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }
        .la-caption {
          margin: 0.75rem 0 0.85rem;
          padding: 0.65rem 0.9rem;
          border-radius: 0.78rem;
          background: #fdfbfb;
          border: 1px solid #efe9e9;
          font-size: 0.9rem;
          color: #2c1e22;
          line-height: 1.5;
        }
        .la-controls-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .la-play-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.52rem 1rem;
          border-radius: 0.75rem;
          border: none;
          background: #d9385a;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: background 0.16s ease;
        }
        .la-play-btn:hover {
          background: #a8183b;
        }
        .la-dot-btn {
          padding: 0.25rem;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .la-dot {
          display: block;
          width: 11px;
          height: 11px;
          border-radius: 999px;
          border: 2px solid #a8183b;
          transition: all 0.25s ease;
        }
        .la-dot.past {
          background: rgba(217, 56, 90, 0.55);
        }
        .la-dot.selected {
          background: #a8183b;
          transform: scale(1.15);
          box-shadow: 0 0 0 3px rgba(168, 24, 59, 0.22);
        }
      `}</style>

      {/* HEADER & ACTION BUTTONS */}
      <div className="la-header">
        <div style={{ flex: '1 1 280px' }}>
          <div className="la-title-row">
            <h3 className="la-title">{animation.title || 'Animasi'}</h3>
            <span className="la-badge">
              {exploreMode ? 'Eksplorasi Bebas' : 'Simulasi Interaktif'}
            </span>
            {current?.visual && (
              <span className="la-badge" style={{ opacity: 0.85 }}>
                {({
                  circuit: '⚡ Listrik',
                  watercycle: '💧 Siklus Air',
                  solar: '🌌 Tata Surya',
                  particles: '🧪 Partikel',
                  organ: '🫀 Organ',
                  parabola: '📈 Parabola',
                  triangle: '📐 Segitiga',
                  coordinate: '🧭 Koordinat',
                  venn: '⭕ Himpunan',
                  bars: '📊 Grafik',
                  fraction: '🍕 Pecahan',
                  numberline: '📏 Garis Bilangan',
                  clock: '🕒 Jam',
                  angle: '📐 Sudut',
                  shapes: '🔷 Bangun',
                  grid: '🔢 Grid',
                  coins: '🪙 Uang',
                  dots: '🔵 Berhitung',
                })[current.visual] || current.visual}
              </span>
            )}
          </div>
          {animation.story && <p className="la-story">{animation.story}</p>}
        </div>

        <div className="la-actions">
          <button
            type="button"
            className="la-btn-outline"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) SoundFX.playPop(true);
            }}
            title="Aktifkan/Matikan Suara"
          >
            <Icon name={soundEnabled ? 'sound' : 'muted'} size={15} /> {soundEnabled ? 'Suara' : 'Diam'}
          </button>
          {(exploreMode || (baseFrame && ['numberline', 'fraction', 'grid', 'clock', 'angle', 'count'].includes(baseFrame.visual) && !/^\(\s*-?\d+\s*,\s*-?\d+\s*\)$/.test(String(baseFrame.value || '')))) && (
            <button type="button" className="la-btn-outline" onClick={handleToggleExplore}>
              {exploreMode ? 'Selesai Eksplorasi' : 'Coba Sendiri'}
            </button>
          )}
          {quizQuestions.length > 0 && (
            <button
              type="button"
              className={`la-btn-soft${quizMode ? ' active' : ''}`}
              onClick={handleToggleQuiz}
            >
              {quizMode ? 'Kembali ke Animasi' : 'Kuis Mini'}
            </button>
          )}
        </div>
      </div>

      {/* PANEL COBA SENDIRI */}
      {exploreMode && customVal && (
        <div className="la-explore-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: ROSE_DARK }}>
              Eksplorasi Angka Sendiri
            </span>
            <button
              type="button"
              onClick={handleToggleExplore}
              style={{ fontSize: '0.75rem', fontWeight: 700, color: MUTED, background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
            >
              Tutup
            </button>
          </div>

          {customVal.type === 'numberline' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Posisi Awal (-9 s.d. 9)</label>
                <input
                  type="number"
                  min="-9"
                  max="9"
                  value={customVal.start}
                  className="la-input"
                  onChange={e => {
                    const s = clamp(parseInt(e.target.value || '0', 10), -9, 9);
                    const p = parseAnimParams('numberline', baseFrame.value);
                    const d = clamp(customVal.delta, p.min - s, p.max - s);
                    setCustomVal({ ...customVal, start: s, delta: d, prevRawValue: `${p.min}-${p.max}:${s}`, rawValue: `${p.min}-${p.max}:${s + d}` });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Naik (+) / Turun (-)</label>
                <input
                  type="number"
                  min="-10"
                  max="10"
                  value={customVal.delta}
                  className="la-input"
                  onChange={e => {
                    const p = parseAnimParams('numberline', baseFrame.value);
                    const d = clamp(parseInt(e.target.value || '0', 10), p.min - customVal.start, p.max - customVal.start);
                    setCustomVal({ ...customVal, delta: d, prevRawValue: `${p.min}-${p.max}:${customVal.start}`, rawValue: `${p.min}-${p.max}:${customVal.start + d}` });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'fraction' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Pecahan 1 (a/b)</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={customVal.fraction.n1}
                    className="la-input"
                    onChange={e => {
                      const d1 = customVal.fraction.d1;
                      const n1 = clamp(parseInt(e.target.value || '1', 10), 1, d1 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n1 } });
                      setProgress(0);
                    }}
                  />
                  <input
                    type="number"
                    min="2"
                    max="8"
                    value={customVal.fraction.d1}
                    className="la-input"
                    onChange={e => {
                      const d1 = clamp(parseInt(e.target.value || '2', 10), 2, 8);
                      const n1 = clamp(customVal.fraction.n1, 1, d1 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n1, d1 } });
                      setProgress(0);
                    }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Pecahan 2 (c/d)</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={customVal.fraction.n2}
                    className="la-input"
                    onChange={e => {
                      const d2 = customVal.fraction.d2;
                      const n2 = clamp(parseInt(e.target.value || '1', 10), 1, d2 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n2 } });
                      setProgress(0);
                    }}
                  />
                  <input
                    type="number"
                    min="2"
                    max="8"
                    value={customVal.fraction.d2}
                    className="la-input"
                    onChange={e => {
                      const d2 = clamp(parseInt(e.target.value || '3', 10), 2, 8);
                      const n2 = clamp(customVal.fraction.n2, 1, d2 - 1);
                      setCustomVal({ ...customVal, fraction: { ...customVal.fraction, n2, d2 } });
                      setProgress(0);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {customVal.type === 'decimal' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Desimal 1</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.05"
                  max="0.90"
                  value={customVal.decimal.val1}
                  className="la-input"
                  onChange={e => {
                    const v1 = clamp(parseFloat(e.target.value || '0.45'), 0.05, 0.9);
                    const v2 = Math.min(customVal.decimal.val2, Number((1 - v1).toFixed(2)));
                    setCustomVal({ ...customVal, decimal: { ...customVal.decimal, val1: v1, val2: v2 } });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Desimal 2</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.05"
                  max="0.90"
                  value={customVal.decimal.val2}
                  className="la-input"
                  onChange={e => {
                    const v2 = clamp(parseFloat(e.target.value || '0.38'), 0.05, Number((1 - customVal.decimal.val1).toFixed(2)));
                    setCustomVal({ ...customVal, decimal: { ...customVal.decimal, val2: v2 } });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'clock' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Jam (1–12)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={customVal.hour}
                  className="la-input"
                  onChange={e => {
                    const h = clamp(parseInt(e.target.value || '7', 10), 1, 12);
                    setCustomVal({ ...customVal, hour: h, rawValue: `${h}:${String(customVal.minute).padStart(2, '0')}` });
                    setProgress(0);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Menit (0–59)</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={customVal.minute}
                  className="la-input"
                  onChange={e => {
                    const m = clamp(parseInt(e.target.value || '0', 10), 0, 59);
                    setCustomVal({ ...customVal, minute: m, rawValue: `${customVal.hour}:${String(m).padStart(2, '0')}` });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'angle' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Besar Sudut (10°–180°)</label>
                <input
                  type="number"
                  min="10"
                  max="180"
                  value={customVal.deg}
                  className="la-input"
                  onChange={e => {
                    const d = clamp(parseInt(e.target.value || '60', 10), 10, 180);
                    setCustomVal({ ...customVal, deg: d, rawValue: String(d) });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}

          {customVal.type === 'count' && (
            <div className="la-explore-grid">
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: MUTED, marginBottom: '2px' }}>Jumlah Benda (1–20)</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={customVal.count}
                  className="la-input"
                  onChange={e => {
                    const c = clamp(parseInt(e.target.value || '5', 10), 1, 20);
                    setCustomVal({ ...customVal, count: c, rawValue: String(c) });
                    setProgress(0);
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* PANGGUNG KANVAS INTERAKTIF / KUIS MINI */}
      <div className="learn-animation-stage la-stage">
        {!quizMode ? (
          <>
            {equationDisplay && (
              <div className="la-eq-pill">
                <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', color: MUTED }}>
                  {pillLabel}:
                </span>
                <span style={{ fontSize: '0.84rem', fontWeight: 800, color: ROSE_DARK, fontFamily: 'monospace' }}>
                  {equationDisplay}
                </span>
              </div>
            )}

            <div style={{ width: '100%', height: '330px', position: 'relative' }}>
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={current.caption}
                style={{ display: 'block', width: '100%', height: '100%' }}
              />
            </div>

            <div className="learn-animation-progress" style={{ width: '100%', height: '6px', background: '#e7dddd' }}>
              <div
                ref={progressBarRef}
                className="learn-animation-progress-fill"
                style={{
                  width: `${overall * 100}%`,
                  height: '100%',
                  background: ROSE,
                  transition: 'width 120ms linear'
                }}
              />
            </div>
          </>
        ) : (
          <div style={{ minHeight: '330px', padding: '1.5rem', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <canvas ref={confettiRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5 }} />
            <div style={{ position: 'relative', zIndex: 10, maxWidth: '520px', width: '100%', background: '#ffffff', border: '1px solid #e5dede', borderRadius: '1rem', padding: '1.35rem', textAlign: quizIdx >= quizQuestions.length ? 'center' : 'left' }}>
              {quizIdx >= quizQuestions.length ? (
                <>
                  <div style={{ width: '52px', height: '52px', borderRadius: '0.9rem', background: '#fce8ed', color: ROSE, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.65rem' }}>
                    <Icon name="star" size={26} filled />
                  </div>
                  <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>Kuis Selesai!</h4>
                  <p style={{ margin: '0.35rem 0 1rem', fontSize: '0.88rem', color: MUTED }}>
                    Skor kamu: <strong style={{ color: ROSE_DARK }}>{quizScore} dari {quizQuestions.length}</strong> jawaban benar.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem' }}>
                    <button
                      type="button"
                      className="la-btn-soft"
                      onClick={() => {
                        setQuizIdx(0);
                        setQuizScore(0);
                        setQuizAnswered(null);
                        liveRef.current.confetti = [];
                      }}
                    >
                      Ulangi Kuis
                    </button>
                    <button type="button" className="la-play-btn" onClick={handleToggleQuiz}>
                      Kembali ke Simulasi
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: ROSE_DARK, marginBottom: '0.45rem' }}>
                    <span>Soal {quizIdx + 1} dari {quizQuestions.length}</span>
                    <span>Skor: {quizScore}</span>
                  </div>
                  <p style={{ margin: '0 0 0.9rem', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.45 }}>
                    {quizQuestions[quizIdx].q}
                  </p>
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    {quizQuestions[quizIdx].options.map((opt, idx) => {
                      let border = '#e5dede';
                      let bg = '#fdfbfb';
                      let col = SLATE;
                      if (quizAnswered !== null) {
                        if (idx === quizQuestions[quizIdx].ans) {
                          border = GREEN;
                          bg = '#ecfdf5';
                          col = '#065f46';
                        } else if (idx === quizAnswered) {
                          border = ROSE;
                          bg = '#fce8ed';
                          col = ROSE_DARK;
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={quizAnswered !== null}
                          onClick={() => {
                            setQuizAnswered(idx);
                            if (idx === quizQuestions[quizIdx].ans) {
                              setQuizScore(s => s + 1);
                              SoundFX.playChime(soundEnabled);
                            } else {
                              SoundFX.playSlice(soundEnabled);
                            }
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '0.65rem 0.85rem',
                            borderRadius: '0.75rem',
                            border: `2px solid ${border}`,
                            background: bg,
                            color: col,
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            cursor: quizAnswered === null ? 'pointer' : 'default'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizAnswered !== null && (
                    <div style={{ marginTop: '0.85rem', padding: '0.65rem 0.85rem', borderRadius: '0.75rem', background: '#f5efef', fontSize: '0.82rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span><strong>Pembahasan:</strong> {quizQuestions[quizIdx].explain}</span>
                      <button
                        type="button"
                        className="la-play-btn"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}
                        onClick={() => {
                          const next = quizIdx + 1;
                          if (next >= quizQuestions.length) {
                            SoundFX.playChime(soundEnabled);
                            const palette = [ROSE, ROSE_DARK, BLUE, GREEN, AMBER];
                            liveRef.current.confetti = Array.from({ length: 65 }, () => ({
                              x: 260 + (Math.random() - 0.5) * 180,
                              y: 120,
                              vx: (Math.random() - 0.5) * 340,
                              vy: -140 - Math.random() * 210,
                              size: 5 + Math.random() * 6,
                              rot: Math.random() * Math.PI * 2,
                              vRot: (Math.random() - 0.5) * 10,
                              color: palette[Math.floor(Math.random() * palette.length)]
                            }));
                          }
                          setQuizIdx(next);
                          setQuizAnswered(null);
                        }}
                      >
                        Lanjut →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* KETERANGAN LANGKAH & KONTROL PEMUTAR */}
      {!quizMode && (
        <>
          <p className="learn-animation-caption la-caption">
            <strong>{`Langkah ${frame + 1} dari ${frames.length}: `}</strong>
            {exploreMode
              ? `Eksplorasi aktif: amati perubahan animasi dan persamaan (${equationDisplay}).`
              : current.caption}
          </p>

          <div className="la-controls-row">
            <div className="learn-animation-controls" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              {playing ? (
                <button type="button" className="la-play-btn" onClick={() => setPlaying(false)}>
                  <Icon name="pause" size={16} /> Jeda
                </button>
              ) : (
                <button
                  type="button"
                  className="la-play-btn"
                  onClick={() => {
                    if (atEnd) goTo(0);
                    setPlaying(true);
                  }}
                >
                  <Icon name="play" size={16} /> {atEnd ? 'Putar lagi' : 'Putar'}
                </button>
              )}
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(frame - 1);
                  setPlaying(false);
                }}
                aria-label="Langkah sebelumnya"
              >
                <Icon name="back" size={16} />
              </button>
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(atEnd ? 0 : frame + 1);
                  setPlaying(false);
                }}
              >
                Lanjut
              </button>
              <button
                type="button"
                className="ba-button outline"
                onClick={() => {
                  goTo(0);
                  setPlaying(true);
                }}
              >
                <Icon name="refresh" size={16} /> Ulangi
              </button>
              <span className="bpsim-speed" role="group" aria-label="Kecepatan">
                {[0.75, 1, 1.5].map(s => (
                  <button
                    key={s}
                    type="button"
                    className={`bpsim-speed-btn${speed === s ? ' selected' : ''}`}
                    onClick={() => setSpeed(s)}
                  >
                    {s}x
                  </button>
                ))}
              </span>
            </div>

            <div className="learn-animation-dots" role="group" aria-label="Pindah frame" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {frames.map((f, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Frame ${i + 1}: ${f.caption}`}
                  className="learn-animation-dot la-dot-btn"
                  onClick={() => {
                    goTo(i);
                    setPlaying(false);
                  }}
                >
                  <span className={`la-dot${i === frame ? ' selected' : i < frame ? ' past' : ''}`} />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

