import React, { useState } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { rotate180 } from '../utils/universityGameplay.js';
import { lightsMove, makeLights } from '../utils/newGameRules.js';

const LIGHTSOUT_STYLES = `
.lights-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 540px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD & PROGRES PEMADAMAN ─────────────────────────────────────────────── */
.lights-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lights-hud-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.lights-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.lights-chip {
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
  font-variant-numeric: tabular-nums;
}

.lights-chip.is-lit {
  background: #fefce8;
  border-color: #fde047;
  color: #a16207;
}

.lights-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.lights-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.lights-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.lights-progress-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--uw-text-muted, #64748b);
}

.lights-progress-track {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.lights-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #f59e0b 0%, #10b981 100%);
  transition: width 0.25s ease;
}

/* ─── BINGKAI & PAPAN LAMPU ───────────────────────────────────────────────── */
.lights-board-shell {
  width: 100%;
  max-width: min(100%, calc(var(--size, 5) * 76px + 28px));
  padding: 14px;
  border-radius: 22px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2.5px solid #334155;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  box-sizing: border-box;
}

.lights-board-shell .lights-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 5), minmax(0, 1fr));
  gap: clamp(6px, calc(16px - var(--size, 5) * 1.4px), 10px);
  width: 100%;
  margin: 0;
  user-select: none;
}

/* ─── TOMBOL LAMPU ────────────────────────────────────────────────────────── */
.lights-board-shell .lights-cell {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  border-radius: clamp(10px, calc(18px - var(--size, 5) * 1.2px), 14px);
  border: 2px solid #334155;
  border-bottom-width: 4px;
  background: linear-gradient(180deg, #1e293b 0%, #131c2e 100%);
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.45);
  transition:
    transform 0.12s ease,
    background 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.18s ease,
    opacity 0.18s ease;
  box-sizing: border-box;
}

.lights-board-shell .lights-cell:hover:not(:disabled) {
  transform: translateY(-2px);
  border-color: #64748b;
}

.lights-board-shell .lights-cell:active:not(:disabled) {
  transform: translateY(1px) scale(0.96);
  border-bottom-width: 2px;
}

/* Lampu Menyala */
.lights-board-shell .lights-cell.lit {
  background: radial-gradient(circle at 35% 30%, #fef08a 0%, #facc15 48%, #d97706 100%);
  border-color: #fde047;
  border-bottom-color: #b45309;
  color: #78350f;
  box-shadow:
    0 0 18px rgba(250, 204, 21, 0.48),
    inset 0 2px 6px rgba(255, 255, 255, 0.65);
}

.lights-board-shell .lights-cell.lit:hover:not(:disabled) {
  border-color: #fef9c3;
  box-shadow:
    0 0 24px rgba(250, 204, 21, 0.68),
    inset 0 2px 6px rgba(255, 255, 255, 0.75);
}

/* Pratinjau Pola '+' saat Hover */
.lights-board-shell .lights-cell.is-preview:not(.is-locked) {
  border-color: #38bdf8;
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35), inset 0 2px 5px rgba(0, 0, 0, 0.35);
}

.lights-board-shell .lights-cell.lit.is-preview {
  border-color: #38bdf8;
  box-shadow:
    0 0 0 2px rgba(56, 189, 248, 0.45),
    0 0 20px rgba(250, 204, 21, 0.55),
    inset 0 2px 6px rgba(255, 255, 255, 0.65);
}

/* Efek Terkunci (Variasi alternating-lights) */
.lights-board-shell .lights-cell.is-locked {
  opacity: 0.52;
  cursor: not-allowed;
  border-style: dashed;
}

.lights-board-shell .lights-cell.is-locked:not(.lit) {
  background: repeating-linear-gradient(
    -45deg,
    #0f172a,
    #0f172a 6px,
    #1e293b 6px,
    #1e293b 12px
  );
  border-color: #334155;
}

/* Efek Sentuhan Terakhir */
.lights-board-shell .lights-cell.is-last-hit {
  animation: lightsPop 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes lightsPop {
  0% { transform: scale(0.9); }
  65% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* Inti Bohlam di Tengah Petak */
.lights-bulb {
  width: 44%;
  height: 44%;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(0.72rem, 2.2vw, 0.95rem);
  font-weight: 800;
  line-height: 1;
  transition: transform 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;
}

.lights-cell:not(.lit) .lights-bulb {
  background: rgba(148, 163, 184, 0.12);
  border: 1.5px solid rgba(148, 163, 184, 0.22);
  color: #64748b;
}

.lights-cell.lit .lights-bulb {
  background: rgba(255, 255, 255, 0.55);
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.85);
  color: #92400e;
}

.lights-cell.is-locked .lights-bulb {
  background: rgba(15, 23, 42, 0.45);
  border-color: rgba(148, 163, 184, 0.35);
  color: #cbd5e1;
}

/* Legenda Singkat */
.lights-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--uw-text-muted, #64748b);
}

.lights-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.lights-legend-dot {
  width: 13px;
  height: 13px;
  border-radius: 4px;
  display: inline-block;
}

.lights-legend-dot.is-on {
  background: #facc15;
  border: 1.5px solid #ca8a04;
  box-shadow: 0 0 6px rgba(250, 204, 21, 0.6);
}

.lights-legend-dot.is-off {
  background: #1e293b;
  border: 1.5px solid #475569;
}

.lights-legend-dot.is-plus {
  background: transparent;
  border: 1.5px solid #38bdf8;
}

@media (max-width: 480px) {
  .lights-board-shell {
    padding: 10px;
    border-radius: 16px;
  }
}
`;

export function GameLightsOut(props) {
  const g = useExtra('lightsout');
  const { config, data, setData, challenge, copy, random } = g;
  const [hovered, setHovered] = useState(null);
  const [lastHit, setLastHit] = useState(null);

  const start = () => {
    const puzzle = makeLights(config, random);
    setHovered(null);
    setLastHit(null);
    setData({ ...initial(), phase: 'playing', ...puzzle, moves: 0, budget: puzzle.solution.length + 4 });
  };

  useUniversityEvent(challenge, 'rotating-lights', 20, data.phase === 'playing', () =>
    setData((old) => ({
      ...old,
      board: rotate180(old.board),
      solution: old.solution.map((i) => old.board.length - 1 - i),
    }))
  );

  const size = config.size;
  const locked = (index) =>
    challenge.id === 'alternating-lights' &&
    (Math.floor(index / size) + (index % size)) % 2 !== Math.floor(challenge.seconds / 10) % 2;

  const press = (index) => {
    if (data.phase !== 'playing' || locked(index)) return;
    setLastHit({ index, move: (data.moves || 0) + 1 });
    const board = lightsMove(data.board, size, index);
    const next = { ...data, board, moves: data.moves + 1 };
    setData(
      !board.some(Boolean)
        ? finish(next, 'completed', copy('Semua lampu berhasil dipadamkan.', 'All lights are out.'))
        : challenge.id === 'limited-lights' && next.moves >= data.budget
          ? finish(next, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.'))
          : next
    );
  };

  const board = data.board || [];
  const totalCells = board.length || size * size;
  const litCount = board.filter(Boolean).length;
  const offCount = Math.max(0, totalCells - litCount);
  const clearPct = totalCells > 0 ? Math.round((offCount / totalCells) * 100) : 0;

  const rotateCountdown = challenge.id === 'rotating-lights' ? 20 - (challenge.seconds % 20) : null;
  const altCountdown = challenge.id === 'alternating-lights' ? 10 - (challenge.seconds % 10) : null;
  const movesLeft =
    challenge.id === 'limited-lights' && data.budget ? Math.max(0, data.budget - (data.moves || 0)) : null;

  const isPreviewCell = (index) => {
    if (hovered === null || data.phase !== 'playing' || locked(hovered)) return false;
    const hr = Math.floor(hovered / size);
    const hc = hovered % size;
    const r = Math.floor(index / size);
    const c = index % size;
    return Math.abs(r - hr) + Math.abs(c - hc) <= 1;
  };

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.board
          ? [
              {
                label: copy('Langkah', 'Moves'),
                value: challenge.id === 'limited-lights' ? `${data.moves}/${data.budget}` : data.moves,
              },
              { label: copy('Menyala', 'Lit'), value: litCount },
            ]
          : []
      }
    >
      <style>{LIGHTSOUT_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Ketuk petak untuk membalik lampu itu dan tetangga atas, bawah, kiri, kanan. Padamkan semuanya.',
          'Tap a cell to toggle it and its up, down, left and right neighbors. Turn every light off.'
        )}
      </p>

      {data.board && (
        <div className="lights-stage">
          {/* HUD Status, Progres Pemadaman, & Variasi Universitas */}
          <div className="lights-hud">
            <div className="lights-hud-row">
              <div className="lights-hud-chips">
                <span className="lights-chip is-lit">
                  ● {copy(`Menyala: ${litCount}`, `Lit: ${litCount}`)}
                </span>
                <span className="lights-chip">
                  {copy(`Langkah: ${data.moves}`, `Moves: ${data.moves}`)}
                </span>
              </div>

              <div className="lights-hud-chips">
                {movesLeft !== null && (
                  <span className={`lights-chip ${movesLeft <= 3 ? 'is-danger' : 'is-warn'}`}>
                    {copy(`Sisa batas: ${movesLeft}`, `Moves left: ${movesLeft}`)}
                  </span>
                )}
                {rotateCountdown !== null && (
                  <span className={`lights-chip ${rotateCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                    {copy(`↻ Putar 180° dalam ${rotateCountdown}d`, `↻ Rotate 180° in ${rotateCountdown}s`)}
                  </span>
                )}
                {altCountdown !== null && (
                  <span className={`lights-chip ${altCountdown <= 3 ? 'is-warn' : 'is-info'}`}>
                    {copy(`🔒 Kunci berganti ${altCountdown}d`, `🔒 Locks swap in ${altCountdown}s`)}
                  </span>
                )}
              </div>
            </div>

            <div className="lights-progress-wrap" aria-label={copy('Progres lampu padam', 'Lights extinguished progress')}>
              <span>{copy('Padam', 'Cleared')}</span>
              <div className="lights-progress-track">
                <div className="lights-progress-fill" style={{ width: `${clearPct}%` }} />
              </div>
              <span>{clearPct}%</span>
            </div>
          </div>

          {/* Papan Lampu */}
          <div
            className="lights-board-shell"
            style={{ '--size': size }}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="lights-board" role="group" aria-label={copy('Papan lampu', 'Light board')}>
              {board.map((lit, i) => {
                const isLocked = locked(i);
                const isPreview = isPreviewCell(i);
                const isLastHit = lastHit?.index === i;

                const cellClasses = [
                  'lights-cell',
                  lit ? 'lit' : '',
                  isLocked ? 'is-locked' : '',
                  isPreview ? 'is-preview' : '',
                  isLastHit ? 'is-last-hit' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    data-light={i}
                    key={i}
                    className={cellClasses}
                    disabled={isLocked}
                    aria-pressed={lit}
                    aria-label={copy(
                      `Lampu ${i + 1}, ${lit ? 'menyala' : 'padam'}${isLocked ? ', terkunci' : ''}`,
                      `Light ${i + 1}, ${lit ? 'on' : 'off'}${isLocked ? ', locked' : ''}`
                    )}
                    onMouseEnter={() => setHovered(i)}
                    onClick={() => press(i)}
                  >
                    <span className="lights-bulb" aria-hidden="true">
                      {isLocked ? '🔒' : lit ? '●' : '○'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legenda Singkat */}
          <div className="lights-legend" aria-hidden="true">
            <span className="lights-legend-item">
              <i className="lights-legend-dot is-on" />
              {copy('Menyala', 'Lit')}
            </span>
            <span className="lights-legend-item">
              <i className="lights-legend-dot is-off" />
              {copy('Padam', 'Off')}
            </span>
            <span className="lights-legend-item">
              <i className="lights-legend-dot is-plus" />
              {copy('Area ikut terbalik (+)', 'Affected cross (+)')}
            </span>
          </div>
        </div>
      )}
    </ExtraFrame>
  );
}

export default GameLightsOut;
