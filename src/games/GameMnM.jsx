import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { slideRandomTile, currentUniversityVariant } from '../utils/universityGameplay.js';
import { useArena } from '../context/ArenaContext.jsx';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { initialGameOption } from '../utils/sessionRules.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import { getAudioContext, getAudioDestination } from '../utils/audio.js';
import React, { useState, useEffect, useRef, useCallback, useEffectEvent } from 'react';
import RulesModal from '../components/RulesModal';
import Scoreboard from '../components/Scoreboard';
import { useLanguage } from '../context/LanguageContext';
import { SetupCard, TipsButton, MultiEndCard } from '../components/GameShell';

const MNM_STYLES = `
/* ─── SETUP ACTIONS ───────────────────────────────────────────────────────── */
.mnm-setup-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.mnm-setup-actions .uw-btn {
  padding: 11px 22px;
  font-size: 1rem;
}

/* ─── MEMORIZATION PHASE ──────────────────────────────────────────────────── */
.mnm-memo-wrap {
  max-width: 560px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.mnm-memo-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.mnm-memo-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #ede9fe;
  border: 1px solid #c4b5fd;
  color: #5b21b6;
  font-size: 0.86rem;
  font-weight: 800;
}

.mnm-memo-pill.is-urgent {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.mnm-memo-desc {
  margin: 0;
  max-width: 480px;
  font-size: 0.9rem;
  color: var(--uw-text-muted, #64748b);
  line-height: 1.45;
}

.mnm-brief-track {
  width: 100%;
  max-width: 360px;
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.mnm-brief-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ef4444 0%, #f59e0b 100%);
  transition: width 0.9s linear;
}

.mnm-start-btn {
  padding: 11px 30px;
  font-size: 1.05rem;
  font-weight: 800;
}

/* ─── ACTIVE GAMEPLAY ─────────────────────────────────────────────────────── */
.mnm-play-wrap {
  max-width: 560px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mnm-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mnm-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mnm-chip-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #f8fafc);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #334155);
  font-size: 0.78rem;
  font-weight: 700;
}

.mnm-chip-badge.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.mnm-chip-badge.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

/* Phase Notice Banner */
.mnm-phase-notice {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--uw-primary, #4f46e5) 0%, #3730a3 100%);
  color: #ffffff;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12);
  transition: background 0.2s ease, color 0.2s ease;
}

.mnm-phase-notice.is-mix {
  background: linear-gradient(135deg, #facc15 0%, #eab308 100%);
  color: #0f172a;
}

.mnm-phase-notice.is-ai {
  background: linear-gradient(135deg, #334155 0%, #1e293b 100%);
  color: #f8fafc;
}

.mnm-phase-notice-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 0.96rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  text-align: center;
}

.mnm-turn-bar {
  height: 4px;
  background: rgba(0, 0, 0, 0.22);
}

.mnm-turn-fill {
  height: 100%;
  background: #38bdf8;
  transition: width 0.95s linear, background-color 0.2s ease;
}

.mnm-turn-fill.is-low {
  background: #f87171;
}

/* ─── SLIDING BOARD & TILES ───────────────────────────────────────────────── */
.mnm-board-shell {
  width: 100%;
  max-width: var(--mnm-board-max, 490px);
  margin: 0 auto;
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid #334155;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22);
  box-sizing: border-box;
}

.mnm-board {
  display: grid;
  grid-template-columns: repeat(var(--mnm-cols, 3), minmax(0, 1fr));
  gap: clamp(6px, 2vw, 11px);
  width: 100%;
  user-select: none;
}

.mnm-tile {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  border: 2px solid #cbd5e1;
  box-shadow: inset 0 -3px 0 rgba(15, 23, 42, 0.08), 0 3px 8px rgba(0, 0, 0, 0.18);
  padding: clamp(4px, 1.2vw, 8px);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(3, minmax(0, 1fr));
  gap: 2px;
  align-items: center;
  justify-items: center;
  box-sizing: border-box;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
}

/* Slot Kosong */
.mnm-tile-empty {
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  border: 2px dashed rgba(148, 163, 184, 0.45);
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: #94a3b8;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  box-sizing: border-box;
}

.mnm-tile-empty.is-target {
  border-color: #facc15;
  background: rgba(250, 204, 21, 0.08);
  color: #fde047;
}

/* Ubin Dapat Digeser (Fase Mix) */
.mnm-tile.is-slidable {
  background: linear-gradient(180deg, #fefce8 0%, #fef08a 100%);
  border-color: #eab308;
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.35), 0 6px 14px rgba(234, 179, 8, 0.32);
  cursor: pointer;
}

.mnm-tile.is-slidable:hover {
  transform: translateY(-2px) scale(1.02);
}

.mnm-tile.is-slidable:active {
  transform: scale(0.97);
}

/* Ubin Terkunci Anti-Balik (Baru saja digeser) */
.mnm-tile.is-reverse-locked {
  opacity: 0.78;
  border-color: #94a3b8;
}

.mnm-slide-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: #ca8a04;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 800;
  line-height: 1;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}

.mnm-lock-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 3;
  font-size: 0.68rem;
  line-height: 1;
  padding: 2px 4px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.14);
  pointer-events: none;
}

/* ─── CHIPS INSIDE TILE ───────────────────────────────────────────────────── */
.mnm-chip {
  width: 90%;
  max-width: 40px;
  aspect-ratio: 1 / 1;
  padding: 0;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  font-weight: 800;
  font-size: clamp(0.76rem, calc(2.1rem - var(--mnm-cols, 3) * 0.34rem), 1.15rem);
  line-height: 1;
  background: linear-gradient(145deg, var(--uw-primary, #4f46e5) 0%, #3730a3 100%);
  color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 2px 4px rgba(15, 23, 42, 0.26), inset 0 1px 2px rgba(255, 255, 255, 0.3);
  cursor: default;
  transition: transform 0.14s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.mnm-chip.is-selectable {
  cursor: pointer;
}

.mnm-chip.is-selectable:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 10px rgba(79, 70, 229, 0.42);
}

.mnm-chip.is-selectable:active {
  transform: scale(0.95);
}

.mnm-chip-dot {
  width: 24%;
  height: 24%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
}

/* Chip Terbuka (Memorisasi atau Sedang Dipilih) */
.mnm-chip.is-flipped {
  background: #ffffff;
  color: var(--uw-primary, #312e81);
  border: 2px solid var(--uw-primary, #4f46e5);
  box-shadow: 0 3px 8px rgba(79, 70, 229, 0.25);
  transform: scale(1.06);
}

/* Umpan Balik Cocok / Tidak Cocok saat 2 Chip Terbuka */
.mnm-chip.is-matching {
  background: #dcfce7;
  color: #15803d;
  border-color: #16a34a;
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.5);
  animation: mnmPop 0.24s ease;
}

.mnm-chip.is-mismatching {
  background: #fee2e2;
  color: #b91c1c;
  border-color: #dc2626;
  animation: mnmShake 0.32s ease;
}

/* Chip Sudah Ditemukan */
.mnm-chip.is-found {
  background: linear-gradient(145deg, #22c55e 0%, #15803d 100%);
  color: #ffffff;
  border: 1.5px solid #86efac;
  box-shadow: none;
  opacity: 0.72;
  transform: scale(0.94);
}

@keyframes mnmPop {
  0% { transform: scale(0.92); }
  60% { transform: scale(1.15); }
  100% { transform: scale(1.06); }
}

@keyframes mnmShake {
  0%, 100% { transform: translateX(0) scale(1.06); }
  25% { transform: translateX(-3px) scale(1.06); }
  75% { transform: translateX(3px) scale(1.06); }
}

/* Footer Aksi */
.mnm-footer-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.8rem;
  color: var(--uw-text-muted, #64748b);
}

.mnm-footer-bar .uw-btn {
  padding: 7px 16px;
  font-size: 0.85rem;
}

@media (max-width: 480px) {
  .mnm-board-shell {
    padding: 8px;
    border-radius: 16px;
  }

  .mnm-tile,
  .mnm-tile-empty {
    border-radius: 10px;
  }

  .mnm-slide-badge {
    min-width: 18px;
    height: 17px;
    font-size: 0.62rem;
  }
}
`;

// Synthesized Web Audio API Engine
const random = () => sessionRandom('mnm');

const playSound = (type) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'flip') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'match') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } else if (type === 'mismatch') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(120, now + 0.2);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'slide') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.1);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'tick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(820, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'victory') {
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
    // AudioContext ignored if blocked
  }
};

const LEVEL_SPECS = {
  sd: { cols: 2, chipsPerTile: 4, matchPairs: 6, winScore: 4, turnSeconds: 12 },
  smp: { cols: 3, chipsPerTile: 3, matchPairs: 12, winScore: 7, turnSeconds: 10 },
  sma: { cols: 3, chipsPerTile: 4, matchPairs: 16, winScore: 9, turnSeconds: 9 },
  'sma-plus': { cols: 3, chipsPerTile: 5, matchPairs: 20, winScore: 11, turnSeconds: 8 },
};
const UNIVERSITY_LEVELS = {
  hard: { cols: 3, chipsPerTile: 5, matchPairs: 20, winScore: 11, turnSeconds: 8 },
  'very-hard': { cols: 4, chipsPerTile: 4, matchPairs: 30, winScore: 16, turnSeconds: 7 },
  impossible: { cols: 4, chipsPerTile: 6, matchPairs: 45, winScore: 23, turnSeconds: 5 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

// Helper koordinat keping di dalam subgrid 3x3
function getChipSubgridPos(chipsPerTile, cIdx) {
  if (chipsPerTile === 3) {
    return [
      { gridColumn: 1, gridRow: 1 },
      { gridColumn: 2, gridRow: 2 },
      { gridColumn: 3, gridRow: 3 },
    ][cIdx];
  }
  if (chipsPerTile === 4) {
    return [
      { gridColumn: 1, gridRow: 1 },
      { gridColumn: 3, gridRow: 1 },
      { gridColumn: 1, gridRow: 3 },
      { gridColumn: 3, gridRow: 3 },
    ][cIdx];
  }
  if (chipsPerTile === 6) {
    return [
      { gridColumn: 1, gridRow: 1 },
      { gridColumn: 2, gridRow: 1 },
      { gridColumn: 3, gridRow: 1 },
      { gridColumn: 1, gridRow: 3 },
      { gridColumn: 2, gridRow: 3 },
      { gridColumn: 3, gridRow: 3 },
    ][cIdx];
  }
  return [
    { gridColumn: 1, gridRow: 1 },
    { gridColumn: 3, gridRow: 1 },
    { gridColumn: 2, gridRow: 2 },
    { gridColumn: 1, gridRow: 3 },
    { gridColumn: 3, gridRow: 3 },
  ][cIdx];
}

// Helper panah arah geser dari slot ubin menuju slot kosong
function getSlideArrow(slotIdx, emptySlotIdx, cols) {
  const diff = emptySlotIdx - slotIdx;
  if (diff === 1) return '→';
  if (diff === -1) return '←';
  if (diff === cols) return '↓';
  if (diff === -cols) return '↑';
  return '⇄';
}

// Komponen Ubin di luar GameMnM agar tidak remount setiap tick timer
function MnmTile({
  tileIdx,
  slotIdx,
  cols,
  chipsPerTile,
  chips,
  emptySlotIdx,
  validMoves,
  phase,
  lastMovedTile,
  mode,
  activePlayer,
  isLocked,
  selectedChipIndexes,
  pairState,
  lang,
  onSlide,
  onChipClick,
}) {
  const isEmpty = tileIdx === cols * cols - 1;
  const isAdjacent = validMoves.includes(slotIdx);
  const isReverseBlocked = phase === 'mix' && isAdjacent && tileIdx === lastMovedTile && validMoves.length > 1;
  const isSlidable = phase === 'mix' && isAdjacent && !isReverseBlocked;
  const canPlayerSlide = isSlidable && !(mode === 'pve' && activePlayer === 2);

  if (isEmpty) {
    return (
      <div className={`mnm-tile-empty ${phase === 'mix' ? 'is-target' : ''}`}>
        {phase === 'mix' && <span>{lang === 'en' ? 'EMPTY' : 'KOSONG'}</span>}
      </div>
    );
  }

  const tileChips = chips.slice(tileIdx * chipsPerTile, tileIdx * chipsPerTile + chipsPerTile);
  const arrow = isSlidable ? getSlideArrow(slotIdx, emptySlotIdx, cols) : '';

  return (
    <div
      className={`mnm-tile ${isSlidable ? 'is-slidable' : ''} ${isReverseBlocked ? 'is-reverse-locked' : ''}`}
      onClick={() => {
        if (canPlayerSlide) onSlide(slotIdx);
      }}
      role={canPlayerSlide ? 'button' : undefined}
      tabIndex={canPlayerSlide ? 0 : undefined}
      onKeyDown={(e) => {
        if (canPlayerSlide && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSlide(slotIdx);
        }
      }}
      aria-label={
        canPlayerSlide
          ? lang === 'en'
            ? `Slide tile ${arrow}`
            : `Geser ubin ${arrow}`
          : undefined
      }
    >
      {isSlidable && (
        <span className="mnm-slide-badge" aria-hidden="true">
          {arrow}
        </span>
      )}
      {isReverseBlocked && (
        <span
          className="mnm-lock-badge"
          title={lang === 'en' ? 'Cannot reverse last slide' : 'Tidak bisa langsung membalikkan geseran terakhir'}
          aria-hidden="true"
        >
          🔒
        </span>
      )}

      {tileChips.map((chip, idx) => {
        const isFlipped = chip.isFlipped;
        const isFound = chip.isFound;
        const isSelected = selectedChipIndexes.includes(chip.index);
        const isSelectable =
          phase === 'match' && !isFlipped && !isFound && !isLocked && !(mode === 'pve' && activePlayer === 2);

        const chipClasses = [
          'mnm-chip',
          isSelectable ? 'is-selectable' : '',
          isFound ? 'is-found' : isFlipped ? 'is-flipped' : '',
          isSelected && pairState === 'matching' ? 'is-matching' : '',
          isSelected && pairState === 'mismatching' ? 'is-mismatching' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <button
            type="button"
            key={chip.index}
            className={chipClasses}
            aria-label={`${lang === 'en' ? 'Chip' : 'Keping'} ${chip.index + 1}: ${
              isFlipped || isFound ? chip.number : lang === 'en' ? 'hidden' : 'tertutup'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (isSelectable) onChipClick(chip.index);
            }}
            disabled={!isSelectable}
            style={getChipSubgridPos(chipsPerTile, idx)}
          >
            {isFlipped || isFound ? chip.number : <span className="mnm-chip-dot" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

export default function GameMnM({ onBack, onNavigate }) {
  const { restartGameSession } = useArena();
  const { lang } = useLanguage();
  const [showRules, setShowRules] = useState(false);
  const [phase, setPhase] = useState('setup'); // 'setup', 'start' (memo), 'match', 'mix', 'ended'
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('mnm', 'schoolLevels', 'smp'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('mnm', 'universityDifficulties', 'hard')
  );
  const [mode, setMode] = useState(() => initialGameOption('mnm', 'mode', 'pve'));

  // Board state
  const [chips, setChips] = useState([]);
  const [tiles, setTiles] = useState([]);
  const [lastMovedTile, setLastMovedTile] = useState(null);

  // Player Turn State
  const [activePlayer, setActivePlayer] = useState(1);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [timer, setTimer] = useState(10);
  const [memoTimer, setMemoTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [winner, setWinner] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  // Selected chip indexes in current match turn
  const [selectedChipIndexes, setSelectedChipIndexes] = useState([]);

  const challenge = useUniversityGameplay('mnm', schoolLevel, ['start', 'match', 'mix'].includes(phase) && !isLocked);

  const finishMismatch = () => {
    if (currentUniversityVariant('mnm') !== 'perfect-pairs') return false;
    clearPendingActions();
    setWinner(3 - activePlayerRef.current);
    setPhase('ended');
    setIsTimerActive(false);
    setIsLocked(false);
    return true;
  };

  // AI Memory Map: chip index -> number
  const aiMemory = useRef({});
  const pendingActions = useRef(new Set());
  const scheduleAction = useCallback((callback, delay) => {
    const id = setTimeout(() => {
      pendingActions.current.delete(id);
      callback();
    }, delay);
    pendingActions.current.add(id);
    return id;
  }, []);
  const clearPendingActions = useCallback(() => {
    pendingActions.current.forEach(clearTimeout);
    pendingActions.current.clear();
  }, []);
  useEffect(() => clearPendingActions, [clearPendingActions]);

  // Active configuration
  const config =
    schoolLevel === 'universitas'
      ? UNIVERSITY_LEVELS[universityDifficulty]
      : LEVEL_SPECS[schoolLevel] || LEVEL_SPECS.smp;
  const { cols, chipsPerTile, winScore, matchPairs } = config;

  // Refs for timer and timeout synchronization
  const chipsRef = useRef(chips);
  chipsRef.current = chips;
  const tilesRef = useRef(tiles);
  tilesRef.current = tiles;
  const selectedRef = useRef(selectedChipIndexes);
  selectedRef.current = selectedChipIndexes;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const activePlayerRef = useRef(activePlayer);
  activePlayerRef.current = activePlayer;

  useUniversityEvent(
    challenge,
    'moving-tiles',
    20,
    phase === 'match' && !isLocked && selectedChipIndexes.length === 0 && (activePlayer === 1 || mode === 'pvp'),
    () => {
      setTiles((old) => slideRandomTile(old, cols, random));
      setLastMovedTile(null);
    }
  );

  useEffect(() => {
    if (challenge.id === 'brief-memory' && phase === 'start' && challenge.seconds >= 6) {
      setChips((old) => old.map((chip) => ({ ...chip, isFlipped: false })));
      setPhase('match');
      setTimer(config.turnSeconds);
      setIsTimerActive(true);
    }
  }, [challenge.id, challenge.seconds, phase, config.turnSeconds]);

  const rules =
    lang === 'en'
      ? [
          'Match & Mix is a tactical turn-based memory game played on a sliding tile puzzle!',
          "Memorization Phase: Review all numbers printed on the chips. Click 'Start Game' when you are ready to conceal them.",
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
          'Mix Phase: If you mismatch or run out of time, your turn ends and you MUST slide one adjacent tile into the empty slot.',
          "Tactical Sliding: Swapping a tile relocates all chips on it, disrupting your opponent's memory! You cannot immediately reverse the move just made.",
          'Winning: The first player to reach the target score (or with the most points when all pairs are found) wins!',
        ]
      : [
          'Match & Mix adalah permainan memori taktis berbasis giliran di atas teka-teki ubin geser!',
          "Fase Memorisasi: Amati dan hafalkan semua angka pada chip. Tekan 'Mulai Game' saat siap menutupnya.",
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
          'Fase Menggeser: Jika tidak cocok atau waktu habis, giliran berakhir dan Anda WAJIB menggeser satu ubin terdekat ke slot kosong.',
          'Taktik Geser: Menggeser ubin akan memindahkan semua chip di atasnya untuk mengecoh ingatan lawan! Anda tidak boleh langsung membalikkan geseran yang baru saja terjadi.',
          'Kemenangan: Pemain pertama yang mencapai target poin (atau poin terbanyak saat semua chip habis) menang!',
        ];

  // Initialize Board
  const initBoard = useCallback(
    (level = schoolLevel, chosenMode = mode, arenaDifficulty = universityDifficulty) => {
      clearPendingActions();
      const currentConf =
        level === 'universitas' ? UNIVERSITY_LEVELS[arenaDifficulty] : LEVEL_SPECS[level] || LEVEL_SPECS.smp;
      const { cols: cCount, chipsPerTile: cpt, matchPairs: pairs } = currentConf;

      const numberPool = [];
      for (let i = 1; i <= pairs; i++) {
        numberPool.push(i, i);
      }
      numberPool.sort(() => random() - 0.5);

      const initChips = numberPool.map((num, idx) => ({
        number: num,
        isFlipped: true,
        isFound: false,
        index: idx,
      }));

      for (let i = 0; i < cpt; i++) {
        initChips.push({
          number: 0,
          isFlipped: true,
          isFound: false,
          index: pairs * 2 + i,
        });
      }

      const totalTiles = cCount * cCount;
      const initTiles = Array.from({ length: totalTiles }, (_, i) => i);

      setChips(initChips);
      setTiles(initTiles);
      setLastMovedTile(null);
      setActivePlayer(1);
      setScore1(0);
      setScore2(0);
      setTimer(currentConf.turnSeconds);
      setMemoTimer(0);
      setIsTimerActive(false);
      setIsLocked(false);
      setPhase('start');
      setWinner(null);
      setSelectedChipIndexes([]);
      setMode(chosenMode);
      aiMemory.current = {};
    },
    [schoolLevel, mode, universityDifficulty, clearPendingActions]
  );

  const onTimerExpired = useEffectEvent(() => handleTimeoutMismatch());

  // Timers
  useEffect(() => {
    let timerId = null;
    if (phase === 'start') {
      timerId = setInterval(() => setMemoTimer((t) => t + 1), 1000);
    } else if (isTimerActive && timer > 0 && phase === 'match') {
      timerId = setInterval(() => {
        setTimer((t) => {
          if (t <= 3 && t > 1) playSound('tick');
          return t - 1;
        });
      }, 1000);
    } else if (isTimerActive && timer === 0 && phase === 'match') {
      onTimerExpired();
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isTimerActive, timer, phase]);

  // Check Game End
  const checkWinCondition = (s1, s2, updatedChips) => {
    const remainingUnfound = updatedChips.filter((c) => c.number !== 0 && !c.isFound).length;

    if (s1 >= winScore) {
      playSound('victory');
      setWinner(1);
      setPhase('ended');
      setIsTimerActive(false);
      return true;
    }
    if (s2 >= winScore) {
      playSound('victory');
      setWinner(2);
      setPhase('ended');
      setIsTimerActive(false);
      return true;
    }

    if (remainingUnfound === 0) {
      playSound('victory');
      setPhase('ended');
      setIsTimerActive(false);
      if (s1 > s2) setWinner(1);
      else if (s2 > s1) setWinner(2);
      else setWinner('draw');
      return true;
    }

    return false;
  };

  // Start Playing from Memorization
  const handleStartGame = () => {
    playSound('flip');
    setChips((prev) => prev.map((c) => ({ ...c, isFlipped: false })));
    setPhase('match');
    setTimer(config.turnSeconds);
    setIsTimerActive(true);
  };

  // Handle Timeout Mismatch
  const handleTimeoutMismatch = () => {
    if (finishMismatch()) return;
    clearPendingActions();
    playSound('mismatch');
    setIsLocked(true);
    setIsTimerActive(false);

    const currentSelected = selectedRef.current;
    scheduleAction(() => {
      setChips((prev) =>
        prev.map((c, idx) => {
          if (currentSelected.includes(idx)) return { ...c, isFlipped: false };
          return c;
        })
      );
      setSelectedChipIndexes([]);
      setIsLocked(false);
      setPhase('mix');
    }, 600);
  };

  // Turn Switch after Tile Slide
  const switchTurnAfterSlide = () => {
    const nextPlayer = activePlayerRef.current === 1 ? 2 : 1;
    setActivePlayer(nextPlayer);
    setSelectedChipIndexes([]);
    setPhase('match');
    setTimer(config.turnSeconds);
    setIsTimerActive(true);
  };

  // User Chip Flip
  const handleChipClick = (chipIdx) => {
    if (phase !== 'match' || isLocked || (mode === 'pve' && activePlayer === 2)) return;
    const chip = chips[chipIdx];
    if (chip.isFlipped || chip.isFound || chip.number === 0 || selectedChipIndexes.length >= 2) return;

    processChipFlip(chipIdx);
  };

  // Process Chip Flip for both Player & AI
  const processChipFlip = (chipIdx) => {
    playSound('flip');

    const chip = chipsRef.current[chipIdx];
    aiMemory.current[chipIdx] = chip.number;

    const nextChips = [...chipsRef.current];
    nextChips[chipIdx] = { ...nextChips[chipIdx], isFlipped: true };
    setChips(nextChips);

    const newSelected = [...selectedRef.current, chipIdx];
    setSelectedChipIndexes(newSelected);

    if (newSelected.length === 2) {
      setIsLocked(true);
      setIsTimerActive(false);

      const firstChip = nextChips[newSelected[0]];
      const secondChip = nextChips[newSelected[1]];

      if (firstChip.number === secondChip.number) {
        scheduleAction(() => {
          playSound('match');
          const foundChips = [...nextChips];
          foundChips[newSelected[0]] = { ...foundChips[newSelected[0]], isFound: true };
          foundChips[newSelected[1]] = { ...foundChips[newSelected[1]], isFound: true };
          setChips(foundChips);

          const curPlayer = activePlayerRef.current;
          const nextS1 = curPlayer === 1 ? score1 + 1 : score1;
          const nextS2 = curPlayer === 2 ? score2 + 1 : score2;
          if (curPlayer === 1) setScore1(nextS1);
          else setScore2(nextS2);

          setSelectedChipIndexes([]);
          setIsLocked(false);

          const isOver = checkWinCondition(nextS1, nextS2, foundChips);
          if (!isOver) {
            setTimer(config.turnSeconds);
            setIsTimerActive(true);
          }
        }, 500);
      } else {
        if (finishMismatch()) return;
        scheduleAction(() => {
          playSound('mismatch');
          const unFlipped = [...nextChips];
          unFlipped[newSelected[0]] = { ...unFlipped[newSelected[0]], isFlipped: false };
          unFlipped[newSelected[1]] = { ...unFlipped[newSelected[1]], isFlipped: false };
          setChips(unFlipped);

          setSelectedChipIndexes([]);
          setIsLocked(false);
          setPhase('mix');
        }, 800);
      }
    }
  };

  // AI Turn Logic
  const runAITurn = () => {
    if (phaseRef.current !== 'match' || activePlayerRef.current !== 2) return;

    scheduleAction(() => {
      if (phaseRef.current !== 'match' || activePlayerRef.current !== 2) return;
      const currentChips = chipsRef.current;
      const unfoundIndices = currentChips
        .map((c, i) => (!c.isFound && c.number !== 0 ? i : -1))
        .filter((i) => i !== -1);

      if (unfoundIndices.length < 2) return;

      const mem = aiMemory.current;
      let pairFound = null;

      const memIndices = Object.keys(mem)
        .map(Number)
        .filter((idx) => !currentChips[idx].isFound);
      for (let i = 0; i < memIndices.length; i++) {
        for (let j = i + 1; j < memIndices.length; j++) {
          const idxA = memIndices[i];
          const idxB = memIndices[j];
          if (mem[idxA] === mem[idxB] && idxA !== idxB) {
            pairFound = [idxA, idxB];
            break;
          }
        }
        if (pairFound) break;
      }

      let firstPick, secondPick;
      if (pairFound && random() < 0.85) {
        firstPick = pairFound[0];
        secondPick = pairFound[1];
      } else {
        const shuffled = [...unfoundIndices].sort(() => random() - 0.5);
        firstPick = shuffled[0];
        secondPick = shuffled[1];
      }

      processChipFlip(firstPick);

      scheduleAction(() => {
        if (phaseRef.current === 'match' && activePlayerRef.current === 2) {
          processChipFlip(secondPick);
        }
      }, 700);
    }, 800);
  };

  // Slot Adjacency Calculation
  const getAdjacentSlots = (emptySlotIdx) => {
    const rowEmpty = Math.floor(emptySlotIdx / cols);
    const colEmpty = emptySlotIdx % cols;
    const adj = [];

    [
      [rowEmpty - 1, colEmpty],
      [rowEmpty + 1, colEmpty],
      [rowEmpty, colEmpty - 1],
      [rowEmpty, colEmpty + 1],
    ].forEach(([r, c]) => {
      if (r >= 0 && r < cols && c >= 0 && c < cols) {
        adj.push(r * cols + c);
      }
    });
    return adj;
  };

  // AI Mix Phase Sliding Logic
  const runAIMixSlide = () => {
    const currentTiles = tilesRef.current;
    const emptyTileVal = cols * cols - 1;
    const emptySlotIdx = currentTiles.indexOf(emptyTileVal);
    const validMoves = getAdjacentSlots(emptySlotIdx);

    const candidates = validMoves.filter((slot) => currentTiles[slot] !== lastMovedTile);
    const chosenSlot =
      candidates.length > 0
        ? candidates[Math.floor(random() * candidates.length)]
        : validMoves[Math.floor(random() * validMoves.length)];

    performTileSlide(chosenSlot);
  };

  // Perform Slide
  const performTileSlide = (slotIdx) => {
    const currentTiles = [...tilesRef.current];
    const emptyTileVal = cols * cols - 1;
    const emptySlotIdx = currentTiles.indexOf(emptyTileVal);

    const validMoves = getAdjacentSlots(emptySlotIdx);
    if (!validMoves.includes(slotIdx)) return;

    const movingTileVal = currentTiles[slotIdx];
    if (movingTileVal === lastMovedTile && validMoves.length > 1) {
      return;
    }

    playSound('slide');

    currentTiles[emptySlotIdx] = movingTileVal;
    currentTiles[slotIdx] = emptyTileVal;

    setTiles(currentTiles);
    setLastMovedTile(movingTileVal);

    switchTurnAfterSlide();
  };

  const onAIFlip = useEffectEvent(runAITurn);
  const onAISlide = useEffectEvent(runAIMixSlide);

  useEffect(() => {
    if (mode !== 'pve' || activePlayer !== 2 || isLocked) return;
    if (phase === 'match' && selectedChipIndexes.length === 0) onAIFlip();
    else if (phase === 'mix') scheduleAction(onAISlide, 900);
  }, [mode, activePlayer, phase, isLocked, selectedChipIndexes.length, scheduleAction]);

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const t = {
    title: lang === 'en' ? 'Match and Mix' : 'Match and Mix',
    sdDesc:
      lang === 'en'
        ? 'SD: 2×2 Grid (3 Tiles), 4 chips/tile (1–6, 6 pairs). Target: 4 pts.'
        : 'Level SD: Grid 2×2 (3 Ubin), 4 chip/ubin (1–6, 6 pasang). Target: 4 poin.',
    smpDesc:
      lang === 'en'
        ? 'SMP: 3×3 Grid (8 Tiles), 3 chips/tile (1–12, 12 pairs). Target: 7 pts.'
        : 'Level SMP: Grid 3×3 (8 Ubin), 3 chip/ubin (1–12, 12 pasang). Target: 7 poin.',
    smaDesc:
      lang === 'en'
        ? 'SMA: 3×3 Grid (8 Tiles), 4 chips/tile (1–16, 16 pairs). Target: 9 pts.'
        : 'Level SMA: Grid 3×3 (8 Ubin), 4 chip/ubin (1–16, 16 pasang). Target: 9 poin.',
    smaPlusDesc:
      lang === 'en'
        ? 'SMA+: 3×3 Grid (8 Tiles), 5 chips/tile (1–20, 20 pairs). Target: 11 pts.'
        : 'Level SMA+: Grid 3×3 (8 Ubin), 5 chip/ubin (1–20, 20 pasang). Target: 11 poin.',
    univDesc:
      lang === 'en'
        ? `Universitas · ${uniLabel} · ${config.cols}×${config.cols} grid · ${config.matchPairs} randomized pairs · ${config.turnSeconds}s/turn.`
        : `Universitas · ${uniLabel} · Grid ${config.cols}×${config.cols} · ${config.matchPairs} pasangan acak · ${config.turnSeconds} dtk/giliran.`,
    memoPhase: lang === 'en' ? 'Memorization Phase' : 'Fase Memorisasi',
    memoDesc:
      lang === 'en'
        ? "Take your time studying the numbers on every chip. When ready, click 'Ready! Conceal & Play' to start the match."
        : "Pelajari dan hafalkan posisi angka pada semua chip. Jika sudah siap, tekan 'Siap! Tutup & Mainkan' untuk memulai duel.",
    startGame: lang === 'en' ? 'Ready! Conceal & Play' : 'Siap! Tutup & Mainkan',
    player1: lang === 'en' ? 'Player 1' : 'Pemain 1',
    player2: mode === 'pve' ? (lang === 'en' ? 'AI Bot' : 'Bot AI') : lang === 'en' ? 'Player 2' : 'Pemain 2',
    findPairs: lang === 'en' ? 'FLIP 2 CHIPS TO MATCH' : 'BUKA 2 KEPING UNTUK MENCOCOKKAN',
    slideTile: lang === 'en' ? 'SLIDE 1 ADJACENT TILE INTO EMPTY SLOT' : 'GESER 1 UBIN TERDEKAT KE SLOT KOSONG',
    aiFlipping: lang === 'en' ? 'AI IS FLIPPING CHIPS...' : 'BOT AI SEDANG MEMBUKA KEPING...',
    aiSliding: lang === 'en' ? 'AI IS SLIDING A TILE...' : 'BOT AI SEDANG MENGGESER UBIN...',
    resetMatch: lang === 'en' ? 'Restart Match' : 'Mulai Ulang',
  };

  const levelDesc =
    schoolLevel === 'sd'
      ? t.sdDesc
      : schoolLevel === 'smp'
        ? t.smpDesc
        : schoolLevel === 'sma'
          ? t.smaDesc
          : schoolLevel === 'sma-plus'
            ? t.smaPlusDesc
            : t.univDesc;

  // Hitungan tampilan papan & status variasi
  const emptySlotIdx = tiles.indexOf(cols * cols - 1);
  const validMoves = emptySlotIdx >= 0 ? getAdjacentSlots(emptySlotIdx) : [];
  const pairsFound = score1 + score2;
  const pairsLeft = Math.max(0, matchPairs - pairsFound);
  const isAITurn = mode === 'pve' && activePlayer === 2;

  const pairState =
    selectedChipIndexes.length === 2 && chips[selectedChipIndexes[0]] && chips[selectedChipIndexes[1]]
      ? chips[selectedChipIndexes[0]].number === chips[selectedChipIndexes[1]].number
        ? 'matching'
        : 'mismatching'
      : null;

  const briefRemaining = challenge.id === 'brief-memory' && phase === 'start' ? Math.max(0, 6 - challenge.seconds) : null;
  const movingCountdown = challenge.id === 'moving-tiles' && phase === 'match' ? 20 - (challenge.seconds % 20) : null;
  const boardMaxWidth = cols === 2 ? '360px' : cols === 4 ? '540px' : '480px';
  const turnRatio = config.turnSeconds > 0 ? Math.max(0, Math.min(100, (timer / config.turnSeconds) * 100)) : 0;

  useGameCheckpoint(
    'mnm',
    {
      phase,
      schoolLevel,
      universityDifficulty,
      mode,
      chips,
      tiles,
      lastMovedTile,
      activePlayer,
      score1,
      score2,
      timer,
      memoTimer,
      isTimerActive,
      winner,
      isLocked,
      selectedChipIndexes,
      aiMemory: aiMemory.current,
    },
    (saved) => {
      setPhase(saved.phase);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setMode(saved.mode);
      setChips(saved.chips);
      setTiles(saved.tiles);
      setLastMovedTile(saved.lastMovedTile);
      setActivePlayer(saved.activePlayer);
      setScore1(saved.score1);
      setScore2(saved.score2);
      setTimer(saved.timer);
      setMemoTimer(saved.memoTimer);
      setIsTimerActive(saved.isTimerActive);
      setWinner(saved.winner);
      setIsLocked(saved.isLocked);
      setSelectedChipIndexes(saved.selectedChipIndexes);
      aiMemory.current = saved.aiMemory;
      clearPendingActions();
    },
    ['match', 'mix', 'start'].includes(phase) && !isLocked && selectedChipIndexes.length < 2 && (activePlayer === 1 || mode === 'pvp'),
    ['match', 'mix'].includes(phase) && !isLocked && (activePlayer === 1 || mode === 'pvp')
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="mnm"
      lang={lang}
      state={phase}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
    >
      <style>{MNM_STYLES}</style>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} ruleList={rules} gameName={t.title} />

      {phase === 'setup' ? (
        <SetupCard
          heading={lang === 'en' ? 'Game Mode & Difficulty' : 'Mode & Tingkat Kesulitan'}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={levelDesc}
          lang={lang}
          badge={`${cols}×${cols} · ${matchPairs} ${lang === 'en' ? 'pairs' : 'pasang'}`}
        >
          <div className="mnm-setup-actions">
            <button className="uw-btn uw-btn-primary" onClick={() => initBoard(schoolLevel, 'pve')}>
              <Icon name="bot" size={18} />
              {lang === 'en' ? 'Play against AI' : 'Lawan AI Bot'}
            </button>
            <button className="uw-btn uw-btn-secondary" onClick={() => initBoard(schoolLevel, 'pvp')}>
              <Icon name="users" size={18} />
              {lang === 'en' ? '2 players, one device' : '2 pemain lokal'}
            </button>
            <button className="uw-btn uw-btn-neutral" onClick={() => setShowRules(true)}>
              <Icon name="book" size={16} />
              {lang === 'en' ? 'Rules' : 'Aturan'}
            </button>
            <TipsButton onClick={() => onNavigate?.('tips-mnm')} lang={lang} />
          </div>
        </SetupCard>
      ) : phase === 'start' ? (
        /* ─── MEMORIZATION PHASE ─── */
        <div className="memory-phase mnm-memo-wrap">
          <div className="mnm-memo-header">
            <span className={`mnm-memo-pill ${briefRemaining !== null && briefRemaining <= 3 ? 'is-urgent' : ''}`}>
              <Icon name="brain" size={16} />
              {briefRemaining !== null
                ? lang === 'en'
                  ? `Brief Memory • Hides in ${briefRemaining}s`
                  : `Memori Singkat • Tertutup ${briefRemaining}d lagi`
                : `${t.memoPhase} • ${memoTimer}s`}
            </span>
            <span className="mnm-chip-badge">
              {matchPairs} {lang === 'en' ? 'pairs' : 'pasang'} · {lang === 'en' ? 'Target' : 'Target'} {winScore}
            </span>
          </div>

          {briefRemaining !== null && (
            <div className="mnm-brief-track" aria-hidden="true">
              <div className="mnm-brief-fill" style={{ width: `${(briefRemaining / 6) * 100}%` }} />
            </div>
          )}

          <p className="mnm-memo-desc">{t.memoDesc}</p>

          <button className="uw-btn uw-btn-secondary mnm-start-btn" onClick={handleStartGame}>
            <Icon name="play" size={17} />
            {t.startGame}
          </button>

          <div className="mnm-board-shell" style={{ '--mnm-board-max': boardMaxWidth }}>
            <div className="mnm-board" style={{ '--mnm-cols': cols }}>
              {tiles.map((tileVal, slotIdx) => (
                <MnmTile
                  key={slotIdx}
                  tileIdx={tileVal}
                  slotIdx={slotIdx}
                  cols={cols}
                  chipsPerTile={chipsPerTile}
                  chips={chips}
                  emptySlotIdx={emptySlotIdx}
                  validMoves={validMoves}
                  phase={phase}
                  lastMovedTile={lastMovedTile}
                  mode={mode}
                  activePlayer={activePlayer}
                  isLocked={isLocked}
                  selectedChipIndexes={selectedChipIndexes}
                  pairState={pairState}
                  lang={lang}
                  onSlide={performTileSlide}
                  onChipClick={handleChipClick}
                />
              ))}
            </div>
          </div>
        </div>
      ) : phase === 'ended' ? (
        <MultiEndCard
          mode={mode}
          winner={winner}
          score1={score1}
          score2={score2}
          p1Label={t.player1}
          p2Label={t.player2}
          onBack={onBack}
          onPlayAgain={() => initBoard(schoolLevel, mode)}
          lang={lang}
        />
      ) : (
        /* ─── ACTIVE GAME SCREEN ─── */
        <div className="mnm-play-wrap">
          <Scoreboard
            activePlayer={activePlayer}
            score1={score1}
            score2={score2}
            timer={phase === 'match' ? timer : null}
            maxTime={config.turnSeconds}
            winScore={winScore}
            lang={lang}
            mode={mode}
          />

          {/* Strip Status Pasangan & Variasi Universitas */}
          <div className="mnm-hud-strip">
            <div className="mnm-hud-chips">
              <span className="mnm-chip-badge">
                {lang === 'en' ? `Pairs left: ${pairsLeft}/${matchPairs}` : `Sisa pasangan: ${pairsLeft}/${matchPairs}`}
              </span>
              <span className="mnm-chip-badge">
                {lang === 'en' ? `First to ${winScore}` : `Target ${winScore} poin`}
              </span>
            </div>

            <div className="mnm-hud-chips">
              {currentUniversityVariant('mnm') === 'perfect-pairs' && schoolLevel === 'universitas' && (
                <span className="mnm-chip-badge is-danger">
                  {lang === 'en' ? '⚠ Perfect Pairs: 1 miss = loss' : '⚠ Pasangan Sempurna: 1 salah = kalah'}
                </span>
              )}
              {movingCountdown !== null && (
                <span className={`mnm-chip-badge ${movingCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {lang === 'en' ? `↻ Auto slide in ${movingCountdown}s` : `↻ Geser acak ${movingCountdown}d`}
                </span>
              )}
            </div>
          </div>

          {/* Dynamic Phase Action Banner */}
          <div
            className={`mnm-phase-notice ${isAITurn ? 'is-ai' : phase === 'mix' ? 'is-mix' : ''}`}
            role="status"
          >
            <div className="mnm-phase-notice-inner">
              {isAITurn ? (
                <>
                  <Icon name="bot" size={18} />
                  <span>{phase === 'match' ? t.aiFlipping : t.aiSliding}</span>
                </>
              ) : phase === 'match' ? (
                <>
                  <Icon name="clock" size={17} />
                  <span>
                    {t.findPairs} ({timer}s)
                  </span>
                </>
              ) : (
                <span>{t.slideTile}</span>
              )}
            </div>

            {phase === 'match' && !isAITurn && (
              <div className="mnm-turn-bar" aria-hidden="true">
                <div className={`mnm-turn-fill ${timer <= 3 ? 'is-low' : ''}`} style={{ width: `${turnRatio}%` }} />
              </div>
            )}
          </div>

          {/* Sliding Grid Board */}
          <div className="mnm-board-shell" style={{ '--mnm-board-max': boardMaxWidth }}>
            <div className="mnm-board" style={{ '--mnm-cols': cols }}>
              {tiles.map((tileVal, slotIdx) => (
                <MnmTile
                  key={slotIdx}
                  tileIdx={tileVal}
                  slotIdx={slotIdx}
                  cols={cols}
                  chipsPerTile={chipsPerTile}
                  chips={chips}
                  emptySlotIdx={emptySlotIdx}
                  validMoves={validMoves}
                  phase={phase}
                  lastMovedTile={lastMovedTile}
                  mode={mode}
                  activePlayer={activePlayer}
                  isLocked={isLocked}
                  selectedChipIndexes={selectedChipIndexes}
                  pairState={pairState}
                  lang={lang}
                  onSlide={performTileSlide}
                  onChipClick={handleChipClick}
                />
              ))}
            </div>
          </div>

          {/* Footer Aksi */}
          <div className="mnm-footer-bar">
            <span>
              {phase === 'mix'
                ? lang === 'en'
                  ? 'Tap any highlighted yellow tile to slide it into the empty slot.'
                  : 'Ketuk ubin kuning yang menyala untuk menggesernya ke slot kosong.'
                : lang === 'en'
                  ? 'Match a pair to score and keep your turn.'
                  : 'Cocokkan pasangan untuk meraih poin dan lanjut bermain.'}
            </span>
            <button
              type="button"
              className="uw-btn uw-btn-neutral"
              onClick={() => {
                restartGameSession('mnm');
                initBoard(schoolLevel, mode);
              }}
            >
              <Icon name="refresh" size={15} />
              {t.resetMatch}
            </button>
          </div>
        </div>
      )}
    </GameScreen>
  );
}
