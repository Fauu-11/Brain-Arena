import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeNurikabe, nurikabeValid } from '../utils/newGames2.js';

const NURIKABE_STYLES = `
.nk-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 580px;
  width: 100%;
  margin: 12px auto;
}

/* ─── BAR STATUS ATURAN & VARIASI UNIVERSITAS ─────────────────────────────── */
.nk-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nk-rules-bar,
.nk-variant-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 7px;
}

.nk-chip {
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

.nk-chip.is-ok {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.nk-chip.is-pending {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.nk-chip.is-error {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.nk-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

/* ─── KONTROL MODE LAUT / DARAT ───────────────────────────────────────────── */
.nk-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.nk-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: 11px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: var(--uw-text, #1e293b);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.nk-mode-btn:hover {
  transform: translateY(-1px);
}

.nk-mode-btn:active {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.nk-mode-swatch {
  width: 13px;
  height: 13px;
  border-radius: 4px;
  display: inline-block;
}

.nk-mode-swatch.is-sea {
  background: linear-gradient(145deg, #1d4ed8 0%, #0f172a 100%);
  border: 1px solid #60a5fa;
}

.nk-mode-swatch.is-land {
  background: linear-gradient(145deg, #fef3c7 0%, #fcd34d 100%);
  border: 1px solid #d97706;
}

.nk-mode-btn.mode-sea[aria-pressed='true'] {
  background: #1e3a8a;
  border-color: #1e40af;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(30, 58, 138, 0.28);
}

.nk-mode-btn.mode-land[aria-pressed='true'] {
  background: #d97706;
  border-color: #b45309;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.28);
}

/* ─── BINGKAI & PAPAN NURIKABE ────────────────────────────────────────────── */
.nk-board-frame {
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(160deg, #1e3a5f 0%, #0f172a 100%);
  border: 2.5px solid #334155;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.25);
  max-width: 100%;
  box-sizing: border-box;
}

.nk-board-frame .nk-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 5), var(--nk-cell, 54px));
  grid-template-rows: repeat(var(--size, 5), var(--nk-cell, 54px));
  gap: 3px;
  margin: 0;
  padding: 4px;
  border-radius: 12px;
  background: #334155;
  user-select: none;
  touch-action: manipulation;
}

/* ─── PETAK NURIKABE ──────────────────────────────────────────────────────── */
.nk-board-frame .nk-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border-radius: 8px;
  border: 1.5px solid #cbd5e1;
  background: #f8fafc;
  color: #1e293b;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  box-shadow: none;
  transition: transform 0.1s ease, background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.nk-board-frame .nk-cell:hover:not(.is-locked) {
  transform: translateY(-1px);
  border-color: #64748b;
}

.nk-board-frame .nk-cell:active:not(.is-locked) {
  transform: scale(0.95);
}

.nk-board-frame .nk-cell.is-locked {
  cursor: default;
}

/* Petak Laut (Sea) */
.nk-board-frame .nk-cell.sea {
  background: linear-gradient(155deg, #1e40af 0%, #0f172a 100%);
  border-color: #1d4ed8;
  color: #93c5fd;
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.35);
}

.nk-wave {
  font-size: clamp(1rem, calc(var(--nk-cell, 54px) * 0.38), 1.35rem);
  font-weight: 800;
  line-height: 1;
  opacity: 0.85;
  pointer-events: none;
}

/* Peringatan Blok Laut 2x2 */
.nk-board-frame .nk-cell.sea.is-pool-error {
  background: linear-gradient(155deg, #b91c1c 0%, #7f1d1d 100%);
  border-color: #fca5a5;
  color: #fecaca;
  box-shadow: 0 0 0 1.5px rgba(239, 68, 68, 0.55), inset 0 2px 5px rgba(0, 0, 0, 0.35);
}

/* Petak Darat / Pulau (Land) */
.nk-board-frame .nk-cell.land {
  background: linear-gradient(180deg, #fef9c3 0%, #fde68a 100%);
  border-color: #eab308;
  color: #854d0e;
  box-shadow: inset 0 -2px 0 rgba(161, 98, 7, 0.18);
}

.nk-land-dot {
  width: 24%;
  height: 24%;
  border-radius: 50%;
  background: #ca8a04;
  opacity: 0.55;
  pointer-events: none;
}

/* Petak Petunjuk Angka (Clue Anchor) */
.nk-board-frame .nk-cell.clue {
  background: linear-gradient(180deg, #ffffff 0%, #fef3c7 100%);
  border: 2px solid #d97706;
  color: #78350f;
  font-weight: 900;
}

.nk-board-frame .nk-cell.clue.land {
  background: linear-gradient(180deg, #fef08a 0%, #fcd34d 100%);
  border-color: #b45309;
}

.nk-clue-num {
  font-size: clamp(1rem, calc(var(--nk-cell, 54px) * 0.42), 1.45rem);
  font-weight: 900;
  line-height: 1;
  pointer-events: none;
}

/* Status Pulau Cocok / Keliru */
.nk-board-frame .nk-cell.clue.is-island-ok {
  background: linear-gradient(180deg, #dcfce7 0%, #bbf7d0 100%);
  border-color: #16a34a;
  color: #14532d;
}

.nk-board-frame .nk-cell.is-island-error {
  border-color: #ef4444;
  box-shadow: inset 0 0 0 2px rgba(239, 68, 68, 0.55);
}

.nk-board-frame .nk-cell.clue.sea {
  background: linear-gradient(155deg, #991b1b 0%, #450a0a 100%);
  border-color: #f87171;
  color: #fef2f2;
}

.nk-clue-check {
  position: absolute;
  top: 2px;
  right: 3px;
  font-size: 0.62rem;
  font-weight: 900;
  color: #15803d;
  line-height: 1;
  pointer-events: none;
}

/* ─── AKSI BAWAH & PANDUAN ────────────────────────────────────────────────── */
.nk-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.nk-actions .ba-button {
  min-width: 145px;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 800;
}

.nk-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.nk-alert {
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
  .nk-board-frame {
    padding: 8px;
    border-radius: 16px;
  }

  .nk-actions .ba-button {
    flex: 1;
  }
}
`;

export function GameNurikabe(props) {
  const g = useExtra('nurikabe');
  const { config, data, setData, challenge, copy, random } = g;

  const dragRef = useRef({
    active: false,
    paintValue: 2,
    startIndex: -1,
    hasDragged: false,
  });

  const isPermanent = permanent(challenge);
  const cluesVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;
  const marks = data.marks || [];

  const start = () => {
    const puzzle = makeNurikabe(config, random);
    dragRef.current = { active: false, paintValue: 2, startIndex: -1, hasDragged: false };
    setData({ ...initial(), phase: 'playing', puzzle, marks: Array(puzzle.size * puzzle.size).fill(0), mode: 'sea' });
  };

  useEffect(() => {
    let resetTimer = null;
    const stopDrag = () => {
      dragRef.current.active = false;
      if (dragRef.current.hasDragged) {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          dragRef.current.hasDragged = false;
        }, 0);
      }
    };
    window.addEventListener('mouseup', stopDrag);
    return () => {
      clearTimeout(resetTimer);
      window.removeEventListener('mouseup', stopDrag);
    };
  }, []);

  // Pintasan keyboard: 1/S = Laut, 2/L = Darat
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;
      if (e.key === '1' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setData((old) => ({ ...old, mode: 'sea' }));
      } else if (e.key === '2' || e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setData((old) => ({ ...old, mode: 'land' }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, setData]);

  const applyMarkValue = useCallback(
    (index, nextVal) => {
      setData((old) => {
        if (old.phase !== 'playing') return old;
        if (isPermanent && old.marks[index]) return old;
        if (old.marks[index] === nextVal) return old;
        return {
          ...old,
          marks: old.marks.map((v, i) => (i === index ? nextVal : v)),
          message: '',
        };
      });
    },
    [setData, isPermanent]
  );

  const mark = useCallback(
    (index, forcedValue = null) => {
      if (data.phase !== 'playing') return;
      if (isPermanent && marks[index]) return;
      const value = forcedValue ?? (data.mode === 'sea' ? 2 : 1);
      setData({
        ...data,
        marks: marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)),
        message: '',
      });
    },
    [data, setData, marks, isPermanent]
  );

  const handleMouseDown = (e, index) => {
    if (e.button !== 0 || data.phase !== 'playing') return;
    const activeVal = data.mode === 'sea' ? 2 : 1;
    const targetVal = marks[index] === activeVal ? 0 : activeVal;
    dragRef.current = {
      active: true,
      paintValue: targetVal,
      startIndex: index,
      hasDragged: false,
    };
  };

  const handleMouseEnter = (index) => {
    const drag = dragRef.current;
    if (!drag.active || index === drag.startIndex) return;
    if (!drag.hasDragged) {
      drag.hasDragged = true;
      applyMarkValue(drag.startIndex, drag.paintValue);
    }
    applyMarkValue(index, drag.paintValue);
  };

  const handleCellClick = (index) => {
    if (dragRef.current.hasDragged) {
      dragRef.current.hasDragged = false;
      return;
    }
    mark(index);
  };

  const handleRightClick = (e, index) => {
    e.preventDefault();
    const oppositeVal = data.mode === 'sea' ? 1 : 2;
    mark(index, oppositeVal);
  };

  const clearBoard = () => {
    if (data.phase !== 'playing' || !data.puzzle || isPermanent) return;
    setData({ ...data, marks: Array(size * size).fill(0), message: '' });
  };

  const check = () =>
    setData(
      nurikabeValid(data.puzzle, marks)
        ? finish(
            data,
            'completed',
            copy('Semua pulau sesuai petunjuk dan laut terhubung sempurna.', 'Every island matches its clue and the sea is fully connected.')
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa ukuran pulau, laut yang terputus, dan blok laut 2x2.',
              'Not solved. Check island sizes, disconnected sea and 2x2 sea blocks.'
            ),
          }
    );

  // Peta angka petunjuk per indeks
  const clueMap = useMemo(() => {
    const map = new Map();
    if (data.puzzle?.islands) {
      data.puzzle.islands.forEach((island) => {
        map.set(island.cells[0], island.clue);
      });
    }
    return map;
  }, [data.puzzle]);

  // Analisis aturan Nurikabe secara langsung (blok laut 2x2, keterhubungan laut, ukuran pulau)
  const analysis = useMemo(() => {
    const empty = {
      poolCells: new Set(),
      seaConnected: true,
      seaCount: 0,
      islandErrors: new Set(),
      matchedClues: new Set(),
      totalClues: clueMap.size,
    };
    if (!data.puzzle || !marks.length) return empty;

    const poolCells = new Set();
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const a = r * size + c;
        const b = a + 1;
        const d = a + size;
        const e = d + 1;
        if (marks[a] === 2 && marks[b] === 2 && marks[d] === 2 && marks[e] === 2) {
          poolCells.add(a);
          poolCells.add(b);
          poolCells.add(d);
          poolCells.add(e);
        }
      }
    }

    const seaIndices = [];
    for (let i = 0; i < marks.length; i++) {
      if (marks[i] === 2) seaIndices.push(i);
    }

    let seaConnected = true;
    if (seaIndices.length > 1) {
      const visitedSea = new Set([seaIndices[0]]);
      const queue = [seaIndices[0]];
      while (queue.length) {
        const cur = queue.shift();
        const r = Math.floor(cur / size);
        const c = cur % size;
        const neighbors = [
          r > 0 ? cur - size : -1,
          r + 1 < size ? cur + size : -1,
          c > 0 ? cur - 1 : -1,
          c + 1 < size ? cur + 1 : -1,
        ];
        for (const nb of neighbors) {
          if (nb !== -1 && marks[nb] === 2 && !visitedSea.has(nb)) {
            visitedSea.add(nb);
            queue.push(nb);
          }
        }
      }
      seaConnected = visitedSea.size === seaIndices.length;
    }

    const islandErrors = new Set();
    const matchedClues = new Set();
    const isIslandLand = (idx) => marks[idx] === 1;

    for (const clueIdx of clueMap.keys()) {
      if (marks[clueIdx] === 2) islandErrors.add(clueIdx);
    }

    const visitedLand = new Set();
    for (let i = 0; i < marks.length; i++) {
      if (!isIslandLand(i) || visitedLand.has(i)) continue;
      const comp = [];
      const cluesInComp = [];
      const queue = [i];
      visitedLand.add(i);
      while (queue.length) {
        const cur = queue.shift();
        comp.push(cur);
        if (clueMap.has(cur)) cluesInComp.push(cur);
        const r = Math.floor(cur / size);
        const c = cur % size;
        const neighbors = [
          r > 0 ? cur - size : -1,
          r + 1 < size ? cur + size : -1,
          c > 0 ? cur - 1 : -1,
          c + 1 < size ? cur + 1 : -1,
        ];
        for (const nb of neighbors) {
          if (nb !== -1 && isIslandLand(nb) && !visitedLand.has(nb)) {
            visitedLand.add(nb);
            queue.push(nb);
          }
        }
      }

      if (cluesInComp.length > 1) {
        comp.forEach((cellIdx) => islandErrors.add(cellIdx));
      } else if (cluesInComp.length === 1) {
        const clueIdx = cluesInComp[0];
        const targetSize = clueMap.get(clueIdx);
        if (comp.length > targetSize) {
          comp.forEach((cellIdx) => islandErrors.add(cellIdx));
        } else if (comp.length === targetSize) {
          matchedClues.add(clueIdx);
        }
      }
    }

    return {
      poolCells,
      seaConnected,
      seaCount: seaIndices.length,
      islandErrors,
      matchedClues,
      totalClues: clueMap.size,
    };
  }, [data.puzzle, marks, size, clueMap]);

  const markedCount = marks.filter(Boolean).length;
  const totalCells = size * size;
  const cellSizePx = size <= 5 ? '58px' : size === 6 ? '50px' : size === 7 ? '44px' : '38px';

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Ditandai', 'Marked'), value: `${markedCount}/${totalCells}` }] : []}
    >
      <style>{NURIKABE_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Tandai laut atau darat. Tiap pulau berisi satu angka petunjuk sesuai ukurannya; laut harus terhubung tanpa blok 2×2.',
          'Mark sea or land. Each island holds one clue number equal to its size; the sea stays connected with no 2×2 block.'
        )}
      </p>

      {data.puzzle && (
        <div className="nk-stage">
          {/* HUD Status 3 Aturan Nurikabe & Variasi Universitas */}
          <div className="nk-hud">
            <div className="nk-rules-bar" aria-label={copy('Status aturan Nurikabe', 'Nurikabe rules status')}>
              <span
                className={`nk-chip ${
                  !cluesVisible
                    ? ''
                    : analysis.islandErrors.size > 0
                      ? 'is-error'
                      : analysis.matchedClues.size === analysis.totalClues && analysis.totalClues > 0
                        ? 'is-ok'
                        : 'is-pending'
                }`}
              >
                {!cluesVisible
                  ? copy('Pulau: ?', 'Islands: ?')
                  : analysis.islandErrors.size > 0
                    ? copy('✕ Konflik pulau', '✕ Island conflict')
                    : copy(
                        `Pulau: ${analysis.matchedClues.size}/${analysis.totalClues}`,
                        `Islands: ${analysis.matchedClues.size}/${analysis.totalClues}`
                      )}
              </span>

              <span className={`nk-chip ${analysis.poolCells.size > 0 ? 'is-error' : 'is-ok'}`}>
                {analysis.poolCells.size > 0
                  ? copy('✕ Blok laut 2×2', '✕ 2×2 sea block')
                  : copy('✓ Tanpa blok 2×2', '✓ No 2×2 blocks')}
              </span>

              <span className={`nk-chip ${analysis.seaConnected ? 'is-ok' : 'is-error'}`}>
                {analysis.seaConnected
                  ? copy('✓ Laut terhubung', '✓ Sea connected')
                  : copy('✕ Laut terputus', '✕ Sea split')}
              </span>
            </div>

            {(isPermanent || !cluesVisible || challenge.id?.includes('fading')) && (
              <div className="nk-variant-bar">
                {isPermanent && (
                  <span className="nk-chip is-error">
                    {copy('⚠ Tinta Permanen: tanda terkunci', '⚠ Permanent Ink: marks lock')}
                  </span>
                )}
                {!cluesVisible ? (
                  <span className="nk-chip is-pending">
                    {copy('◌ Angka pulau disembunyikan', '◌ Island clues hidden')}
                  </span>
                ) : challenge.id?.includes('fading') ? (
                  <span className="nk-chip is-info">
                    {copy('👁 Angka pulau terlihat', '👁 Island clues visible')}
                  </span>
                ) : null}
              </div>
            )}
          </div>

          {/* Pemilih Mode Laut / Darat */}
          <div className="loop-tools nk-controls" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>
            <button
              type="button"
              className="nk-mode-btn mode-sea"
              aria-pressed={data.mode === 'sea'}
              onClick={() => setData({ ...data, mode: 'sea' })}
            >
              <i className="nk-mode-swatch is-sea" aria-hidden="true" />
              <span>{copy('Laut (≈)', 'Sea (≈)')}</span>
            </button>
            <button
              type="button"
              className="nk-mode-btn mode-land"
              aria-pressed={data.mode === 'land'}
              onClick={() => setData({ ...data, mode: 'land' })}
            >
              <i className="nk-mode-swatch is-land" aria-hidden="true" />
              <span>{copy('Darat (Pulau)', 'Land (Island)')}</span>
            </button>
          </div>

          {/* Papan Nurikabe */}
          <div className="nk-board-frame" style={rotStyle(challenge)}>
            <div className="grid-board nk-board" style={{ '--size': size, '--nk-cell': cellSizePx }}>
              {marks.map((markValue, i) => {
                const clue = clueMap.get(i) ?? null;
                const isPoolErr = analysis.poolCells.has(i);
                const isIslandOk = cluesVisible && clue !== null && analysis.matchedClues.has(i);
                const isIslandErr = cluesVisible && analysis.islandErrors.has(i);
                const isLocked = isPermanent && Boolean(markValue);

                const cellClasses = [
                  'nk-cell',
                  markValue === 2 ? 'sea' : markValue === 1 ? 'land' : '',
                  clue !== null ? 'clue' : '',
                  isPoolErr ? 'is-pool-error' : '',
                  isIslandOk ? 'is-island-ok' : '',
                  isIslandErr ? 'is-island-error' : '',
                  isLocked ? 'is-locked' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={i}
                    data-nurikabe-cell={i}
                    className={cellClasses}
                    aria-label={copy(
                      `Petak ${i + 1}: ${clue !== null ? `petunjuk ${clue}, ` : ''}${
                        markValue === 2 ? 'laut' : markValue === 1 ? 'darat' : 'kosong'
                      }`,
                      `Cell ${i + 1}: ${clue !== null ? `clue ${clue}, ` : ''}${
                        markValue === 2 ? 'sea' : markValue === 1 ? 'land' : 'empty'
                      }`
                    )}
                    onMouseDown={(e) => handleMouseDown(e, i)}
                    onMouseEnter={() => handleMouseEnter(i)}
                    onClick={() => handleCellClick(i)}
                    onContextMenu={(e) => handleRightClick(e, i)}
                  >
                    {clue !== null ? (
                      <>
                        <span className="nk-clue-num">{cluesVisible ? clue : '?'}</span>
                        {isIslandOk && (
                          <span className="nk-clue-check" aria-hidden="true">
                            ✓
                          </span>
                        )}
                      </>
                    ) : markValue === 2 ? (
                      <span className="nk-wave" aria-hidden="true">
                        ≈
                      </span>
                    ) : markValue === 1 ? (
                      <span className="nk-land-dot" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bar Aksi Bawah */}
          <div className="nk-actions">
            {!isPermanent && (
              <button type="button" className="ba-button outline" onClick={clearBoard}>
                ↻ {copy('Bersihkan', 'Clear board')}
              </button>
            )}
            <button type="button" className="ba-button primary" onClick={check}>
              ✓ {copy('Periksa papan', 'Check board')}
            </button>
          </div>

          <p className="nk-hint">
            {copy(
              'Tips: klik/seret untuk menandai · klik kanan = mode lawan · tombol S/1 (Laut) · L/2 (Darat).',
              'Tips: click/drag to mark · right-click = opposite mode · keys S/1 (Sea) · L/2 (Land).'
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="nk-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameNurikabe;
