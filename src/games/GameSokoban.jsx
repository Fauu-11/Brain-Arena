import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ExtraFrame, finish, initial, rotStyle, useExtra } from './extraShared.jsx';
import { currentUniversityVariant, revealWindow } from '../utils/universityGameplay.js';
import { SOKOBAN_LEVELS, parseSokoban, sokobanMove, sokobanSolved } from '../utils/newGames2.js';

const SOKOBAN_STYLES = `
.sk-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 600px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD PROGRES & VARIASI UNIVERSITAS ───────────────────────────────────── */
.sk-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sk-hud-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sk-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.sk-chip {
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

.sk-chip.is-done {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.sk-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.sk-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.sk-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.sk-progress-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--uw-text-muted, #64748b);
}

.sk-progress-track {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.sk-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #d97706 0%, #10b981 100%);
  transition: width 0.22s ease;
}

/* ─── WADAH & PAPAN GUDANG SOKOBAN ────────────────────────────────────────── */
.sk-board-scroll {
  max-width: 100%;
  overflow: auto;
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #292524 0%, #1c1917 100%);
  border: 2.5px solid #44403c;
  box-shadow: 0 14px 30px rgba(28, 25, 23, 0.28);
  box-sizing: border-box;
}

.sokoban-board {
  --sk-cell: max(30px, min(50px, calc((min(100vw, 560px) - 72px) / var(--cols, 8))));
  position: relative;
  width: calc(var(--cols, 8) * var(--sk-cell));
  height: calc(var(--rows, 8) * var(--sk-cell));
  margin: 0 auto;
  border-radius: 10px;
  overflow: hidden;
  background: #44403c;
  outline: none;
  user-select: none;
  touch-action: none;
  box-shadow: inset 0 0 0 2px #292524;
}

.sokoban-board:focus-visible {
  box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.55), inset 0 0 0 2px #292524;
}

.sokoban-grid {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}

.sokoban-row {
  display: flex;
  flex-direction: row;
  height: var(--sk-cell);
}

/* Petak Lantai, Dinding & Target */
.sokoban-cell {
  position: relative;
  width: var(--sk-cell);
  height: var(--sk-cell);
  flex-shrink: 0;
  box-sizing: border-box;
  background: #f5efe6;
}

.sokoban-cell.alt {
  background: #ede4d5;
}

/* Dinding Bata Gudang */
.sokoban-cell.is-wall {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, transparent 22%),
    repeating-linear-gradient(
      0deg,
      #57534e 0px,
      #57534e 11px,
      #292524 11px,
      #292524 13px
    );
  border: 1px solid #292524;
  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

/* Titik Target */
.sokoban-cell.is-target {
  background: radial-gradient(circle, #fef3c7 0%, #fde68a 68%, #f5efe6 100%);
}

.sokoban-cell.is-target::after {
  content: '';
  position: absolute;
  inset: 26%;
  border-radius: 50%;
  background: rgba(217, 119, 6, 0.2);
  border: 2.5px dashed #d97706;
  box-shadow: 0 0 10px rgba(245, 158, 11, 0.3);
  animation: skTargetPulse 2s ease-in-out infinite;
}

@keyframes skTargetPulse {
  0%, 100% { transform: scale(0.95); opacity: 0.85; }
  50% { transform: scale(1.06); opacity: 1; }
}

/* ─── ENTITAS (PETI & PEMAIN) ─────────────────────────────────────────────── */
.sokoban-entities {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.sokoban-entity {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--sk-cell);
  height: var(--sk-cell);
  padding: 3px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate3d(calc(var(--c, 0) * var(--sk-cell)), calc(var(--r, 0) * var(--sk-cell)), 0);
  transition: transform 0.11s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 2;
}

.sokoban-entity.done {
  filter: drop-shadow(0 0 6px rgba(34, 197, 94, 0.55));
}

.sokoban-entity.player {
  z-index: 3;
}

.sokoban-entity.player.dir-left .sokoban-sprite {
  transform: scaleX(-1);
}

.sokoban-sprite {
  width: 100%;
  height: 100%;
  display: block;
  filter: drop-shadow(0 2px 3px rgba(28, 25, 23, 0.3));
  transition: transform 0.1s ease;
}

/* ─── D-PAD SALIB & AKSI BAWAH ────────────────────────────────────────────── */
.sk-controls-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 18px;
  width: 100%;
}

.sokoban-pad {
  display: grid;
  grid-template-areas:
    '. up .'
    'left center right'
    '. down .';
  grid-template-columns: repeat(3, 48px);
  grid-template-rows: repeat(3, 44px);
  gap: 6px;
}

.sokoban-pad button[data-dir='up'] { grid-area: up; }
.sokoban-pad button[data-dir='left'] { grid-area: left; }
.sokoban-pad button[data-dir='right'] { grid-area: right; }
.sokoban-pad button[data-dir='down'] { grid-area: down; }

.sk-pad-center {
  grid-area: center;
  border-radius: 10px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #94a3b8;
  font-size: 0.72rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sokoban-pad button {
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  background: #ffffff;
  color: #1e293b;
  font-size: 1.2rem;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.09s ease, background-color 0.14s ease, border-color 0.14s ease;
}

.sokoban-pad button:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}

.sokoban-pad button:active {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.sokoban-tools {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 160px;
}

.sokoban-tools .ba-button {
  padding: 9px 16px;
  border-radius: 11px;
  font-size: 0.88rem;
  font-weight: 700;
  justify-content: center;
}

.sokoban-tools .ba-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sk-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.sk-alert {
  margin: 6px auto 0;
  max-width: 540px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 480px) {
  .sk-board-scroll {
    padding: 8px;
    border-radius: 16px;
  }

  .sokoban-tools {
    flex-direction: row;
    width: 100%;
    justify-content: center;
  }

  .sokoban-tools .ba-button {
    flex: 1;
  }
}
`;

const KEY_MAP = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
};

const SokobanBox = ({ done }) => (
  <svg viewBox="0 0 40 40" className="sokoban-sprite" aria-hidden="true">
    <rect
      x="3"
      y="3"
      width="34"
      height="34"
      rx="5"
      fill={done ? '#4caf6d' : '#d29a4a'}
      stroke={done ? '#2c6e44' : '#8a5a1d'}
      strokeWidth="2.5"
    />
    <path d="M5 5 L35 35 M35 5 L5 35" stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="2" opacity="0.55" />
    <rect
      x="14"
      y="14"
      width="12"
      height="12"
      rx="2"
      fill={done ? '#8ed6a0' : '#f0c078'}
      stroke={done ? '#2c6e44' : '#8a5a1d'}
      strokeWidth="1.5"
    />
  </svg>
);

const SokobanPlayer = () => (
  <svg viewBox="0 0 40 40" className="sokoban-sprite" aria-hidden="true">
    <path d="M8 17 Q20 4 32 17 L32 20 Q20 13 8 20 Z" fill="#2f6fed" />
    <circle cx="20" cy="22" r="13" fill="#ffd166" stroke="#b98a1d" strokeWidth="2" />
    <circle cx="14.5" cy="21" r="2" fill="#26221f" />
    <circle cx="25.5" cy="21" r="2" fill="#26221f" />
    <path d="M14 27 Q20 31 26 27" stroke="#26221f" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

export function GameSokoban(props) {
  const g = useExtra('sokoban');
  const { config, data, setData, challenge, copy, random } = g;
  void random;

  const boardRef = useRef(null);
  const touchRef = useRef(null);
  const [facing, setFacing] = useState('right');

  const start = useCallback(() => {
    const state = parseSokoban(SOKOBAN_LEVELS[config.level]);
    setFacing('right');
    touchRef.current = null;
    setData({
      ...initial(),
      phase: 'playing',
      state,
      moves: 0,
      history: [],
      budget: currentUniversityVariant('sokoban') === 'limited-sokoban' ? config.moves : null,
    });
  }, [config.level, config.moves, setData]);

  const move = useCallback(
    (dir) => {
      if (data.phase !== 'playing' || !data.state) return;
      if (dir === 'left' || dir === 'right') setFacing(dir);
      const next = sokobanMove(data.state, dir);
      if (!next) return;
      const moves = data.moves + 1;
      const nextData = { ...data, state: next, moves, history: [...(data.history || []), data.state] };
      setData(
        sokobanSolved(next)
          ? finish(nextData, 'completed', copy('Semua kotak berada di atas target.', 'Every box sits on a target.'))
          : data.budget && moves >= data.budget
            ? finish(nextData, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.'))
            : nextData
      );
    },
    [data, setData, copy]
  );

  const undo = useCallback(() => {
    if (data.phase !== 'playing' || !data.history?.length) return;
    const history = [...data.history];
    const prev = history.pop();
    setData({ ...data, state: prev, moves: Math.max(0, data.moves - 1), history });
  }, [data, setData]);

  // Dukungan keyboard global saat bermain (menghindari duplikasi jika fokus sudah di papan)
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      if (boardRef.current?.contains(e.target)) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      const dir = KEY_MAP[e.key];
      if (dir) {
        e.preventDefault();
        move(dir);
      } else if (e.key === 'u' || e.key === 'U') {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, move, undo]);

  const swipeStart = (e) => {
    const p = e.touches?.[0];
    if (p) touchRef.current = { x: p.clientX, y: p.clientY };
  };

  const swipeEnd = (e) => {
    if (!touchRef.current) return;
    const p = e.changedTouches?.[0];
    if (!p) return;
    const dx = p.clientX - touchRef.current.x;
    const dy = p.clientY - touchRef.current.y;
    touchRef.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  };

  const state = data.state;
  const targetsVisible = challenge.id !== 'hidden-targets' || revealWindow(challenge.seconds, 8, 20, 5);
  const onTarget = state ? state.boxes.filter((b) => state.targets.has(b)).length : 0;
  const totalTargets = state?.targets.size || 0;
  const progressPct = totalTargets > 0 ? Math.round((onTarget / totalTargets) * 100) : 0;
  const movesLeft = data.budget ? Math.max(0, data.budget - (data.moves || 0)) : null;

  const cellClass = (i) => {
    if (state.walls.has(i)) return 'is-wall';
    if (state.targets.has(i) && targetsVisible) return 'is-target';
    return '';
  };

  const rcOf = (i) => [Math.floor(i / state.width), i % state.width];
  const dirs = [
    ['up', '↑', copy('Atas', 'Up')],
    ['left', '←', copy('Kiri', 'Left')],
    ['down', '↓', copy('Bawah', 'Down')],
    ['right', '→', copy('Kanan', 'Right')],
  ];

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        state
          ? [
              { label: copy('Langkah', 'Moves'), value: data.budget ? `${data.moves}/${data.budget}` : data.moves },
              { label: copy('Kotak', 'Boxes'), value: `${onTarget}/${totalTargets}` },
            ]
          : []
      }
    >
      <style>{SOKOBAN_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Dorong kotak ke target dengan tombol panah, WASD, atau geser layar. Kotak tidak bisa ditarik. Urungkan (U) membatalkan satu langkah.',
          'Push boxes onto targets with arrows, WASD, or swipe. Boxes cannot be pulled. Undo (U) takes back one move.'
        )}
      </p>

      {state && (
        <div className="sk-stage">
          {/* HUD Status, Progres Kotak & Variasi Universitas */}
          <div className="sk-hud">
            <div className="sk-hud-row">
              <div className="sk-hud-chips">
                <span className={`sk-chip ${onTarget === totalTargets && totalTargets > 0 ? 'is-done' : ''}`}>
                  {copy(`Kotak di target: ${targetsVisible ? onTarget : '?'}/${totalTargets}`, `Boxes on target: ${targetsVisible ? onTarget : '?'}/${totalTargets}`)}
                </span>
                <span className="sk-chip">
                  {copy(`Langkah: ${data.moves}`, `Moves: ${data.moves}`)}
                </span>
              </div>

              <div className="sk-hud-chips">
                {movesLeft !== null && (
                  <span className={`sk-chip ${movesLeft <= 6 ? 'is-danger' : 'is-warn'}`}>
                    {copy(`Sisa langkah: ${movesLeft}`, `Moves left: ${movesLeft}`)}
                  </span>
                )}
                {challenge.id === 'hidden-targets' && (
                  <span className={`sk-chip ${targetsVisible ? 'is-info' : 'is-warn'}`}>
                    {targetsVisible
                      ? copy('👁 Target terlihat', '👁 Targets visible')
                      : copy('◌ Target tersembunyi', '◌ Targets hidden')}
                  </span>
                )}
              </div>
            </div>

            {targetsVisible && (
              <div className="sk-progress-wrap" aria-label={copy('Progres kotak di target', 'Boxes on target progress')}>
                <span>{copy('Progres', 'Progress')}</span>
                <div className="sk-progress-track">
                  <div className="sk-progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
                <span>{progressPct}%</span>
              </div>
            )}
          </div>

          {/* Papan Gudang Sokoban */}
          <div className="sk-board-scroll">
            <div
              ref={boardRef}
              className="sokoban-board"
              style={{ '--cols': state.width, '--rows': state.height, ...rotStyle(challenge) }}
              role="group"
              aria-label={copy(
                `Gudang Sokoban. ${onTarget} dari ${totalTargets} kotak di target.`,
                `Sokoban warehouse. ${onTarget} of ${totalTargets} boxes on target.`
              )}
              tabIndex={0}
              onTouchStart={swipeStart}
              onTouchEnd={swipeEnd}
              onTouchCancel={() => {
                touchRef.current = null;
              }}
              onKeyDown={(e) => {
                const dir = KEY_MAP[e.key];
                if (dir) {
                  e.preventDefault();
                  move(dir);
                } else if (e.key === 'u' || e.key === 'U') {
                  e.preventDefault();
                  undo();
                }
              }}
            >
              <div className="sokoban-grid" aria-hidden="true">
                {Array.from({ length: state.height }, (_, r) => (
                  <div key={r} className="sokoban-row">
                    {Array.from({ length: state.width }, (_, c) => {
                      const i = r * state.width + c;
                      return (
                        <span key={c} className={`sokoban-cell ${cellClass(i)} ${(r + c) % 2 ? 'alt' : ''}`} />
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="sokoban-entities">
                {state.boxes.map((b) => {
                  const [r, c] = rcOf(b);
                  const done = state.targets.has(b) && targetsVisible;
                  return (
                    <span key={b} className={`sokoban-entity ${done ? 'done' : ''}`} style={{ '--c': c, '--r': r }}>
                      <SokobanBox done={done} />
                    </span>
                  );
                })}
                {(() => {
                  const [r, c] = rcOf(state.player);
                  const onT = state.targets.has(state.player) && targetsVisible;
                  return (
                    <span
                      className={`sokoban-entity player dir-${facing} ${onT ? 'on-target' : ''}`}
                      style={{ '--c': c, '--r': r }}
                    >
                      <SokobanPlayer />
                    </span>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* D-Pad Salib & Aksi Undo / Ulangi */}
          <div className="sk-controls-wrap">
            <div className="sokoban-pad" role="group" aria-label={copy('Tombol arah', 'Direction buttons')}>
              {dirs.map(([dir, arrow, dirLabel]) => (
                <button
                  type="button"
                  key={dir}
                  data-dir={dir}
                  data-sokoban-dir={dir}
                  onClick={() => move(dir)}
                  aria-label={copy(`Gerak ${dirLabel}`, `Move ${dirLabel}`)}
                >
                  {arrow}
                </button>
              ))}
              <span className="sk-pad-center" aria-hidden="true">
                ⊕
              </span>
            </div>

            <div className="sokoban-tools" role="group" aria-label={copy('Aksi permainan', 'Game actions')}>
              <button
                type="button"
                className="ba-button outline"
                onClick={undo}
                disabled={data.phase !== 'playing' || !data.history?.length}
              >
                ↩ {copy('Urungkan (U)', 'Undo (U)')}
              </button>
              <button type="button" className="ba-button outline" onClick={start}>
                ↻ {copy('Ulangi level', 'Restart level')}
              </button>
            </div>
          </div>

          <p className="sk-hint">
            {copy(
              'Desktop: Panah / WASD · U: Urungkan · Mobile: Swipe di papan atau tombol arah.',
              'Desktop: Arrows / WASD · U: Undo · Mobile: Swipe on board or direction buttons.'
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="sk-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameSokoban;
