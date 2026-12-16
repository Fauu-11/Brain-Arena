import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { rotateSquare90 } from '../utils/universityGameplay.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { cubeResult, initialGameSetting } from '../utils/sessionRules.js';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import RulesModal from '../components/RulesModal';
import { useLanguage } from '../context/LanguageContext';

const CUBE_STYLES = `
.cube-play-panel {
  max-width: 680px;
  margin: 0 auto;
  background-color: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  border-radius: var(--uw-radius-md, 16px);
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
}

/* Top Bar Status */
.cube-status-bar {
  background: linear-gradient(135deg, var(--uw-primary, #4c1d95) 0%, #3b2463 100%);
  color: #ffffff;
  padding: 12px 18px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.cube-level-dots {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.cube-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  border: 1.5px solid transparent;
  transition: transform 0.2s ease, background-color 0.25s ease;
}

.cube-dot.is-current {
  background: #ffffff;
  transform: scale(1.2);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.24);
}

.cube-dot.is-correct {
  background: #34d399;
}

.cube-dot.is-wrong {
  background: #f87171;
}

.cube-level-title {
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.95);
}

.cube-status-right {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.cube-score-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 0.84rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
}

.cube-timer-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 52px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.35);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.05rem;
  font-weight: 800;
  color: #ffffff;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.cube-timer-pill.is-urgent {
  background: #dc2626;
  color: #ffffff;
  animation: cubePulseUrgent 0.8s ease-in-out infinite;
}

@keyframes cubePulseUrgent {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
}

/* Progress Bar Countdown */
.cube-timer-track {
  height: 5px;
  background: rgba(15, 23, 42, 0.1);
}

.cube-timer-fill {
  height: 100%;
  background: linear-gradient(90deg, #10b981 0%, #34d399 100%);
  transition: width 1s linear, background-color 0.3s ease;
}

.cube-timer-fill.is-warn {
  background: linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%);
}

.cube-timer-fill.is-urgent {
  background: linear-gradient(90deg, #dc2626 0%, #ef4444 100%);
}

/* Banner Feedback */
.cube-feedback-banner {
  padding: 11px 18px;
  text-align: center;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  animation: cubeFadeSlide 0.2s ease-out;
}

.cube-feedback-banner.is-correct {
  background: #dcfce7;
  border-bottom: 2px solid #16a34a;
  color: #15803d;
}

.cube-feedback-banner.is-wrong {
  background: #fee2e2;
  border-bottom: 2px solid #dc2626;
  color: #b91c1c;
}

@keyframes cubeFadeSlide {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Area Stage 3D */
.cube-stage-area {
  position: relative;
  padding: 12px 14px 8px;
  background: radial-gradient(ellipse at 50% 52%, var(--uw-surface, #ffffff) 22%, var(--uw-bg, #eef2ff) 100%);
  user-select: none;
}

.cube-stage-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.cube-meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #cbd5e1;
  color: #334155;
  font-size: 0.78rem;
  font-weight: 700;
}

.cube-meta-chip.is-accent {
  background: #f5f3ff;
  border-color: #c4b5fd;
  color: #5b21b6;
}

.cube-meta-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.cube-svg-canvas {
  width: 100%;
  max-height: 400px;
  display: block;
  filter: drop-shadow(0 14px 18px rgba(45, 27, 89, 0.14));
}

.cube-svg-canvas.is-hidden {
  display: none;
}

/* Panel Tersembunyi (Memory Stack) */
.cube-memory-veil {
  min-height: 290px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 12px auto;
  max-width: 420px;
  padding: 24px 20px;
  border-radius: 14px;
  background: rgba(30, 27, 75, 0.06);
  border: 2px dashed #a78bfa;
  color: #4c1d95;
  text-align: center;
}

.cube-memory-veil strong {
  font-size: 1.08rem;
}

.cube-memory-veil span {
  font-size: 0.88rem;
  color: #64748b;
}

/* Form Input Jawaban */
.cube-answer-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-top: 1px solid var(--uw-border, #e2e8f0);
  background-color: var(--uw-surface-strong, #ffffff);
}

.cube-input-group {
  flex: 1;
  min-width: 210px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.cube-step-btn {
  width: 42px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 10px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  border-bottom-width: 3px;
  background: var(--uw-bg, #f8fafc);
  color: var(--uw-text, #1e293b);
  font-size: 1.15rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.08s ease, background-color 0.15s ease;
}

.cube-step-btn:hover:not(:disabled) {
  background: #e2e8f0;
}

.cube-step-btn:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.cube-step-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.cube-answer-input {
  flex: 1;
  min-width: 90px;
  height: 46px;
  padding: 0 12px;
  font-size: 1.35rem;
  font-weight: 800;
  text-align: center;
  border: 2px solid var(--uw-border, #cbd5e1);
  border-radius: 10px;
  background: #ffffff;
  color: var(--uw-text, #0f172a);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  -moz-appearance: textfield;
}

.cube-answer-input::-webkit-outer-spin-button,
.cube-answer-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.cube-answer-input:focus {
  border-color: var(--uw-primary, #6d28d9);
  box-shadow: 0 0 0 3px rgba(109, 40, 217, 0.16);
}

.cube-answer-input:disabled {
  background: var(--uw-bg, #f1f5f9);
}

.cube-submit-btn {
  height: 46px;
  padding: 0 28px;
  font-size: 1.05rem;
  font-weight: 700;
  border-radius: 10px;
}

.cube-submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Ringkasan Akhir per Level */
.cube-result-breakdown {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
  margin-top: 8px;
}

.cube-result-breakdown > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 6px;
  border-radius: 10px;
  border: 1.5px solid;
  font-size: 0.82rem;
  font-weight: 700;
}

.cube-result-breakdown > div.correct {
  background: #f0fdf4;
  border-color: #86efac;
  color: #15803d;
}

.cube-result-breakdown > div.incorrect {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.cube-result-breakdown small {
  font-size: 0.7rem;
  opacity: 0.85;
}

@media (max-width: 520px) {
  .cube-status-bar {
    padding: 10px 12px;
  }

  .cube-answer-form {
    padding: 12px;
  }

  .cube-submit-btn {
    width: 100%;
  }

  .cube-result-breakdown {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
`;

// ─── Grid & Level Configuration ──────────────────────────────
const random = () => sessionRandom('cube');

const GRID_CONFIG = {
  sd: { size: 3, maxH: 2, minCubes: 4, seconds: 40, label: 'SD' },
  smp: { size: 4, maxH: 3, minCubes: 8, seconds: 40, label: 'SMP' },
  sma: { size: 5, maxH: 4, minCubes: 12, seconds: 38, label: 'SMA' },
  'sma-plus': { size: 5, maxH: 5, minCubes: 20, seconds: 30, label: 'SMA+' },
};
const UNIVERSITY_CONFIG = {
  hard: { size: 5, maxH: 5, minCubes: 16, seconds: 34 },
  'very-hard': { size: 6, maxH: 6, minCubes: 28, seconds: 28 },
  impossible: { size: 7, maxH: 7, minCubes: 42, seconds: 22 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

// SVG isometric config per grid size
const SVG_CONFIG = {
  3: { S: 46, yStep: 26.5, H: 53.0, baseY: 280, cx: 250 },
  4: { S: 37, yStep: 21.3, H: 42.6, baseY: 275, cx: 250 },
  5: { S: 30, yStep: 17.3, H: 34.6, baseY: 265, cx: 250 },
  6: { S: 25, yStep: 14.4, H: 28.8, baseY: 250, cx: 250 },
  7: { S: 21, yStep: 12.1, H: 24.2, baseY: 242, cx: 250 },
};

// Palet lembut per lapisan tinggi agar batas lantai atas/bawah lebih jelas terbaca
const LAYER_PALETTE = [
  { top: '#ddd0fe', left: '#a688e6', right: '#744ec0' },
  { top: '#e4d9ff', left: '#b194ec', right: '#805bc9' },
  { top: '#ebe2ff', left: '#bc9ff1', right: '#8b67d2' },
  { top: '#f1ebff', left: '#c6acf5', right: '#9674da' },
  { top: '#f6f2ff', left: '#d0b9f9', right: '#a282e2' },
  { top: '#faf7ff', left: '#d9c6fc', right: '#ae90e9' },
  { top: '#ffffff', left: '#e2d2ff', right: '#b99ef0' },
];

// ─── Generator Ketinggian yang Logis & Menantang ───────────────
function generateHeights(level, size, maxH, minTarget) {
  let grid = new Array(size * size).fill(0);
  let attempts = 0;

  const densityFactors = [0.45, 0.58, 0.70, 0.82, 0.94];
  const factor = densityFactors[level - 1] ?? 0.65;

  while (attempts < 50) {
    grid.fill(0);
    const peakR = random() < 0.75 ? 0 : Math.min(size - 2, 1);
    const peakC = random() < 0.75 ? 0 : Math.min(size - 2, 1);
    grid[peakR * size + peakC] = maxH;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (r === peakR && c === peakC) continue;

        const leftH = c > 0 ? grid[r * size + (c - 1)] : maxH;
        const aboveH = r > 0 ? grid[(r - 1) * size + c] : maxH;
        const cap = Math.min(leftH, aboveH);

        if (cap === 0) {
          grid[r * size + c] = 0;
          continue;
        }

        const drop = random() > factor ? Math.floor(random() * 2) + 1 : 0;
        grid[r * size + c] = Math.max(0, cap - drop);
      }
    }

    const total = grid.reduce((a, b) => a + b, 0);
    if (total >= minTarget) break;
    attempts++;
  }

  return grid;
}

function randomizeHeightOrientation(values, size) {
  let grid = [...values];
  const rotate = (source) =>
    Array.from({ length: size * size }, (_, index) => {
      const r = Math.floor(index / size),
        c = index % size;
      return source[(size - 1 - c) * size + r];
    });
  const turns = Math.floor(random() * 4);
  for (let i = 0; i < turns; i += 1) grid = rotate(grid);
  if (random() < 0.5) {
    grid = Array.from({ length: size * size }, (_, index) => {
      const r = Math.floor(index / size),
        c = index % size;
      return grid[r * size + (size - 1 - c)];
    });
  }
  return grid;
}

// ─── Painter's Algorithm: Urutan Render Belakang -> Depan ──────
function buildCubeList(heights, size) {
  const cubes = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const h = heights[r * size + c] || 0;
      for (let layer = 1; layer <= h; layer++) {
        cubes.push({ row: r, col: c, h: layer });
      }
    }
  }

  cubes.sort((a, b) => {
    const depthDiff = a.row + a.col - (b.row + b.col);
    if (depthDiff !== 0) return depthDiff;
    return a.h - b.h;
  });

  return cubes;
}

// ─── Komponen Kubus Isometrik dengan Shading & Highlight ─────
function IsoCube({ row, col, h, S, yStep, H, cx, baseY }) {
  const tx = cx + (col - row) * S;
  const ty = baseY + (col + row) * yStep - (h - 1) * H;
  const d2y = 2 * yStep;
  const tone = LAYER_PALETTE[(h - 1) % LAYER_PALETTE.length];

  const top = `0,${-H} ${S},${yStep - H} 0,${d2y - H} ${-S},${yStep - H}`;
  const left = `${-S},${yStep - H} 0,${d2y - H} 0,${d2y} ${-S},${yStep}`;
  const right = `0,${d2y - H} ${S},${yStep - H} ${S},${yStep} 0,${d2y}`;

  return (
    <g data-cube-voxel="true" transform={`translate(${tx},${ty})`} style={{ pointerEvents: 'none' }}>
      <polygon points={left} fill={tone.left} stroke="#5d4282" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points={right} fill={tone.right} stroke="#5d4282" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points={top} fill={tone.top} stroke="#5d4282" strokeWidth="1.2" strokeLinejoin="round" />
      <polyline
        points={`${-S + 3},${yStep - H} 0,${-H + 2} ${S - 3},${yStep - H}`}
        fill="none"
        stroke="rgba(255, 255, 255, 0.48)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </g>
  );
}

// ─── Lantai Dasar Kisi-kisi Isometrik (Grid Plate) ──────────
function IsoGroundGrid({ size, S, yStep, cx, baseY }) {
  const tiles = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const tx = cx + (c - r) * S;
      const ty = baseY + (c + r) * yStep;
      const d2y = 2 * yStep;
      const pts = `0,0 ${S},${yStep} 0,${d2y} ${-S},${yStep}`;
      tiles.push(
        <polygon
          key={`tile_${r}_${c}`}
          points={pts}
          transform={`translate(${tx},${ty})`}
          fill={(r + c) % 2 === 0 ? 'rgba(91, 33, 182, 0.08)' : 'rgba(91, 33, 182, 0.04)'}
          stroke="rgba(91, 33, 182, 0.22)"
          strokeWidth="0.9"
        />
      );
    }
  }
  return <g>{tiles}</g>;
}

export default function GameCube({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const [showRules, setShowRules] = useState(false);
  const [gameState, setGameState] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('cube', 'schoolLevels', 'sma'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('cube', 'universityDifficulties', 'hard')
  );

  const [level, setLevel] = useState(1);
  const [heights, setHeights] = useState([]);
  const [gridSize, setGridSize] = useState(5);
  const [answerInput, setAnswerInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [revealedAnswer, setRevealedAnswer] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timer, setTimer] = useState(40);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [history, setHistory] = useState([]);

  const activeCfg =
    schoolLevel === 'universitas' ? UNIVERSITY_CONFIG[universityDifficulty] : GRID_CONFIG[schoolLevel];
  const maxSeconds = activeCfg?.seconds || 40;
  const memoryCutoff = Math.max(0, maxSeconds - 6);
  const maxAnswer = Math.max(200, gridSize * gridSize * (activeCfg?.maxH || 7));

  const challenge = useUniversityGameplay('cube', schoolLevel, gameState === 'playing' && feedback === null && isTimerActive);
  const stackVisible = challenge.id !== 'memory-stack' || timer > memoryCutoff || feedback !== null;
  useUniversityEvent(challenge, 'turning-stack', 5, gameState === 'playing' && feedback === null, () =>
    setHeights((old) => rotateSquare90(old, gridSize))
  );

  const inputRef = useRef(null);
  const actionTimeoutRef = useRef(null);

  const totalCubes = heights.reduce((s, h) => s + h, 0);

  const rules =
    lang === 'en'
      ? [
          'A 3D stack of cubes is displayed on an isometric grid.',
          'Hidden cubes exist underneath visible ones to support them (no cubes float).',
          'Calculate the total count of cubes and enter your answer.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
          'If wrong or time expires, the correct answer is revealed before moving to the next level.',
          'Complete all 5 levels to see your final spatial reasoning score.',
        ]
      : [
          'Tumpukan kubus 3D ditampilkan di atas bidang isometris.',
          'Semua kubus bertumpu di lantai atau di atas kubus lain (tidak ada kubus melayang).',
          'Hitung total seluruh kubus (termasuk yang tertutup di bawahnya) dan kirim jawabanmu.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
          'Jika salah atau waktu habis, kunci jawaban akan ditampilkan sebelum lanjut.',
          'Selesaikan 5 level tantangan untuk melihat hasil evaluasi spasialmu.',
        ];

  useEffect(() => {
    return () => {
      if (actionTimeoutRef.current) clearTimeout(actionTimeoutRef.current);
    };
  }, []);

  const loadLevel = useCallback(
    (lvl, schLvl, arenaDifficulty = universityDifficulty) => {
      if (actionTimeoutRef.current) clearTimeout(actionTimeoutRef.current);
      const cfg = schLvl === 'universitas' ? UNIVERSITY_CONFIG[arenaDifficulty] : GRID_CONFIG[schLvl];
      const minTarget = cfg.minCubes + (lvl - 1) * (schLvl === 'universitas' ? 3 : 2);
      const newHeights = randomizeHeightOrientation(generateHeights(lvl, cfg.size, cfg.maxH, minTarget), cfg.size);

      setHeights(newHeights);
      setGridSize(cfg.size);
      setAnswerInput('');
      setFeedback(null);
      setRevealedAnswer(null);
      setTimer(cfg.seconds);
      setIsTimerActive(true);

      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus({ preventScroll: true });
        }
      }, 100);
    },
    [universityDifficulty]
  );

  // Interval Countdown
  useEffect(() => {
    if (!isTimerActive || gameState !== 'playing') return;
    if (timer <= 0) return;

    const intervalId = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isTimerActive, timer, gameState]);

  const advance = useCallback(
    (wasCorrect, currentTotal) => {
      if (!wasCorrect && challenge.id === 'perfect-count') {
        challenge.fail({
          id: 'Jawaban salah atau waktu habis pada variasi Hitungan Sempurna.',
          en: 'A wrong answer or timeout ended Perfect Count.',
        });
        return;
      }
      setHistory((prev) => [...prev, { level, total: currentTotal, isCorrect: wasCorrect }]);
      if (wasCorrect) setCorrectAnswers((c) => c + 1);

      const next = level + 1;
      if (next > 5) {
        setIsTimerActive(false);
        setGameState('ended');
      } else {
        setLevel(next);
        loadLevel(next, schoolLevel, universityDifficulty);
      }
    },
    [level, schoolLevel, universityDifficulty, loadLevel, challenge]
  );

  // Timeout handler jika waktu habis
  useEffect(() => {
    if (timer === 0 && isTimerActive && gameState === 'playing') {
      setIsTimerActive(false);
      if (challenge.id === 'perfect-count') {
        challenge.fail({ id: 'Waktu menghitung kubus habis.', en: 'The counting timer expired.' });
        return;
      }
      setFeedback('wrong');
      setRevealedAnswer(totalCubes);
      actionTimeoutRef.current = setTimeout(() => {
        advance(false, totalCubes);
      }, 2000);
    }
  }, [timer, isTimerActive, gameState, totalCubes, advance, challenge]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (feedback !== null || answerInput.trim() === '') return;

    setIsTimerActive(false);
    const guess = parseInt(answerInput, 10);
    const isCorrect = guess === totalCubes;

    if (isCorrect) {
      setFeedback('correct');
      actionTimeoutRef.current = setTimeout(() => {
        advance(true, totalCubes);
      }, 1200);
    } else {
      if (challenge.id === 'perfect-count') {
        challenge.fail({ id: 'Hitungan kubus belum tepat.', en: 'The cube count was incorrect.' });
        return;
      }
      setFeedback('wrong');
      setRevealedAnswer(totalCubes);
      actionTimeoutRef.current = setTimeout(() => {
        advance(false, totalCubes);
      }, 2200);
    }
  };

  const adjustAnswer = (delta) => {
    if (feedback !== null) return;
    const currentVal = parseInt(answerInput, 10) || 0;
    const nextVal = Math.max(1, Math.min(maxAnswer, currentVal + delta));
    setAnswerInput(String(nextVal));
    inputRef.current?.focus({ preventScroll: true });
  };

  const startGame = () => {
    setLevel(1);
    setCorrectAnswers(0);
    setHistory([]);
    setGameState('playing');
    loadLevel(1, schoolLevel, universityDifficulty);
  };

  const cfg = SVG_CONFIG[gridSize] || SVG_CONFIG[5];
  const cubes = heights.length > 0 ? buildCubeList(heights, gridSize) : [];
  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const SCHOOL_DESCS = {
    sd: lang === 'en' ? 'Grid 3×3 · Height 1–2 · Foundational spatial' : 'Grid 3×3 · Tinggi 1–2 · Pemahaman dasar spasial',
    smp: lang === 'en' ? 'Grid 4×4 · Height 1–3 · Moderate occlusion' : 'Grid 4×4 · Tinggi 1–3 · Penumpukan sedang',
    sma: lang === 'en' ? 'Grid 5×5 · Height 1–4 · Competitive TPA standard' : 'Grid 5×5 · Tinggi 1–4 · Standar tes TPA/BUMN',
    'sma-plus': lang === 'en' ? 'Grid 5×5 · Height 1–5 · Dense spatial challenge' : 'Grid 5×5 · Tinggi 1–5 · Tantangan spasial padat',
    universitas:
      lang === 'en'
        ? `Universitas · ${uniLabel} · Grid ${UNIVERSITY_CONFIG[universityDifficulty].size}×${UNIVERSITY_CONFIG[universityDifficulty].size} · Height 1–${UNIVERSITY_CONFIG[universityDifficulty].maxH}`
        : `Universitas · ${uniLabel} · Grid ${UNIVERSITY_CONFIG[universityDifficulty].size}×${UNIVERSITY_CONFIG[universityDifficulty].size} · Tinggi 1–${UNIVERSITY_CONFIG[universityDifficulty].maxH}`,
  };

  const scoreLabel = (n) => {
    if (n === 5) return lang === 'en' ? 'Master of Spatial Perception!' : 'Penguasaan Spasial Sempurna!';
    if (n >= 4) return lang === 'en' ? 'Excellent Visualisation' : 'Daya Spasial Sangat Baik';
    if (n >= 3) return lang === 'en' ? 'Solid Capability' : 'Cukup Baik & Teliti';
    if (n >= 2) return lang === 'en' ? 'Need More Practice' : 'Perlu Latihan Ketelitian';
    return lang === 'en' ? 'Keep Training!' : 'Jangan Menyerah, Coba Lagi!';
  };

  const timerRatio = Math.max(0, Math.min(100, (timer / maxSeconds) * 100));
  const timerStateClass = timer <= 8 ? 'is-urgent' : timer <= 15 ? 'is-warn' : '';
  const rotateCountdown = challenge.id === 'turning-stack' ? 5 - (challenge.seconds % 5) : null;
  const memoryCountdown = challenge.id === 'memory-stack' && timer > memoryCutoff ? timer - memoryCutoff : null;

  useGameCheckpoint(
    'cube',
    {
      gameState,
      schoolLevel,
      universityDifficulty,
      level,
      heights,
      gridSize,
      answerInput,
      feedback,
      revealedAnswer,
      correctAnswers,
      timer,
      isTimerActive,
      history,
    },
    (saved) => {
      setGameState(saved.gameState);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setLevel(saved.level);
      setHeights(saved.heights);
      setGridSize(saved.gridSize);
      setAnswerInput(saved.answerInput);
      setFeedback(saved.feedback);
      setRevealedAnswer(saved.revealedAnswer);
      setCorrectAnswers(saved.correctAnswers);
      setTimer(saved.timer);
      setIsTimerActive(saved.isTimerActive);
      setHistory(saved.history);
    },
    gameState === 'playing' && feedback === null && timer > 0,
    gameState === 'playing' && isTimerActive && feedback === null && timer > 0
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="cube"
      lang={lang}
      state={gameState}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
    >
      <style>{CUBE_STYLES}</style>

      <RulesModal
        isOpen={showRules}
        onClose={() => setShowRules(false)}
        ruleList={rules}
        gameName={lang === 'en' ? 'Cube Count Test' : 'Tes Hitung Kubus'}
      />

      {gameState === 'setup' && (
        <SetupCard
          heading={lang === 'en' ? 'Set your perspective' : 'Siap melihat lebih jeli?'}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={`${SCHOOL_DESCS[schoolLevel]} · ${lang === 'en' ? 'Pass: at least 3/5 correct' : 'Lulus: minimal 3/5 benar'}`}
          lang={lang}
        >
          <button className="uw-btn uw-btn-primary" onClick={startGame}>
            <Icon name="play" size={17} />
            {lang === 'en' ? 'Start challenge' : 'Mulai Tes'}
          </button>
          {onNavigate && <TipsButton onClick={() => onNavigate('tips-cube')} lang={lang} />}
        </SetupCard>
      )}

      {gameState === 'playing' && (
        <div className="cube-play-panel">
          {/* Top Bar Info */}
          <div className="cube-status-bar">
            <div className="cube-level-dots" aria-label={lang === 'en' ? 'Level progress' : 'Progres level'}>
              {[1, 2, 3, 4, 5].map((n) => {
                const record = history.find((item) => item.level === n);
                const dotClass = record
                  ? record.isCorrect
                    ? 'is-correct'
                    : 'is-wrong'
                  : n === level
                    ? 'is-current'
                    : '';
                return <div key={n} className={`cube-dot ${dotClass}`} />;
              })}
            </div>

            <span className="cube-level-title">
              {lang === 'en' ? `LEVEL ${level} OF 5` : `LEVEL ${level} DARI 5`}
            </span>

            <div className="cube-status-right">
              <span className="cube-score-pill">
                {lang === 'en' ? 'SCORE' : 'SKOR'} {correctAnswers}/5
              </span>
              <span className={`cube-timer-pill ${timer <= 8 ? 'is-urgent' : ''}`}>{timer}s</span>
            </div>
          </div>

          {/* Bar Countdown Timer */}
          <div className="cube-timer-track" aria-hidden="true">
            <div className={`cube-timer-fill ${timerStateClass}`} style={{ width: `${timerRatio}%` }} />
          </div>

          {/* Banner Feedback Benar / Salah */}
          {feedback && (
            <div className={`cube-feedback-banner ${feedback === 'correct' ? 'is-correct' : 'is-wrong'}`} role="status">
              {feedback === 'correct'
                ? lang === 'en'
                  ? '✓ CORRECT! (+1 POINT)'
                  : '✓ JAWABAN BENAR! (+1 POIN)'
                : lang === 'en'
                  ? `✕ WRONG! THE CORRECT ANSWER WAS ${revealedAnswer}`
                  : `✕ KURANG TEPAT! JUMLAH SEBENARNYA ADALAH ${revealedAnswer}`}
            </div>
          )}

          {/* Area Render 3D SVG Isometrik */}
          <div className="cube-stage-area">
            <div className="cube-stage-meta">
              <span className="cube-meta-chip">
                {lang === 'en'
                  ? `Grid ${gridSize}×${gridSize} · Max H ${activeCfg?.maxH || 4}`
                  : `Kisi ${gridSize}×${gridSize} · Maks T ${activeCfg?.maxH || 4}`}
              </span>

              {rotateCountdown !== null && feedback === null && (
                <span className="cube-meta-chip is-accent">
                  {lang === 'en' ? `↻ Rotates in ${rotateCountdown}s` : `↻ Putar 90° dalam ${rotateCountdown}d`}
                </span>
              )}
              {memoryCountdown !== null && feedback === null && (
                <span className="cube-meta-chip is-accent">
                  {lang === 'en' ? `👁 Hides in ${memoryCountdown}s` : `👁 Tersembunyi ${memoryCountdown}d lagi`}
                </span>
              )}
              {challenge.id === 'perfect-count' && (
                <span className="cube-meta-chip is-danger">
                  {lang === 'en' ? '⚠ Perfect Count: 0 mistakes allowed' : '⚠ Hitungan Sempurna: 1 salah = gagal'}
                </span>
              )}
            </div>

            {!stackVisible && (
              <div className="university-hidden-panel cube-memory-veil">
                <Icon name="brain" size={30} />
                <strong>{lang === 'id' ? 'Susunan disembunyikan' : 'Stack hidden'}</strong>
                <span>{lang === 'id' ? 'Jawab total kubus dari ingatanmu.' : 'Answer the total cube count from memory.'}</span>
              </div>
            )}

            <svg
              aria-hidden={!stackVisible}
              viewBox="0 0 500 450"
              className={`cube-svg-canvas ${stackVisible ? '' : 'is-hidden'}`}
            >
              <IsoGroundGrid size={gridSize} S={cfg.S} yStep={cfg.yStep} cx={cfg.cx} baseY={cfg.baseY} />

              {(stackVisible ? cubes : []).map((cube) => (
                <IsoCube
                  key={`c_${cube.row}_${cube.col}_${cube.h}`}
                  row={cube.row}
                  col={cube.col}
                  h={cube.h}
                  S={cfg.S}
                  yStep={cfg.yStep}
                  H={cfg.H}
                  cx={cfg.cx}
                  baseY={cfg.baseY}
                />
              ))}
            </svg>
          </div>

          {/* Form Input Jawaban */}
          <form className="cube-answer-form" onSubmit={handleSubmit}>
            <div className="cube-input-group">
              <button
                type="button"
                className="cube-step-btn"
                disabled={feedback !== null || (parseInt(answerInput, 10) || 0) <= 1}
                onClick={() => adjustAnswer(-1)}
                aria-label={lang === 'en' ? 'Decrease by 1' : 'Kurangi 1'}
              >
                −
              </button>

              <input
                ref={inputRef}
                type="number"
                min="1"
                max={maxAnswer}
                inputMode="numeric"
                pattern="[0-9]*"
                className="cube-answer-input"
                placeholder={lang === 'en' ? 'Total cubes...' : 'Jumlah kubus...'}
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value.replace(/[^0-9]/g, ''))}
                disabled={feedback !== null}
              />

              <button
                type="button"
                className="cube-step-btn"
                disabled={feedback !== null || (parseInt(answerInput, 10) || 0) >= maxAnswer}
                onClick={() => adjustAnswer(1)}
                aria-label={lang === 'en' ? 'Increase by 1' : 'Tambah 1'}
              >
                +
              </button>
            </div>

            <button
              type="submit"
              className="uw-btn uw-btn-primary cube-submit-btn"
              disabled={feedback !== null || answerInput === ''}
            >
              {lang === 'en' ? 'Submit' : 'Kirim'}
            </button>
          </form>
        </div>
      )}

      {/* ══════════════ ENDED ══════════════ */}
      {gameState === 'ended' && (
        <SoloEndCard
          heading={scoreLabel(correctAnswers)}
          outcome={cubeResult(correctAnswers).outcome}
          result={cubeResult(correctAnswers)}
          subtext={
            lang === 'en'
              ? 'Five levels finished. At least 3 of 5 correct answers are required to pass. Review your results below.'
              : 'Lima level selesai. Minimal 3 dari 5 jawaban benar untuk lulus. Lihat hasilmu di bawah.'
          }
          stats={[{ label: lang === 'en' ? 'Correct answers' : 'Jawaban benar', value: `${correctAnswers}/5` }]}
          lang={lang}
          onBack={onBack}
          onPlayAgain={startGame}
        >
          <div className="cube-result-breakdown">
            {history.map((item, index) => (
              <div key={index} className={item.isCorrect ? 'correct' : 'incorrect'}>
                <small>
                  {lang === 'en' ? 'Level' : 'Level'} {item.level}
                </small>
                <Icon name={item.isCorrect ? 'check' : 'close'} size={18} />
                <span>
                  {item.total} {lang === 'en' ? 'cubes' : 'kubus'}
                </span>
              </div>
            ))}
          </div>
        </SoloEndCard>
      )}
    </GameScreen>
  );
}
