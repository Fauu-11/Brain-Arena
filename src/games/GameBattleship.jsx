import React from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { battleshipValid, makeBattleship } from '../utils/newGames2.js';

const BATTLESHIP_STYLES = `
/* Bingkai laut utama */
.battleship-sea-frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 18px;
  margin: 12px auto;
  max-width: max-content;
  border-radius: 16px;
  background: linear-gradient(160deg, #4b86b4 0%, #2a5d84 100%);
  border: 3px solid #c59b5f;
  box-shadow: 0 8px 20px rgba(24, 54, 78, 0.22);
}

/* Tata letak grid angka tepi + papan */
.battleship-sea-frame .battleship-wrap {
  display: grid;
  grid-template-columns: 36px 1fr;
  grid-template-rows: 36px 1fr;
  gap: 8px;
  align-items: center;
  justify-items: center;
  margin: 0;
}

.battleship-sea-frame .battleship-counts.col {
  display: grid;
  grid-template-columns: repeat(var(--size), minmax(38px, 52px));
  gap: 6px;
  padding: 0 6px;
  justify-items: center;
  align-items: center;
}

.battleship-sea-frame .battleship-counts.row {
  display: grid;
  grid-template-rows: repeat(var(--size), minmax(38px, 52px));
  gap: 6px;
  padding: 6px 0;
  justify-items: center;
  align-items: center;
}

/* Badge angka tepi baris & kolom */
.battleship-counts .count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1f3b52;
  color: #f8fafc;
  font-weight: 700;
  font-size: 0.9rem;
  border: 2px solid #d4af7a;
  position: relative;
  transition: transform 0.15s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.battleship-counts .count-badge.is-matched {
  background: #1d6f42;
  border-color: #6ee7b7;
}

.battleship-counts .count-badge.is-matched::after {
  content: '✓';
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #10b981;
  color: #ffffff;
  font-size: 9px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.battleship-counts .count-badge.is-exceeded {
  background: #991b1b;
  border-color: #fca5a5;
}

.battleship-counts .count-badge.is-exceeded::after {
  content: '✕';
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ef4444;
  color: #ffffff;
  font-size: 8px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Petak papan */
.battleship-sea-frame .battleship-board {
  display: grid;
  grid-template-columns: repeat(var(--size), minmax(38px, 52px));
  grid-auto-rows: minmax(38px, 52px);
  gap: 6px;
  padding: 6px;
  background: rgba(18, 49, 73, 0.35);
  border-radius: 12px;
  margin: 0;
}

.battleship-sea-frame .battleship-board button {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  background: rgba(186, 230, 253, 0.22);
  box-shadow: none;
  transition: transform 0.12s ease, background-color 0.15s ease, box-shadow 0.15s ease;
  cursor: pointer;
  overflow: hidden;
}

.battleship-sea-frame .battleship-board button:hover {
  background: rgba(186, 230, 253, 0.38);
  transform: translateY(-1px);
}

/* Petak Air */
.battleship-sea-frame .battleship-board button.water {
  background: rgba(125, 211, 252, 0.32);
  color: #e0f2fe;
}

.battleship-sea-frame .battleship-board button.water .battleship-wave {
  width: 68%;
  height: 68%;
  opacity: 0.9;
}

/* Badan Kapal */
.battleship-sea-frame .battleship-board button.has-ship {
  background: rgba(125, 211, 252, 0.25);
  padding: 4px;
  border-radius: 8px;
}

.battleship-hull {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #64748b 0%, #334155 100%);
  border: 2px solid #cbd5e1;
  box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.3);
  box-sizing: border-box;
}

.battleship-hull .hull-deck {
  width: 44%;
  height: 44%;
  border-radius: 4px;
  background: #d97706;
  border: 1.5px solid #fef3c7;
}

/* Bentuk ujung & tengah kapal horizontal */
.battleship-hull.ship-h.ship-start {
  border-radius: 999px 4px 4px 999px;
}
.battleship-hull.ship-h.ship-end {
  border-radius: 4px 999px 999px 4px;
}
.battleship-hull.ship-h:not(.ship-start):not(.ship-end) {
  border-radius: 4px;
}

/* Bentuk ujung & tengah kapal vertikal */
.battleship-hull.ship-v.ship-start {
  border-radius: 999px 999px 4px 4px;
}
.battleship-hull.ship-v.ship-end {
  border-radius: 4px 4px 999px 999px;
}
.battleship-hull.ship-v:not(.ship-start):not(.ship-end) {
  border-radius: 4px;
}

/* Kapal 1 petak */
.battleship-hull.ship-single {
  border-radius: 50%;
}

/* Indikator Armada di Bawah Papan */
.battleship-fleet-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(15, 39, 58, 0.55);
  color: #f1f5f9;
  font-size: 0.85rem;
}

.fleet-title {
  font-weight: 700;
}

.fleet-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fleet-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-weight: 600;
}

.fleet-chip.is-complete {
  background: rgba(16, 185, 129, 0.25);
  border-color: #34d399;
}

.fleet-chip.is-over {
  background: rgba(239, 68, 68, 0.25);
  border-color: #f87171;
}

.fleet-blocks {
  display: inline-flex;
  gap: 2px;
}

.fleet-blocks i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: #cbd5e1;
}

/* Tombol Mode Aktif */
.battleship-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}

.battleship-controls .ba-button[aria-pressed='true'] {
  background: #1e40af;
  color: #ffffff;
  border-color: #1e40af;
  box-shadow: 0 2px 8px rgba(30, 64, 175, 0.3);
}

@media (max-width: 480px) {
  .battleship-sea-frame {
    padding: 12px;
  }

  .battleship-sea-frame .battleship-wrap {
    grid-template-columns: 28px 1fr;
    grid-template-rows: 28px 1fr;
    gap: 5px;
  }

  .battleship-sea-frame .battleship-counts.col {
    grid-template-columns: repeat(var(--size), minmax(30px, 42px));
    gap: 4px;
    padding: 0 4px;
  }

  .battleship-sea-frame .battleship-counts.row {
    grid-template-rows: repeat(var(--size), minmax(30px, 42px));
    gap: 4px;
    padding: 4px 0;
  }

  .battleship-counts .count-badge {
    width: 24px;
    height: 24px;
    font-size: 0.78rem;
  }

  .battleship-sea-frame .battleship-board {
    grid-template-columns: repeat(var(--size), minmax(30px, 42px));
    grid-auto-rows: minmax(30px, 42px);
    gap: 4px;
    padding: 4px;
  }
}
`;

const BattleshipWave = () => (
  <svg viewBox="0 0 24 24" className="battleship-wave" aria-hidden="true">
    <path d="M3 9 Q6 6 9 9 T15 9 T21 9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M3 15 Q6 12 9 15 T15 15 T21 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const ShipHull = ({ shapeClass }) => (
  <span className={`battleship-hull ${shapeClass}`} aria-hidden="true">
    <span className="hull-deck" />
  </span>
);

export function GameBattleship(props) {
  const g = useExtra('battleship');
  const { config, data, setData, challenge, copy, random } = g;

  const start = () => {
    const puzzle = makeBattleship(config, random);
    setData({
      ...initial(),
      phase: 'playing',
      puzzle,
      marks: Array(puzzle.size * puzzle.size).fill(0),
      mode: 'ship',
    });
  };

  const setCell = (index, targetValue) => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && data.marks[index]) return;
    setData({
      ...data,
      marks: data.marks.map((old, i) => (i === index ? (old === targetValue ? 0 : targetValue) : old)),
      message: '',
    });
  };

  const mark = (index) => {
    const value = data.mode === 'ship' ? 1 : data.mode === 'water' ? 2 : 0;
    setCell(index, value);
  };

  const handleRightClick = (e, index) => {
    e.preventDefault();
    setCell(index, 2);
  };

  const check = () =>
    setData(
      battleshipValid(data.puzzle, data.marks)
        ? finish(
            data,
            'completed',
            copy('Semua kapal ditemukan pada posisi yang benar.', 'All ships found in their correct positions.')
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa jumlah kapal per baris dan kolom, bentuk kapal, dan kapal yang bersentuhan.',
              'Not solved. Check ship counts per row and column, ship shapes and touching ships.'
            ),
          }
    );

  const countsVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  const marks = data.marks || [];

  const shipShape = (i) => {
    if (marks[i] !== 1) return '';
    const r = Math.floor(i / size);
    const c = i % size;
    const isShip = (j) => marks[j] === 1;
    const up = r > 0 && isShip(i - size);
    const down = r < size - 1 && isShip(i + size);
    const left = c > 0 && isShip(i - 1);
    const right = c < size - 1 && isShip(i + 1);
    if (up || down) return `ship-v${up ? '' : ' ship-start'}${down ? '' : ' ship-end'}`;
    if (left || right) return `ship-h${left ? '' : ' ship-start'}${right ? '' : ' ship-end'}`;
    return 'ship-single';
  };

  // Hitung jumlah kapal terpasang per baris dan kolom untuk indikator visual
  const rowPlaced = Array.from({ length: size }, (_, r) =>
    marks.slice(r * size, (r + 1) * size).filter((v) => v === 1).length
  );
  const colPlaced = Array.from({ length: size }, (_, c) =>
    Array.from({ length: size }, (__, r) => marks[r * size + c]).filter((v) => v === 1).length
  );

  const getCountStatus = (placed, target) => {
    if (!countsVisible) return '';
    if (placed === target) return 'is-matched';
    if (placed > target) return 'is-exceeded';
    return '';
  };

  // Deteksi ukuran kapal lurus yang sudah terbentuk untuk panduan pemain
  const getDetectedFleet = () => {
    const visited = new Set();
    const lengths = [];
    for (let i = 0; i < size * size; i++) {
      if (marks[i] !== 1 || visited.has(i)) continue;
      const r = Math.floor(i / size);
      const c = i % size;
      const hasH = (c > 0 && marks[i - 1] === 1) || (c < size - 1 && marks[i + 1] === 1);
      const hasV = (r > 0 && marks[i - size] === 1) || (r < size - 1 && marks[i + size] === 1);
      if (hasH && hasV) {
        visited.add(i);
        continue;
      }
      let len = 1;
      visited.add(i);
      if (hasH) {
        let nc = c + 1;
        while (nc < size && marks[r * size + nc] === 1) {
          visited.add(r * size + nc);
          len++;
          nc++;
        }
      } else if (hasV) {
        let nr = r + 1;
        while (nr < size && marks[nr * size + c] === 1) {
          visited.add(nr * size + c);
          len++;
          nr++;
        }
      }
      lengths.push(len);
    }
    return lengths;
  };

  const detectedLengths = getDetectedFleet();
  const fleetSummary = Object.entries(
    (config.ships || []).reduce((acc, len) => ({ ...acc, [len]: (acc[len] || 0) + 1 }), {})
  )
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([len, total]) => {
      const lenNum = Number(len);
      const found = detectedLengths.filter((x) => x === lenNum).length;
      return { len: lenNum, total, found };
    });

  const modes = permanent(challenge) ? ['ship', 'water'] : ['ship', 'water', 'erase'];

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Kapal', 'Ships'), value: config.ships.join('+') }] : []}
    >
      <style>{BATTLESHIP_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Tandai kapal atau air sesuai jumlah di tepi. Kapal lurus dan tidak boleh bersentuhan, termasuk diagonal.',
          'Mark ship or water using the edge counts. Ships are straight and never touch, including diagonally.'
        )}
      </p>

      {data.puzzle && (
        <div className="battleship-sea-frame">
          <div className="battleship-wrap" style={{ ...rotStyle(challenge), '--size': size }}>
            <div className="battleship-corner" />
            <div className="battleship-counts col">
              {data.puzzle.colCounts.map((n, c) => (
                <span key={c} className={`count-badge ${getCountStatus(colPlaced[c], n)}`}>
                  {countsVisible ? n : '?'}
                </span>
              ))}
            </div>
            <div className="battleship-counts row">
              {data.puzzle.rowCounts.map((n, r) => (
                <span key={r} className={`count-badge ${getCountStatus(rowPlaced[r], n)}`}>
                  {countsVisible ? n : '?'}
                </span>
              ))}
            </div>
            <div className="grid-board battleship-board" style={{ '--size': size }}>
              {marks.map((markValue, i) => {
                const shape = markValue === 1 ? shipShape(i) : '';
                return (
                  <button
                    type="button"
                    key={i}
                    data-battleship-cell={i}
                    className={
                      markValue === 1
                        ? `has-ship ${shape}`
                        : markValue === 2
                          ? 'water'
                          : 'is-empty'
                    }
                    aria-label={copy(
                      `Petak ${i + 1}: ${markValue === 1 ? 'kapal' : markValue === 2 ? 'air' : 'kosong'}`,
                      `Cell ${i + 1}: ${markValue === 1 ? 'ship' : markValue === 2 ? 'water' : 'empty'}`
                    )}
                    onClick={() => mark(i)}
                    onContextMenu={(e) => handleRightClick(e, i)}
                  >
                    {markValue === 1 && <ShipHull shapeClass={shape} />}
                    {markValue === 2 && <BattleshipWave />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="battleship-fleet-bar" aria-label={copy('Daftar armada', 'Fleet list')}>
            <span className="fleet-title">{copy('Armada:', 'Fleet:')}</span>
            <div className="fleet-items">
              {fleetSummary.map(({ len, total, found }) => (
                <span
                  key={len}
                  className={`fleet-chip ${found === total ? 'is-complete' : found > total ? 'is-over' : ''}`}
                >
                  <span className="fleet-blocks" aria-hidden="true">
                    {Array.from({ length: len }).map((_, idx) => (
                      <i key={idx} />
                    ))}
                  </span>
                  <span>
                    {found}/{total}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="loop-tools battleship-controls" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>
        {modes.map((mode) => (
          <button
            type="button"
            key={mode}
            className={`ba-button outline mode-${mode}`}
            aria-pressed={data.mode === mode}
            onClick={() => setData({ ...data, mode })}
          >
            {mode === 'ship'
              ? copy('Kapal', 'Ship')
              : mode === 'water'
                ? copy('Air', 'Water')
                : copy('Hapus', 'Erase')}
          </button>
        ))}
        <button type="button" className="ba-button primary" onClick={check}>
          {copy('Periksa', 'Check')}
        </button>
      </div>

      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameBattleship;
