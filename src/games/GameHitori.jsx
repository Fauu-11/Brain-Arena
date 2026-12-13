import React, { useMemo, useState } from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { hitoriValid, makeHitori } from '../utils/newGames2.js';

const HITORI_STYLES = `
.hitori-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin: 12px auto;
}

/* Bar Status 3 Aturan */
.hitori-rules-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.hitori-rule-chip {
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #475569;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.hitori-rule-chip.is-ok {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.hitori-rule-chip.is-pending {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.hitori-rule-chip.is-error {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

/* Bingkai Papan */
.hitori-board-frame {
  padding: 12px;
  border-radius: 16px;
  background: #e2e8f0;
  border: 2px solid #cbd5e1;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
  max-width: 100%;
  box-sizing: border-box;
}

.hitori-board-frame .hitori-board {
  display: grid;
  grid-template-columns: repeat(var(--size), minmax(38px, 52px));
  grid-auto-rows: minmax(38px, 52px);
  gap: 6px;
  margin: 0;
}

/* Petak Hitori */
.hitori-board-frame .hitori-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid #cbd5e1;
  box-shadow: none;
  color: #0f172a;
  font-family: inherit;
  font-size: 1.25rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.hitori-board-frame .hitori-cell:hover {
  transform: translateY(-1px);
  border-color: #64748b;
}

/* Sorotan Baris & Kolom saat Hover */
.hitori-board-frame .hitori-cell.is-crosshair:not(.black) {
  background: #f8fafc;
}

/* Penanda Duplikat Halus (titik oranye kecil di pojok) */
.hitori-board-frame .hitori-cell.is-dup::after {
  content: '';
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
}

/* Petak Ditandai Aman (Lingkaran Hijau) */
.hitori-board-frame .hitori-cell.is-safe {
  background: #f0fdf4;
  border-color: #34d399;
}

.hitori-board-frame .hitori-cell.is-safe .hitori-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #10b981;
  color: #065f46;
}

/* Petak Dihitamkan */
.hitori-board-frame .hitori-cell.black {
  background: repeating-linear-gradient(
    -45deg,
    #1e293b,
    #1e293b 6px,
    #0f172a 6px,
    #0f172a 12px
  );
  border-color: #0f172a;
  color: rgba(255, 255, 255, 0.25);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.45);
}

/* Peringatan: Petak Hitam Bersebelahan */
.hitori-board-frame .hitori-cell.black.is-adj-error {
  border-color: #ef4444;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.45), inset 0 2px 6px rgba(0, 0, 0, 0.45);
}

/* Peringatan: Wilayah Putih Terputus */
.hitori-board-frame .hitori-cell.is-split {
  background: #fef2f2;
  border-color: #f87171;
  border-style: dashed;
}

/* Kontrol Mode */
.hitori-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.hitori-controls .ba-button[aria-pressed='true'] {
  background: #1e293b;
  color: #ffffff;
  border-color: #1e293b;
}

/* Pesan Peringatan */
.hitori-alert {
  margin: 6px auto 0;
  max-width: 560px;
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
  .hitori-board-frame {
    padding: 8px;
  }

  .hitori-board-frame .hitori-board {
    grid-template-columns: repeat(var(--size), minmax(32px, 44px));
    grid-auto-rows: minmax(32px, 44px);
    gap: 4px;
  }

  .hitori-board-frame .hitori-cell {
    font-size: 1.05rem;
    border-radius: 8px;
  }

  .hitori-board-frame .hitori-cell.is-safe .hitori-num {
    width: 26px;
    height: 26px;
  }
}
`;

export function GameHitori(props) {
  const g = useExtra('hitori');
  const { config, data, setData, challenge, copy, random } = g;
  const [safeMarks, setSafeMarks] = useState([]);
  const [mode, setMode] = useState('black'); // 'black' | 'safe'
  const [hovered, setHovered] = useState(null);

  const start = () => {
    const puzzle = makeHitori(config, random);
    setSafeMarks([]);
    setMode('black');
    setHovered(null);
    setData({ ...initial(), phase: 'playing', puzzle, blacks: [] });
  };

  const blacks = data.blacks || [];
  const size = data.puzzle?.size || config.size;
  const numbersVisible = fading(challenge, 8);

  const toggleBlack = (index) => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && blacks.includes(index)) return;
    const willBeBlack = !blacks.includes(index);
    if (willBeBlack && safeMarks.includes(index)) {
      setSafeMarks((prev) => prev.filter((i) => i !== index));
    }
    setData({
      ...data,
      blacks: willBeBlack ? [...blacks, index] : blacks.filter((i) => i !== index),
      message: '',
    });
  };

  const toggleSafe = (index) => {
    if (data.phase !== 'playing') return;
    if (blacks.includes(index)) {
      if (permanent(challenge)) return;
      setData({ ...data, blacks: blacks.filter((i) => i !== index), message: '' });
    }
    setSafeMarks((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  const handleCellClick = (index) => {
    if (mode === 'safe') {
      toggleSafe(index);
    } else {
      toggleBlack(index);
    }
  };

  const handleRightClick = (e, index) => {
    e.preventDefault();
    toggleSafe(index);
  };

  const check = () =>
    setData(
      hitoriValid(data.puzzle, blacks)
        ? finish(
            data,
            'completed',
            copy(
              'Semua duplikat terhapus dan wilayah putih tetap terhubung.',
              'All duplicates removed and the white region stays connected.'
            )
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa angka yang sama, petak hitam yang bersebelahan, dan keterhubungan wilayah putih.',
              'Not solved. Check duplicate numbers, adjacent black cells and white connectivity.'
            ),
          }
    );

  // Analisis langsung 3 aturan Hitori untuk umpan balik visual
  const analysis = useMemo(() => {
    const empty = {
      duplicateCells: new Set(),
      adjacentBlackCells: new Set(),
      disconnectedWhiteCells: new Set(),
      hasDuplicates: false,
      hasAdjacentBlacks: false,
      isConnected: true,
    };
    if (!data.puzzle?.numbers) return empty;

    const nums = data.puzzle.numbers;
    const blackSet = new Set(blacks);
    const duplicateCells = new Set();
    const adjacentBlackCells = new Set();

    // 1. Cek duplikat pada baris & kolom (hanya petak putih)
    for (let r = 0; r < size; r++) {
      const seen = new Map();
      for (let c = 0; c < size; c++) {
        const idx = r * size + c;
        if (blackSet.has(idx)) continue;
        const val = nums[idx];
        if (seen.has(val)) {
          duplicateCells.add(seen.get(val));
          duplicateCells.add(idx);
        } else {
          seen.set(val, idx);
        }
      }
    }
    for (let c = 0; c < size; c++) {
      const seen = new Map();
      for (let r = 0; r < size; r++) {
        const idx = r * size + c;
        if (blackSet.has(idx)) continue;
        const val = nums[idx];
        if (seen.has(val)) {
          duplicateCells.add(seen.get(val));
          duplicateCells.add(idx);
        } else {
          seen.set(val, idx);
        }
      }
    }

    // 2. Cek petak hitam yang bersebelahan secara ortogonal
    for (const idx of blackSet) {
      const r = Math.floor(idx / size);
      const c = idx % size;
      if (c + 1 < size && blackSet.has(idx + 1)) {
        adjacentBlackCells.add(idx);
        adjacentBlackCells.add(idx + 1);
      }
      if (r + 1 < size && blackSet.has(idx + size)) {
        adjacentBlackCells.add(idx);
        adjacentBlackCells.add(idx + size);
      }
    }

    // 3. Cek keterhubungan wilayah putih (BFS dari wilayah putih terbesar)
    const whiteIndices = [];
    for (let i = 0; i < nums.length; i++) {
      if (!blackSet.has(i)) whiteIndices.push(i);
    }

    const visited = new Set();
    const components = [];
    for (const startIdx of whiteIndices) {
      if (visited.has(startIdx)) continue;
      const comp = [];
      const queue = [startIdx];
      visited.add(startIdx);
      while (queue.length) {
        const cur = queue.shift();
        comp.push(cur);
        const r = Math.floor(cur / size);
        const c = cur % size;
        const neighbors = [
          r > 0 ? cur - size : -1,
          r + 1 < size ? cur + size : -1,
          c > 0 ? cur - 1 : -1,
          c + 1 < size ? cur + 1 : -1,
        ];
        for (const nb of neighbors) {
          if (nb !== -1 && !blackSet.has(nb) && !visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
          }
        }
      }
      components.push(comp);
    }

    const disconnectedWhiteCells = new Set();
    if (components.length > 1) {
      components.sort((a, b) => b.length - a.length);
      for (let i = 1; i < components.length; i++) {
        for (const idx of components[i]) disconnectedWhiteCells.add(idx);
      }
    }

    return {
      duplicateCells,
      adjacentBlackCells,
      disconnectedWhiteCells,
      hasDuplicates: duplicateCells.size > 0,
      hasAdjacentBlacks: adjacentBlackCells.size > 0,
      isConnected: components.length <= 1,
    };
  }, [data.puzzle, blacks, size]);

  const hoveredRow = hovered !== null ? Math.floor(hovered / size) : -1;
  const hoveredCol = hovered !== null ? hovered % size : -1;

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Hitam', 'Black'), value: blacks.length }] : []}
    >
      <style>{HITORI_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Ketuk petak untuk menghitamkan angka duplikat. Petak hitam tidak boleh bersebelahan dan wilayah putih harus tetap terhubung.',
          'Tap a cell to blacken a duplicate number. Black cells cannot touch and the white region must stay connected.'
        )}
      </p>

      {data.puzzle && (
        <div className="hitori-stage">
          {/* Status 3 Aturan Utama */}
          <div className="hitori-rules-bar" aria-label={copy('Status aturan Hitori', 'Hitori rules status')}>
            <span
              className={`hitori-rule-chip ${
                !numbersVisible ? '' : analysis.hasDuplicates ? 'is-pending' : 'is-ok'
              }`}
            >
              {!numbersVisible
                ? copy('Duplikat: ?', 'Duplicates: ?')
                : analysis.hasDuplicates
                  ? copy(`Duplikat: ${analysis.duplicateCells.size} petak`, `Duplicates: ${analysis.duplicateCells.size}`)
                  : copy('✓ Tanpa duplikat', '✓ No duplicates')}
            </span>

            <span className={`hitori-rule-chip ${analysis.hasAdjacentBlacks ? 'is-error' : 'is-ok'}`}>
              {analysis.hasAdjacentBlacks
                ? copy('✕ Hitam bersentuhan', '✕ Touching blacks')
                : copy('✓ Hitam terpisah', '✓ Blacks separated')}
            </span>

            <span className={`hitori-rule-chip ${analysis.isConnected ? 'is-ok' : 'is-error'}`}>
              {analysis.isConnected
                ? copy('✓ Putih terhubung', '✓ White connected')
                : copy('✕ Putih terputus', '✕ White split')}
            </span>
          </div>

          {/* Papan Hitori */}
          <div
            className="hitori-board-frame"
            style={rotStyle(challenge)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="grid-board hitori-board" style={{ '--size': size }}>
              {data.puzzle.numbers.map((number, i) => {
                const isBlack = blacks.includes(i);
                const isSafe = !isBlack && safeMarks.includes(i);
                const isAdjError = isBlack && analysis.adjacentBlackCells.has(i);
                const isDup = !isBlack && numbersVisible && analysis.duplicateCells.has(i);
                const isSplit = !isBlack && analysis.disconnectedWhiteCells.has(i);
                const r = Math.floor(i / size);
                const c = i % size;
                const isCrosshair = hovered !== null && (r === hoveredRow || c === hoveredCol);

                const classNames = [
                  'hitori-cell',
                  isBlack ? 'black' : '',
                  isSafe ? 'is-safe' : '',
                  isAdjError ? 'is-adj-error' : '',
                  isDup ? 'is-dup' : '',
                  isSplit ? 'is-split' : '',
                  isCrosshair ? 'is-crosshair' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={i}
                    data-hitori-cell={i}
                    className={classNames}
                    aria-pressed={isBlack}
                    aria-label={copy(
                      `Petak ${i + 1}: ${isBlack ? 'hitam' : isSafe ? `${number} (aman)` : number}`,
                      `Cell ${i + 1}: ${isBlack ? 'black' : isSafe ? `${number} (safe)` : number}`
                    )}
                    onClick={() => handleCellClick(i)}
                    onContextMenu={(e) => handleRightClick(e, i)}
                    onMouseEnter={() => setHovered(i)}
                  >
                    <span className="hitori-num">
                      {numbersVisible ? number : isBlack ? '' : '?'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kontrol Mode & Tombol Periksa */}
          <div className="loop-tools hitori-controls" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>
            <button
              type="button"
              className="ba-button outline"
              aria-pressed={mode === 'black'}
              onClick={() => setMode('black')}
            >
              {copy('■ Hitamkan', '■ Shade')}
            </button>
            <button
              type="button"
              className="ba-button outline"
              aria-pressed={mode === 'safe'}
              onClick={() => setMode('safe')}
              title={copy('Atau klik kanan pada petak', 'Or right-click any cell')}
            >
              {copy('○ Tandai Aman', '○ Mark Safe')}
            </button>
            <button type="button" className="ba-button primary" onClick={check}>
              {copy('Periksa papan', 'Check board')}
            </button>
          </div>
        </div>
      )}

      {data.message && (
        <p className="hitori-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameHitori;
