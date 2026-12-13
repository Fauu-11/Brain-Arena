import React from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeNurikabe, nurikabeValid } from '../utils/newGames2.js';

export function GameNurikabe(props) {
  const g = useExtra('nurikabe'), { config, data, setData, challenge, copy, random } = g;
  const start = () => {
    const puzzle = makeNurikabe(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, marks: Array(puzzle.size * puzzle.size).fill(0), mode: 'sea' });
  };
  const mark = index => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && data.marks[index]) return;
    const value = data.mode === 'sea' ? 2 : 1;
    setData({ ...data, marks: data.marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)), message: '' });
  };
  const check = () =>
    setData(
      nurikabeValid(data.puzzle, data.marks)
        ? finish(data, 'completed', copy('Semua pulau sesuai petunjuk dan laut terhubung sempurna.', 'Every island matches its clue and the sea is fully connected.'))
        : { ...data, message: copy('Belum cocok. Periksa ukuran pulau, laut yang terputus, dan blok laut 2x2.', 'Not solved. Check island sizes, disconnected sea and 2x2 sea blocks.') },
    );
  const cluesVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;
  const clueAt = i => {
    const island = data.puzzle?.islands.find(x => x.cells[0] === i);
    return island ? island.clue : null;
  };

  return (
    <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Ditandai', 'Marked'), value: `${data.marks.filter(Boolean).length}/${size * size}` }] : []}>
      <p className="extra-instruction">
        {copy(
          'Tandai laut atau darat. Tiap pulau berisi satu angka petunjuk dengan ukuran yang sama, laut terhubung tanpa blok 2x2.',
          'Mark sea or land. Each island holds one clue number equal to its size; the sea stays connected with no 2x2 block.',
        )}
      </p>
      <div className="loop-tools" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>
        {['sea', 'land'].map(mode => (
          <button type="button" key={mode} className="ba-button outline" aria-pressed={data.mode === mode} onClick={() => setData({ ...data, mode })}>
            {mode === 'sea' ? copy('Laut', 'Sea') : copy('Darat', 'Land')}
          </button>
        ))}
        <button type="button" className="ba-button primary" onClick={check}>
          {copy('Periksa', 'Check')}
        </button>
      </div>
      <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>
        {data.marks?.map((markValue, i) => (
          <button
            type="button"
            key={i}
            data-nurikabe-cell={i}
            className={`${markValue === 2 ? 'sea' : markValue === 1 ? 'land' : ''} ${clueAt(i) ? 'clue' : ''}`}
            aria-label={copy(
              `Petak ${i + 1}: ${clueAt(i) ? `petunjuk ${clueAt(i)}, ` : ''}${markValue === 2 ? 'laut' : markValue === 1 ? 'darat' : 'kosong'}`,
              `Cell ${i + 1}: ${clueAt(i) ? `clue ${clueAt(i)}, ` : ''}${markValue === 2 ? 'sea' : markValue === 1 ? 'land' : 'empty'}`,
            )}
            onClick={() => mark(i)}
          >
            {clueAt(i) ? (cluesVisible ? clueAt(i) : '?') : markValue === 2 ? '≈' : ''}
          </button>
        ))}
      </div>
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameNurikabe;
