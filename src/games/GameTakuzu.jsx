import React, { useCallback, useEffect, useMemo } from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeTakuzu, takuzuValid } from '../utils/newGames2.js';

const TAKUZU_STYLES = `
.tk-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 600px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD STATUS 3 ATURAN & VARIASI UNIVERSITAS ───────────────────────────── */
.tk-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tk-rules-bar,
.tk-variant-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 7px;
}

.tk-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #f8fafc);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #475569);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.tk-chip.is-ok {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.tk-chip.is-pending {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.tk-chip.is-error {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.tk-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

/* ─── BINGKAI & PAPAN TAKUZU ──────────────────────────────────────────────── */
.tk-board-frame {
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2.5px solid #334155;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.25);
  max-width: 100%;
  overflow: auto;
  box-sizing: border-box;
  outline: none;
}

.tk-board-frame:focus-visible {
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.45), 0 14px 28px rgba(15, 23, 42, 0.25);
}

.tk-grid-layout {
  display: grid;
  grid-template-columns: max-content auto;
  grid-template-rows: max-content auto;
  gap: 6px;
  align-items: center;
  justify-items: center;
  width: max-content;
  margin: 0 auto;
  user-select: none;
}

.tk-board-frame .tk-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 6), var(--tk-cell, 50px));
  grid-template-rows: repeat(var(--size, 6), var(--tk-cell, 50px));
  gap: 5px;
  margin: 0;
  padding: 6px;
  border-radius: 14px;
  background: #0f172a;
  border: 1.5px solid #334155;
}

/* ─── PETAK TAKUZU ────────────────────────────────────────────────────────── */
.tk-board-frame .tk-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border-radius: 10px;
  border: 2px solid #334155;
  border-bottom-width: 3px;
  background: #1e293b;
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(1rem, calc(var(--tk-cell, 50px) * 0.46), 1.55rem);
  font-weight: 900;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  box-shadow: none;
  transition:
    transform 0.1s ease,
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.tk-board-frame .tk-cell:hover:not(.given):not(.is-locked) {
  transform: translateY(-1px);
  border-color: #64748b;
}

.tk-board-frame .tk-cell:active:not(.given):not(.is-locked) {
  transform: scale(0.95);
}

/* Sorotan Baris & Kolom Petak Terpilih */
.tk-board-frame .tk-cell.is-crosshair:not(.val-0):not(.val-1):not(.selected) {
  background: #27354d;
  border-color: #475569;
}

/* Nilai 0 (Biru Langit) */
.tk-board-frame .tk-cell.val-0 {
  background: linear-gradient(155deg, #38bdf8 0%, #0284c7 100%);
  border-color: #7dd3fc;
  border-bottom-color: #0369a1;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(3, 105, 161, 0.45);
}

/* Nilai 1 (Koral / Oranye) */
.tk-board-frame .tk-cell.val-1 {
  background: linear-gradient(155deg, #fb923c 0%, #ea580c 100%);
  border-color: #fdba74;
  border-bottom-color: #9a3412;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(154, 52, 18, 0.45);
}

/* Petak Awal Terkunci (Given) */
.tk-board-frame .tk-cell.given {
  cursor: default;
  box-shadow: inset 0 0 0 2px rgba(15, 23, 42, 0.32);
}

.tk-board-frame .tk-cell.given.is-hidden-given {
  background: linear-gradient(155deg, #475569 0%, #334155 100%);
  border-color: #64748b;
  color: #f8fafc;
}

.tk-lock-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  pointer-events: none;
}

.tk-board-frame .tk-cell.is-locked {
  cursor: default;
}

/* Petak Terpilih */
.tk-board-frame .tk-cell.selected {
  border-color: #facc15;
  box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.45);
  z-index: 3;
}

/* Pelanggaran Aturan (3 Berurutan / Baris-Kolom Kembar) */
.tk-board-frame .tk-cell.is-triple-error,
.tk-board-frame .tk-cell.is-dup-line {
  box-shadow: 0 0 0 2.5px #ef4444, inset 0 0 0 2px rgba(254, 202, 202, 0.7);
}

.tk-board-frame .tk-cell.selected.is-triple-error,
.tk-board-frame .tk-cell.selected.is-dup-line {
  box-shadow: 0 0 0 3px #facc15, inset 0 0 0 2.5px #ef4444;
}

/* ─── PENGHITUNG KESEIMBANGAN BARIS & KOLOM ───────────────────────────────── */
.tk-row-counters {
  display: grid;
  grid-template-rows: repeat(var(--size, 6), var(--tk-cell, 50px));
  gap: 5px;
  padding: 6px 0;
}

.tk-col-counters {
  display: grid;
  grid-template-columns: repeat(var(--size, 6), var(--tk-cell, 50px));
  gap: 5px;
  padding: 0 6px;
}

.tk-counter-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 3px 6px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(148, 163, 184, 0.2);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.68rem;
  font-weight: 800;
  color: #94a3b8;
  line-height: 1.1;
  box-sizing: border-box;
}

.tk-col-counters .tk-counter-pill {
  flex-direction: column;
  width: 100%;
  padding: 4px 2px;
}

.tk-counter-pill.is-balanced {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(52, 211, 153, 0.5);
  color: #6ee7b7;
}

.tk-counter-pill.is-error {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(248, 113, 113, 0.6);
  color: #fca5a5;
}

.tk-c0 { color: #7dd3fc; }
.tk-c1 { color: #fdba74; }
.tk-counter-pill.is-balanced .tk-c0,
.tk-counter-pill.is-balanced .tk-c1 { color: #6ee7b7; }
.tk-counter-pill.is-error .tk-c0,
.tk-counter-pill.is-error .tk-c1 { color: #fca5a5; }

/* ─── KEYPAD 0 / 1 / HAPUS ────────────────────────────────────────────────── */
.tk-keypad {
  display: grid;
  grid-template-columns: repeat(3, minmax(78px, 110px));
  gap: 10px;
  justify-content: center;
}

.tk-key {
  height: 48px;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.25rem;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: transform 0.1s ease, background 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}

.tk-key:hover:not(:disabled) {
  transform: translateY(-1px);
}

.tk-key:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 2px;
}

.tk-key:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.tk-key.is-zero {
  border-color: #38bdf8;
  color: #0369a1;
  background: #f0f9ff;
}

.tk-key.is-zero[aria-pressed='true'] {
  background: #0284c7;
  border-color: #0369a1;
  color: #ffffff;
}

.tk-key.is-one {
  border-color: #fb923c;
  color: #c2410c;
  background: #fff7ed;
}

.tk-key.is-one[aria-pressed='true'] {
  background: #ea580c;
  border-color: #c2410c;
  color: #ffffff;
}

.tk-key.is-erase {
  border-color: #fca5a5;
  background: #fef2f2;
  color: #b91c1c;
  font-family: inherit;
  font-size: 1.05rem;
}

/* ─── BAR AKSI BAWAH & PANDUAN ────────────────────────────────────────────── */
.tk-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.tk-actions .ba-button {
  min-width: 145px;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 800;
}

.tk-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.tk-alert {
  margin: 6px auto 0;
  max-width: 540px;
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
  .tk-board-frame {
    padding: 8px;
    border-radius: 16px;
  }

  .tk-board-frame .tk-board {
    gap: 4px;
    padding: 4px;
  }

  .tk-actions .ba-button {
    flex: 1;
  }
}
`;

export function GameTakuzu(props) {
  const g = useExtra('takuzu');
  const { config, data, setData, challenge, copy, random } = g;

  const isPermanent = permanent(challenge);
  const givensVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  const values = data.values || [];

  const start = () => {
    const puzzle = makeTakuzu(config, random);
    setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens], selected: null });
  };

  const enter = useCallback(
    (value, targetIdx = data.selected) => {
      if (data.phase !== 'playing' || targetIdx === null || !data.puzzle) return;
      if (data.puzzle.givens[targetIdx] !== null) return;
      if (isPermanent && values[targetIdx] !== null) return;
      setData({
        ...data,
        values: values.map((old, i) => (i === targetIdx ? value : old)),
        message: '',
      });
    },
    [data, setData, values, isPermanent]
  );

  const cycleCell = useCallback(
    (index) => {
      if (data.phase !== 'playing' || !data.puzzle || data.puzzle.givens[index] !== null) return;
      if (isPermanent && values[index] !== null) return;
      const cur = values[index];
      const nextVal = cur === null ? 0 : cur === 0 ? 1 : null;
      setData({
        ...data,
        selected: index,
        values: values.map((old, i) => (i === index ? nextVal : old)),
        message: '',
      });
    },
    [data, setData, values, isPermanent]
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

  // Dukungan keyboard global: 0, 1, Backspace/Delete, dan tombol panah
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      if (e.key === '0' || e.key === '1') {
        e.preventDefault();
        enter(Number(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        enter(null);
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
  }, [data.phase, enter, moveSelection]);

  const clearEditable = () => {
    if (data.phase !== 'playing' || !data.puzzle || isPermanent) return;
    setData({ ...data, values: [...data.puzzle.givens], message: '' });
  };

  const check = () =>
    setData(
      takuzuValid(data.puzzle, values)
        ? finish(
            data,
            'completed',
            copy('Semua baris dan kolom seimbang dan unik.', 'Every row and column is balanced and unique.')
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa keseimbangan 0 dan 1, tiga angka berurutan, dan baris atau kolom kembar.',
              'Not solved. Check 0/1 balance, three in a row, and duplicate rows or columns.'
            ),
          }
    );

  // Analisis langsung 3 aturan Takuzu (hanya aktif saat givensVisible agar tidak membocorkan petunjuk tersembunyi)
  const analysis = useMemo(() => {
    const empty = {
      rowStats: [],
      colStats: [],
      tripleCells: new Set(),
      dupCells: new Set(),
      hasBalanceError: false,
      allBalanced: false,
      hasTriples: false,
      hasDupLines: false,
    };
    if (!data.puzzle || !values.length || !givensVisible) return empty;

    const half = size / 2;
    const tripleCells = new Set();
    const dupCells = new Set();
    const rowStats = [];
    const colStats = [];
    let hasBalanceError = false;
    let balancedCount = 0;

    // 1. Evaluasi baris: jumlah 0/1, tiga berurutan, dan deteksi baris kembar
    const completedRows = new Map();
    for (let r = 0; r < size; r++) {
      let c0 = 0;
      let c1 = 0;
      let key = '';
      for (let c = 0; c < size; c++) {
        const idx = r * size + c;
        const v = values[idx];
        if (v === 0) c0++;
        else if (v === 1) c1++;
        key += v === null ? '.' : String(v);

        if (c >= 2 && v !== null && values[idx - 1] === v && values[idx - 2] === v) {
          tripleCells.add(idx);
          tripleCells.add(idx - 1);
          tripleCells.add(idx - 2);
        }
      }
      const isOver = c0 > half || c1 > half;
      const isFull = c0 + c1 === size;
      const isBalanced = isFull && c0 === half && c1 === half;
      if (isOver) hasBalanceError = true;
      if (isBalanced) balancedCount++;

      let isDup = false;
      if (isFull) {
        if (completedRows.has(key)) {
          const prevRow = completedRows.get(key);
          rowStats[prevRow].isDup = true;
          isDup = true;
          for (let c = 0; c < size; c++) {
            dupCells.add(prevRow * size + c);
            dupCells.add(r * size + c);
          }
        } else {
          completedRows.set(key, r);
        }
      }

      rowStats.push({ c0, c1, isOver, isBalanced, isDup });
    }

    // 2. Evaluasi kolom: jumlah 0/1, tiga berurutan, dan deteksi kolom kembar
    const completedCols = new Map();
    for (let c = 0; c < size; c++) {
      let c0 = 0;
      let c1 = 0;
      let key = '';
      for (let r = 0; r < size; r++) {
        const idx = r * size + c;
        const v = values[idx];
        if (v === 0) c0++;
        else if (v === 1) c1++;
        key += v === null ? '.' : String(v);

        if (r >= 2 && v !== null && values[idx - size] === v && values[idx - size * 2] === v) {
          tripleCells.add(idx);
          tripleCells.add(idx - size);
          tripleCells.add(idx - size * 2);
        }
      }
      const isOver = c0 > half || c1 > half;
      const isFull = c0 + c1 === size;
      const isBalanced = isFull && c0 === half && c1 === half;
      if (isOver) hasBalanceError = true;
      if (isBalanced) balancedCount++;

      let isDup = false;
      if (isFull) {
        if (completedCols.has(key)) {
          const prevCol = completedCols.get(key);
          colStats[prevCol].isDup = true;
          isDup = true;
          for (let r = 0; r < size; r++) {
            dupCells.add(r * size + prevCol);
            dupCells.add(r * size + c);
          }
        } else {
          completedCols.set(key, c);
        }
      }

      colStats.push({ c0, c1, isOver, isBalanced, isDup });
    }

    return {
      rowStats,
      colStats,
      tripleCells,
      dupCells,
      hasBalanceError,
      allBalanced: balancedCount === size * 2,
      hasTriples: tripleCells.size > 0,
      hasDupLines: dupCells.size > 0,
    };
  }, [data.puzzle, values, size, givensVisible]);

  const filledCount = values.filter((v) => v !== null).length;
  const totalCells = size * size;
  const selRow = data.selected !== null ? Math.floor(data.selected / size) : -1;
  const selCol = data.selected !== null ? data.selected % size : -1;

  const canEditSelected =
    data.selected !== null &&
    data.puzzle?.givens[data.selected] === null &&
    !(isPermanent && values[data.selected] !== null);

  const cellSizePx = size <= 4 ? '62px' : size <= 6 ? '50px' : size <= 8 ? '42px' : '36px';

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${filledCount}/${totalCells}` }] : []}
    >
      <style>{TAKUZU_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          `Isi 0 dan 1 masing-masing ${size / 2} di tiap baris dan kolom, tanpa tiga angka sama berurutan dan tanpa baris atau kolom kembar.`,
          `Place ${size / 2} zeros and ${size / 2} ones in every row and column, with no three equal in a row and no duplicate lines.`
        )}
      </p>

      {data.puzzle && (
        <div className="tk-stage">
          {/* HUD Status 3 Aturan & Variasi Universitas */}
          <div className="tk-hud">
            <div className="tk-rules-bar" aria-label={copy('Status aturan Takuzu', 'Takuzu rules status')}>
              <span
                className={`tk-chip ${
                  !givensVisible
                    ? ''
                    : analysis.hasBalanceError
                      ? 'is-error'
                      : analysis.allBalanced
                        ? 'is-ok'
                        : 'is-pending'
                }`}
              >
                {!givensVisible
                  ? copy('Keseimbangan: ?', 'Balance: ?')
                  : analysis.hasBalanceError
                    ? copy('✕ Jumlah 0/1 melebihi batas', '✕ 0/1 limit exceeded')
                    : analysis.allBalanced
                      ? copy('✓ Semua baris & kolom seimbang', '✓ All lines balanced')
                      : copy(`Target: ${size / 2}×0 & ${size / 2}×1`, `Target: ${size / 2}×0 & ${size / 2}×1`)}
              </span>

              <span className={`tk-chip ${!givensVisible ? '' : analysis.hasTriples ? 'is-error' : 'is-ok'}`}>
                {!givensVisible
                  ? copy('3 Berurutan: ?', '3-in-a-row: ?')
                  : analysis.hasTriples
                    ? copy('✕ Ada 3 angka berurutan', '✕ Three in a row')
                    : copy('✓ Tanpa 3 berurutan', '✓ No 3-in-a-row')}
              </span>

              <span className={`tk-chip ${!givensVisible ? '' : analysis.hasDupLines ? 'is-error' : 'is-ok'}`}>
                {!givensVisible
                  ? copy('Unik: ?', 'Unique: ?')
                  : analysis.hasDupLines
                    ? copy('✕ Ada baris/kolom kembar', '✕ Duplicate line')
                    : copy('✓ Semua baris/kolom unik', '✓ All lines unique')}
              </span>
            </div>

            {(isPermanent || !givensVisible || challenge.id?.includes('fading')) && (
              <div className="tk-variant-bar">
                {isPermanent && (
                  <span className="tk-chip is-error">
                    {copy('⚠ Tinta Permanen: angka terisi terkunci', '⚠ Permanent Ink: entered digits lock')}
                  </span>
                )}
                {!givensVisible ? (
                  <span className="tk-chip is-pending">
                    {copy('◌ Angka awal disembunyikan', '◌ Initial digits hidden')}
                  </span>
                ) : challenge.id?.includes('fading') ? (
                  <span className="tk-chip is-info">
                    {copy('👁 Angka awal terlihat', '👁 Initial digits visible')}
                  </span>
                ) : null}
              </div>
            )}
          </div>

          {/* Papan Takuzu + Indikator Keseimbangan Tepi */}
          <div className="tk-board-frame" style={rotStyle(challenge)} tabIndex={0}>
            <div className="tk-grid-layout" style={{ '--size': size, '--tk-cell': cellSizePx }}>
              <div className="grid-board tk-board">
                {values.map((value, i) => {
                  const isGiven = data.puzzle.givens[i] !== null;
                  const isSelected = data.selected === i;
                  const r = Math.floor(i / size);
                  const c = i % size;
                  const isCrosshair = data.selected !== null && (r === selRow || c === selCol);
                  const isHiddenGiven = isGiven && !givensVisible;
                  const shownValue = isHiddenGiven ? '?' : value === null ? '' : value;
                  const isLocked = isPermanent && !isGiven && value !== null;

                  const cellClasses = [
                    'tk-cell',
                    isGiven ? 'given' : '',
                    isHiddenGiven ? 'is-hidden-given' : '',
                    !isHiddenGiven && value === 0 ? 'val-0' : '',
                    !isHiddenGiven && value === 1 ? 'val-1' : '',
                    isSelected ? 'selected' : '',
                    isCrosshair ? 'is-crosshair' : '',
                    isLocked ? 'is-locked' : '',
                    givensVisible && analysis.tripleCells.has(i) ? 'is-triple-error' : '',
                    givensVisible && analysis.dupCells.has(i) ? 'is-dup-line' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      type="button"
                      key={i}
                      data-takuzu-cell={i}
                      className={cellClasses}
                      aria-label={copy(
                        `Petak ${i + 1}: ${isHiddenGiven ? 'tersembunyi' : value === null ? 'kosong' : value}`,
                        `Cell ${i + 1}: ${isHiddenGiven ? 'hidden' : value === null ? 'empty' : value}`
                      )}
                      aria-pressed={isSelected}
                      onClick={() => setData({ ...data, selected: i })}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        cycleCell(i);
                      }}
                    >
                      <span>{shownValue}</span>
                      {isGiven && <span className="tk-lock-dot" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {/* Penghitung Baris (Kanan) */}
              <div className="tk-row-counters" aria-hidden="true">
                {Array.from({ length: size }, (_, r) => {
                  const st = analysis.rowStats[r];
                  if (!givensVisible || !st) {
                    return (
                      <span key={r} className="tk-counter-pill">
                        ?
                      </span>
                    );
                  }
                  const cls = st.isOver || st.isDup ? 'is-error' : st.isBalanced ? 'is-balanced' : '';
                  return (
                    <span key={r} className={`tk-counter-pill ${cls}`} title={`0: ${st.c0} | 1: ${st.c1}`}>
                      <span className="tk-c0">{st.c0}</span>
                      <span>/</span>
                      <span className="tk-c1">{st.c1}</span>
                    </span>
                  );
                })}
              </div>

              {/* Penghitung Kolom (Bawah) */}
              <div className="tk-col-counters" aria-hidden="true">
                {Array.from({ length: size }, (_, c) => {
                  const st = analysis.colStats[c];
                  if (!givensVisible || !st) {
                    return (
                      <span key={c} className="tk-counter-pill">
                        ?
                      </span>
                    );
                  }
                  const cls = st.isOver || st.isDup ? 'is-error' : st.isBalanced ? 'is-balanced' : '';
                  return (
                    <span key={c} className={`tk-counter-pill ${cls}`} title={`0: ${st.c0} | 1: ${st.c1}`}>
                      <span className="tk-c0">{st.c0}</span>
                      <span className="tk-c1">{st.c1}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Keypad 0 / 1 / Hapus */}
          {(() => {
            const selectedHidden = data.selected !== null && data.puzzle.givens[data.selected] !== null && !givensVisible;
            const selectedVal = data.selected !== null && !selectedHidden ? values[data.selected] : null;
            return (
              <div className="extra-keypad tk-keypad" style={{ '--keys': 3 }}>
                <button
                  type="button"
                  className="tk-key is-zero"
                  disabled={!canEditSelected}
                  aria-pressed={selectedVal === 0}
                  onClick={() => enter(0)}
                >
                  0
                </button>
                <button
                  type="button"
                  className="tk-key is-one"
                  disabled={!canEditSelected}
                  aria-pressed={selectedVal === 1}
                  onClick={() => enter(1)}
                >
                  1
                </button>
                <button
                  type="button"
                  className="tk-key is-erase"
                  disabled={!canEditSelected}
                  onClick={() => enter(null)}
                  aria-label={copy('Hapus angka', 'Erase number')}
                >
                  ⌫
                </button>
              </div>
            );
          })()}

          {/* Aksi Bawah */}
          <div className="tk-actions">
            {!isPermanent && (
              <button type="button" className="ba-button outline" onClick={clearEditable}>
                ↻ {copy('Bersihkan', 'Clear board')}
              </button>
            )}
            <button type="button" className="ba-button primary" onClick={check}>
              ✓ {copy('Periksa papan', 'Check board')}
            </button>
          </div>

          <p className="tk-hint">
            {copy(
              'Keyboard: 0 / 1 isi angka · Panah pindah petak · Backspace hapus · Klik kanan untuk ganti cepat.',
              'Keyboard: 0 / 1 enter digit · Arrows move · Backspace erase · Right-click to quick-cycle.'
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="tk-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameTakuzu;
