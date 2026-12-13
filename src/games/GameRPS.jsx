import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { shuffleValues } from '../utils/universityGameplay.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import RPSHand from '../components/RPSHand.jsx';
import Dialog from '../components/Dialog.jsx';
import RulesModal from '../components/RulesModal.jsx';
import Scoreboard from '../components/Scoreboard.jsx';
import { SetupCard, TipsButton, MultiEndCard } from '../components/GameShell.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { getAudioContext, getAudioDestination } from '../utils/audio.js';
import {
  DIRECTIONS,
  FACE_THEME,
  NET,
  WIN_SCORE,
  STEP_MS,
  STEP_PAUSE_MS,
  FOLD_MS,
  createGame,
  nextMoveCount,
  duelReducer,
  canPlan,
  isPlanning,
  projectPath,
  faceRotation,
  getDuelConfig,
} from '../utils/duelDice.js';

const RPS_STYLES = `
.rps-sr-only,
.rps-board-wrap .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ─── PLANAR NET & FOLDING PHASE ─────────────────────────────────────────── */
.rps-planar {
  max-width: 540px;
  width: 100%;
  margin: 0 auto;
  padding: 20px 18px;
  border-radius: 20px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  box-sizing: border-box;
}

.rps-planar h2 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  color: var(--uw-primary, #1e293b);
}

.rps-planar p {
  margin: 0;
  max-width: 440px;
  font-size: 0.9rem;
  color: var(--uw-text-muted, #64748b);
  line-height: 1.45;
}

.rps-brief-banner {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 12px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.82rem;
  font-weight: 800;
}

.rps-brief-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(185, 28, 28, 0.16);
  overflow: hidden;
}

.rps-brief-fill {
  height: 100%;
  background: #dc2626;
  border-radius: 999px;
  transition: width 0.9s linear;
}

.rps-net-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(74px, 88px));
  grid-template-rows: repeat(4, minmax(74px, 88px));
  gap: 8px;
  padding: 14px;
  border-radius: 18px;
  background: #0f172a;
  border: 2px solid #334155;
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.45);
  margin: 4px 0;
}

.rps-net-face {
  position: relative;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.28);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 6px 4px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.28);
  box-sizing: border-box;
}

.rps-net-face span {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #0f172a;
  background: rgba(255, 255, 255, 0.82);
  padding: 1px 6px;
  border-radius: 999px;
}

.rps-net-face.is-top {
  border: 3px solid #facc15;
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.35), 0 6px 14px rgba(0, 0, 0, 0.35);
}

.rps-net-face.is-bottom {
  border-style: dashed;
  border-color: #38bdf8;
}

.rps-start-button {
  padding: 12px 30px;
  font-size: 1.05rem;
  font-weight: 800;
}

.rps-memory-note,
.rps-planar small {
  font-size: 0.8rem;
  color: var(--uw-text-muted, #64748b);
}

/* ─── 3D DIE & FOLDING ANIMATION ──────────────────────────────────────────── */
.rps-fold-scene {
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 560px;
  margin: 8px 0;
}

.rps-fold-object {
  position: relative;
  width: 62px;
  height: 62px;
  transform-style: preserve-3d;
  transform: rotateX(0deg) rotateY(0deg);
  transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.rps-fold-scene.is-folded .rps-fold-object {
  transform: rotateX(-26deg) rotateY(32deg);
}

.rps-die-tilt {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 360px;
}

.rps-die {
  position: relative;
  transform-style: preserve-3d;
}

.rps-die-face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid rgba(15, 23, 42, 0.32);
  box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.45);
  backface-visibility: hidden;
  box-sizing: border-box;
}

.rps-fold-face {
  border-radius: 10px;
  transition: transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ─── ACTIVE GAMEPLAY ─────────────────────────────────────────────────────── */
.rps-gameplay {
  max-width: 640px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rps-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.rps-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.rps-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #334155);
  font-size: 0.78rem;
  font-weight: 700;
}

.rps-chip.is-p1 {
  background: #eef2ff;
  border-color: #c7d2fe;
  color: #4338ca;
}

.rps-chip.is-p2 {
  background: #fef3c7;
  border-color: #fde68a;
  color: #b45309;
}

.rps-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.rps-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

/* ─── 7x7 ARENA BOARD ─────────────────────────────────────────────────────── */
.rps-board-wrap {
  position: relative;
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid #334155;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22);
  box-sizing: border-box;
  user-select: none;
}

.rps-start-row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 5px;
  margin-bottom: 5px;
}

.rps-start-tile {
  grid-column: 1;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  background: linear-gradient(145deg, #4f46e5 0%, #3730a3 100%);
  border: 2px solid #a5b4fc;
  color: #ffffff;
  font-size: clamp(0.56rem, 1.8vw, 0.7rem);
  font-weight: 900;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 8px rgba(79, 70, 229, 0.35);
}

.rps-arena {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 5px;
}

.rps-cell {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  background: #1e293b;
  border: 1.5px solid #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  box-sizing: border-box;
}

.rps-cell.visited {
  background: rgba(148, 163, 184, 0.16);
  border-color: #475569;
}

.rps-cell.projected {
  background: rgba(56, 189, 248, 0.18);
  border-color: #38bdf8;
}

.rps-cell.target {
  background: rgba(250, 204, 21, 0.22);
  border: 2px solid #facc15;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.38);
}

.rps-step-num {
  position: absolute;
  top: 2px;
  left: 4px;
  font-size: 0.58rem;
  font-weight: 900;
  line-height: 1;
  color: #7dd3fc;
}

.rps-cell.target .rps-step-num {
  color: #fde047;
}

.rps-target-dot {
  position: absolute;
  bottom: 3px;
  right: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #facc15;
  animation: rpsTargetPulse 1.2s ease-in-out infinite;
}

@keyframes rpsTargetPulse {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.35); opacity: 1; }
}

.rps-die-position {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 4;
}

/* ─── CONTROLS & ROUTE PLANNER ────────────────────────────────────────────── */
.rps-controls {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.rps-plan-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.rps-control-label {
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--uw-text-muted, #64748b);
}

.rps-move-slots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}

.rps-move-slot {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 2px dashed #cbd5e1;
  background: #f8fafc;
  color: #94a3b8;
  font-size: 1.15rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.14s ease;
}

.rps-move-slot.filled {
  border-style: solid;
  border-color: #0284c7;
  background: #e0f2fe;
  color: #0369a1;
  box-shadow: 0 2px 6px rgba(2, 132, 199, 0.18);
}

.rps-move-slot.executing {
  border-color: #eab308;
  background: #fef08a;
  color: #854d0e;
  transform: scale(1.1);
}

.rps-slot-plus {
  font-size: 0.95rem;
  opacity: 0.65;
}

.rps-control-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

/* D-Pad */
.rps-dpad {
  display: grid;
  grid-template-areas:
    '. up .'
    'left center right'
    '. down .';
  grid-template-columns: repeat(3, 46px);
  grid-template-rows: repeat(3, 42px);
  gap: 5px;
}

.rps-dpad-center {
  grid-area: center;
  border-radius: 10px;
  background: #f1f5f9;
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rps-direction {
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  background: #ffffff;
  color: #0f172a;
  font-size: 1.15rem;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s ease, background-color 0.14s ease, opacity 0.14s ease;
}

.rps-direction:hover:not(:disabled) {
  background: #eff6ff;
  border-color: #60a5fa;
  color: #1d4ed8;
}

.rps-direction:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.rps-direction:disabled {
  opacity: 0.35;
  background: #f1f5f9;
  cursor: not-allowed;
}

/* Execution Buttons */
.rps-execution {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 148px;
}

.rps-roll-button {
  padding: 11px 22px;
  border-radius: 12px;
  border: 1.5px solid #15803d;
  border-bottom-width: 3px;
  background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.28);
  transition: transform 0.1s ease, opacity 0.15s ease;
}

.rps-roll-button:hover:not(:disabled) {
  filter: brightness(1.05);
}

.rps-roll-button:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.rps-roll-button:disabled {
  background: #cbd5e1;
  border-color: #94a3b8;
  box-shadow: none;
  opacity: 0.65;
  cursor: not-allowed;
}

.rps-edit-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.rps-edit-buttons button {
  padding: 7px 10px;
  border-radius: 9px;
  border: 1.5px solid #cbd5e1;
  background: #f8fafc;
  color: #475569;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.14s ease;
}

.rps-edit-buttons button:hover:not(:disabled) {
  background: #e2e8f0;
  color: #0f172a;
}

.rps-edit-buttons button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Turn Hint & Legend */
.rps-turn-hint {
  padding: 9px 14px;
  border-radius: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
  text-align: center;
}

.rps-symbol-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--uw-text, #1e293b);
}

.rps-symbol-legend span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.rps-symbol-legend small {
  color: var(--uw-text-muted, #64748b);
  font-weight: 600;
}

.rps-score-note {
  margin: 0;
  text-align: center;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
}

/* ─── BATTLE RESULT DIALOG ────────────────────────────────────────────────── */
.rps-result-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  padding: 6px 4px;
}

.rps-result-player {
  margin: 0;
  padding: 3px 12px;
  border-radius: 999px;
  background: #f1f5f9;
  font-size: 0.82rem;
  font-weight: 800;
  color: #475569;
}

.rps-showdown {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  width: 100%;
  padding: 12px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.rps-showdown > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.rps-showdown small {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #64748b;
}

.rps-showdown span {
  font-size: 0.84rem;
  font-weight: 800;
  color: #1e293b;
}

.rps-showdown b {
  font-size: 1rem;
  font-weight: 900;
  color: #94a3b8;
}

.rps-result-face,
.rps-result-tile {
  width: 72px;
  height: 72px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(15, 23, 42, 0.2);
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.12);
}

.rps-result-tile {
  background: #1e293b;
  border-color: #475569;
}

.rps-timeout-icon {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #fee2e2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rps-outcome {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 900;
}

.rps-outcome.win { color: #16a34a; }
.rps-outcome.lose,
.rps-outcome.timeout { color: #dc2626; }
.rps-outcome.draw { color: #d97706; }

.rps-score-change {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 999px;
  background: #f1f5f9;
  font-size: 0.92rem;
  font-weight: 800;
  color: #0f172a;
}

.rps-score-change span {
  color: #64748b;
  font-weight: 700;
}

.rps-result-note {
  margin: 0;
  font-size: 0.84rem;
  color: #64748b;
}

@media (max-width: 480px) {
  .rps-board-wrap {
    padding: 8px;
    border-radius: 16px;
  }

  .rps-start-row,
  .rps-arena {
    gap: 4px;
  }

  .rps-cell,
  .rps-start-tile {
    border-radius: 8px;
  }
}
`;

const random = () => sessionRandom('rps');

const ARROWS = { up: '\u2191', down: '\u2193', left: '\u2190', right: '\u2192' };
const LABELS = { up: ['Atas', 'Up'], down: ['Bawah', 'Down'], left: ['Kiri', 'Left'], right: ['Kanan', 'Right'] };
const ROTATION = { up: 'rotateX(90deg)', down: 'rotateX(-90deg)', left: 'rotateY(-90deg)', right: 'rotateY(90deg)' };
const sideTransform = (face, half) =>
  ({
    top: `translateZ(${half}px)`,
    bottom: `rotateY(180deg) translateZ(${half}px)`,
    back: `rotateX(90deg) translateZ(${half}px)`,
    front: `rotateX(-90deg) translateZ(${half}px)`,
    left: `rotateY(-90deg) translateZ(${half}px)`,
    right: `rotateY(90deg) translateZ(${half}px)`,
  })[face];

function playSound(type) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const tones =
      type === 'win'
        ? [523, 659, 784]
        : type === 'lose' || type === 'timeout'
          ? [260, 180]
          : type === 'draw'
            ? [440]
            : type === 'step'
              ? [390]
              : [340];
    tones.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator(),
        gain = ctx.createGain(),
        time = ctx.currentTime + index * 0.1;
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      oscillator.connect(gain);
      gain.connect(getAudioDestination());
      gain.gain.setValueAtTime(0.1, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
      oscillator.start(time);
      oscillator.stop(time + 0.13);
    });
  } catch {
    /* Audio is optional; browser autoplay policy must not stop a game. */
  }
}

function Die({ faces, direction = null, size = 48, reduced = false }) {
  return (
    <div
      className="rps-die"
      data-top={faces.top.shape}
      data-bottom={faces.bottom.shape}
      data-top-id={faces.top.id}
      data-top-rotation={faceRotation('top', faces.top)}
      style={{
        width: size,
        height: size,
        transform: ROTATION[direction] || 'rotateX(0deg) rotateY(0deg)',
        transition: direction && !reduced ? `transform ${STEP_MS}ms cubic-bezier(.3,.1,.3,1)` : 'none',
      }}
    >
      {Object.entries(faces).map(([position, face]) => (
        <div
          key={position}
          className="rps-die-face"
          data-face={position}
          style={{
            background: FACE_THEME[face.shape].bg,
            transform: sideTransform(position, size / 2),
            borderRadius: Math.max(4, size * 0.13),
          }}
        >
          <RPSHand shape={face.shape} size={size * 0.65} rotation={faceRotation(position, face)} />
        </div>
      ))}
    </div>
  );
}

function FoldDie({ faces, reduced }) {
  const [folded, setFolded] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setFolded(true), 40);
    return () => clearTimeout(id);
  }, []);
  const size = 62;
  return (
    <div className={`rps-fold-scene ${folded ? 'is-folded' : ''}`} aria-hidden="true">
      <div className="rps-fold-object" style={{ transitionDuration: reduced ? '0ms' : undefined }}>
        {NET.map(({ face: position, col, row }) => {
          const face = faces[position];
          return (
            <div
              key={position}
              className="rps-die-face rps-fold-face"
              style={{
                width: size,
                height: size,
                background: FACE_THEME[face.shape].bg,
                transform: folded
                  ? sideTransform(position, size / 2)
                  : `translate3d(${(col - 2) * size}px, ${(row - 2) * size}px, 0px)`,
                transitionDuration: reduced ? '0ms' : undefined,
              }}
            >
              <RPSHand shape={face.shape} size={42} rotation={folded ? faceRotation(position, face) : 0} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ArenaBoard({ game, lang, reduced }) {
  const wrapperRef = useRef(null);
  const [metrics, setMetrics] = useState(null);
  const route = useMemo(
    () => projectPath(game.origin || game.position, game.planned),
    [game.origin, game.position, game.planned]
  );
  const target = route.at(-1);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;
    const measure = () => {
      const root = wrapper.getBoundingClientRect();
      const slots = [...wrapper.querySelectorAll('[data-rps-slot]')].map((node) => {
        const rect = node.getBoundingClientRect();
        return { left: rect.left - root.left, top: rect.top - root.top, size: rect.width };
      });
      setMetrics(slots);
    };
    measure();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(wrapper);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const index = game.position.row === 0 ? 0 : 1 + (game.position.row - 1) * 7 + game.position.col;
  const slot = metrics?.[index];
  const dieSize = slot ? Math.floor(slot.size * 0.82) : 38;

  return (
    <div className="rps-board-wrap" ref={wrapperRef}>
      <div className="rps-start-row">
        <div className="rps-start-tile" data-rps-slot="start">
          START
        </div>
      </div>
      <div
        className="rps-arena"
        role="img"
        aria-label={
          lang === 'en' ? 'Seven by seven rock, paper, scissors arena' : 'Arena gunting, batu, kertas tujuh kali tujuh'
        }
      >
        {game.board.map((shape, i) => {
          const col = i % 7,
            row = Math.floor(i / 7) + 1;
          const isTarget = target?.col === col && target?.row === row;
          const routeStepIdx = route.findIndex((p) => p.col === col && p.row === row);
          const projected = routeStepIdx !== -1;
          const visited = game.trail.some((p) => p.col === col && p.row === row);
          return (
            <div
              key={i}
              data-rps-slot={i}
              data-tile={shape}
              className={`rps-cell ${isTarget ? 'target' : projected ? 'projected' : ''} ${visited ? 'visited' : ''}`}
              title={`${lang === 'en' ? 'Row' : 'Baris'} ${row}, ${lang === 'en' ? 'column' : 'kolom'} ${col + 1}: ${
                FACE_THEME[shape][lang]
              }`}
            >
              {projected && <span className="rps-step-num">{routeStepIdx + 1}</span>}
              <RPSHand shape={shape} size="64%" />
              {isTarget && <span className="rps-target-dot" aria-hidden="true" />}
            </div>
          );
        })}
      </div>
      {slot && (
        <div
          className="rps-die-position"
          data-position={`${game.position.col},${game.position.row}`}
          style={{
            width: slot.size,
            height: slot.size,
            transform: `translate3d(${slot.left}px, ${slot.top}px, 0)`,
            transition:
              game.status === 'rolling' && !reduced ? `transform ${STEP_MS}ms cubic-bezier(.3,.1,.3,1)` : 'none',
          }}
        >
          <div className="rps-die-tilt">
            <Die faces={game.faces} direction={game.rollDir} size={dieSize} reduced={reduced} />
          </div>
        </div>
      )}
      <span className="sr-only rps-sr-only" aria-live="polite">
        {game.status !== 'rolling' &&
          (game.position.row === 0
            ? lang === 'en'
              ? 'Die at START.'
              : 'Dadu di START.'
            : `${lang === 'en' ? 'Die at row' : 'Dadu di baris'} ${game.position.row}, ${
                lang === 'en' ? 'column' : 'kolom'
              } ${game.position.col + 1}.`)}
      </span>
    </div>
  );
}

export default function GameRPS({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const text = (id, en) => (lang === 'en' ? en : id);
  const [game, dispatch] = useReducer(duelReducer, undefined, () =>
    createGame(
      initialGameSetting('rps', 'schoolLevels', 'sma'),
      random,
      initialGameSetting('rps', 'universityDifficulties', 'impossible')
    )
  );
  const [showRules, setShowRules] = useState(false);
  const resultButtonRef = useRef(null);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const config = getDuelConfig(game.level, game.universityDifficulty);

  const challenge = useUniversityGameplay(
    'rps',
    game.level,
    ['planar', 'folding', 'playing'].includes(game.phase) && !game.paused
  );
  useEffect(() => {
    if (challenge.id === 'brief-net' && game.phase === 'planar' && challenge.seconds >= 6) dispatch({ type: 'FOLD' });
  }, [challenge.id, challenge.seconds, game.phase]);
  useEffect(() => {
    if (challenge.id === 'sudden-duel' && game.battle?.delta < 0) dispatch({ type: 'SUDDEN_LOSS' });
  }, [challenge.id, game.battle]);
  useUniversityEvent(challenge, 'shifting-symbols', 20, isPlanning(game), () =>
    dispatch({ type: 'SHIFT_BOARD', board: shuffleValues(game.board, random) })
  );

  useEffect(() => {
    const updatePause = () =>
      dispatch({ type: 'PAUSE', value: document.hidden || !!document.querySelector('dialog[open]') });
    const observer = new MutationObserver(updatePause);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
    document.addEventListener('visibilitychange', updatePause);
    updatePause();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePause);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (game.phase !== 'folding') return undefined;
    const id = setTimeout(() => dispatch({ type: 'START' }), reduced ? 200 : FOLD_MS);
    return () => clearTimeout(id);
  }, [game.phase, reduced]);

  const clockRunning = isPlanning(game);
  useEffect(() => {
    if (!clockRunning) return undefined;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      dispatch({ type: 'TICK', elapsed: now - last, turn: game.turn });
      last = now;
    }, 100);
    return () => clearInterval(id);
  }, [clockRunning, game.turn]);

  useEffect(() => {
    if (game.phase !== 'playing' || game.status !== 'rolling' || game.paused) return undefined;
    const animating = game.rollStage === 'animate';
    const id = setTimeout(
      () => dispatch({ type: animating ? 'ANIMATION_END' : 'NEXT_STEP', index: game.rollIndex, turn: game.turn }),
      reduced ? (animating ? 90 : 35) : animating ? STEP_MS : STEP_PAUSE_MS
    );
    return () => clearTimeout(id);
  }, [game.phase, game.status, game.rollStage, game.rollIndex, game.turn, game.paused, reduced]);

  useEffect(() => {
    if (game.status === 'rolling' && game.rollStage === 'animate') playSound('step');
  }, [game.status, game.rollStage, game.rollIndex]);

  useEffect(() => {
    if (game.battle) playSound(game.battle.outcome);
  }, [game.battle]);

  useEffect(() => {
    if (!game.battle) return undefined;
    const frame = requestAnimationFrame(() => resultButtonRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [game.battle]);

  const acknowledge = useCallback(
    () =>
      dispatch({
        type: 'ACK',
        nextMoves: nextMoveCount(game.level, random, game.universityDifficulty),
        turn: game.turn,
      }),
    [game.level, game.universityDifficulty, game.turn]
  );

  useEffect(() => {
    const onKey = (event) => {
      if (!isPlanning(game) || event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]'))
        return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]'))
        return;
      const key = event.key.toLowerCase();
      const direction = {
        arrowup: 'up',
        w: 'up',
        arrowdown: 'down',
        s: 'down',
        arrowleft: 'left',
        a: 'left',
        arrowright: 'right',
        d: 'right',
      }[key];
      if (direction) {
        event.preventDefault();
        dispatch({ type: 'PLAN', direction });
      } else if (key === 'backspace') {
        event.preventDefault();
        dispatch({ type: 'UNDO' });
      } else if (key === 'delete') {
        event.preventDefault();
        dispatch({ type: 'CLEAR' });
      } else if ((key === 'enter' || key === ' ') && !event.repeat && !event.target.closest?.('button, a')) {
        event.preventDefault();
        dispatch({ type: 'ROLL' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game]);

  const rules =
    lang === 'en'
      ? [
          'Memorize the six-square net. The CENTER square becomes the top of the die; the last square folds underneath.',
          'Two players share one die on a 7 by 7 board. The die faces and every rock-paper-scissors arena tile are randomized for each new match. From START, the first step must be Down.',
          `Fill every direction slot before rolling. Your level allows ${config.minMoves}-${config.maxMoves} steps and ${config.seconds} seconds per turn. Five difficulty levels are available: SD, SMP, SMA, SMA+, Universitas.`,
          'You cannot immediately reverse the last planned step, leave the board, or return to START. Undo or Clear edits the route.',
          'The die rolls one square at a time. ONLY the final bottom face battles the tile: rock beats scissors, scissors beat paper, and paper beats rock.',
          'Win: +1 point. Lose: -1 point. Draw: no change. Scores can go below zero. A timeout costs 1 point and does not move the die.',
          `Confirm the result to switch players. Keep the last position AND orientation. First to ${WIN_SCORE} points wins.`,
          'The timer pauses during folding, rolling, results, open dialogs, and while this tab is hidden.',
        ]
      : [
          'Hafalkan enam sisi pada jaring-jaring. Kotak TENGAH menjadi sisi ATAS dadu; kotak paling ujung terlipat ke BAWAH.',
          'Dua pemain memakai satu dadu di papan 7 x 7. Susunan sisi dadu dan seluruh ubin gunting-batu-kertas diacak pada setiap pertandingan baru. Langkah pertama dari START wajib ke Bawah.',
          `Isi seluruh slot arah sebelum menggulirkan dadu. Jenjang ini memakai ${config.minMoves}-${config.maxMoves} langkah dan ${config.seconds} detik per giliran. Tersedia lima tingkat: SD, SMP, SMA, SMA+, Universitas.`,
          'Tidak boleh langsung membalik arah langkah terakhir, keluar papan, atau kembali ke START. Gunakan Undo atau Clear untuk mengubah rencana.',
          'Dadu berguling per petak. HANYA sisi bawah di petak terakhir yang berduel: batu mengalahkan gunting, gunting mengalahkan kertas, kertas mengalahkan batu.',
          'Menang: +1 poin. Kalah: -1 poin. Seri: tidak berubah. Skor boleh negatif. Waktu habis mengurangi 1 poin tanpa memindahkan dadu.',
          `Konfirmasi hasil untuk berganti pemain. Posisi DAN orientasi dadu tetap berlanjut. Pemain pertama mencapai ${WIN_SCORE} poin menang.`,
          'Timer berhenti saat pelipatan, gerakan dadu, layar hasil, dialog terbuka, dan saat tab tidak terlihat.',
        ];

  const outcomeText = {
    win: text('Menang!', 'You win!'),
    lose: text('Kalah!', 'You lose!'),
    draw: text('Seri!', 'Draw!'),
    timeout: text('Waktu habis!', "Time's up!"),
  };

  const planning = isPlanning(game);
  const paused = game.paused && game.status === 'planning';
  const timer = Math.ceil(game.remainingMs / 1000);
  const reset = (level = game.level, phase = 'setup', universityDifficulty = 'impossible') =>
    dispatch({ type: 'RESET', state: { ...createGame(level, random, universityDifficulty), phase } });

  const levelDescriptions = {
    sd: text(
      `${config.minMoves}–${config.maxMoves} langkah · ${config.seconds} dtk/giliran · Pelacakan rotasi pendek di arena 7×7.`,
      `${config.minMoves}–${config.maxMoves} steps · ${config.seconds}s/turn · Short die-rotation tracking on a 7×7 arena.`
    ),
    smp: text(
      `${config.minMoves}–${config.maxMoves} langkah · ${config.seconds} dtk/giliran · Rute menengah dengan belokan ganda.`,
      `${config.minMoves}–${config.maxMoves} steps · ${config.seconds}s/turn · Medium routes with multi-axis turns.`
    ),
    sma: text(
      `${config.minMoves}–${config.maxMoves} langkah · ${config.seconds} dtk/giliran · Perencanaan rotasi 3D penuh.`,
      `${config.minMoves}–${config.maxMoves} steps · ${config.seconds}s/turn · Full 3D rotation planning.`
    ),
    'sma-plus': text(
      `${config.minMoves}–${config.maxMoves} langkah · ${config.seconds} dtk/giliran · Rantai langkah panjang dengan tekanan waktu.`,
      `${config.minMoves}–${config.maxMoves} steps · ${config.seconds}s/turn · Long step chains under tight turn time.`
    ),
    universitas: text(
      `${config.minMoves}–${config.maxMoves} langkah · ${config.seconds} dtk/giliran · Duel cepat dengan variasi aturan acak.`,
      `${config.minMoves}–${config.maxMoves} steps · ${config.seconds}s/turn · High-speed duel with a random rule variation.`
    ),
  };

  const briefRemaining = challenge.id === 'brief-net' && game.phase === 'planar' ? Math.max(0, 6 - challenge.seconds) : null;
  const shiftCountdown = challenge.id === 'shifting-symbols' ? 20 - (challenge.seconds % 20) : null;

  useGameCheckpoint(
    'rps',
    { game },
    (saved) => {
      dispatch({ type: 'RESET', state: saved.game });
    },
    game.phase === 'planar' || (game.phase === 'playing' && ['planning', 'feedback'].includes(game.status)),
    game.phase === 'playing' && game.status === 'planning' && !game.paused
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="rps"
      lang={lang}
      state={game.phase}
      level={game.level}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
    >
      <style>{RPS_STYLES}</style>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} ruleList={rules} gameName={text('Duel Dadu', 'Dice Duel')} />

      {game.phase === 'setup' && (
        <SetupCard
          heading={text('Pilih Tingkat Kesulitan', 'Choose difficulty')}
          schoolLevel={game.level}
          onLevelChange={(level) => reset(level)}
          desc={levelDescriptions[game.level]}
          badge={`${config.minMoves}–${config.maxMoves} ${text('langkah', 'steps')} · ${config.seconds}s`}
          lang={lang}
        >
          <button className="uw-btn uw-btn-primary" onClick={() => reset(game.level, 'planar', game.universityDifficulty)}>
            <Icon name="play" size={16} />
            {text('Masuk arena', 'Enter arena')}
          </button>
          <TipsButton onClick={() => onNavigate?.('tips-rps')} lang={lang} />
        </SetupCard>
      )}

      {game.phase === 'planar' && (
        <div className="rps-planar rps-v12-planar">
          <h2>{text('JARING-JARING DADU', 'DIE PLANAR NET')}</h2>
          <p>
            {text(
              'Hafalkan setiap sisi. Kotak tengah menjadi sisi atas dadu, kotak ujung terlipat ke bawah.',
              'Memorize each face. The center square becomes the top of the die; the end square folds underneath.'
            )}
          </p>

          {briefRemaining !== null && (
            <div className="rps-brief-banner" role="status">
              <span>
                {text(`Jaring Singkat: melipat otomatis dalam ${briefRemaining}d`, `Brief Net: auto-folding in ${briefRemaining}s`)}
              </span>
              <div className="rps-brief-track" aria-hidden="true">
                <div className="rps-brief-fill" style={{ width: `${(briefRemaining / 6) * 100}%` }} />
              </div>
            </div>
          )}

          <div className="rps-net-grid">
            {NET.map(({ face: position, col, row, id, en }) => {
              const face = game.initialFaces[position];
              return (
                <div
                  key={position}
                  className={`rps-net-face ${position === 'top' ? 'is-top' : position === 'bottom' ? 'is-bottom' : ''}`}
                  data-net-face={position}
                  data-shape={face.shape}
                  style={{ gridColumn: col, gridRow: row, background: FACE_THEME[face.shape].bg }}
                >
                  <RPSHand shape={face.shape} size={34} label={FACE_THEME[face.shape][lang]} />
                  <span>{lang === 'en' ? en : id}</span>
                </div>
              );
            })}
          </div>

          <button className="uw-btn uw-btn-primary rps-start-button" onClick={() => dispatch({ type: 'FOLD' })}>
            <Icon name="play" size={16} />
            {text('Mulai permainan', 'Start game')}
          </button>
          <small className="rps-memory-note">
            {text('Timer baru berjalan setelah dadu selesai dilipat.', 'The timer starts only after the die has folded.')}
          </small>
        </div>
      )}

      {game.phase === 'folding' && (
        <div className="rps-planar rps-folding" role="status">
          <h2>{text('DADU SIAP BERAKSI', 'READY TO ROLL')}</h2>
          <p>{text('Melipat jaring-jaring. Ingat posisi sisi bawahnya!', 'Folding the net. Remember which face is underneath!')}</p>
          <FoldDie faces={game.initialFaces} reduced={reduced} />
          <small>{text('Pemain 1 memulai dari START', 'Player 1 begins at START')}</small>
        </div>
      )}

      {game.phase === 'playing' && (
        <div className="rps-gameplay" data-turn={game.turn} data-status={game.status} data-paused={game.paused}>
          <Scoreboard
            activePlayer={game.activePlayer}
            score1={game.scores[0]}
            score2={game.scores[1]}
            timer={timer}
            maxTime={config.seconds}
            winScore={WIN_SCORE}
          />

          <div className="rps-hud-strip">
            <div className="rps-hud-chips">
              <span className={`rps-chip ${game.activePlayer === 1 ? 'is-p1' : 'is-p2'}`}>
                {text(`Giliran Pemain ${game.activePlayer}`, `Player ${game.activePlayer}'s Turn`)}
              </span>
              <span className="rps-chip">
                {text(`Target ${WIN_SCORE} poin`, `First to ${WIN_SCORE}`)}
              </span>
            </div>

            <div className="rps-hud-chips">
              {challenge.id === 'sudden-duel' && (
                <span className="rps-chip is-danger">
                  {text('⚠ Duel Mendadak: 1 kalah = gugur', '⚠ Sudden Duel: 1 loss = out')}
                </span>
              )}
              {shiftCountdown !== null && (
                <span className={`rps-chip ${shiftCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {text(`↻ Simbol acak ${shiftCountdown}d`, `↻ Board shifts in ${shiftCountdown}s`)}
                </span>
              )}
            </div>
          </div>

          <ArenaBoard game={game} lang={lang} reduced={reduced} />

          <div className="rps-controls">
            <div className="rps-plan-block">
              <div className="rps-control-label">
                {text('Rencana gerak', 'Planned steps')} ({game.planned.length}/{game.movesRequired})
              </div>
              <div className="rps-move-slots" role="list" aria-label={text('Urutan langkah', 'Move sequence')}>
                {Array.from({ length: game.movesRequired }, (_, i) => (
                  <span
                    role="listitem"
                    key={i}
                    className={`rps-move-slot ${game.planned[i] ? 'filled' : ''} ${
                      game.status === 'rolling' && i === game.rollIndex ? 'executing' : ''
                    }`}
                    aria-label={`${i + 1}: ${
                      game.planned[i] ? LABELS[game.planned[i]][lang === 'en' ? 1 : 0] : text('kosong', 'empty')
                    }`}
                  >
                    {game.planned[i] ? ARROWS[game.planned[i]] : <span className="rps-slot-plus">+</span>}
                  </span>
                ))}
              </div>
            </div>

            <div className="rps-control-actions">
              <div className="rps-dpad" role="group" aria-label={text('Arah gerak', 'Move direction')}>
                {DIRECTIONS.map((direction) => (
                  <button
                    key={direction}
                    type="button"
                    data-direction={direction}
                    className="rps-direction"
                    style={{ gridArea: direction }}
                    disabled={!canPlan(game, direction)}
                    aria-label={text(`Gerak ${LABELS[direction][0]}`, `Move ${LABELS[direction][1]}`)}
                    title={`Move ${LABELS[direction][1]}`}
                    onClick={() => dispatch({ type: 'PLAN', direction })}
                  >
                    {ARROWS[direction]}
                  </button>
                ))}
                <span className="rps-dpad-center" aria-hidden="true">
                  <Icon name="grid" size={16} />
                </span>
              </div>

              <div className="rps-execution">
                <button
                  type="button"
                  className="rps-roll-button"
                  data-action="roll"
                  disabled={!planning || game.planned.length !== game.movesRequired}
                  onClick={() => dispatch({ type: 'ROLL' })}
                >
                  {game.status === 'rolling' ? text('BERGULIR', 'ROLLING') : text('PUTAR', 'ROLL')}
                </button>
                <div className="rps-edit-buttons">
                  <button
                    type="button"
                    disabled={!planning || game.planned.length === 0}
                    data-action="undo"
                    title="Undo (Backspace)"
                    onClick={() => dispatch({ type: 'UNDO' })}
                  >
                    UNDO
                  </button>
                  <button
                    type="button"
                    disabled={!planning || game.planned.length === 0}
                    data-action="clear"
                    title="Clear (Delete)"
                    onClick={() => dispatch({ type: 'CLEAR' })}
                  >
                    CLEAR
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rps-turn-hint" role="status">
            {game.status === 'rolling'
              ? text(
                  `Langkah ${game.rollIndex + 1} dari ${game.movesRequired}. Timer dijeda.`,
                  `Step ${game.rollIndex + 1} of ${game.movesRequired}. Timer paused.`
                )
              : game.status === 'feedback'
                ? text('Konfirmasi hasil untuk melanjutkan.', 'Confirm the result to continue.')
                : paused
                  ? text('Permainan dijeda.', 'Game paused.')
                  : text(
                      `Giliran Pemain ${game.activePlayer}. ${
                        game.position.row === 0 ? 'Mulai dengan arah Bawah.' : 'Lanjut dari posisi dadu terakhir.'
                      }`,
                      `Player ${game.activePlayer}'s turn. ${
                        game.position.row === 0 ? 'Start with Down.' : 'Continue from the last position.'
                      }`
                    )}
          </div>

          <div className="rps-symbol-legend" aria-label={text('Aturan simbol', 'Symbol rules')}>
            {['rock', 'scissors', 'paper'].map((shape, index) => (
              <React.Fragment key={shape}>
                <span>
                  <RPSHand shape={shape} size={18} />
                  {FACE_THEME[shape][lang]}
                </span>
                <b aria-hidden="true">{index === 2 ? '\u21bb' : '\u2192'}</b>
              </React.Fragment>
            ))}
            <small>{text('mengalahkan', 'beats')}</small>
          </div>

          <p className="rps-score-note">
            {text(
              'Menang +1 \u00b7 Seri 0 \u00b7 Kalah -1 \u00b7 Skor bisa negatif',
              'Win +1 \u00b7 Draw 0 \u00b7 Lose -1 \u00b7 Negative scores allowed'
            )}
          </p>
        </div>
      )}

      <Dialog open={!!game.battle} onClose={acknowledge} title={text('Hasil pertarungan', 'Battle result')} className="rps-result-dialog">
        {game.battle && (
          <div
            className="rps-result-content"
            data-outcome={game.battle.outcome}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.target.closest('button')) {
                event.preventDefault();
                acknowledge();
              }
            }}
          >
            <p className="rps-result-player">{text(`Pemain ${game.battle.player}`, `Player ${game.battle.player}`)}</p>

            {game.battle.face ? (
              <div className="rps-showdown">
                <div>
                  <small>{text('SISI BAWAH DADU', 'DIE BOTTOM')}</small>
                  <div className="rps-result-face" style={{ background: FACE_THEME[game.battle.face.shape].bg }}>
                    <RPSHand shape={game.battle.face.shape} size={46} />
                  </div>
                  <span>{FACE_THEME[game.battle.face.shape][lang]}</span>
                </div>
                <b>VS</b>
                <div>
                  <small>{text('UBIN ARENA', 'ARENA TILE')}</small>
                  <div className="rps-result-tile">
                    <RPSHand shape={game.battle.tile} size={46} />
                  </div>
                  <span>{FACE_THEME[game.battle.tile][lang]}</span>
                </div>
              </div>
            ) : (
              <div className="rps-timeout-icon">
                <Icon name="clock" size={36} />
              </div>
            )}

            <h3 className={`rps-outcome ${game.battle.outcome}`}>{outcomeText[game.battle.outcome]}</h3>

            <div className="rps-score-change">
              {game.battle.delta > 0 ? '+' : ''}
              {game.battle.delta} {text('poin', 'point')}
              <span>
                {game.scores[game.activePlayer - 1]} {'\u2192'} {game.scores[game.activePlayer - 1] + game.battle.delta}
              </span>
            </div>

            <p className="rps-result-note">
              {game.battle.outcome === 'timeout'
                ? text(
                    'Dadu tetap di tempat. Giliran diteruskan ke pemain berikutnya.',
                    'The die stays in place. The next player takes over.'
                  )
                : text(
                    'Posisi dan orientasi dadu berlanjut ke giliran berikutnya.',
                    'The die keeps its position and orientation for the next turn.'
                  )}
            </p>

            <button
              type="button"
              className="ba-button primary full-width"
              ref={resultButtonRef}
              autoFocus
              data-action="acknowledge"
              onClick={acknowledge}
            >
              {text('OK, lanjut', 'OK, continue')}
              <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </Dialog>

      {game.phase === 'ended' && (
        <MultiEndCard
          winner={game.winner}
          score1={game.scores[0]}
          score2={game.scores[1]}
          lang={lang}
          onBack={onBack}
          onPlayAgain={() => reset(game.level, 'planar', game.universityDifficulty)}
        />
      )}
    </GameScreen>
  );
}
