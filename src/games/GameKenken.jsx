import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ExtraFrame, NumberKeypad, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { kenkenValid, makeKenken } from '../utils/newGames2.js';

const KENKEN_STYLES = `
.kenken-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 620px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD & STATUS VARIASI UNIVERSITAS ────────────────────────────────────── */
.kenken-hud-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.kenken-variant-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.kenken-variant-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.kenken-variant-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.kenken-variant-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* Bar Info Cage Aktif */
.kenken-active-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 6px 14px;
  border-radius: 12px;
  background: var(--uw-surface-strong, #f8fafc);
  border: 1.5px solid var(--uw-border, #e2e8f0);
}

.kenken-active-hint {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.kenken-cage-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e40af;
  font-size: 0.84rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.kenken-cage-chip.is-matched {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.kenken-cage-chip.is-wrong {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

/* ─── BINGKAI & PAPAN KENKEN ──────────────────────────────────────────────── */
.kenken-board-frame {
  padding: 10px;
  border-radius: 18px;
  background: #1e293b;
  border: 2px solid #334155;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
  max-width: 100%;
  box-sizing: border-box;
  outline: none;
}

.kenken-board-frame:focus-visible {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.45), 0 10px 24px rgba(15, 23, 42, 0.18);
}

.kenken-board-frame .kenken-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 4), var(--kk-cell, 68px));
  grid-template-rows: repeat(var(--size, 4), var(--kk-cell, 68px));
  gap: 0;
  margin: 0;
  border: 2.5px solid #0f172a;
  border-radius: 10px;
  overflow: hidden;
  background: #ffffff;
  user-select: none;
}

/* ─── PETAK KENKEN ────────────────────────────────────────────────────────── */
.kenken-board-frame .kenken-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border-radius: 0;
  border-top: 1px solid rgba(15, 23, 42, 0.16);
  border-right: 1px solid rgba(15, 23, 42, 0.16);
  border-bottom: 1px solid rgba(15, 23, 42, 0.16);
  border-left: 1px solid rgba(15, 23, 42, 0.16);
  background: var(--cage-bg, #ffffff);
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  box-shadow: none;
  transition: filter 0.12s ease, box-shadow 0.12s ease, background-color 0.15s ease;
}

/* Batas Tebal Antar-Cage */
.kenken-board-frame .kenken-cell.wall-top { border-top: 2.5px solid #0f172a; }
.kenken-board-frame .kenken-cell.wall-right { border-right: 2.5px solid #0f172a; }
.kenken-board-frame .kenken-cell.wall-bottom { border-bottom: 2.5px solid #0f172a; }
.kenken-board-frame .kenken-cell.wall-left { border-left: 2.5px solid #0f172a; }

.kenken-board-frame .kenken-cell:hover:not(.selected) {
  filter: brightness(0.96);
}

/* Sorotan Cage Aktif & Petak Terpilih */
.kenken-board-frame .kenken-cell.in-active-cage {
  box-shadow: inset 0 0 0 999px rgba(59, 130, 246, 0.1);
}

.kenken-board-frame .kenken-cell.selected {
  box-shadow: inset 0 0 0 3px #2563eb, inset 0 0 0 999px rgba(59, 130, 246, 0.18);
  z-index: 2;
}

/* Status Cage Benar / Salah */
.kenken-board-frame .kenken-cell.cage-matched .kenken-target {
  background: #dcfce7;
  color: #15803d;
}

.kenken-board-frame .kenken-cell.cage-wrong .kenken-target {
  background: #fee2e2;
  color: #b91c1c;
}

/* Duplikat Baris / Kolom */
.kenken-board-frame .kenken-cell.is-duplicate {
  box-shadow: inset 0 0 0 2.5px #ef4444, inset 0 0 0 999px rgba(239, 68, 68, 0.15);
  color: #b91c1c;
}

.kenken-board-frame .kenken-cell.is-duplicate.selected {
  box-shadow: inset 0 0 0 3px #dc2626, inset 0 0 0 999px rgba(239, 68, 68, 0.2);
}

.kenken-board-frame .kenken-cell.is-permanent {
  cursor: default;
}

/* Label Target Cage di Pojok Kiri Atas */
.kenken-target {
  position: absolute;
  top: 3px;
  left: 4px;
  padding: 1px 4px;
  border-radius: 5px;
  font-size: clamp(0.62rem, calc(var(--kk-cell, 68px) * 0.2), 0.78rem);
  font-weight: 800;
  line-height: 1.1;
  color: #1e293b;
  background: rgba(255, 255, 255, 0.75);
  pointer-events: none;
}

/* Angka Isi */
.kenken-value {
  font-size: clamp(1.15rem, calc(var(--kk-cell, 68px) * 0.42), 1.75rem);
  font-weight: 900;
  line-height: 1;
  margin-top: 8px;
}

/* Grid Catatan Kecil 3x3 */
.kenken-notes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  width: 82%;
  height: 62%;
  margin-top: 14px;
  align-items: center;
  justify-items: center;
  pointer-events: none;
}

.kenken-notes i {
  font-style: normal;
  font-size: clamp(0.5rem, calc(var(--kk-cell, 68px) * 0.15), 0.65rem);
  font-weight: 700;
  line-height: 1;
  color: #475569;
}

/* ─── KONTROL CATATAN & TOMBOL PERIKSA ────────────────────────────────────── */
.kenken-tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.kenken-note-toggle {
  padding: 7px 15px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 700;
  transition: all 0.15s ease;
}

.kenken-note-toggle[aria-pressed='true'] {
  background: #1e293b;
  border-color: #0f172a;
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
}

.kenken-check-btn {
  min-width: 210px;
  padding: 11px 24px;
  border-radius: 12px;
  font-weight: 800;
}

.kenken-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.kenken-alert {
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
  .kenken-board-frame {
    padding: 6px;
    border-radius: 14px;
  }

  .kenken-check-btn {
    width: 100%;
  }
}
`;

// Palet lembut agar dua cage bersebelahan selalu mudah dibedakan
const CAGE_PALETTE = [
  '#fef9c3', // kuning lembut
  '#e0f2fe', // biru langit
  '#fce7f3', // merah muda lembut
  '#dcfce7', // hijau mint
  '#ede9fe', // ungu lavender
  '#ffedd5', // persik lembut
];

function formatOp(op) {
  if (op === '+') return '+';
  if (op === 'x' || op === '*') return '×';
  if (op === '-') return '−';
  if (op === '/') return '÷';
  return '';
}

function formatCageLabel(cage) {
  if (cage.cells.length === 1) return String(cage.target);
  return `${cage.target}${formatOp(cage.op)}`;
}

function evaluateCage(cage, values) {
  const nums = cage.cells.map((idx) => values[idx] || 0);
  const filledCount = nums.filter((n) => n > 0).length;
  const isFull = filledCount === cage.cells.length && cage.cells.length > 0;

  if (!isFull) {
    let partial = null;
    if (filledCount > 0 && cage.op === '+') {
      partial = nums.reduce((a, b) => a + b, 0);
    } else if (filledCount > 0 && (cage.op === 'x' || cage.op === '*')) {
      partial = nums.filter((n) => n > 0).reduce((a, b) => a * b, 1);
    }
    return { filledCount, total: cage.cells.length, isFull: false, isMatched: false, isWrong: false, current: partial };
  }

  let result = nums[0];
  if (cage.cells.length > 1) {
    if (cage.op === '+') {
      result = nums.reduce((a, b) => a + b, 0);
    } else if (cage.op === 'x' || cage.op === '*') {
      result = nums.reduce((a, b) => a * b, 1);
    } else if (cage.op === '-') {
      const sorted = [...nums].sort((a, b) => b - a);
      result = sorted[0] - sorted.slice(1).reduce((a, b) => a + b, 0);
    } else if (cage.op === '/') {
      const sorted = [...nums].sort((a, b) => b - a);
      const denom = sorted.slice(1).reduce((a, b) => a * b, 1);
      result = denom !== 0 ? sorted[0] / denom : NaN;
    }
  }

  const isMatched = Math.abs(result - cage.target) < 1e-9;
  return { filledCount, total: cage.cells.length, isFull: true, isMatched, isWrong: !isMatched, current: result };
}

export function GameKenken(props) {
  const g = useExtra('kenken');
  const { config, data, setData, challenge, copy, random } = g;
  const [noteMode, setNoteMode] = useState(false);
  const [notes, setNotes] = useState([]);

  const start = () => {
    const puzzle = makeKenken(config, random);
    setNoteMode(false);
    setNotes(Array.from({ length: puzzle.size * puzzle.size }, () => []));
    setData({
      ...initial(),
      phase: 'playing',
      puzzle,
      values: Array(puzzle.size * puzzle.size).fill(0),
      selected: null,
    });
  };

  // Sinkronkan ulang array catatan jika puzzle baru dibuat atau dipulihkan
  useEffect(() => {
    const total = (data.puzzle?.size || config.size) ** 2;
    setNotes((prev) => (prev.length === total ? prev : Array.from({ length: total }, () => [])));
  }, [data.puzzle, config.size]);

  const targetsVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;
  const values = data.values || [];

  const enter = useCallback(
    (value) => {
      const index = data.selected;
      if (data.phase !== 'playing' || index === null || !data.puzzle) return;
      if (value !== 0 && (value < 1 || value > size)) return;

      if (noteMode) {
        if (values[index]) return;
        setNotes((prev) => {
          const base = prev.length === size * size ? prev : Array.from({ length: size * size }, () => []);
          const currentNotes = base[index] || [];
          const nextCellNotes =
            value === 0
              ? []
              : currentNotes.includes(value)
                ? currentNotes.filter((n) => n !== value)
                : [...currentNotes, value].sort((a, b) => a - b);
          return base.map((arr, i) => (i === index ? nextCellNotes : arr));
        });
        setData({ ...data, message: '' });
        return;
      }

      if (permanent(challenge) && values[index]) return;
      setNotes((prev) => prev.map((arr, i) => (i === index ? [] : arr)));
      setData({
        ...data,
        values: values.map((old, i) => (i === index ? value : old)),
        message: '',
      });
    },
    [data, setData, size, noteMode, values, challenge]
  );

  const moveSelection = useCallback(
    (dr, dc) => {
      if (!data.puzzle || data.phase !== 'playing') return;
      if (data.selected === null) {
        setData({ ...data, selected: 0 });
        return;
      }
      const r = Math.max(0, Math.min(size - 1, Math.floor(data.selected / size) + dr));
      const c = Math.max(0, Math.min(size - 1, (data.selected % size) + dc));
      setData({ ...data, selected: r * size + c });
    },
    [data, setData, size]
  );

  // Dukungan keyboard global saat bermain
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      if (/^[1-9]$/.test(e.key)) {
        const digit = Number(e.key);
        if (digit <= size) {
          e.preventDefault();
          enter(digit);
        }
      } else if (['Backspace', 'Delete', '0'].includes(e.key)) {
        e.preventDefault();
        enter(0);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNoteMode((m) => !m);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveSelection(-1, 0);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveSelection(1, 0);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveSelection(0, -1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveSelection(0, 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, size, enter, moveSelection]);

  const check = () =>
    setData(
      kenkenValid(data.puzzle, values)
        ? finish(data, 'completed', copy('Semua baris, kolom, dan cage cocok.', 'Every row, column and cage matches.'))
        : {
            ...data,
            message: copy(
              'Belum cocok. Isi semua petak dan periksa baris, kolom, serta target cage.',
              'Not solved. Fill all cells and check rows, columns and cage targets.'
            ),
          }
    );

  // Pemetaan struktur cage: indeks cage per petak, pewarnaan ketetanggaan, batas tebal, & evaluasi live
  const boardMeta = useMemo(() => {
    if (!data.puzzle?.cages) {
      return {
        orderedCells: [],
        cellToCageIdx: [],
        cageColors: [],
        cageStatuses: [],
        duplicateCells: new Set(),
      };
    }

    const cages = data.puzzle.cages;
    const cellToCageIdx = Array(size * size).fill(-1);
    const orderedCells = [];

    cages.forEach((cage, cageIdx) => {
      cage.cells.forEach((cell) => {
        cellToCageIdx[cell] = cageIdx;
        orderedCells.push({ cell, cage, cageIdx });
      });
    });
    orderedCells.sort((a, b) => a.cell - b.cell);

    // Pewarnaan greedy agar dua cage bertetangga tidak memiliki warna latar yang sama
    const neighbors = cages.map(() => new Set());
    for (let i = 0; i < size * size; i++) {
      const a = cellToCageIdx[i];
      if (a === -1) continue;
      const r = Math.floor(i / size);
      const c = i % size;
      if (c + 1 < size) {
        const b = cellToCageIdx[i + 1];
        if (b !== -1 && b !== a) {
          neighbors[a].add(b);
          neighbors[b].add(a);
        }
      }
      if (r + 1 < size) {
        const b = cellToCageIdx[i + size];
        if (b !== -1 && b !== a) {
          neighbors[a].add(b);
          neighbors[b].add(a);
        }
      }
    }

    const cageColors = Array(cages.length).fill(0);
    for (let i = 0; i < cages.length; i++) {
      const used = new Set([...neighbors[i]].filter((nb) => nb < i).map((nb) => cageColors[nb]));
      let colorIdx = 0;
      while (used.has(colorIdx)) colorIdx++;
      cageColors[i] = colorIdx % CAGE_PALETTE.length;
    }

    // Evaluasi duplikat baris & kolom
    const duplicateCells = new Set();
    for (let r = 0; r < size; r++) {
      const seen = new Map();
      for (let c = 0; c < size; c++) {
        const idx = r * size + c;
        const v = values[idx];
        if (!v) continue;
        if (seen.has(v)) {
          duplicateCells.add(seen.get(v));
          duplicateCells.add(idx);
        } else {
          seen.set(v, idx);
        }
      }
    }
    for (let c = 0; c < size; c++) {
      const seen = new Map();
      for (let r = 0; r < size; r++) {
        const idx = r * size + c;
        const v = values[idx];
        if (!v) continue;
        if (seen.has(v)) {
          duplicateCells.add(seen.get(v));
          duplicateCells.add(idx);
        } else {
          seen.set(v, idx);
        }
      }
    }

    const cageStatuses = cages.map((cage) => evaluateCage(cage, values));

    return { orderedCells, cellToCageIdx, cageColors, cageStatuses, duplicateCells };
  }, [data.puzzle, values, size]);

  const activeCageIdx = data.selected !== null ? boardMeta.cellToCageIdx[data.selected] : -1;
  const activeCage = activeCageIdx >= 0 ? data.puzzle?.cages[activeCageIdx] : null;
  const activeCageStatus = activeCageIdx >= 0 ? boardMeta.cageStatuses[activeCageIdx] : null;
  const cellSizePx = size <= 4 ? '72px' : size === 5 ? '64px' : size === 6 ? '56px' : '48px';

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${values.filter(Boolean).length}/${size * size}` }] : []}
    >
      <style>{KENKEN_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          `Isi angka 1–${size}. Tiap baris dan kolom tanpa pengulangan, dan tiap cage mencapai target operasinya.`,
          `Fill digits 1–${size}. No repeats in any row or column, and every cage must reach its operation target.`
        )}
      </p>

      {data.puzzle && (
        <div className="kenken-stage">
          {/* Indikator Variasi Universitas */}
          {(permanent(challenge) || challenge.id?.includes('fading') || !targetsVisible) && (
            <div className="kenken-hud-row">
              {permanent(challenge) && (
                <span className="kenken-variant-chip is-danger">
                  {copy('⚠ Tinta Permanen: angka terisi terkunci', '⚠ Permanent Ink: entered digits lock')}
                </span>
              )}
              {!targetsVisible ? (
                <span className="kenken-variant-chip is-warn">
                  {copy('◌ Target cage disembunyikan sementara', '◌ Cage targets temporarily hidden')}
                </span>
              ) : challenge.id?.includes('fading') ? (
                <span className="kenken-variant-chip is-info">
                  {copy('👁 Target cage terlihat', '👁 Cage targets visible')}
                </span>
              ) : null}
            </div>
          )}

          {/* Bar Info Cage Terpilih */}
          <div className="kenken-active-bar" aria-live="polite">
            {activeCage && activeCageStatus ? (
              <span
                className={`kenken-cage-chip ${
                  !targetsVisible
                    ? ''
                    : activeCageStatus.isMatched
                      ? 'is-matched'
                      : activeCageStatus.isWrong
                        ? 'is-wrong'
                        : ''
                }`}
              >
                <span>
                  {copy('Cage aktif:', 'Active cage:')}{' '}
                  <b>{targetsVisible ? formatCageLabel(activeCage) : '?'}</b>
                </span>
                <span>
                  ({activeCageStatus.filledCount}/{activeCageStatus.total})
                </span>
                {targetsVisible && activeCageStatus.isMatched && <span>✓</span>}
                {targetsVisible && activeCageStatus.isWrong && <span>✕</span>}
              </span>
            ) : (
              <span className="kenken-active-hint">
                {copy(
                  `Pilih petak untuk mengisi angka 1–${size} dan memantau target cage.`,
                  `Select a cell to enter 1–${size} and track its cage target.`
                )}
              </span>
            )}
          </div>

          {/* Papan KenKen */}
          <div className="kenken-board-frame" style={rotStyle(challenge)} tabIndex={0}>
            <div className="grid-board kenken-board" style={{ '--size': size, '--kk-cell': cellSizePx }}>
              {boardMeta.orderedCells.map(({ cell, cage, cageIdx }) => {
                const r = Math.floor(cell / size);
                const c = cell % size;
                const val = values[cell] || 0;
                const cellNotes = notes[cell] || [];
                const isSelected = data.selected === cell;
                const isInActiveCage = !isSelected && cageIdx === activeCageIdx;
                const isDup = boardMeta.duplicateCells.has(cell);
                const isLockedPerm = permanent(challenge) && Boolean(val);
                const cageStatus = boardMeta.cageStatuses[cageIdx];

                const wallTop = r === 0 || boardMeta.cellToCageIdx[(r - 1) * size + c] !== cageIdx;
                const wallBottom = r === size - 1 || boardMeta.cellToCageIdx[(r + 1) * size + c] !== cageIdx;
                const wallLeft = c === 0 || boardMeta.cellToCageIdx[r * size + (c - 1)] !== cageIdx;
                const wallRight = c === size - 1 || boardMeta.cellToCageIdx[r * size + (c + 1)] !== cageIdx;

                const classNames = [
                  'kenken-cell',
                  isSelected ? 'selected' : '',
                  isInActiveCage ? 'in-active-cage' : '',
                  isDup ? 'is-duplicate' : '',
                  isLockedPerm ? 'is-permanent' : '',
                  targetsVisible && cageStatus?.isMatched ? 'cage-matched' : '',
                  targetsVisible && cageStatus?.isWrong ? 'cage-wrong' : '',
                  wallTop ? 'wall-top' : '',
                  wallBottom ? 'wall-bottom' : '',
                  wallLeft ? 'wall-left' : '',
                  wallRight ? 'wall-right' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={cell}
                    data-kenken-cell={cell}
                    className={classNames}
                    style={{ '--cage-bg': CAGE_PALETTE[boardMeta.cageColors[cageIdx]] }}
                    aria-label={copy(
                      `Petak ${cell + 1}: ${val || 'kosong'}`,
                      `Cell ${cell + 1}: ${val || 'empty'}`
                    )}
                    aria-pressed={isSelected}
                    onClick={() => setData({ ...data, selected: cell })}
                  >
                    {cage.cells[0] === cell && (
                      <small className="kenken-target">
                        {targetsVisible ? formatCageLabel(cage) : '?'}
                      </small>
                    )}

                    {val ? (
                      <b className="kenken-value">{val}</b>
                    ) : cellNotes.length > 0 ? (
                      <span className="kenken-notes" aria-hidden="true">
                        {Array.from({ length: size }, (_, i) => i + 1).map((n) => (
                          <i key={n}>{cellNotes.includes(n) ? n : ''}</i>
                        ))}
                      </span>
                    ) : (
                      <b className="kenken-value" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kontrol Catatan & Keypad */}
          <div className="kenken-tools">
            <button
              type="button"
              className="ba-button outline kenken-note-toggle"
              aria-pressed={noteMode}
              onClick={() => setNoteMode((m) => !m)}
            >
              {noteMode ? copy('✎ Catatan: Aktif', '✎ Notes: On') : copy('✎ Catatan: Mati', '✎ Notes: Off')}
            </button>
          </div>

          <NumberKeypad
            value={noteMode ? undefined : values[data.selected]}
            onChange={enter}
            disabled={data.selected === null}
            copy={copy}
          />

          <button type="button" className="ba-button primary kenken-check-btn" onClick={check}>
            {copy('Periksa papan', 'Check board')}
          </button>

          <p className="kenken-hint">
            {copy(
              `Keyboard: 1–${size} isi angka · Panah pindah petak · N mode catatan · Backspace hapus.`,
              `Keyboard: 1–${size} enter digit · Arrows move · N toggle notes · Backspace erase.`
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="kenken-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameKenken;
