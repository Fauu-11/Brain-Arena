import React from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow } from '../utils/universityGameplay.js';
import { makeSlitherlink, rotateSlitherlink, slitherValid } from '../utils/slitherlink.js';

export function GameSlitherlink(props) {
  const g = useExtra('slitherlink'), { config, data, setData, challenge, copy, random } = g;
  const start = () => {
    const puzzle = makeSlitherlink(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, marks: puzzle.fixed.map(v => (v === 1 ? 1 : v === 0 ? 2 : 0)), ink: 'line', moves: 0 });
  };
  const sizing = useBoardSizing(config.size, { min: 44, max: 64, gutter: 32 });
  const cell = sizing.cell;
  const margin = 16;
  const width = config.size * cell + margin * 2;
  const visible = challenge.id !== 'fading-loop-clues' || revealWindow(challenge.seconds, 12, 20, 4);
  useUniversityEvent(challenge, 'rotating-loop', 20, data.phase === 'playing', () =>
    setData(old => ({ ...old, ...rotateSlitherlink(old.puzzle, old.marks) })),
  );
  const mark = (index, ink = data.ink) => {
    if (data.phase !== 'playing' || data.puzzle.fixed[index] >= 0 || (challenge.id === 'permanent-loop' && data.marks[index] === 1)) return;
    const value = ink === 'line' ? 1 : 2;
    setData({ ...data, marks: data.marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)), moves: data.moves + 1, message: '' });
  };
  const check = () =>
    setData(
      slitherValid(data.puzzle, data.marks)
        ? finish(data, 'completed', copy('Satu lingkaran utuh sesuai seluruh petunjuk.', 'One complete loop matches every clue.'))
        : { ...data, message: copy('Belum cocok. Periksa petunjuk, cabang, dan lingkaran yang terpisah.', 'Not solved. Check clues, branches and disconnected loops.') },
    );
  const position = vertex => [margin + (vertex % (config.size + 1)) * cell, margin + Math.floor(vertex / (config.size + 1)) * cell];

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.marks ? [{ label: copy('Garis', 'Lines'), value: data.marks.filter(v => v === 1).length }, { label: copy('Langkah', 'Moves'), value: data.moves }] : []}
    >
      <p className="extra-instruction">
        {copy(
          'Buat satu lingkaran tanpa cabang. Angka menunjukkan banyak sisi bergaris pada petak. Garis tebal/tanda X abu-abu adalah petunjuk awal yang terkunci.',
          'Make one loop without branches. Numbers count the drawn sides of each cell. Thick lines/gray X marks are locked starting clues.',
        )}
      </p>
      <div className="loop-tools" role="group" aria-label={copy('Mode garis', 'Edge mode')}>
        {['line', 'cross'].map(ink => (
          <button type="button" key={ink} className="ba-button outline" aria-pressed={data.ink === ink} onClick={() => setData({ ...data, ink })}>
            {ink === 'line' ? copy('Garis', 'Line') : '×'}
          </button>
        ))}
        <button type="button" className="ba-button primary" onClick={check}>
          {copy('Periksa', 'Check')}
        </button>
      </div>
      <div ref={sizing.ref} className="extra-board-scroll slither-scroll" role="region" tabIndex={0} aria-label={copy('Papan Slitherlink, geser jika diperlukan', 'Slitherlink board, scroll as needed')}>
        <svg width={width} height={width} viewBox={`0 0 ${width} ${width}`} className="slither-board" aria-label="Slitherlink">
          {data.puzzle?.clues.map((clue, i) => (
            <text
              key={`c${i}`}
              x={margin + ((i % config.size) + 0.5) * cell}
              y={margin + (Math.floor(i / config.size) + 0.5) * cell}
              dominantBaseline="central"
              textAnchor="middle"
              className="slither-clue"
            >
              {clue === null ? '' : visible ? clue : '?'}
            </text>
          ))}
          {data.puzzle?.topology.vertices.map((_, i) => {
            const [cx, cy] = position(i);
            return <circle key={`v${i}`} cx={cx} cy={cy} r="2.8" className="slither-dot" />;
          })}
          {data.puzzle?.topology.edges.map(([a, b], i) => {
            const [x1, y1] = position(a), [x2, y2] = position(b), fixed = data.puzzle.fixed[i] >= 0;
            return (
              <g
                key={i}
                data-loop-edge={i}
                role="button"
                tabIndex={fixed ? -1 : 0}
                aria-disabled={fixed}
                aria-label={copy(
                  `Sisi ${i + 1}: ${data.marks[i] === 1 ? 'garis' : data.marks[i] === 2 ? 'X' : 'kosong'}${fixed ? ', terkunci' : ''}`,
                  `Edge ${i + 1}: ${data.marks[i] === 1 ? 'line' : data.marks[i] === 2 ? 'X' : 'empty'}${fixed ? ', locked' : ''}`,
                )}
                onClick={() => mark(i)}
                onContextMenu={e => {
                  e.preventDefault();
                  mark(i, 'cross');
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    mark(i);
                  }
                }}
              >
                <line x1={x1} y1={y1} x2={x2} y2={y2} className="slither-hit" />
                {data.marks[i] === 1 && <line x1={x1} y1={y1} x2={x2} y2={y2} className={`slither-line ${fixed ? 'fixed' : ''}`} />}
                {data.marks[i] === 2 && (
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dominantBaseline="central" textAnchor="middle" className={fixed ? 'slither-cross fixed' : 'slither-cross'}>
                    ×
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameSlitherlink;
