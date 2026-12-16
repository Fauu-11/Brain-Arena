import React, { useMemo, useState } from 'react';
import { ExtraFrame, NumberKeypad, finish, initial, useExtra } from './extraShared.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, rotate180 } from '../utils/universityGameplay.js';
import { kakuroValid, makeKakuro, rotateKakuro } from '../utils/kakuro.js';

const KAKURO_STYLES = `
.kakuro-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 680px;
  width: 100%;
  margin: 12px auto;
}

/* ─── BAR INFO KELOMPOK AKTIF & VARIASI ───────────────────────────────────── */
.kakuro-hud-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.kakuro-active-bar {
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

.kakuro-sum-hint {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.kakuro-sum-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e40af;
  font-size: 0.82rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.kakuro-sum-chip.is-matched {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.kakuro-sum-chip.is-exceeded {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.kakuro-variant-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.kakuro-variant-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.kakuro-variant-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.kakuro-variant-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* ─── WADAH & PAPAN KAKURO ────────────────────────────────────────────────── */
.kakuro-scroll-wrap {
  max-width: 100%;
  overflow: auto;
  padding: 12px;
  border-radius: 18px;
  background: #1e293b;
  border: 2px solid #334155;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.2);
  outline: none;
  box-sizing: border-box;
}

.kakuro-scroll-wrap:focus-visible {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.45), 0 10px 24px rgba(15, 23, 42, 0.2);
}

.kakuro-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 5), var(--cell, 52px));
  grid-template-rows: repeat(var(--size, 5), var(--cell, 52px));
  gap: 2px;
  width: max-content;
  margin: 0 auto;
  background: #334155;
  border: 2px solid #0f172a;
  border-radius: 10px;
  overflow: hidden;
  user-select: none;
}

/* ─── PETAK HITAM & PETUNJUK JUMLAH ───────────────────────────────────────── */
.kakuro-clue {
  position: relative;
  width: 100%;
  height: 100%;
  background: #0f172a;
  box-sizing: border-box;
  overflow: hidden;
}

.kakuro-clue.is-wall {
  background: repeating-linear-gradient(
    -45deg,
    #0f172a,
    #0f172a 6px,
    #172033 6px,
    #172033 12px
  );
}

.kakuro-clue.has-clues {
  background:
    linear-gradient(
      to top right,
      transparent calc(50% - 0.75px),
      #475569 50%,
      transparent calc(50% + 0.75px)
    ),
    #1e293b;
}

.kakuro-clue .clue-tag {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 1px 4px;
  border-radius: 5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(0.64rem, calc(var(--cell, 52px) * 0.22), 0.82rem);
  font-weight: 800;
  line-height: 1;
  color: #f8fafc;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

.kakuro-clue .clue-tag small {
  font-size: 0.72em;
  opacity: 0.75;
}

/* Penempatan sudut diagonal untuk orientasi normal (right/down) dan terputar 180° (up/left) */
.kakuro-clue .clue-tag.dir-right,
.kakuro-clue .clue-tag.dir-up {
  top: 3px;
  right: 3px;
}

.kakuro-clue .clue-tag.dir-down,
.kakuro-clue .clue-tag.dir-left {
  bottom: 3px;
  left: 3px;
}

.kakuro-clue .clue-tag.is-active {
  background: rgba(56, 189, 248, 0.28);
  color: #7dd3fc;
}

.kakuro-clue .clue-tag.is-matched {
  background: rgba(16, 185, 129, 0.25);
  color: #6ee7b7;
}

.kakuro-clue .clue-tag.is-exceeded {
  background: rgba(239, 68, 68, 0.28);
  color: #fca5a5;
}

/* ─── PETAK PUTIH (INPUT ANGKA) ───────────────────────────────────────────── */
.kakuro-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 0;
  background: #ffffff;
  color: #1e293b;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 0.12s ease, box-shadow 0.12s ease, color 0.12s ease;
}

.kakuro-cell:hover:not(:disabled):not(.selected) {
  background: #f1f5f9;
}

.kakuro-cell.in-group {
  background: #eff6ff;
}

.kakuro-cell.selected {
  background: #dbeafe;
  box-shadow: inset 0 0 0 2.5px #2563eb;
  z-index: 2;
}

.kakuro-cell.given {
  background: #f1f5f9;
  color: #0f172a;
  cursor: default;
}

.kakuro-cell.given.in-group {
  background: #e0e7ff;
}

.kakuro-cell.is-permanent {
  background: #f8fafc;
  color: #334155;
}

.kakuro-cell.is-duplicate {
  background: #fef2f2;
  color: #dc2626;
  box-shadow: inset 0 0 0 2px #ef4444;
}

.kakuro-cell.is-duplicate.selected {
  box-shadow: inset 0 0 0 2.5px #dc2626;
}

.kakuro-digit {
  font-size: calc(var(--cell, 52px) * 0.44);
  line-height: 1;
}

/* Grid Catatan Kecil 3x3 */
.kakuro-notes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  width: 88%;
  height: 88%;
  align-items: center;
  justify-items: center;
}

.kakuro-notes i {
  font-style: normal;
  font-size: clamp(0.5rem, calc(var(--cell, 52px) * 0.17), 0.66rem);
  font-weight: 700;
  line-height: 1;
  color: #64748b;
}

/* ─── KONTROL CATATAN & PERIKSA ───────────────────────────────────────────── */
.kakuro-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.kakuro-note-toggle {
  padding: 7px 15px;
  border-radius: 10px;
  font-size: 0.86rem;
  font-weight: 700;
  transition: all 0.15s ease;
}

.kakuro-note-toggle[aria-pressed='true'] {
  background: #1e293b;
  border-color: #0f172a;
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
}

.kakuro-check-btn {
  min-width: 210px;
  padding: 11px 24px;
  border-radius: 12px;
  font-weight: 800;
}

.kakuro-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.kakuro-alert {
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
  .kakuro-scroll-wrap {
    padding: 8px;
    border-radius: 14px;
  }

  .kakuro-check-btn {
    width: 100%;
  }
}
`;

const ARROWS = { right: '→', down: '↓', left: '←', up: '↑' };
const DIR_DELTA = {
  right: [0, 1],
  left: [0, -1],
  down: [1, 0],
  up: [-1, 0],
};

export function GameKakuro(props) {
  const g = useExtra('kakuro');
  const { config, data, setData, challenge, copy, random } = g;
  const [noteMode, setNoteMode] = useState(false);

  const start = () => {
    const puzzle = makeKakuro(config, random);
    setNoteMode(false);
    setData({
      ...initial(),
      phase: 'playing',
      puzzle,
      values: puzzle.cells.map((cell) => cell.given || 0),
      notes: puzzle.cells.map(() => []),
      selected: null,
    });
  };

  const size = data.puzzle?.size || 3;
  const sizing = useBoardSizing(size, { min: 44, max: 64 });
  const cluesVisible = challenge.id !== 'fading-sums' || revealWindow(challenge.seconds, 12, 20, 4);
  const rotateCountdown = challenge.id === 'rotating-sums' ? 20 - (challenge.seconds % 20) : null;

  useUniversityEvent(challenge, 'rotating-sums', 20, data.phase === 'playing', () =>
    setData((old) => ({
      ...old,
      puzzle: rotateKakuro(old.puzzle),
      values: rotate180(old.values),
      notes: old.notes ? rotate180(old.notes) : [],
      selected: old.selected === null ? null : old.values.length - 1 - old.selected,
    }))
  );

  const enter = (value) => {
    const index = data.selected;
    if (data.phase !== 'playing' || index === null || !data.puzzle) return;
    const cell = data.puzzle.cells[index];
    if (!cell?.white || cell.given) return;

    if (noteMode) {
      if (data.values[index]) return;
      const currentNotes = data.notes?.[index] || [];
      const nextCellNotes =
        value === 0
          ? []
          : currentNotes.includes(value)
            ? currentNotes.filter((n) => n !== value)
            : [...currentNotes, value].sort((a, b) => a - b);

      setData({
        ...data,
        notes: (data.notes || data.puzzle.cells.map(() => [])).map((arr, i) =>
          i === index ? nextCellNotes : arr
        ),
        message: '',
      });
      return;
    }

    if (challenge.id === 'permanent-sums' && data.values[index]) return;
    setData({
      ...data,
      values: data.values.map((old, i) => (i === index ? value : old)),
      notes: (data.notes || data.puzzle.cells.map(() => [])).map((arr, i) => (i === index ? [] : arr)),
      message: '',
    });
  };

  const moveSelection = (dr, dc) => {
    if (!data.puzzle || data.selected === null) return;
    let r = Math.floor(data.selected / size) + dr;
    let c = (data.selected % size) + dc;
    while (r >= 0 && r < size && c >= 0 && c < size) {
      const idx = r * size + c;
      if (data.puzzle.cells[idx]?.white && !data.puzzle.cells[idx]?.given) {
        setData({ ...data, selected: idx });
        return;
      }
      r += dr;
      c += dc;
    }
  };

  const check = () => {
    if (kakuroValid(data.puzzle, data.values)) {
      setData(
        finish(
          data,
          'completed',
          copy('Semua jumlah dan kelompok angka cocok.', 'Every sum and digit group is correct.')
        )
      );
    } else {
      setData({
        ...data,
        message: copy(
          'Belum cocok. Isi semua petak, periksa jumlah dan angka berulang dalam kelompok.',
          'Not solved. Fill all cells and check sums and repeated digits in each group.'
        ),
      });
    }
  };

  // Analisis kelompok (run) untuk sorotan aktif, duplikat, dan status jumlah petunjuk
  const boardMeta = useMemo(() => {
    const empty = {
      clueStatus: new Map(),
      duplicateCells: new Set(),
      activeGroupCells: new Set(),
      activeClues: [],
    };
    if (!data.puzzle?.cells || !data.values) return empty;

    const cells = data.puzzle.cells;
    const vals = data.values;
    const clueStatus = new Map();
    const duplicateCells = new Set();
    const activeGroupCells = new Set();
    const activeClues = [];

    cells.forEach((cell, idx) => {
      if (cell.white || !cell.clues?.length) return;
      const r = Math.floor(idx / size);
      const c = idx % size;

      cell.clues.forEach((clue, j) => {
        const delta = DIR_DELTA[clue.dir];
        if (!delta) return;
        const [dr, dc] = delta;
        const runCells = [];
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < size && nc >= 0 && nc < size && cells[nr * size + nc].white) {
          runCells.push(nr * size + nc);
          nr += dr;
          nc += dc;
        }

        let currentSum = 0;
        let filledCount = 0;
        const seen = new Map();
        let hasDup = false;

        for (const cellIdx of runCells) {
          const v = vals[cellIdx];
          if (v > 0) {
            currentSum += v;
            filledCount++;
            if (seen.has(v)) {
              hasDup = true;
              duplicateCells.add(seen.get(v));
              duplicateCells.add(cellIdx);
            } else {
              seen.set(v, cellIdx);
            }
          }
        }

        const isFull = filledCount === runCells.length && runCells.length > 0;
        const isMatched = isFull && currentSum === clue.sum && !hasDup;
        const isExceeded = currentSum > clue.sum || (isFull && currentSum !== clue.sum) || hasDup;

        const key = `${idx}-${j}`;
        const info = {
          key,
          dir: clue.dir,
          target: clue.sum,
          currentSum,
          remaining: clue.sum - currentSum,
          filledCount,
          totalCount: runCells.length,
          isMatched,
          isExceeded,
          hasDup,
        };
        clueStatus.set(key, info);

        if (data.selected !== null && runCells.includes(data.selected)) {
          runCells.forEach((cellIdx) => activeGroupCells.add(cellIdx));
          activeClues.push(info);
        }
      });
    });

    return { clueStatus, duplicateCells, activeGroupCells, activeClues };
  }, [data.puzzle, data.values, data.selected, size]);

  const filledWhite = data.values ? data.values.filter(Boolean).length : 0;
  const totalWhite = data.puzzle ? data.puzzle.cells.filter((c) => c.white).length : 0;

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${filledWhite}/${totalWhite}` }] : []}
    >
      <style>{KAKURO_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Isi 1–9 sesuai jumlah pada arah panah. Angka tidak boleh berulang di satu kelompok. Angka awal terkunci.',
          'Fill 1–9 to match each arrow sum. Digits cannot repeat within a group. Initial digits are locked.'
        )}
      </p>

      {data.puzzle && (
        <div className="kakuro-stage">
          {/* Status Variasi Universitas */}
          {(challenge.id === 'permanent-sums' || challenge.id === 'fading-sums' || rotateCountdown !== null) && (
            <div className="kakuro-hud-row">
              {challenge.id === 'permanent-sums' && (
                <span className="kakuro-variant-chip is-danger">
                  {copy('⚠ Tinta Permanen: angka terisi terkunci', '⚠ Permanent Ink: entered digits lock')}
                </span>
              )}
              {challenge.id === 'fading-sums' && (
                <span className={`kakuro-variant-chip ${cluesVisible ? 'is-info' : 'is-warn'}`}>
                  {cluesVisible
                    ? copy('👁 Jumlah terlihat', '👁 Sums visible')
                    : copy('◌ Jumlah disembunyikan', '◌ Sums hidden')}
                </span>
              )}
              {rotateCountdown !== null && (
                <span className={`kakuro-variant-chip ${rotateCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {copy(`↻ Putar 180° dalam ${rotateCountdown}d`, `↻ Rotate 180° in ${rotateCountdown}s`)}
                </span>
              )}
            </div>
          )}

          {/* Bar Info Kelompok Aktif */}
          <div className="kakuro-active-bar" aria-live="polite">
            {boardMeta.activeClues.length > 0 ? (
              boardMeta.activeClues.map((info) => {
                const statusClass = !cluesVisible
                  ? ''
                  : info.isMatched
                    ? 'is-matched'
                    : info.isExceeded
                      ? 'is-exceeded'
                      : '';
                return (
                  <span key={info.key} className={`kakuro-sum-chip ${statusClass}`}>
                    <b>{ARROWS[info.dir]}</b>{' '}
                    {cluesVisible ? (
                      <>
                        {info.currentSum} / {info.target}
                        {info.isMatched
                          ? ' ✓'
                          : info.remaining > 0
                            ? copy(` (sisa ${info.remaining})`, ` (${info.remaining} left)`)
                            : info.remaining < 0
                              ? copy(` (lebih ${Math.abs(info.remaining)})`, ` (+${Math.abs(info.remaining)} over)`)
                              : ''}
                      </>
                    ) : (
                      <>{info.currentSum} / ?</>
                    )}
                  </span>
                );
              })
            ) : (
              <span className="kakuro-sum-hint">
                {copy(
                  'Pilih petak putih untuk melihat progres jumlah baris & kolomnya.',
                  'Select a white cell to inspect its row & column sum progress.'
                )}
              </span>
            )}
          </div>

          {/* Papan Kakuro */}
          <div
            ref={sizing.ref}
            className="extra-board-scroll kakuro-scroll-wrap"
            role="region"
            tabIndex={0}
            aria-label={copy('Papan Kakuro, geser jika diperlukan', 'Kakuro board, scroll as needed')}
            onKeyDown={(e) => {
              if (/^[1-9]$/.test(e.key)) {
                e.preventDefault();
                enter(Number(e.key));
              } else if (['Backspace', 'Delete'].includes(e.key)) {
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
            }}
          >
            <div className="kakuro-board" style={{ '--size': size, '--cell': `${sizing.cell}px` }}>
              {data.puzzle.cells.map((cell, i) => {
                if (cell.white) {
                  const val = data.values[i];
                  const cellNotes = data.notes?.[i] || [];
                  const isSelected = data.selected === i;
                  const isInGroup = !isSelected && boardMeta.activeGroupCells.has(i);
                  const isDup = boardMeta.duplicateCells.has(i);
                  const isLockedPerm = challenge.id === 'permanent-sums' && Boolean(val);

                  const classNames = [
                    'kakuro-cell',
                    cell.given ? 'given' : '',
                    isSelected ? 'selected' : '',
                    isInGroup ? 'in-group' : '',
                    isDup ? 'is-duplicate' : '',
                    isLockedPerm ? 'is-permanent' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      type="button"
                      key={i}
                      data-kakuro-cell={i}
                      className={classNames}
                      disabled={Boolean(cell.given)}
                      aria-label={copy(`Petak ${i + 1}: ${val || 'kosong'}`, `Cell ${i + 1}: ${val || 'empty'}`)}
                      aria-pressed={isSelected}
                      onClick={() => setData({ ...data, selected: i })}
                    >
                      {val ? (
                        <span className="kakuro-digit">{val}</span>
                      ) : cellNotes.length > 0 ? (
                        <span className="kakuro-notes" aria-hidden="true">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                            <i key={n}>{cellNotes.includes(n) ? n : ''}</i>
                          ))}
                        </span>
                      ) : (
                        ''
                      )}
                    </button>
                  );
                }

                const hasClues = cell.clues && cell.clues.length > 0;
                return (
                  <div
                    key={i}
                    className={`kakuro-clue ${hasClues ? 'has-clues' : 'is-wall'} ${
                      cell.clues?.length === 2 ? 'is-split' : ''
                    }`}
                  >
                    {cell.clues?.map((clue, j) => {
                      const info = boardMeta.clueStatus.get(`${i}-${j}`);
                      const isActive = boardMeta.activeClues.some((a) => a.key === `${i}-${j}`);
                      const statusClass = !cluesVisible
                        ? ''
                        : info?.isMatched
                          ? 'is-matched'
                          : info?.isExceeded
                            ? 'is-exceeded'
                            : '';

                      return (
                        <span
                          key={j}
                          className={`clue-tag dir-${clue.dir} ${statusClass} ${isActive ? 'is-active' : ''}`}
                        >
                          <small>{ARROWS[clue.dir]}</small>
                          <b>{cluesVisible ? clue.sum : '?'}</b>
                        </span>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Toggle Mode Catatan + Keypad */}
          <div className="kakuro-tools">
            <button
              type="button"
              className="ba-button outline kakuro-note-toggle"
              aria-pressed={noteMode}
              onClick={() => setNoteMode((m) => !m)}
            >
              {noteMode ? copy('✎ Catatan: Aktif', '✎ Notes: On') : copy('✎ Catatan: Mati', '✎ Notes: Off')}
            </button>
          </div>

          <NumberKeypad
            value={noteMode ? undefined : data.values?.[data.selected]}
            onChange={enter}
            disabled={data.selected === null}
            copy={copy}
          />

          <button type="button" className="ba-button primary kakuro-check-btn" onClick={check}>
            {copy('Periksa papan', 'Check board')}
          </button>

          <p className="kakuro-hint">
            {copy(
              'Keyboard: 1–9 isi angka · Panah pindah petak · N mode catatan · Backspace hapus.',
              'Keyboard: 1–9 enter digit · Arrows move · N toggle notes · Backspace erase.'
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="kakuro-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameKakuro;
