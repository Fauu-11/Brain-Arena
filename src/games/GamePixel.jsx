import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, shuffleValues } from '../utils/universityGameplay.js';
import { useArena } from '../context/ArenaContext.jsx';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import { getAudioContext, getAudioDestination } from '../utils/audio.js';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import RulesModal from '../components/RulesModal';
import { useLanguage } from '../context/LanguageContext';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell';

const PIXEL_STYLES = `
.pixel-gameplay {
  max-width: 780px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ─── SETUP ACTIONS ───────────────────────────────────────────────────────── */
.pixel-setup-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.pixel-setup-actions .uw-btn {
  padding: 11px 24px;
  font-size: 1.02rem;
}

/* ─── TARGET DIGITS BAR ───────────────────────────────────────────────────── */
.pixel-targets {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  background: linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%);
  color: #ffffff;
  padding: 14px 18px;
  border-radius: 16px;
  border: 1.5px solid #312e81;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
}

.pixel-targets-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.pixel-targets-title {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #94a3b8;
}

.pixel-targets-sub {
  font-size: 0.85rem;
  font-weight: 700;
  color: #e2e8f0;
}

.pixel-targets-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pixel-target-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 13px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  transition: all 0.25s ease;
}

.pixel-target-chip.is-solved {
  background: rgba(16, 185, 129, 0.18);
  border-color: #34d399;
  box-shadow: 0 0 14px rgba(16, 185, 129, 0.25);
}

.pixel-target-chip.is-matching {
  background: rgba(250, 204, 21, 0.16);
  border-color: #facc15;
}

.pixel-target-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.65rem;
  font-weight: 800;
  line-height: 1;
  color: #f8fafc;
}

.pixel-target-chip.is-solved .pixel-target-num {
  color: #34d399;
}

.pixel-target-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #10b981;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 800;
}

/* ─── HUD & VARIANT STRIP ─────────────────────────────────────────────────── */
.pixel-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pixel-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pixel-stat-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #1e293b);
  font-size: 0.8rem;
  font-weight: 700;
}

.pixel-alert-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.pixel-alert-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.pixel-alert-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.pixel-alert-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* ─── LIVE STACKING SYNTHESIZER ───────────────────────────────────────────── */
.pixel-workbench {
  background: var(--uw-surface-strong, #ffffff);
  border: 2px solid var(--uw-border, #e2e8f0);
  border-radius: 16px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.pixel-workbench.is-overlap {
  background: #fef2f2;
  border-color: #ef4444;
  box-shadow: 0 0 18px rgba(239, 68, 68, 0.22);
}

.pixel-workbench.is-match {
  background: #f0fdf4;
  border-color: #22c55e;
  box-shadow: 0 0 18px rgba(34, 197, 94, 0.22);
}

.pixel-workbench.is-shake {
  animation: pixelShake 0.34s ease;
}

@keyframes pixelShake {
  0%, 100% { transform: translateX(0); }
  22% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  78% { transform: translateX(-4px); }
}

.pixel-wb-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 240px;
}

.pixel-wb-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pixel-wb-kicker {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: var(--uw-text-muted, #64748b);
}

.pixel-wb-status {
  font-size: 1.02rem;
  font-weight: 800;
  color: var(--uw-text, #0f172a);
}

.pixel-wb-status.is-overlap {
  color: #dc2626;
}

.pixel-wb-status.is-match {
  color: #16a34a;
}

.pixel-wb-hint {
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
}

.pixel-stack-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 2px;
}

.pixel-stack-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  color: #3730a3;
  font-size: 0.74rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}

.pixel-stack-pill:hover {
  background: #fee2e2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.pixel-wb-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pixel-wb-actions .uw-btn {
  padding: 7px 14px;
  font-size: 0.84rem;
}

/* ─── FEEDBACK BANNER ─────────────────────────────────────────────────────── */
.pixel-feedback {
  padding: 10px 14px;
  border-radius: 12px;
  text-align: center;
  font-size: 0.88rem;
  font-weight: 700;
  border: 1px solid var(--uw-border, #cbd5e1);
  background: var(--uw-surface-alt, #f8fafc);
  color: var(--uw-text, #1e293b);
}

.pixel-feedback.is-success {
  background: #dcfce7;
  border-color: #86efac;
  color: #15803d;
}

.pixel-feedback.is-error {
  background: #fee2e2;
  border-color: #fca5a5;
  color: #b91c1c;
}

/* ─── MATRIX DISPLAY 3x5 ──────────────────────────────────────────────────── */
.pixel-matrix {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  width: var(--mx-w, 44px);
  aspect-ratio: 3 / 5;
  background: #0f172a;
  padding: 3px;
  border-radius: 7px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-sizing: border-box;
  flex-shrink: 0;
}

.pixel-matrix.is-live {
  gap: 3px;
  padding: 5px;
  border-radius: 10px;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(15, 23, 42, 0.18);
}

.pixel-dot {
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  transition: background-color 110ms ease-out, box-shadow 110ms ease-out;
}

.pixel-dot.is-on {
  background: var(--dot-color, #a78bfa);
  box-shadow: 0 0 4px var(--dot-color, #a78bfa);
}

.pixel-matrix.is-live .pixel-dot.is-on {
  box-shadow: 0 0 8px var(--dot-color, #38bdf8);
}

.pixel-dot.is-clash {
  background: #ef4444;
  box-shadow: 0 0 9px #ef4444;
  animation: pixelClashPulse 0.55s infinite alternate;
}

@keyframes pixelClashPulse {
  from { opacity: 0.72; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1.04); }
}

/* ─── CARD POOL BOARD ─────────────────────────────────────────────────────── */
.pixel-board {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 12px;
  background: var(--uw-bg-strong, #f1f5f9);
  padding: 16px;
  border-radius: 16px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  user-select: none;
}

.pixel-card-slot {
  aspect-ratio: 0.8;
  border-radius: 12px;
  border: 1.5px dashed var(--uw-border, #cbd5e1);
  background: rgba(148, 163, 184, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 0.85rem;
}

.pixel-card {
  position: relative;
  aspect-ratio: 0.8;
  background: var(--uw-surface, #ffffff);
  border: 1.5px solid var(--uw-border, #cbd5e1);
  border-bottom-width: 3px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 6px 6px;
  cursor: pointer;
  box-shadow: 0 3px 8px rgba(15, 23, 42, 0.06);
  transition: transform 0.13s ease, border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
  box-sizing: border-box;
}

.pixel-card:hover:not(.is-selected) {
  transform: translateY(-2px);
  border-color: #94a3b8;
  box-shadow: 0 6px 14px rgba(15, 23, 42, 0.1);
}

.pixel-card:active {
  transform: scale(0.97);
}

.pixel-card.is-selected {
  background: #eef2ff;
  border: 2px solid var(--uw-primary, #4f46e5);
  border-bottom-width: 4px;
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.24);
}

.pixel-card.is-hinted:not(.is-selected) {
  border: 2px solid #eab308;
  background: #fefce8;
  box-shadow: 0 0 14px rgba(234, 179, 8, 0.38);
}

.pixel-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 84%;
  margin-top: 7px;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--uw-text-muted, #64748b);
}

.pixel-card.is-selected .pixel-card-meta {
  color: var(--uw-primary, #4f46e5);
}

.pixel-card-badge {
  position: absolute;
  top: -7px;
  right: -7px;
  min-width: 22px;
  height: 22px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--uw-primary, #4f46e5);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.25);
}

/* ─── BOTTOM ACTION BAR ───────────────────────────────────────────────────── */
.pixel-actions-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.pixel-check-btn {
  padding: 12px 28px;
  font-size: 1.08rem;
  font-weight: 800;
  border-radius: 12px;
  transition: transform 0.15s ease, box-shadow 0.2s ease, opacity 0.2s ease;
}

.pixel-check-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.pixel-check-btn.is-ready {
  background: #16a34a;
  border-color: #15803d;
  box-shadow: 0 4px 14px rgba(22, 163, 74, 0.36);
}

@media (max-width: 520px) {
  .pixel-targets {
    padding: 12px 14px;
  }

  .pixel-workbench {
    padding: 12px 14px;
  }

  .pixel-board {
    grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
    gap: 8px;
    padding: 10px;
  }

  .pixel-check-btn {
    width: 100%;
  }
}
`;

// Digital numbers 0-9 in a 3x5 grid (15 boolean values)
const random = () => sessionRandom('pixel');

const DIGIT_TEMPLATES = [
  [true, true, true, true, false, true, true, false, true, true, false, true, true, true, true], // 0
  [false, false, true, false, false, true, false, false, true, false, false, true, false, false, true], // 1
  [true, true, true, false, false, true, true, true, true, true, false, false, true, true, true], // 2
  [true, true, true, false, false, true, true, true, true, false, false, true, true, true, true], // 3
  [true, false, true, true, false, true, true, true, true, false, false, true, false, false, true], // 4
  [true, true, true, true, false, false, true, true, true, false, false, true, true, true, true], // 5
  [true, true, true, true, false, false, true, true, true, true, false, true, true, true, true], // 6
  [true, true, true, false, false, true, false, false, true, false, false, true, false, false, true], // 7
  [true, true, true, true, false, true, true, true, true, true, false, true, true, true, true], // 8
  [true, true, true, true, false, true, true, true, true, false, false, true, true, true, true], // 9
];

// Lightweight Web Audio API Synthesizer
const playSound = (type) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'select') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(720, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'deselect') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'error') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.setValueAtTime(120, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'solve') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.1, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.22);
      });
    } else if (type === 'win') {
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.15, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.4);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.4);
      });
    }
  } catch {
    // AudioContext ignored if blocked by browser policy
  }
};

const UNIVERSITY_LEVELS = {
  hard: { targets: 3, cards: 15, splitMin: 3, splitMax: 4 },
  'very-hard': { targets: 4, cards: 20, splitMin: 3, splitMax: 4 },
  impossible: { targets: 5, cards: 26, splitMin: 4, splitMax: 5 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

// Mini 3x5 Pixel Matrix Component (di luar GamePixel agar stabil)
function MatrixDisplay({ grid, cellCounts = null, width = 44, isLivePreview = false, activeColor = '#a78bfa' }) {
  return (
    <div
      className={`pixel-matrix ${isLivePreview ? 'is-live' : ''}`}
      style={{ '--mx-w': `${width}px`, '--dot-color': activeColor }}
    >
      {grid.map((active, idx) => {
        const count = cellCounts ? cellCounts[idx] : 0;
        const isOverlapping = count > 1;
        const dotClass = isOverlapping ? 'pixel-dot is-clash' : active ? 'pixel-dot is-on' : 'pixel-dot';
        return <div key={idx} className={dotClass} />;
      })}
    </div>
  );
}

export default function GamePixel({ onBack, onNavigate }) {
  const { restartGameSession } = useArena();
  const { lang } = useLanguage();
  const [showRules, setShowRules] = useState(false);
  const [gameState, setGameState] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('pixel', 'schoolLevels', 'universitas'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('pixel', 'universityDifficulties', 'hard')
  );

  // Game states
  const [targets, setTargets] = useState([]);
  const [solvedTargets, setSolvedTargets] = useState([]);
  const [cards, setCards] = useState([]);
  const [selectedCardIdxs, setSelectedCardIdxs] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [hintActive, setHintActive] = useState(false);
  const [shakePreview, setShakePreview] = useState(false);

  const challenge = useUniversityGameplay('pixel', schoolLevel, gameState === 'playing' && !shakePreview);
  const targetsVisible = challenge.id !== 'hidden-targets' || revealWindow(challenge.seconds, 8, 20, 4);

  useUniversityEvent(
    challenge,
    'shuffled-cards',
    20,
    gameState === 'playing' && selectedCardIdxs.length === 0 && !shakePreview && !hintActive,
    () => setCards((old) => shuffleValues(old, random))
  );

  const checkSelectionRef = useRef(() => {});
  const winTimeoutRef = useRef(null);
  const hintTimeoutRef = useRef(null);
  const shakeTimeoutRef = useRef(null);

  useEffect(
    () => () => {
      if (winTimeoutRef.current) clearTimeout(winTimeoutRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
      if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
    },
    []
  );

  const rules =
    lang === 'en'
      ? [
          'Pixel Number is a visual logic puzzle where you combine fragmented cards without overlaps to reconstruct digital numbers.',
          'At the top, you have Target Digits (0–9) rendered on standard 3×5 digital matrices.',
          'Each target digit is decomposed into 2 to 4 disjoint cards. Overlapping pixels on the same grid coordinate are invalid.',
          'Click cards on the board to stack them into the Live Preview area.',
          'Look at the Live Preview: if any pixels clash, they will glow red with an overlap alert.',
          "When you have assembled the exact shape of an unsolved target, press 'Check Selection' (or Space/Enter) to claim it!",
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
          'Clear all target digits without overlapping fragments!',
        ]
      : [
          'Piksel Angka adalah teka-teki logika visual di mana Anda menggabungkan pecahan kartu tanpa tumpang tindih untuk merekonstruksi angka digital.',
          'Di bagian atas terdapat Digit Target (0–9) dalam format matriks 3×5.',
          'Setiap digit target dipecah menjadi 2 hingga 4 kartu yang saling lepas (disjoint). Piksel tidak boleh bertumpukan pada posisi yang sama.',
          'Klik kartu di papan untuk menumpuknya ke area Pratinjau Langsung.',
          'Perhatikan Pratinjau: jika ada piksel yang bentrok, piksel tersebut akan menyala merah sebagai peringatan overlap.',
          "Setelah bentuknya cocok persis dengan salah satu target yang belum selesai, tekan 'Periksa Terpilih' (atau Spasi/Enter)!",
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
          'Selesaikan semua angka target tanpa menumpuk piksel!',
        ];

  const getCellCounts = (grids) => {
    const counts = Array(15).fill(0);
    grids.forEach((grid) => {
      grid.forEach((val, i) => {
        if (val) counts[i]++;
      });
    });
    return counts;
  };

  const gridsEqual = (g1, g2) => g1.every((val, idx) => val === g2[idx]);

  const initGame = useCallback(
    (level = schoolLevel) => {
      if (winTimeoutRef.current) clearTimeout(winTimeoutRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
      if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
      const arena =
        level === 'universitas'
          ? UNIVERSITY_LEVELS[universityDifficulty]
          : level === 'sma-plus'
            ? { targets: 4, cards: 20, splitMin: 3, splitMax: 4 }
            : null;
      const targetsCount = level === 'sd' ? 1 : level === 'smp' ? 2 : level === 'sma' ? 3 : arena.targets;
      const totalCardsCount = level === 'sd' ? 6 : level === 'smp' ? 10 : level === 'sma' ? 12 : arena.cards;

      const digitsPool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => random() - 0.5);
      const chosenTargets = digitsPool.slice(0, targetsCount);

      setTargets(chosenTargets);
      setSolvedTargets(Array(targetsCount).fill(false));

      const generatedCards = [];

      chosenTargets.forEach((targetDigit, targetIdx) => {
        const template = DIGIT_TEMPLATES[targetDigit];
        const activeIndices = [];
        template.forEach((val, idx) => {
          if (val) activeIndices.push(idx);
        });

        let splitsCount = 2;
        if (level === 'universitas' || level === 'sma-plus') {
          const upper = Math.min(arena.splitMax, activeIndices.length);
          const lower = Math.min(arena.splitMin, upper);
          splitsCount = lower + Math.floor(random() * (upper - lower + 1));
        } else if (activeIndices.length >= 10 && (level === 'smp' || level === 'sma')) {
          splitsCount = random() < 0.5 ? 2 : 3;
        } else if (activeIndices.length >= 7 && level === 'sma') {
          splitsCount = random() < 0.5 ? 2 : 3;
        }

        const shuffledPixels = [...activeIndices].sort(() => random() - 0.5);
        const pieceGrids = Array.from({ length: splitsCount }, () => Array(15).fill(false));

        shuffledPixels.forEach((pixelIdx, i) => {
          pieceGrids[i % splitsCount][pixelIdx] = true;
        });

        pieceGrids.forEach((grid) => {
          if (grid.some(Boolean)) {
            generatedCards.push({
              id: random().toString(36).substring(2, 9),
              grid,
              targetRef: targetIdx,
              pixelCount: grid.filter(Boolean).length,
              isRemoved: false,
            });
          }
        });
      });

      const neededDistractors = Math.max(0, totalCardsCount - generatedCards.length);
      for (let d = 0; d < neededDistractors; d++) {
        const distGrid = Array(15).fill(false);
        const activeCount = Math.floor(random() * 3) + 2;
        const pool = Array.from({ length: 15 }, (_, i) => i).sort(() => random() - 0.5);

        for (let p = 0; p < activeCount; p++) {
          distGrid[pool[p]] = true;
        }

        generatedCards.push({
          id: random().toString(36).substring(2, 9),
          grid: distGrid,
          targetRef: -1,
          pixelCount: activeCount,
          isRemoved: false,
        });
      }

      generatedCards.sort(() => random() - 0.5);
      setCards(generatedCards);
      setSelectedCardIdxs([]);
      setMessage(
        lang === 'en'
          ? 'Select cards to combine and match a target digit.'
          : 'Pilih kartu untuk ditumpuk dan cocokkan dengan digit target.'
      );
      setMessageType('info');
      setElapsedTime(0);
      setAttempts(0);
      setHintActive(false);
      setGameState('playing');
    },
    [schoolLevel, universityDifficulty, lang]
  );

  const isSolvedAll = solvedTargets.length > 0 && solvedTargets.every(Boolean);

  // Timer
  useEffect(() => {
    let interval = null;
    if (gameState === 'playing' && !isSolvedAll) {
      interval = setInterval(() => {
        setElapsedTime((t) => t + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameState, isSolvedAll]);

  const handleCardClick = (idx) => {
    if (cards[idx]?.isRemoved || gameState !== 'playing' || isSolvedAll) return;

    setSelectedCardIdxs((prev) => {
      const exists = prev.includes(idx);
      playSound(exists ? 'deselect' : 'select');
      return exists ? prev.filter((i) => i !== idx) : [...prev, idx];
    });
  };

  // Keyboard shortcut support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing' || isSolvedAll || document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(el?.tagName) || el?.isContentEditable) return;

      if (e.key === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        checkSelectionRef.current();
      } else if (e.key === 'Escape') {
        setSelectedCardIdxs([]);
        playSound('deselect');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, isSolvedAll]);

  // Current stacked composite calculation
  const selectedGrids = selectedCardIdxs.map((i) => cards[i]?.grid).filter(Boolean);
  const cellCounts = getCellCounts(selectedGrids);
  const hasOverlap = cellCounts.some((c) => c > 1);
  const compositeGrid = cellCounts.map((c) => c > 0);

  useEffect(() => {
    if (gameState === 'playing' && !isSolvedAll && challenge.id === 'fatal-overlap' && hasOverlap) {
      challenge.fail({
        id: 'Kepingan kartu membuat piksel tumpang tindih.',
        en: 'The selected fragments created overlapping pixels.',
      });
    }
  }, [gameState, isSolvedAll, challenge, hasOverlap]);

  const previewMatchIdx = targets.findIndex((t, idx) => {
    if (solvedTargets[idx]) return false;
    return !hasOverlap && selectedCardIdxs.length >= 2 && gridsEqual(compositeGrid, DIGIT_TEMPLATES[t]);
  });

  const triggerError = (msg) => {
    playSound('error');
    setShakePreview(true);
    setMessage(msg);
    setMessageType('error');
    if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
    shakeTimeoutRef.current = setTimeout(() => setShakePreview(false), 450);
  };

  const checkSelection = () => {
    if (isSolvedAll || gameState !== 'playing') return;
    setAttempts((a) => a + 1);

    if (selectedCardIdxs.length < 2) {
      triggerError(
        lang === 'en' ? 'Select at least 2 cards to form a digit!' : 'Pilih setidaknya 2 kartu untuk membentuk angka!'
      );
      return;
    }

    if (hasOverlap) {
      triggerError(
        lang === 'en'
          ? 'Overlapping pixels detected! Cards must be disjoint.'
          : 'Ada piksel yang tumpang tindih! Kartu harus saling lepas.'
      );
      return;
    }

    if (previewMatchIdx !== -1) {
      const targetDigit = targets[previewMatchIdx];
      playSound('solve');

      const nextSolved = [...solvedTargets];
      nextSolved[previewMatchIdx] = true;
      setSolvedTargets(nextSolved);

      const nextCards = cards.map((card, idx) =>
        selectedCardIdxs.includes(idx) ? { ...card, isRemoved: true } : card
      );
      setCards(nextCards);
      setSelectedCardIdxs([]);

      setMessage(
        lang === 'en'
          ? `Perfect! You reconstructed Digit ${targetDigit}!`
          : `Hebat! Anda berhasil menyusun Digit ${targetDigit}!`
      );
      setMessageType('success');

      if (nextSolved.every(Boolean)) {
        playSound('win');
        winTimeoutRef.current = setTimeout(() => {
          setGameState('ended');
        }, 900);
      }
    } else {
      triggerError(
        lang === 'en' ? 'Does not match any unsolved target digit.' : 'Belum cocok dengan digit target yang tersisa.'
      );
    }
  };
  checkSelectionRef.current = checkSelection;

  const handleHint = () => {
    const unsolvedTargetIdx = solvedTargets.findIndex((s) => !s);
    if (unsolvedTargetIdx === -1) return;

    setHintActive(true);
    setMessage(
      lang === 'en'
        ? `Hint: Glowing cards belong to target "${targets[unsolvedTargetIdx]}".`
        : `Petunjuk: Kartu yang bersinar adalah bagian dari target "${targets[unsolvedTargetIdx]}".`
    );
    setMessageType('info');
    if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    hintTimeoutRef.current = setTimeout(() => setHintActive(false), 3500);
  };

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;
  const uniCfg = UNIVERSITY_LEVELS[universityDifficulty] || UNIVERSITY_LEVELS.hard;

  const t = {
    sdDesc: lang === 'en' ? 'SD Level: 1 Target Number, 6 cards pool' : 'Level SD: 1 Digit Target, pool 6 kartu',
    smpDesc: lang === 'en' ? 'SMP Level: 2 Target Numbers, 10 cards pool' : 'Level SMP: 2 Digit Target, pool 10 kartu',
    smaDesc: lang === 'en' ? 'SMA Level: 3 Target Numbers, 12 cards pool' : 'Level SMA: 3 Digit Target, pool 12 kartu',
    smaPlusDesc:
      lang === 'en' ? 'SMA+ Level: 4 Target Numbers, 20 cards pool' : 'Level SMA+: 4 Digit Target, pool 20 kartu',
    univDesc:
      lang === 'en'
        ? `Universitas · ${uniLabel} · ${uniCfg.targets} random target digits · ~${uniCfg.cards} cards`
        : `Universitas · ${uniLabel} · ${uniCfg.targets} digit target acak · ~${uniCfg.cards} kartu`,
    startPuzzle: lang === 'en' ? 'Start Puzzle' : 'Mulai Teka-Teki',
    targetDigits: lang === 'en' ? 'TARGET DIGITS' : 'DIGIT TARGET',
    stackArea: lang === 'en' ? 'STACKING SYNTHESIZER' : 'SINTESIS TUMPUKAN',
    activeCards: lang === 'en' ? 'Cards Selected' : 'Kartu Terpilih',
    overlapAlert: lang === 'en' ? 'OVERLAP CONFLICT!' : 'KONFLIK TUMPANG TINDIH!',
    readyToSubmit: lang === 'en' ? 'MATCH DETECTED!' : 'BENTUK COCOK!',
    clear: lang === 'en' ? 'Clear' : 'Hapus',
    hint: lang === 'en' ? 'Hint' : 'Petunjuk',
    check: lang === 'en' ? 'Check Selection' : 'Periksa Terpilih',
    resetBoard: lang === 'en' ? 'New Deal' : 'Bagi Ulang',
    puzzleSolved: lang === 'en' ? 'PUZZLE COMPLETED!' : 'TEKA-TEKI SELESAI!',
    solvedDesc:
      lang === 'en'
        ? `Reconstructed all target digits in ${elapsedTime}s with ${attempts} verification checks.`
        : `Berhasil merekonstruksi semua digit target dalam ${elapsedTime} detik dengan ${attempts} kali uji coba.`,
  };

  const setupDesc =
    schoolLevel === 'sd'
      ? t.sdDesc
      : schoolLevel === 'smp'
        ? t.smpDesc
        : schoolLevel === 'sma'
          ? t.smaDesc
          : schoolLevel === 'sma-plus'
            ? t.smaPlusDesc
            : t.univDesc;

  const solvedCount = solvedTargets.filter(Boolean).length;
  const shuffleCountdown = challenge.id === 'shuffled-cards' ? 20 - (challenge.seconds % 20) : null;

  useGameCheckpoint(
    'pixel',
    {
      gameState,
      schoolLevel,
      universityDifficulty,
      targets,
      solvedTargets,
      cards,
      selectedCardIdxs,
      message,
      messageType,
      elapsedTime,
      attempts,
      hintActive,
      shakePreview,
    },
    (saved) => {
      setGameState(saved.gameState);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setTargets(saved.targets);
      setSolvedTargets(saved.solvedTargets);
      setCards(saved.cards);
      setSelectedCardIdxs(saved.selectedCardIdxs);
      setMessage(saved.message);
      setMessageType(saved.messageType);
      setElapsedTime(saved.elapsedTime);
      setAttempts(saved.attempts);
      setHintActive(saved.hintActive);
      setShakePreview(saved.shakePreview);
    },
    gameState === 'playing' && !hintActive && !shakePreview,
    gameState === 'playing'
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="pixel"
      lang={lang}
      state={gameState}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={
        gameState === 'playing' ? (
          <>
            <span>
              <Icon name="clock" size={14} />
              {elapsedTime}s
            </span>
            <span>
              <Icon name="grid" size={14} />
              {solvedCount}/{targets.length}
            </span>
          </>
        ) : null
      }
    >
      <style>{PIXEL_STYLES}</style>

      <RulesModal
        isOpen={showRules}
        onClose={() => setShowRules(false)}
        ruleList={rules}
        gameName={lang === 'en' ? 'Pixel Number' : 'Angka Piksel'}
      />

      {gameState === 'setup' ? (
        <SetupCard
          heading={lang === 'en' ? 'Choose Difficulty' : 'Pilih Tingkat Kesulitan'}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={setupDesc}
          lang={lang}
        >
          <div className="pixel-setup-actions">
            <button className="uw-btn uw-btn-primary" onClick={() => initGame(schoolLevel)}>
              <Icon name="play" size={16} />
              {t.startPuzzle}
            </button>
            <button className="uw-btn uw-btn-neutral" onClick={() => setShowRules(true)}>
              <Icon name="book" size={16} />
              {lang === 'en' ? 'Rules' : 'Aturan'}
            </button>
            <TipsButton onClick={() => onNavigate?.('tips-pixel')} lang={lang} />
          </div>
        </SetupCard>
      ) : gameState === 'playing' ? (
        <div className="pixel-gameplay">
          {/* Targets Bar */}
          <div className="pixel-targets">
            <div className="pixel-targets-head">
              <span className="pixel-targets-title">{t.targetDigits}</span>
              <span className="pixel-targets-sub">
                {lang === 'en'
                  ? `${solvedCount} of ${targets.length} solved`
                  : `${solvedCount} dari ${targets.length} selesai`}
              </span>
            </div>

            <div className="pixel-targets-list">
              {targets.map((target, idx) => {
                const isSolved = solvedTargets[idx];
                const isMatchingNow = !isSolved && previewMatchIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`pixel-target-chip ${isSolved ? 'is-solved' : ''} ${
                      isMatchingNow ? 'is-matching' : ''
                    }`}
                  >
                    <span className="pixel-target-num">{isSolved || targetsVisible ? target : '?'}</span>
                    <MatrixDisplay
                      grid={isSolved || targetsVisible ? DIGIT_TEMPLATES[target] : Array(15).fill(false)}
                      width={30}
                      activeColor={isSolved ? '#34d399' : '#ddd6fe'}
                    />
                    {isSolved && <span className="pixel-target-check">✓</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strip Status & Variasi Universitas */}
          <div className="pixel-hud-strip">
            <div className="pixel-hud-chips">
              <span className="pixel-stat-chip">
                {lang === 'en' ? `Checks: ${attempts}` : `Uji coba: ${attempts}`}
              </span>
              <span className="pixel-stat-chip">
                {lang === 'en' ? `Time: ${elapsedTime}s` : `Waktu: ${elapsedTime}d`}
              </span>
            </div>

            <div className="pixel-hud-chips">
              {challenge.id === 'fatal-overlap' && (
                <span className="pixel-alert-chip is-danger">
                  {lang === 'en' ? '⚠ Fatal Overlap: 1 clash = loss' : '⚠ Overlap Fatal: 1 tumpuk = kalah'}
                </span>
              )}
              {challenge.id === 'hidden-targets' && (
                <span className={`pixel-alert-chip ${targetsVisible ? 'is-info' : 'is-warn'}`}>
                  {targetsVisible
                    ? lang === 'en'
                      ? '👁 Targets visible'
                      : '👁 Target terlihat'
                    : lang === 'en'
                      ? '◌ Targets hidden'
                      : '◌ Target tersembunyi'}
                </span>
              )}
              {shuffleCountdown !== null && (
                <span className={`pixel-alert-chip ${shuffleCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {lang === 'en' ? `↻ Shuffling in ${shuffleCountdown}s` : `↻ Diacak ${shuffleCountdown}d`}
                </span>
              )}
            </div>
          </div>

          {/* Live Stacking Synthesizer */}
          <div
            className={`pixel-workbench ${hasOverlap ? 'is-overlap' : previewMatchIdx !== -1 ? 'is-match' : ''} ${
              shakePreview ? 'is-shake' : ''
            }`}
          >
            <div className="pixel-wb-main">
              <MatrixDisplay
                grid={compositeGrid}
                cellCounts={cellCounts}
                width={58}
                isLivePreview={true}
                activeColor={previewMatchIdx !== -1 ? '#34d399' : '#38bdf8'}
              />

              <div className="pixel-wb-info">
                <span className="pixel-wb-kicker">{t.stackArea}</span>

                {hasOverlap ? (
                  <span className="pixel-wb-status is-overlap">⚠ {t.overlapAlert}</span>
                ) : previewMatchIdx !== -1 ? (
                  <span className="pixel-wb-status is-match">
                    ✓ {t.readyToSubmit} ({targets[previewMatchIdx]})
                  </span>
                ) : (
                  <span className="pixel-wb-status">
                    {selectedCardIdxs.length} {t.activeCards} ({compositeGrid.filter(Boolean).length} px)
                  </span>
                )}

                {selectedCardIdxs.length > 0 ? (
                  <div className="pixel-stack-pills">
                    {selectedCardIdxs.map((cardIdx) => (
                      <button
                        type="button"
                        key={cardIdx}
                        className="pixel-stack-pill"
                        onClick={() => handleCardClick(cardIdx)}
                        title={lang === 'en' ? 'Click to remove from stack' : 'Klik untuk melepas kartu ini'}
                      >
                        #{cardIdx + 1} ×
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="pixel-wb-hint">
                    {lang === 'en'
                      ? 'Click cards below to stack without overlapping pixels'
                      : 'Klik kartu di bawah untuk ditumpuk tanpa tumpang tindih'}
                  </span>
                )}
              </div>
            </div>

            <div className="pixel-wb-actions">
              <button
                type="button"
                className="uw-btn uw-btn-neutral"
                onClick={() => {
                  setSelectedCardIdxs([]);
                  playSound('deselect');
                }}
                disabled={selectedCardIdxs.length === 0}
              >
                ✕ {t.clear}
              </button>
              <button
                type="button"
                className="uw-btn uw-btn-neutral"
                disabled={schoolLevel === 'universitas'}
                onClick={handleHint}
              >
                {t.hint}
              </button>
            </div>
          </div>

          {/* Feedback banner */}
          {message && (
            <div
              className={`pixel-feedback ${
                messageType === 'success' ? 'is-success' : messageType === 'error' ? 'is-error' : ''
              }`}
              role="status"
            >
              {message}
            </div>
          )}

          {/* Card Pool Board */}
          <div className="pixel-board">
            {cards.map((card, idx) => {
              if (card.isRemoved) {
                return (
                  <div key={card.id} className="pixel-card-slot" aria-hidden="true">
                    ✓
                  </div>
                );
              }

              const stackOrder = selectedCardIdxs.indexOf(idx);
              const isSelected = stackOrder !== -1;
              const firstUnsolvedIdx = solvedTargets.findIndex((s) => !s);
              const isTargetHinted = hintActive && firstUnsolvedIdx !== -1 && card.targetRef === firstUnsolvedIdx;

              return (
                <div
                  key={card.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${lang === 'en' ? 'Card' : 'Kartu'} ${idx + 1}, ${card.pixelCount} ${
                    lang === 'en' ? 'pixels' : 'piksel'
                  }`}
                  className={`pixel-card ${isSelected ? 'is-selected' : ''} ${
                    isTargetHinted ? 'is-hinted' : ''
                  }`}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.stopPropagation();
                      handleCardClick(idx);
                    }
                  }}
                  onClick={() => handleCardClick(idx)}
                >
                  <MatrixDisplay
                    grid={card.grid}
                    width={46}
                    activeColor={isSelected ? '#ddd6fe' : '#c4b5fd'}
                  />

                  <div className="pixel-card-meta">
                    <span>#{idx + 1}</span>
                    <span>{card.pixelCount}p</span>
                  </div>

                  {isSelected && <div className="pixel-card-badge">{stackOrder + 1}</div>}
                </div>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="pixel-actions-bar">
            <button
              type="button"
              className="uw-btn uw-btn-neutral"
              onClick={() => {
                restartGameSession('pixel');
                initGame(schoolLevel);
              }}
            >
              ↻ {t.resetBoard}
            </button>

            <button
              type="button"
              className={`uw-btn uw-btn-primary pixel-check-btn ${previewMatchIdx !== -1 ? 'is-ready' : ''}`}
              onClick={checkSelection}
              disabled={selectedCardIdxs.length < 2 || hasOverlap}
            >
              {t.check} ({selectedCardIdxs.length}) ↵
            </button>
          </div>
        </div>
      ) : (
        <SoloEndCard
          heading={t.puzzleSolved}
          subtext={t.solvedDesc}
          onBack={onBack}
          onPlayAgain={() => initGame(schoolLevel)}
          lang={lang}
          stats={[
            { label: lang === 'en' ? 'Time' : 'Waktu', value: `${elapsedTime}s` },
            { label: lang === 'en' ? 'Checks' : 'Uji coba', value: attempts },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => setGameState('setup')}>
            {lang === 'en' ? 'Change difficulty' : 'Ganti tingkat kesulitan'}
          </button>
        </SoloEndCard>
      )}
    </GameScreen>
  );
}
