import React from 'react';
import { ExtraFrame, finish, initial, rotStyle, useExtra } from './extraShared.jsx';
import { currentUniversityVariant, revealWindow } from '../utils/universityGameplay.js';
import { SOKOBAN_LEVELS, parseSokoban, sokobanMove, sokobanSolved } from '../utils/newGames2.js';

const SokobanBox = ({ done }) => (
  <svg viewBox="0 0 40 40" className="sokoban-sprite" aria-hidden="true">
    <rect x="3" y="3" width="34" height="34" rx="5" fill={done ? '#4caf6d' : '#d29a4a'} stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="2.5" />
    <path d="M5 5 L35 35 M35 5 L5 35" stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="2" opacity="0.55" />
    <rect x="14" y="14" width="12" height="12" rx="2" fill={done ? '#8ed6a0' : '#f0c078'} stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="1.5" />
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
  const g = useExtra('sokoban'), { config, data, setData, challenge, copy, random } = g;
  void random;
  const start = () => {
    const state = parseSokoban(SOKOBAN_LEVELS[config.level]);
    setData({
      ...initial(),
      phase: 'playing',
      state,
      moves: 0,
      history: [],
      budget: currentUniversityVariant('sokoban') === 'limited-sokoban' ? config.moves : null,
    });
  };
  const move = dir => {
    if (data.phase !== 'playing') return;
    const next = sokobanMove(data.state, dir);
    if (!next) return;
    const moves = data.moves + 1;
    const nextData = { ...data, state: next, moves, history: [...(data.history || []), data.state] };
    setData(
      sokobanSolved(next)
        ? finish(nextData, 'completed', copy('Semua kotak berada di atas target.', 'Every box sits on a target.'))
        : data.budget && moves >= data.budget
          ? finish(nextData, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.'))
          : nextData,
    );
  };
  const undo = () => {
    if (data.phase !== 'playing' || !data.history?.length) return;
    const history = [...data.history];
    const prev = history.pop();
    setData({ ...data, state: prev, moves: Math.max(0, data.moves - 1), history });
  };
  const state = data.state;
  const targetsVisible = challenge.id !== 'hidden-targets' || revealWindow(challenge.seconds, 8, 20, 5);
  const onTarget = state ? state.boxes.filter(b => state.targets.has(b)).length : 0;
  const cellClass = i => {
    if (state.walls.has(i)) return 'is-wall';
    if (state.targets.has(i) && targetsVisible) return 'is-target';
    return '';
  };
  const rcOf = i => [Math.floor(i / state.width), i % state.width];
  const dirs = [['up', '↑'], ['left', '←'], ['down', '↓'], ['right', '→']];

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        state
          ? [
              { label: copy('Langkah', 'Moves'), value: data.budget ? `${data.moves}/${data.budget}` : data.moves },
              { label: copy('Kotak', 'Boxes'), value: `${onTarget}/${state.targets.size}` },
            ]
          : []
      }
    >
      <p className="extra-instruction">
        {copy(
          'Dorong kotak ke target dengan tombol panah. Kotak tidak bisa ditarik. Urungkan (U) membatalkan satu langkah.',
          'Push boxes onto targets with the arrow buttons. Boxes cannot be pulled. Undo (U) takes back one move.',
        )}
      </p>
      {state && (
        <div
          className="sokoban-board"
          style={{ '--cols': state.width, '--rows': state.height, ...rotStyle(challenge) }}
          role="group"
          aria-label={copy(`Gudang Sokoban. ${onTarget} dari ${state.targets.size} kotak di target.`, `Sokoban warehouse. ${onTarget} of ${state.targets.size} boxes on target.`)}
          tabIndex={0}
          onKeyDown={e => {
            const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
            if (map[e.key]) {
              e.preventDefault();
              move(map[e.key]);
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
                  return <span key={c} className={`sokoban-cell ${cellClass(i)} ${(r + c) % 2 ? 'alt' : ''}`} />;
                })}
              </div>
            ))}
          </div>
          <div className="sokoban-entities">
            {state.boxes.map(b => {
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
                <span className={`sokoban-entity player ${onT ? 'on-target' : ''}`} style={{ '--c': c, '--r': r }}>
                  <SokobanPlayer />
                </span>
              );
            })()}
          </div>
        </div>
      )}
      {state && (
        <div className="sokoban-pad" role="group" aria-label={copy('Tombol arah', 'Direction buttons')}>
          {dirs.map(([dir, label]) => (
            <button type="button" key={dir} data-dir={dir} data-sokoban-dir={dir} onClick={() => move(dir)} aria-label={copy(`Gerak ${dir}`, `Move ${dir}`)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {state && (
        <div className="sokoban-tools" role="group" aria-label={copy('Aksi permainan', 'Game actions')}>
          <button type="button" className="ba-button outline" onClick={undo} disabled={data.phase !== 'playing' || !data.history?.length}>
            ↩ {copy('Urungkan', 'Undo')}
          </button>
          <button type="button" className="ba-button outline" onClick={start}>
            ↻ {copy('Ulangi level', 'Restart level')}
          </button>
        </div>
      )}
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameSokoban;
