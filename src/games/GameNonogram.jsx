import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, rotate180 } from '../utils/universityGameplay.js';
import BoardZoom from '../components/BoardZoom.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import RulesModal from '../components/RulesModal.jsx';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { formatMinesweeperTime } from '../utils/minesweeper.js';
import { generateNonogram, nonogramClues } from '../utils/nonogram.js';
import { initialNonogramSession, reduceNonogramSession } from '../utils/boardSessions.js';
import { useArena } from '../context/ArenaContext.jsx';

const NONOGRAM_STYLES = `
.nonogram-gameplay {
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Toolbar Atas */
.nonogram-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.ng-toolbar-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ng-toolbar-info strong {
  font-size: 1.08rem;
  color: var(--uw-text, #0f172a);
}

.ng-toolbar-info small {
  font-size: 0.84rem;
  color: var(--uw-text-muted, #64748b);
}

.nonogram-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.nonogram-tools button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  background: var(--uw-bg, #f8fafc);
  color: var(--uw-text, #1e293b);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.14s ease;
}

.nonogram-tools button:hover {
  background: #e2e8f0;
  border-color: #94a3b8;
}

.nonogram-tools button.active {
  background: #1e293b;
  border-color: #0f172a;
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
}

.nonogram-tools button.is-cross.active {
  background: #dc2626;
  border-color: #b91c1c;
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(220, 38, 38, 0.25);
}

/* Strip HUD Progres, Variasi & Zoom */
.ng-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ng-hud-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ng-progress-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #cbd5e1);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--uw-text, #1e293b);
}

.ng-progress-bar {
  width: 64px;
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.ng-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3b82f6 0%, #6366f1 100%);
  transition: width 0.2s ease;
}

.ng-progress-fill.is-over {
  background: #ef4444;
}

.ng-alert-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.ng-alert-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.ng-alert-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.ng-alert-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* Wadah Scroll & Papan Nonogram */
.ng-board-shell {
  padding: 14px;
  border-radius: 18px;
  background: #e2e8f0;
  border: 2px solid #cbd5e1;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.nonogram-scroll {
  overflow: auto;
  max-height: 580px;
  border-radius: 12px;
  outline: none;
}

.nonogram-wrap {
  display: grid;
  grid-template-columns: auto max-content;
  grid-template-rows: auto max-content;
  width: max-content;
  margin: 0 auto;
  background: #ffffff;
  border: 2px solid #334155;
  border-radius: 12px;
  overflow: hidden;
  user-select: none;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
}

/* Sudut Kiri Atas */
.nonogram-corner {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  border-right: 2px solid #475569;
  border-bottom: 2px solid #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 800;
  color: #64748b;
  padding: 6px;
}

/* Header Petunjuk Kolom */
.nonogram-col-clues {
  display: grid;
  grid-template-columns: repeat(var(--ng-size), var(--ng-cell, 34px));
  background: #f8fafc;
  border-bottom: 2px solid #475569;
}

.ng-clue-col {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 2px;
  padding: 6px 2px 5px;
  border-right: 1px solid #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(0.64rem, calc(var(--ng-cell, 34px) * 0.34), 0.86rem);
  font-weight: 800;
  line-height: 1.15;
  color: #1e293b;
  box-sizing: border-box;
  transition: background-color 0.14s ease, color 0.14s ease;
}

.ng-clue-col:last-child {
  border-right: none;
}

.ng-clue-col.block-right {
  border-right: 2px solid #475569;
}

/* Header Petunjuk Baris */
.nonogram-row-clues {
  display: grid;
  grid-template-rows: repeat(var(--ng-size), var(--ng-cell, 34px));
  background: #f8fafc;
  border-right: 2px solid #475569;
}

.ng-clue-row {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 5px;
  padding: 2px 8px 2px 10px;
  border-bottom: 1px solid #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(0.64rem, calc(var(--ng-cell, 34px) * 0.34), 0.86rem);
  font-weight: 800;
  line-height: 1;
  color: #1e293b;
  box-sizing: border-box;
  transition: background-color 0.14s ease, color 0.14s ease;
}

.ng-clue-row:last-child {
  border-bottom: none;
}

.ng-clue-row.block-bottom {
  border-bottom: 2px solid #475569;
}

/* Status Clue: Hover, Selesai (Matched), & Kelebihan (Over) */
.ng-clue-col.is-active,
.ng-clue-row.is-active {
  background: #e0f2fe;
  color: #0369a1;
}

.ng-clue-col.is-matched,
.ng-clue-row.is-matched {
  background: #ecfdf5;
  color: #059669;
}

.ng-clue-col.is-matched span,
.ng-clue-row.is-matched span {
  opacity: 0.65;
}

.ng-clue-col.is-over,
.ng-clue-row.is-over {
  background: #fef2f2;
  color: #dc2626;
}

/* Grid Petak Utama */
.nonogram-grid {
  display: grid;
  grid-template-columns: repeat(var(--ng-size), var(--ng-cell, 34px));
  grid-template-rows: repeat(var(--ng-size), var(--ng-cell, 34px));
  background: #ffffff;
}

.nonogram-grid .ng-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border: none;
  border-right: 1px solid #cbd5e1;
  border-bottom: 1px solid #cbd5e1;
  border-radius: 0;
  background: #ffffff;
  color: #ef4444;
  font-size: calc(var(--ng-cell, 34px) * 0.54);
  font-weight: 800;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 0.1s ease;
}

.nonogram-grid .ng-cell.is-last-col {
  border-right: none;
}

.nonogram-grid .ng-cell.is-last-row {
  border-bottom: none;
}

.nonogram-grid .ng-cell.block-right {
  border-right: 2px solid #475569;
}

.nonogram-grid .ng-cell.block-bottom {
  border-bottom: 2px solid #475569;
}

/* Sorotan Baris & Kolom (Crosshair) */
.nonogram-grid .ng-cell.is-crosshair:not(.filled) {
  background: #f0f9ff;
}

.nonogram-grid .ng-cell:hover:not(.filled):not(.is-locked) {
  background: #dbeafe;
}

/* Petak Terisi */
.nonogram-grid .ng-cell.filled {
  background: #ffffff;
  padding: 2px;
}

.nonogram-grid .ng-cell.filled::after {
  content: '';
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.2);
  animation: ngCellPop 0.14s ease-out;
}

.nonogram-grid .ng-cell.filled.is-crosshair::after {
  background: linear-gradient(145deg, #334155 0%, #1e293b 100%);
}

@keyframes ngCellPop {
  from { transform: scale(0.75); opacity: 0.6; }
  to { transform: scale(1); opacity: 1; }
}

/* Petak Tanda Kosong (X) */
.nonogram-grid .ng-cell.cross {
  background: #f8fafc;
  color: #94a3b8;
}

.nonogram-grid .ng-cell.cross.is-crosshair {
  background: #e0f2fe;
}

/* Terkunci (Permanent Ink) */
.nonogram-grid .ng-cell.is-locked {
  cursor: default;
}

.nonogram-hint {
  margin: 0;
  text-align: center;
  font-size: 0.8rem;
  color: var(--uw-text-muted, #64748b);
}

@media (max-width: 560px) {
  .nonogram-toolbar {
    padding: 11px 12px;
  }

  .ng-board-shell {
    padding: 8px;
  }

  .ng-clue-row {
    gap: 3px;
    padding: 2px 5px 2px 6px;
  }
}
`;

const random = () => sessionRandom('nonogram');

const BASE = {
  sd: { size: 5, density: 0.4 },
  smp: { size: 8, density: 0.42 },
  sma: { size: 10, density: 0.44 },
  'sma-plus': { size: 15, density: 0.45 },
};
const UNI = {
  hard: { size: 12, density: 0.44 },
  'very-hard': { size: 15, density: 0.45 },
  impossible: { size: 20, density: 0.46 },
};
const UL = { impossible: 'Universitas' };

function cluesEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export default function GameNonogram({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const copy = useCallback((id, en) => (lang === 'en' ? en : id), [lang]);
  const [showRules, setShowRules] = useState(false);
  const [{ state, puzzle, marks, moves }, dispatch] = useReducer(reduceNonogramSession, initialNonogramSession);
  const { restartGameSession } = useArena();
  const [level, setLevel] = useState(() => initialGameSetting('nonogram', 'schoolLevels', 'sd'));
  const [uni, setUni] = useState(() => initialGameSetting('nonogram', 'universityDifficulties', 'hard'));
  const [mode, setMode] = useState('fill');
  const [elapsed, setElapsed] = useState(0);
  const [hoveredCell, setHoveredCell] = useState(null);

  // Ref untuk fitur tarik (drag-to-paint) tanpa mengganggu klik tunggal
  const dragRef = useRef({ active: false, paintMode: 'fill', startIndex: -1, initialMark: 0, hasDragged: false });

  const config = level === 'universitas' ? UNI[uni] : BASE[level];
  const challenge = useUniversityGameplay('nonogram', level, state === 'playing');
  const cluesVisible = challenge.id !== 'hidden-clues' || revealWindow(challenge.seconds, 10, 20, 4);

  useUniversityEvent(challenge, 'rotating-picture', 20, Boolean(puzzle) && state === 'playing', () => {
    const cells = rotate180(puzzle.cells);
    const size = puzzle.size;
    const rows = Array.from({ length: size }, (_, r) => nonogramClues(cells.slice(r * size, (r + 1) * size)));
    const cols = Array.from({ length: size }, (_, c) =>
      nonogramClues(Array.from({ length: size }, (_, r) => cells[r * size + c]))
    );
    dispatch({ type: 'restore', session: { state, puzzle: { ...puzzle, cells, rows, cols }, marks: rotate180(marks), moves } });
  });

  const boardSizing = useBoardSizing(config.size, {
    gutter: config.size >= 20 ? 140 : config.size >= 15 ? 110 : config.size >= 12 ? 90 : 70,
    min: 24,
    max: 52,
  });

  useEffect(() => {
    if (state !== 'playing') return undefined;
    const timer = setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => clearInterval(timer);
  }, [state]);

  // Reset drag saat mouse dilepas di mana saja
  useEffect(() => {
    const stopDrag = () => {
      dragRef.current.active = false;
    };
    window.addEventListener('mouseup', stopDrag);
    return () => window.removeEventListener('mouseup', stopDrag);
  }, []);

  // Pintasan keyboard: F / 1 = Isi, X / 2 = Kosong (X)
  useEffect(() => {
    if (state !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;
      if (e.key === 'f' || e.key === 'F' || e.key === '1') {
        e.preventDefault();
        setMode('fill');
      } else if (e.key === 'x' || e.key === 'X' || e.key === '2') {
        e.preventDefault();
        setMode('cross');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state]);

  const start = useCallback(() => {
    const next = generateNonogram(config.size, config.density, random);
    dispatch({ type: 'start', puzzle: next });
    setElapsed(0);
    setMode('fill');
    setHoveredCell(null);
  }, [config.size, config.density]);

  const setCell = useCallback(
    (index, nextMode = mode) => {
      if (state !== 'playing' || !puzzle || (challenge.id === 'permanent-ink' && marks[index] !== 0)) return;
      dispatch({ type: 'mark', index, mode: nextMode });
    },
    [mode, puzzle, state, challenge.id, marks]
  );

  const applyDragToCell = useCallback(
    (index, paintMode, initialMark) => {
      if (state !== 'playing' || !puzzle) return;
      const cur = marks[index];
      if (challenge.id === 'permanent-ink' && cur !== 0) return;

      const targetVal = paintMode === 'fill' ? 1 : 2;
      const shouldErase = initialMark === targetVal;
      if (shouldErase && cur === targetVal) {
        dispatch({ type: 'mark', index, mode: paintMode });
      } else if (!shouldErase && cur !== targetVal) {
        dispatch({ type: 'mark', index, mode: paintMode });
      }
    },
    [state, puzzle, marks, challenge.id]
  );

  const handleCellMouseDown = useCallback(
    (e, index) => {
      if (e.button !== 0 || state !== 'playing') return;
      dragRef.current = {
        active: true,
        paintMode: mode,
        startIndex: index,
        initialMark: marks[index] || 0,
        hasDragged: false,
      };
    },
    [mode, marks, state]
  );

  const handleCellMouseEnter = useCallback(
    (index) => {
      setHoveredCell(index);
      const drag = dragRef.current;
      if (!drag.active || index === drag.startIndex) return;
      if (!drag.hasDragged) {
        drag.hasDragged = true;
        applyDragToCell(drag.startIndex, drag.paintMode, drag.initialMark);
      }
      applyDragToCell(index, drag.paintMode, drag.initialMark);
    },
    [applyDragToCell]
  );

  const handleCellClick = useCallback(
    (index) => {
      if (dragRef.current.hasDragged) {
        dragRef.current.hasDragged = false;
        return;
      }
      setCell(index);
    },
    [setCell]
  );

  const restart = () => {
    restartGameSession('nonogram');
    start();
  };

  // Analisis status tiap baris & kolom terhadap clue
  const lineStatus = useMemo(() => {
    if (!puzzle) return { rows: [], cols: [] };
    const size = puzzle.size;

    const rowStates = puzzle.rows.map((clue, r) => {
      const slice = marks.slice(r * size, (r + 1) * size).map((v) => v === 1);
      const curClue = nonogramClues(slice);
      const filledCount = slice.filter(Boolean).length;
      const targetSum = clue.reduce((a, b) => a + b, 0);
      return {
        matched: cluesEqual(curClue, clue),
        over: filledCount > targetSum,
      };
    });

    const colStates = puzzle.cols.map((clue, c) => {
      const slice = Array.from({ length: size }, (_, r) => marks[r * size + c] === 1);
      const curClue = nonogramClues(slice);
      const filledCount = slice.filter(Boolean).length;
      const targetSum = clue.reduce((a, b) => a + b, 0);
      return {
        matched: cluesEqual(curClue, clue),
        over: filledCount > targetSum,
      };
    });

    return { rows: rowStates, cols: colStates };
  }, [puzzle, marks]);

  const filled = marks.filter((v) => v === 1).length;
  const target = puzzle?.cells.filter(Boolean).length || 0;
  const fillPct = target > 0 ? Math.min(100, Math.round((filled / target) * 100)) : 0;

  const hoveredRow = hoveredCell !== null && puzzle ? Math.floor(hoveredCell / puzzle.size) : -1;
  const hoveredCol = hoveredCell !== null && puzzle ? hoveredCell % puzzle.size : -1;

  const grid = useMemo(() => {
    if (!puzzle) return null;
    const size = puzzle.size;
    const useBlocks = size > 5;

    return (
      <div
        className="nonogram-wrap"
        data-size={size}
        style={{ '--ng-size': size, '--ng-cell': `${boardSizing.cell}px` }}
        onMouseLeave={() => setHoveredCell(null)}
      >
        <div className="nonogram-corner" aria-hidden="true">
          {size}×{size}
        </div>

        <div className="nonogram-col-clues">
          {puzzle.cols.map((clue, c) => {
            const st = lineStatus.cols[c];
            const isBlockRight = useBlocks && (c + 1) % 5 === 0 && c + 1 < size;
            const classes = [
              'ng-clue-col',
              c === hoveredCol ? 'is-active' : '',
              cluesVisible && st?.matched ? 'is-matched' : '',
              cluesVisible && st?.over ? 'is-over' : '',
              isBlockRight ? 'block-right' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div key={c} className={classes}>
                {clue.map((n, j) => (
                  <span key={j}>{cluesVisible ? n : '·'}</span>
                ))}
              </div>
            );
          })}
        </div>

        <div className="nonogram-row-clues">
          {puzzle.rows.map((clue, r) => {
            const st = lineStatus.rows[r];
            const isBlockBottom = useBlocks && (r + 1) % 5 === 0 && r + 1 < size;
            const classes = [
              'ng-clue-row',
              r === hoveredRow ? 'is-active' : '',
              cluesVisible && st?.matched ? 'is-matched' : '',
              cluesVisible && st?.over ? 'is-over' : '',
              isBlockBottom ? 'block-bottom' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div key={r} className={classes}>
                {clue.map((n, j) => (
                  <span key={j}>{cluesVisible ? n : '·'}</span>
                ))}
              </div>
            );
          })}
        </div>

        <div className="nonogram-grid">
          {marks.map((value, index) => {
            const r = Math.floor(index / size);
            const c = index % size;
            const isBlockRight = useBlocks && (c + 1) % 5 === 0 && c + 1 < size;
            const isBlockBottom = useBlocks && (r + 1) % 5 === 0 && r + 1 < size;
            const isCrosshair = hoveredCell !== null && (r === hoveredRow || c === hoveredCol);
            const isLocked = challenge.id === 'permanent-ink' && value !== 0;

            const classes = [
              'ng-cell',
              value === 1 ? 'filled' : value === 2 ? 'cross' : '',
              isCrosshair ? 'is-crosshair' : '',
              isBlockRight ? 'block-right' : '',
              isBlockBottom ? 'block-bottom' : '',
              c === size - 1 ? 'is-last-col' : '',
              r === size - 1 ? 'is-last-row' : '',
              isLocked ? 'is-locked' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                type="button"
                key={index}
                className={classes}
                aria-label={`${copy('Petak', 'Cell')} ${index + 1}`}
                aria-pressed={value === 1}
                onMouseDown={(e) => handleCellMouseDown(e, index)}
                onMouseEnter={() => handleCellMouseEnter(index)}
                onClick={() => handleCellClick(index)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setCell(index, 'cross');
                }}
              >
                {value === 2 ? '×' : ''}
              </button>
            );
          })}
        </div>
      </div>
    );
  }, [
    puzzle,
    marks,
    boardSizing.cell,
    cluesVisible,
    lineStatus,
    hoveredCell,
    hoveredRow,
    hoveredCol,
    challenge.id,
    copy,
    handleCellMouseDown,
    handleCellMouseEnter,
    handleCellClick,
    setCell,
  ]);

  const uniLabel = UL[uni] || uni;
  const rotateCountdown = challenge.id === 'rotating-picture' ? 20 - (challenge.seconds % 20) : null;

  const descriptions = {
    sd: copy('5×5 · Belajar membaca petunjuk baris dan kolom.', '5×5 · Learn row and column clues.'),
    smp: copy('8×8 · Pola lebih rapat dengan kombinasi clue yang beragam.', '8×8 · Denser patterns with varied clues.'),
    sma: copy('10×10 · Membutuhkan deduksi silang yang lebih teliti.', '10×10 · Requires more careful cross-deduction.'),
    'sma-plus': copy('15×15 · Papan besar dengan blok 5×5 untuk deduksi mendalam.', '15×15 · Large board with 5×5 blocks for deep deduction.'),
    universitas: copy(
      `${config.size}×${config.size} · ${uniLabel} · Puzzle besar untuk deduksi berlapis.`,
      `${config.size}×${config.size} · ${uniLabel} · Large puzzle for layered deduction.`
    ),
  };

  const rules =
    lang === 'en'
      ? [
          'Fill cells so every row and column matches its numeric clues.',
          'Each clue gives the lengths of consecutive filled groups in order.',
          'Use X marks for cells you have proven are empty.',
          'The puzzle completes automatically when every row and column matches its clues; equivalent solutions are accepted.',
          'Every new game generates a fresh randomized hidden pattern. Choose SD, SMP, SMA, SMA+, or Universitas; Universitas adds a random gameplay rule.',
        ]
      : [
          'Isi petak hingga setiap baris dan kolom sesuai petunjuk angkanya.',
          'Setiap angka menunjukkan panjang kelompok petak isi yang berurutan.',
          'Gunakan tanda X untuk petak yang sudah pasti kosong.',
          'Puzzle selesai otomatis ketika seluruh baris dan kolom sesuai clue; solusi setara juga diterima.',
          'Setiap game baru menghasilkan pola tersembunyi acak yang baru. Tersedia lima tingkat: SD, SMP, SMA, SMA+, Universitas.',
        ];

  const stats =
    state === 'playing' ? (
      <>
        <span>
          <Icon name="clock" size={14} />
          {formatMinesweeperTime(elapsed)}
        </span>
        <span>
          <Icon name="grid" size={14} />
          {filled}/{target}
        </span>
      </>
    ) : null;

  useGameCheckpoint(
    'nonogram',
    { level, uni, mode, elapsed, session: { state, puzzle, marks, moves } },
    (saved) => {
      setLevel(saved.level);
      setUni(saved.uni);
      setMode(saved.mode);
      setElapsed(saved.elapsed);
      dispatch({ type: 'restore', session: saved.session });
    },
    state === 'playing',
    state === 'playing'
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="nonogram"
      lang={lang}
      state={state}
      level={level}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={stats}
    >
      <style>{NONOGRAM_STYLES}</style>

      {state === 'setup' && (
        <SetupCard
          heading={copy('Pilih puzzle Nonogram', 'Choose your Nonogram')}
          schoolLevel={level}
          onLevelChange={setLevel}
          desc={descriptions[level]}
          lang={lang}
          badge={`${config.size}×${config.size}${level === 'universitas' ? ` · ${uniLabel}` : ''}`}
        >
          <button className="uw-btn uw-btn-primary" onClick={start}>
            <Icon name="play" size={16} />
            {copy('Mulai puzzle', 'Start puzzle')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.('tips-nonogram')} />
        </SetupCard>
      )}

      {state === 'playing' && (
        <div className="nonogram-gameplay">
          <div className="nonogram-toolbar">
            <div className="ng-toolbar-info">
              <span className="play-kicker">NONOGRAM</span>
              <strong>
                {config.size}×{config.size}
                {level === 'universitas' ? ` · ${uniLabel}` : ''}
              </strong>
              <small>
                {copy('Isi petak yang pasti, tandai X untuk yang kosong.', 'Fill proven cells and mark empty ones with X.')}
              </small>
            </div>

            <div className="nonogram-tools" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>
              <button
                type="button"
                className={mode === 'fill' ? 'active' : ''}
                aria-pressed={mode === 'fill'}
                onClick={() => setMode('fill')}
              >
                <Icon name="grid" size={15} />
                {copy('Isi', 'Fill')}
              </button>
              <button
                type="button"
                className={`is-cross ${mode === 'cross' ? 'active' : ''}`}
                aria-pressed={mode === 'cross'}
                onClick={() => setMode('cross')}
              >
                × {copy('Kosong', 'Empty')}
              </button>
              <button type="button" onClick={restart}>
                <Icon name="refresh" size={15} />
                {copy('Baru', 'New')}
              </button>
            </div>
          </div>

          {/* Strip HUD Progres, Variasi Universitas, dan Zoom */}
          <div className="ng-hud-strip">
            <div className="ng-hud-left">
              <span className="ng-progress-chip">
                <span>
                  {copy('Terisi', 'Filled')}: {filled}/{target}
                </span>
                <span className="ng-progress-bar" aria-hidden="true">
                  <span
                    className={`ng-progress-fill ${filled > target ? 'is-over' : ''}`}
                    style={{ width: `${fillPct}%` }}
                  />
                </span>
              </span>

              {challenge.id === 'permanent-ink' && (
                <span className="ng-alert-chip is-danger">
                  {copy('⚠ Tinta Permanen: tanda terkunci', '⚠ Permanent Ink: marks locked')}
                </span>
              )}
              {challenge.id === 'hidden-clues' && (
                <span className={`ng-alert-chip ${cluesVisible ? 'is-info' : 'is-warn'}`}>
                  {cluesVisible
                    ? copy('👁 Petunjuk terlihat', '👁 Clues visible')
                    : copy('◌ Petunjuk tersembunyi', '◌ Clues hidden')}
                </span>
              )}
              {rotateCountdown !== null && (
                <span className={`ng-alert-chip ${rotateCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {copy(`↻ Putar 180° dalam ${rotateCountdown}d`, `↻ Rotate 180° in ${rotateCountdown}s`)}
                </span>
              )}
            </div>

            <BoardZoom value={boardSizing.zoom} onChange={boardSizing.setZoom} lang={lang} />
          </div>

          <div className="ng-board-shell">
            <div
              ref={boardSizing.ref}
              className="nonogram-scroll"
              tabIndex={0}
              role="region"
              aria-label={copy('Papan Nonogram, geser untuk melihat seluruh petak', 'Nonogram board, scroll to see all cells')}
            >
              {grid}
            </div>
          </div>

          <p className="nonogram-hint">
            {copy(
              'Desktop: klik/tarik = mode aktif · klik kanan = X · F/X: ganti mode. Mobile: tombol Isi/Kosong.',
              'Desktop: click/drag = active mode · right-click = X · F/X: switch mode. Mobile: Fill/Empty buttons.'
            )}
          </p>
        </div>
      )}

      {state === 'ended' && (
        <SoloEndCard
          heading={copy('Gambar tersembunyi terpecahkan!', 'Hidden picture solved!')}
          subtext={copy('Semua petunjuk baris dan kolom sudah konsisten.', 'Every row and column clue is now consistent.')}
          onBack={onBack}
          onPlayAgain={start}
          lang={lang}
          stats={[
            { label: copy('Waktu', 'Time'), value: formatMinesweeperTime(elapsed) },
            { label: copy('Langkah', 'Moves'), value: moves },
            { label: copy('Ukuran', 'Size'), value: `${config.size}×${config.size}` },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => dispatch({ type: 'setup' })}>
            {copy('Ganti tingkat kesulitan', 'Change difficulty')}
          </button>
        </SoloEndCard>
      )}

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} gameName="Nonogram" ruleList={rules} />
    </GameScreen>
  );
}
