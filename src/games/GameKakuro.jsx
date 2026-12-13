import React, { useMemo, useState } from 'react';
import { ExtraFrame, NumberKeypad, finish, initial, useExtra } from './extraShared.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, rotate180 } from '../utils/universityGameplay.js';
import { kakuroValid, makeKakuro, rotateKakuro } from '../utils/kakuro.js';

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
      <p className="extra-instruction">
        {copy(
          'Isi 1–9 sesuai jumlah pada arah panah. Angka tidak boleh berulang di satu kelompok. Angka awal terkunci.',
          'Fill 1–9 to match each arrow sum. Digits cannot repeat within a group. Initial digits are locked.'
        )}
      </p>

      {data.puzzle && (
        <div className="kakuro-stage">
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
        </div>
      )}

      {data.message && <p role="alert">{data.message}</p>}
    </ExtraFrame>
  );
}

export default GameKakuro;
