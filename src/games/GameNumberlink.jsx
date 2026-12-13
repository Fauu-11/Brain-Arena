import React, { useState } from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeNumberlink, numberlinkValid } from '../utils/newGames2.js';

const FLOW_COLORS = ['#d95f4b', '#3d7ec2', '#3d9b5f', '#d9a441', '#8d69c7'];

export function GameNumberlink(props) {
  const g = useExtra('numberlink'), { config, data, setData, challenge, copy, random } = g;
  const [color, setColor] = useState(1);
  const start = () => {
    const puzzle = makeNumberlink(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens] });
  };
  const paint = index => {
    if (data.phase !== 'playing' || data.puzzle.givens[index]) return;
    if (permanent(challenge) && data.values[index]) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? (old === color ? 0 : color) : old)), message: '' });
  };
  const check = () =>
    setData(
      numberlinkValid(data.puzzle, data.values)
        ? finish(data, 'completed', copy('Semua aliran terhubung dan seluruh papan terwarnai.', 'Every flow is connected and the whole board is coloured.'))
        : { ...data, message: copy('Belum cocok. Periksa aliran yang terputus, ujung yang salah, dan petak yang masih kosong.', 'Not solved. Check disconnected flows, wrong endpoints and empty cells.') },
    );
  const endpointsVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;

  return (
    <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terwarnai', 'Coloured'), value: `${data.values.filter(Boolean).length}/${size * size}` }] : []}>
      <p className="extra-instruction">
        {copy(
          'Pilih warna aliran lalu ketuk petak. Tiap aliran harus terhubung dari ujung ke ujung dan seluruh papan terwarnai.',
          'Pick a flow colour, then tap cells. Each flow must connect its two endpoints and the whole board must be coloured.',
        )}
      </p>
      <div className="loop-tools" role="group" aria-label={copy('Warna aliran', 'Flow colour')}>
        {Array.from({ length: data.puzzle?.flows || config.flows }, (_, i) => (
          <button
            type="button"
            key={i + 1}
            className="ba-button outline flow-pick"
            aria-pressed={color === i + 1}
            style={{ background: color === i + 1 ? FLOW_COLORS[i] : undefined }}
            onClick={() => setColor(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button type="button" className="ba-button primary" onClick={check}>
          {copy('Periksa', 'Check')}
        </button>
      </div>
      <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>
        {data.values?.map((value, i) => (
          <button
            type="button"
            key={i}
            data-numberlink-cell={i}
            style={value ? { background: FLOW_COLORS[value - 1], color: '#fff' } : undefined}
            aria-label={copy(`Petak ${i + 1}: ${value ? `aliran ${value}` : 'kosong'}`, `Cell ${i + 1}: ${value ? `flow ${value}` : 'empty'}`)}
            onClick={() => paint(i)}
          >
            {data.puzzle.givens[i] ? (endpointsVisible ? value : '?') : ''}
          </button>
        ))}
      </div>
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameNumberlink;
