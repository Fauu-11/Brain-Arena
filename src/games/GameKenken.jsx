import React from 'react';
import { ExtraFrame, NumberKeypad, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { kenkenValid, makeKenken } from '../utils/newGames2.js';

export function GameKenken(props) {
  const g = useExtra('kenken'), { config, data, setData, challenge, copy, random } = g;
  const start = () => {
    const puzzle = makeKenken(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, values: Array(puzzle.size * puzzle.size).fill(0), selected: null });
  };
  const enter = value => {
    const index = data.selected;
    if (data.phase !== 'playing' || index === null) return;
    if (permanent(challenge) && data.values[index]) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? value : old)), message: '' });
  };
  const check = () =>
    setData(
      kenkenValid(data.puzzle, data.values)
        ? finish(data, 'completed', copy('Semua baris, kolom, dan cage cocok.', 'Every row, column and cage matches.'))
        : { ...data, message: copy('Belum cocok. Isi semua petak dan periksa baris, kolom, serta target cage.', 'Not solved. Fill all cells and check rows, columns and cage targets.') },
    );
  const targetsVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;

  return (
    <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${data.values.filter(Boolean).length}/${size * size}` }] : []}>
      <p className="extra-instruction">
        {copy('Isi 1 sampai ukuran papan. Tiap baris dan kolom lengkap, tiap cage mencapai targetnya.', 'Fill 1 to the board size. Every row and column complete, every cage on target.')}
      </p>
      <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>
        {data.puzzle?.cages
          .flatMap(cage => cage.cells.map(cell => ({ cell, cage })))
          .sort((a, b) => a.cell - b.cell)
          .map(({ cell, cage }) => (
            <button
              type="button"
              key={cell}
              data-kenken-cell={cell}
              className={data.selected === cell ? 'selected' : ''}
              aria-label={copy(`Petak ${cell + 1}: ${data.values[cell] || 'kosong'}`, `Cell ${cell + 1}: ${data.values[cell] || 'empty'}`)}
              aria-pressed={data.selected === cell}
              onClick={() => setData({ ...data, selected: cell })}
            >
              <small>
                {cage.cells[0] === cell
                  ? targetsVisible
                    ? cage.cells.length === 1
                      ? cage.target
                      : `${cage.target}${cage.op === '+' ? '+' : cage.op === 'x' ? '×' : cage.op === '-' ? '−' : cage.op === '/' ? '÷' : ''}`
                    : '?'
                  : ''}
              </small>
              <b>{data.values[cell] || ''}</b>
            </button>
          ))}
      </div>
      <NumberKeypad value={data.values?.[data.selected]} onChange={enter} disabled={data.selected === null} copy={copy} />
      <button className="ba-button primary" onClick={check}>
        {copy('Periksa papan', 'Check board')}
      </button>
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameKenken;
