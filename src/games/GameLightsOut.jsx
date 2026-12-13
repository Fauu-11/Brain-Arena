import React from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { rotate180 } from '../utils/universityGameplay.js';
import { lightsMove, makeLights } from '../utils/newGameRules.js';

export function GameLightsOut(props) {
  const g = useExtra('lightsout'), { config, data, setData, challenge, copy, random } = g;
  const start = () => {
    const puzzle = makeLights(config, random);
    setData({ ...initial(), phase: 'playing', ...puzzle, moves: 0, budget: puzzle.solution.length + 4 });
  };
  useUniversityEvent(challenge, 'rotating-lights', 20, data.phase === 'playing', () =>
    setData(old => ({ ...old, board: rotate180(old.board), solution: old.solution.map(i => old.board.length - 1 - i) })),
  );
  const locked = index =>
    challenge.id === 'alternating-lights' && (Math.floor(index / config.size) + (index % config.size)) % 2 !== Math.floor(challenge.seconds / 10) % 2;
  const press = index => {
    if (data.phase !== 'playing' || locked(index)) return;
    const board = lightsMove(data.board, config.size, index);
    const next = { ...data, board, moves: data.moves + 1 };
    setData(
      !board.some(Boolean)
        ? finish(next, 'completed', copy('Semua lampu berhasil dipadamkan.', 'All lights are out.'))
        : challenge.id === 'limited-lights' && next.moves >= data.budget
          ? finish(next, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.'))
          : next,
    );
  };

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.board
          ? [
              { label: copy('Langkah', 'Moves'), value: challenge.id === 'limited-lights' ? `${data.moves}/${data.budget}` : data.moves },
              { label: copy('Menyala', 'Lit'), value: data.board.filter(Boolean).length },
            ]
          : []
      }
    >
      <p className="extra-instruction">
        {copy(
          'Ketuk petak untuk membalik lampu itu dan tetangga atas, bawah, kiri, kanan. Padamkan semuanya.',
          'Tap a cell to toggle it and its up, down, left and right neighbors. Turn every light off.',
        )}
      </p>
      <div className="lights-board" role="group" aria-label={copy('Papan lampu', 'Light board')} style={{ '--size': config.size }}>
        {data.board?.map((lit, i) => (
          <button
            type="button"
            data-light={i}
            key={i}
            className={lit ? 'lit' : ''}
            disabled={locked(i)}
            aria-pressed={lit}
            aria-label={copy(`Lampu ${i + 1}, ${lit ? 'menyala' : 'padam'}`, `Light ${i + 1}, ${lit ? 'on' : 'off'}`)}
            onClick={() => press(i)}
          >
            <span aria-hidden="true">{locked(i) ? '🔒' : lit ? '●' : '○'}</span>
          </button>
        ))}
      </div>
    </ExtraFrame>
  );
}

export default GameLightsOut;
