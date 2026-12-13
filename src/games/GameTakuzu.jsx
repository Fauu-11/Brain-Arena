import React from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeTakuzu, takuzuValid } from '../utils/newGames2.js';

export function GameTakuzu(props) {
  const g = useExtra('takuzu'), { config, data, setData, challenge, copy, random } = g;
  const start = () => {
    const puzzle = makeTakuzu(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens], selected: null });
  };
  const enter = value => {
    const index = data.selected;
    if (data.phase !== 'playing' || index === null || data.puzzle.givens[index] !== null) return;
    if (permanent(challenge) && data.values[index] !== null) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? value : old)), message: '' });
  };
  const check = () =>
    setData(
      takuzuValid(data.puzzle, data.values)
        ? finish(data, 'completed', copy('Semua baris dan kolom seimbang dan unik.', 'Every row and column is balanced and unique.'))
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa keseimbangan 0 dan 1, tiga angka berurutan, dan baris atau kolom kembar.',
              'Not solved. Check 0/1 balance, three in a row, and duplicate rows or columns.',
            ),
          },
    );
  const givensVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;

  return (
    <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${data.values.filter(v => v !== null).length}/${size * size}` }] : []}>
      <p className="extra-instruction">
        {copy(
          'Isi 0 dan 1 sama banyak di tiap baris dan kolom, tanpa tiga angka sama berurutan dan tanpa baris kembar.',
          'Fill equal 0s and 1s in every row and column, with no three equal in a row and no duplicate rows.',
        )}
      </p>
      <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>
        {data.values?.map((value, i) => (
          <button
            type="button"
            key={i}
            data-takuzu-cell={i}
            className={`${data.puzzle.givens[i] !== null ? 'given' : ''} ${data.selected === i ? 'selected' : ''}`}
            aria-label={copy(`Petak ${i + 1}: ${value === null ? 'kosong' : value}`, `Cell ${i + 1}: ${value === null ? 'empty' : value}`)}
            aria-pressed={data.selected === i}
            onClick={() => setData({ ...data, selected: i })}
          >
            {data.puzzle.givens[i] !== null ? (givensVisible ? value : '?') : value === null ? '' : value}
          </button>
        ))}
      </div>
      <div className="extra-keypad" style={{ '--keys': 3 }}>
        {[0, 1].map(v => (
          <button type="button" key={v} disabled={data.selected === null} aria-pressed={data.values?.[data.selected] === v} onClick={() => enter(v)}>
            {v}
          </button>
        ))}
        <button type="button" disabled={data.selected === null} onClick={() => enter(null)} aria-label={copy('Hapus angka', 'Erase number')}>
          ⌫
        </button>
      </div>
      <button className="ba-button primary" onClick={check}>
        {copy('Periksa papan', 'Check board')}
      </button>
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameTakuzu;
