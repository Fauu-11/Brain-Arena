import { useUniversityGameplay } from '../hooks/useUniversityGameplay.js';
import { revealWindow } from '../utils/universityGameplay.js';
import BoardZoom from '../components/BoardZoom.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { challengeOpeningIndex } from '../utils/minesweeper.js';
import { mulberry32, challengeSeed } from '../utils/competitive.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import RulesModal from '../components/RulesModal.jsx';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useArena } from '../context/ArenaContext.jsx';
import { chordReveal, createMinefield, formatMinesweeperTime, revealArea } from '../utils/minesweeper.js';

const MINESWEEPER_STYLES = `
.ms-gameplay {
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Toolbar Utama */
.ms-toolbar {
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

.ms-toolbar-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ms-toolbar-copy strong {
  font-size: 1.08rem;
  color: var(--uw-text, #0f172a);
}

.ms-toolbar-copy small {
  font-size: 0.84rem;
  color: var(--uw-text-muted, #64748b);
}

.ms-toolbar-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ms-flag-mode,
.ms-small-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 13px;
  border-radius: 10px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  background: var(--uw-bg, #f8fafc);
  color: var(--uw-text, #1e293b);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.ms-flag-mode:hover:not(:disabled),
.ms-small-button:hover:not(:disabled) {
  background: #e2e8f0;
  border-color: #94a3b8;
}

.ms-flag-mode.active {
  background: #dc2626;
  border-color: #b91c1c;
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(220, 38, 38, 0.28);
}

.ms-flag-mode:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Strip HUD Metrik, Variasi & Zoom */
.ms-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 14px;
  background: #0f172a;
  border: 1.5px solid #334155;
  color: #f8fafc;
}

.ms-counters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ms-digital-box {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 9px;
  background: #1e293b;
  border: 1px solid #475569;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.96rem;
  font-weight: 800;
  color: #38bdf8;
}

.ms-digital-box.is-mines {
  color: #f87171;
}

.ms-digital-box.is-progress {
  color: #34d399;
}

.ms-progress-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 130px;
  flex: 1;
  max-width: 240px;
}

.ms-progress-track {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.ms-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #10b981 0%, #34d399 100%);
  transition: width 0.2s ease;
}

.ms-progress-pct {
  font-size: 0.78rem;
  font-weight: 800;
  color: #cbd5e1;
  min-width: 34px;
  text-align: right;
}

.ms-variant-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ms-variant-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ms-alert-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.ms-alert-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.ms-alert-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.ms-alert-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* Wadah Papan Minesweeper */
.ms-board-shell {
  padding: 12px;
  border-radius: 18px;
  background: #cbd5e1;
  border: 2px solid #94a3b8;
  box-shadow: inset 0 2px 6px rgba(15, 23, 42, 0.12), 0 8px 20px rgba(15, 23, 42, 0.08);
}

.ms-board-scroll {
  overflow: auto;
  max-height: 540px;
  border-radius: 10px;
  outline: none;
}

.ms-board-shell .ms-board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--ms-cols), var(--ms-cell, 34px));
  grid-auto-rows: var(--ms-cell, 34px);
  gap: 2px;
  width: max-content;
  margin: 0 auto;
  padding: 4px;
  border-radius: 10px;
  background: #94a3b8;
  user-select: none;
  touch-action: manipulation;
}

/* Petak Minesweeper */
.ms-board-shell .ms-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: 6px;
  background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
  border: 1px solid #94a3b8;
  border-top-color: #ffffff;
  border-left-color: #ffffff;
  box-shadow: inset -1px -2px 0 rgba(100, 116, 139, 0.35);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: calc(var(--ms-cell, 34px) * 0.52);
  font-weight: 800;
  line-height: 1;
  color: #1e293b;
  cursor: pointer;
  transition: transform 0.08s ease, background-color 0.12s ease, box-shadow 0.12s ease;
}

.ms-board-shell .ms-cell:hover:not(.open) {
  background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
}

.ms-board-shell .ms-cell:active:not(.open) {
  transform: scale(0.94);
}

/* Petak Pembuka Khusus Challenge */
.ms-board-shell .ms-cell.ms-challenge-start {
  background: linear-gradient(145deg, #dbeafe 0%, #bfdbfe 100%);
  border: 2px solid #2563eb;
  color: #1d4ed8;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.25);
  animation: msStartPulse 1.5s ease-in-out infinite;
}

@keyframes msStartPulse {
  0%, 100% { box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.25); }
  50% { box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.35); }
}

/* Petak Berbendera */
.ms-board-shell .ms-cell.flagged {
  background: linear-gradient(180deg, #fef2f2 0%, #fee2e2 100%);
  border-color: #fca5a5;
  color: #dc2626;
}

/* Petak Terbuka */
.ms-board-shell .ms-cell.open {
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  box-shadow: none;
  cursor: default;
}

.ms-board-shell .ms-cell.open.can-chord {
  cursor: pointer;
}

.ms-board-shell .ms-cell.open.can-chord:hover {
  background: #e2e8f0;
}

/* Ranjau Terkena */
.ms-board-shell .ms-cell.mine-hit {
  background: linear-gradient(145deg, #ef4444 0%, #b91c1c 100%);
  border-color: #7f1d1d;
  color: #ffffff;
}

/* Palet Warna Angka Klasik */
.ms-board-shell .ms-cell.n-one { color: #2563eb; }
.ms-board-shell .ms-cell.n-two { color: #16a34a; }
.ms-board-shell .ms-cell.n-three { color: #dc2626; }
.ms-board-shell .ms-cell.n-four { color: #4338ca; }
.ms-board-shell .ms-cell.n-five { color: #991b1b; }
.ms-board-shell .ms-cell.n-six { color: #0d9488; }
.ms-board-shell .ms-cell.n-seven { color: #1e293b; }
.ms-board-shell .ms-cell.n-eight { color: #64748b; }

/* Angka Disembunyikan (fading-numbers) */
.ms-board-shell .ms-cell.is-hidden-num {
  color: #94a3b8;
}

/* Overlay Jeda */
.ms-pause-cover {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: rgba(15, 23, 42, 0.84);
  backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #f8fafc;
  z-index: 5;
}

.ms-pause-cover strong {
  font-size: 1.15rem;
}

.ms-pause-cover span {
  font-size: 0.86rem;
  color: #cbd5e1;
}

/* Legenda Bawah */
.ms-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.83rem;
  color: var(--uw-text-muted, #475569);
}

.ms-legend > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
}

.ms-legend-cell.covered {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
  border: 1px solid #94a3b8;
}

.ms-legend-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #16a34a;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 800;
  font-size: 0.78rem;
}

.ms-legend small {
  width: 100%;
  font-size: 0.78rem;
  color: #64748b;
}

@media (max-width: 560px) {
  .ms-toolbar {
    padding: 11px 12px;
  }

  .ms-hud-strip {
    padding: 9px 10px;
  }

  .ms-board-shell {
    padding: 7px;
  }
}
`;

const random = () => sessionRandom('minesweeper');

const BASE_LEVELS = {
  sd: { rows: 9, cols: 9, mines: 10, cell: 38 },
  smp: { rows: 12, cols: 12, mines: 20, cell: 34 },
  sma: { rows: 16, cols: 16, mines: 40, cell: 30 },
  'sma-plus': { rows: 16, cols: 30, mines: 99, cell: 26 },
};
const UNIVERSITY_LEVELS = {
  hard: { rows: 16, cols: 30, mines: 99, cell: 26 },
  'very-hard': { rows: 20, cols: 30, mines: 150, cell: 24 },
  impossible: { rows: 24, cols: 36, mines: 240, cell: 22 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

const NUMBER_CLASS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

export default function GameMinesweeper({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const { restartGameSession, currentSession, setNotice } = useArena();
  const copy = useCallback((id, en) => (lang === 'en' ? en : id), [lang]);
  const [showRules, setShowRules] = useState(false);
  const [gameState, setGameState] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('minesweeper', 'schoolLevels', 'sd'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('minesweeper', 'universityDifficulties', 'hard')
  );
  const [board, setBoard] = useState([]);
  const [revealed, setRevealed] = useState(() => new Set());
  const [flags, setFlags] = useState(() => new Set());
  const [hasStarted, setHasStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flagMode, setFlagMode] = useState(false);
  const [outcome, setOutcome] = useState(null);
  const longPressTimer = useRef(null);
  const longPressTriggered = useRef(null);

  const config =
    schoolLevel === 'universitas'
      ? UNIVERSITY_LEVELS[universityDifficulty]
      : BASE_LEVELS[schoolLevel] || BASE_LEVELS.sd;
  const challenge = useUniversityGameplay('minesweeper', schoolLevel, gameState === 'playing' && hasStarted && !paused);
  const numbersVisible = challenge.id !== 'fading-numbers' || revealWindow(challenge.seconds, 8, 20, 4);
  const boardSizing = useBoardSizing(config.cols, { gap: 2, gutter: 14, min: 24, max: 44 });
  const totalCells = config.rows * config.cols;
  const fixedOpening = challengeOpeningIndex(config.rows, config.cols, currentSession?.challengeCode || '');

  useEffect(() => {
    const node = boardSizing.element;
    if (!node || hasStarted || fixedOpening === null) return;
    node.scrollTo({
      left: Math.max(0, ((fixedOpening % config.cols) + 0.5) * (boardSizing.cell + 2) - node.clientWidth / 2),
      top: Math.max(0, (Math.floor(fixedOpening / config.cols) + 0.5) * (boardSizing.cell + 2) - node.clientHeight / 2),
      behavior: 'instant',
    });
  }, [boardSizing.element, boardSizing.cell, fixedOpening, config.cols, hasStarted]);

  const safeCells = totalCells - config.mines;
  const revealedSafeCount = useMemo(
    () => (board.length ? [...revealed].filter((index) => !board[index]?.mine).length : 0),
    [board, revealed]
  );

  useEffect(() => {
    if (gameState !== 'playing' || !hasStarted || paused) return undefined;
    const timer = setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [gameState, hasStarted, paused]);

  useEffect(() => {
    if (gameState !== 'playing') return undefined;
    const onKeyDown = (event) => {
      if (document.querySelector('dialog[open]')) return;
      const el = event.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;
      if ((event.key === 'f' || event.key === 'F') && challenge.id !== 'no-flags') {
        event.preventDefault();
        setFlagMode((v) => !v);
      } else if (event.key === 'p' || event.key === 'P') {
        event.preventDefault();
        setPaused((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, challenge.id]);

  useEffect(
    () => () => {
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
    },
    []
  );

  const rules =
    lang === 'en'
      ? [
          'Open every safe cell without triggering a mine. Numbers show how many mines touch that cell.',
          'Your first opened cell is always safe. Its surrounding cells are also protected whenever the board density allows it.',
          'Click or tap to open a cell. Right-click on desktop, long-press on touch screens, or use Flag Mode to place a flag.',
          'Opening a blank cell automatically reveals the connected safe area around it.',
          'If a revealed number has exactly the same number of adjacent flags, tap it again to open the remaining neighboring cells.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
        ]
      : [
          'Buka semua petak aman tanpa mengenai ranjau. Angka menunjukkan jumlah ranjau yang bersentuhan dengan petak tersebut.',
          'Petak pertama yang dibuka selalu aman. Area di sekitarnya juga diamankan selama kepadatan papan memungkinkan.',
          'Klik atau ketuk untuk membuka petak. Klik kanan di desktop, tekan lama di layar sentuh, atau gunakan Mode Bendera untuk memasang bendera.',
          'Membuka petak kosong akan otomatis membuka area aman yang saling terhubung.',
          'Jika angka yang sudah terbuka memiliki jumlah bendera di sekeliling yang tepat, ketuk angka itu lagi untuk membuka tetangganya.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
        ];

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const descriptions = {
    sd: copy('9×9 · 10 ranjau · Cocok untuk mengenal pola angka dan area aman.', '9×9 · 10 mines · Learn the number patterns and safe-area logic.'),
    smp: copy('12×12 · 20 ranjau · Papan lebih luas dengan keputusan bendera yang lebih penting.', '12×12 · 20 mines · A wider board where flag decisions matter more.'),
    sma: copy('16×16 · 40 ranjau · Butuh pembacaan pola dan manajemen risiko yang konsisten.', '16×16 · 40 mines · Requires consistent pattern reading and risk management.'),
    'sma-plus': copy('16×30 · 99 ranjau · Papan standar ahli dengan kepadatan ranjau tinggi.', '16×30 · 99 mines · Classic expert board with high mine density.'),
    universitas: copy(
      `${config.rows}×${config.cols} · ${config.mines} ranjau · ${uniLabel} · Papan Universitas diacak setiap sesi.`,
      `${config.rows}×${config.cols} · ${config.mines} mines · ${uniLabel} · Universitas board is randomized every run.`
    ),
  };

  const startGame = useCallback(() => {
    setBoard([]);
    setRevealed(new Set());
    setFlags(new Set());
    setHasStarted(false);
    setElapsed(0);
    setPaused(false);
    setFlagMode(false);
    setOutcome(null);
    setGameState('playing');
  }, []);

  const finishGame = useCallback((result, nextRevealed) => {
    setRevealed(nextRevealed);
    setOutcome(result);
    setPaused(false);
    setGameState('ended');
  }, []);

  const evaluateReveal = useCallback(
    (activeBoard, nextRevealed) => {
      const exploded = [...nextRevealed].some((index) => activeBoard[index]?.mine);
      if (exploded) {
        finishGame('lost', nextRevealed);
        return;
      }
      if (nextRevealed.size >= safeCells) finishGame('won', nextRevealed);
      else setRevealed(nextRevealed);
    },
    [finishGame, safeCells]
  );

  const openCell = useCallback(
    (index) => {
      if (gameState !== 'playing' || paused || flags.has(index)) return;
      let activeBoard = board;
      if (!hasStarted) {
        if (fixedOpening !== null && index !== fixedOpening) {
          setNotice(copy('Mulai dari petak bertanda untuk challenge yang sama.', 'Start from the marked cell for this challenge.'));
          return;
        }
        activeBoard = createMinefield(
          config.rows,
          config.cols,
          config.mines,
          index,
          fixedOpening === null ? random : mulberry32(challengeSeed(currentSession.challengeCode))
        );
        setBoard(activeBoard);
        setHasStarted(true);
      }
      if (!activeBoard[index]) return;
      if (revealed.has(index)) {
        const chorded = chordReveal(activeBoard, config.rows, config.cols, index, revealed, flags);
        evaluateReveal(activeBoard, chorded);
        return;
      }
      const next = revealArea(activeBoard, config.rows, config.cols, index, revealed, flags);
      evaluateReveal(activeBoard, next);
    },
    [gameState, paused, flags, board, hasStarted, config, revealed, evaluateReveal, fixedOpening, setNotice, currentSession, copy]
  );

  const toggleFlag = useCallback(
    (index) => {
      if (gameState !== 'playing' || paused || revealed.has(index)) return;
      if (challenge.id === 'no-flags') return;
      if (challenge.id === 'precise-flags') {
        if (!hasStarted) {
          setNotice(copy('Buka petak pertama sebelum memasang bendera.', 'Open the first cell before flagging.'));
          return;
        }
        if (!revealed.has(index) && !flags.has(index) && board[index] && !board[index].mine) {
          challenge.fail({ id: 'Bendera dipasang pada petak aman.', en: 'A flag was placed on a safe cell.' });
          return;
        }
      }
      if (gameState !== 'playing' || paused || revealed.has(index) || (!hasStarted && index === fixedOpening)) return;
      setFlags((previous) => {
        const next = new Set(previous);
        if (next.has(index)) next.delete(index);
        else if (next.size < config.mines) next.add(index);
        return next;
      });
    },
    [gameState, paused, revealed, config.mines, hasStarted, fixedOpening, challenge, flags, board, setNotice, copy]
  );

  const handlePrimary = useCallback(
    (index) => {
      if (longPressTriggered.current === index) {
        longPressTriggered.current = null;
        return;
      }
      if (flagMode) toggleFlag(index);
      else openCell(index);
    },
    [flagMode, toggleFlag, openCell]
  );

  const onPointerDown = useCallback(
    (event, index) => {
      if (event.pointerType === 'mouse') return;
      longPressTriggered.current = null;
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
      longPressTimer.current = setTimeout(() => {
        longPressTriggered.current = index;
        toggleFlag(index);
      }, 520);
    },
    [toggleFlag]
  );

  const stopLongPress = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = null;
  }, []);

  const iconSizeFlag = Math.max(12, Math.round(boardSizing.cell * 0.48));
  const iconSizeMine = Math.max(13, Math.round(boardSizing.cell * 0.52));

  const boardCells = useMemo(
    () =>
      Array.from({ length: totalCells }, (_, index) => {
        const cell = board[index] || { mine: false, adjacent: 0 };
        const isOpen = revealed.has(index);
        const isFlagged = flags.has(index);
        const row = Math.floor(index / config.cols) + 1;
        const col = (index % config.cols) + 1;

        let aria = copy(`Baris ${row}, kolom ${col}, tertutup`, `Row ${row}, column ${col}, covered`);
        if (isFlagged) aria = copy(`Baris ${row}, kolom ${col}, berbendera`, `Row ${row}, column ${col}, flagged`);
        if (isOpen && cell.mine) aria = copy(`Baris ${row}, kolom ${col}, ranjau`, `Row ${row}, column ${col}, mine`);
        else if (isOpen) {
          aria = copy(
            `Baris ${row}, kolom ${col}, ${numbersVisible ? cell.adjacent || 'kosong' : 'angka disembunyikan'}`,
            `Row ${row}, column ${col}, ${numbersVisible ? cell.adjacent || 'empty' : 'number hidden'}`
          );
        }

        const numColorClass =
          isOpen && cell.adjacent > 0
            ? numbersVisible
              ? `n-${NUMBER_CLASS[cell.adjacent]}`
              : 'is-hidden-num'
            : '';

        return (
          <button
            type="button"
            key={index}
            data-ms-cell="true"
            className={`ms-cell ${!hasStarted && index === fixedOpening ? 'ms-challenge-start' : ''} ${
              isOpen ? 'open' : ''
            } ${isOpen && cell.adjacent > 0 ? 'can-chord' : ''} ${isFlagged ? 'flagged' : ''} ${
              isOpen && cell.mine ? 'mine-hit' : ''
            } ${numColorClass}`}
            aria-label={!hasStarted && index === fixedOpening ? `${aria}, ${copy('Mulai di sini', 'Start here')}` : aria}
            aria-pressed={isFlagged}
            onClick={() => handlePrimary(index)}
            onContextMenu={(event) => {
              event.preventDefault();
              if (longPressTriggered.current === index) return;
              toggleFlag(index);
            }}
            onPointerDown={(event) => onPointerDown(event, index)}
            onPointerUp={stopLongPress}
            onPointerCancel={stopLongPress}
            onPointerLeave={stopLongPress}
          >
            {!hasStarted && index === fixedOpening ? <span aria-hidden="true">◎</span> : null}
            {isFlagged ? (
              <Icon name="flag" size={iconSizeFlag} />
            ) : isOpen && cell.mine ? (
              <Icon name="mine" size={iconSizeMine} />
            ) : isOpen && cell.adjacent > 0 ? (
              <span>{numbersVisible ? cell.adjacent : '·'}</span>
            ) : null}
          </button>
        );
      }),
    [
      totalCells,
      board,
      revealed,
      flags,
      config.cols,
      copy,
      handlePrimary,
      toggleFlag,
      onPointerDown,
      stopLongPress,
      hasStarted,
      fixedOpening,
      numbersVisible,
      iconSizeFlag,
      iconSizeMine,
    ]
  );

  const minesRemaining = Math.max(0, config.mines - flags.size);
  const progressPct = safeCells > 0 ? Math.min(100, Math.round((revealedSafeCount / safeCells) * 100)) : 0;

  const stats =
    gameState === 'playing' ? (
      <>
        <span>
          <Icon name="clock" size={14} />
          {formatMinesweeperTime(elapsed)}
        </span>
        <span>
          <Icon name="mine" size={14} />
          {minesRemaining}
        </span>
        <span>
          <Icon name="flag" size={14} />
          {flags.size}
        </span>
      </>
    ) : null;

  useGameCheckpoint(
    'minesweeper',
    { gameState, schoolLevel, universityDifficulty, board, revealed, flags, hasStarted, elapsed, paused, flagMode, outcome },
    (saved) => {
      setGameState(saved.gameState);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setBoard(saved.board);
      setRevealed(saved.revealed);
      setFlags(saved.flags);
      setHasStarted(saved.hasStarted);
      setElapsed(saved.elapsed);
      setPaused(saved.paused);
      setFlagMode(saved.flagMode);
      setOutcome(saved.outcome);
    },
    gameState === 'playing',
    gameState === 'playing' && hasStarted && !paused
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="minesweeper"
      lang={lang}
      state={gameState}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={stats}
    >
      <style>{MINESWEEPER_STYLES}</style>

      {gameState === 'setup' && (
        <SetupCard
          heading={copy('Pilih papan Minesweeper', 'Choose your Minesweeper board')}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={descriptions[schoolLevel]}
          lang={lang}
          badge={`${config.rows}×${config.cols} · ${config.mines} ${copy('ranjau', 'mines')}${
            schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''
          }`}
        >
          <button className="uw-btn uw-btn-primary" onClick={startGame}>
            <Icon name="play" size={16} />
            {copy('Mulai menyapu', 'Start sweeping')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.('tips-minesweeper')} />
        </SetupCard>
      )}

      {gameState === 'playing' && (
        <div className="ms-gameplay">
          <div className="ms-toolbar">
            <div className="ms-toolbar-copy">
              <span className="play-kicker">{copy('PAPAN AKTIF', 'LIVE BOARD')}</span>
              <strong>
                {config.rows}×{config.cols} · {config.mines} {copy('ranjau', 'mines')}
                {schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''}
              </strong>
              <small>
                {hasStarted
                  ? copy('Cari petak aman dari angka di sekitarnya.', 'Use the number clues to find the safe cells.')
                  : copy('Petak pertama dijamin aman. Pilih titik awalmu.', 'Your first cell is guaranteed safe. Pick a starting point.')}
              </small>
            </div>
            <div className="ms-toolbar-actions">
              <button
                type="button"
                className={`ms-flag-mode ${flagMode ? 'active' : ''}`}
                aria-pressed={flagMode}
                disabled={challenge.id === 'no-flags'}
                onClick={() => setFlagMode((value) => !value)}
              >
                <Icon name="flag" size={16} />
                {flagMode ? copy('Mode Bendera ON', 'Flag Mode ON') : copy('Mode Bendera', 'Flag Mode')}
              </button>
              <button type="button" className="ms-small-button" onClick={() => setPaused((value) => !value)}>
                <Icon name={paused ? 'play' : 'clock'} size={15} />
                {paused ? copy('Lanjut', 'Resume') : copy('Jeda', 'Pause')}
              </button>
              <button
                type="button"
                className="ms-small-button"
                onClick={() => {
                  restartGameSession('minesweeper');
                  startGame();
                }}
              >
                <Icon name="refresh" size={15} />
                {copy('Ulang', 'Reset')}
              </button>
            </div>
          </div>

          {/* Strip HUD Digital: Sisa Ranjau, Waktu, Progres Aman */}
          <div className="ms-hud-strip">
            <div className="ms-counters">
              <span className="ms-digital-box is-mines" title={copy('Estimasi sisa ranjau', 'Estimated mines remaining')}>
                <Icon name="mine" size={15} />
                {String(minesRemaining).padStart(2, '0')}
              </span>
              <span className="ms-digital-box" title={copy('Waktu berjalan', 'Elapsed time')}>
                <Icon name="clock" size={15} />
                {formatMinesweeperTime(elapsed)}
              </span>
              <span className="ms-digital-box is-progress" title={copy('Petak aman terbuka', 'Safe cells opened')}>
                {revealedSafeCount}/{safeCells}
              </span>
            </div>

            <div className="ms-progress-wrap" aria-label={copy('Progres pembersihan papan', 'Board clear progress')}>
              <div className="ms-progress-track">
                <div className="ms-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
              <span className="ms-progress-pct">{progressPct}%</span>
            </div>
          </div>

          {/* Status Variasi Universitas + Kontrol Zoom */}
          <div className="ms-variant-row">
            <div className="ms-variant-chips">
              {challenge.id === 'no-flags' && (
                <span className="ms-alert-chip is-warn">
                  {copy('⚑ Tanpa Bendera: tandai lewat ingatan', '⚑ No Flags: track mines mentally')}
                </span>
              )}
              {challenge.id === 'precise-flags' && (
                <span className="ms-alert-chip is-danger">
                  {copy('⚠ Bendera Presisi: salah pasang bendera = kalah', '⚠ Precise Flags: wrong flag = loss')}
                </span>
              )}
              {challenge.id === 'fading-numbers' && (
                <span className={`ms-alert-chip ${numbersVisible ? 'is-info' : 'is-warn'}`}>
                  {numbersVisible
                    ? copy('👁 Angka terlihat sementara', '👁 Numbers visible')
                    : copy('◌ Angka memudar', '◌ Numbers hidden')}
                </span>
              )}
            </div>

            <BoardZoom value={boardSizing.zoom} onChange={boardSizing.setZoom} lang={lang} />
          </div>

          <p className="board-pan-hint">
            {copy(
              'Gunakan +/− untuk zoom. Geser papan untuk melihat area lainnya.',
              'Use +/− to zoom. Scroll the board to explore more cells.'
            )}
          </p>

          <div className="ms-board-shell">
            <div
              ref={boardSizing.ref}
              tabIndex={0}
              role="region"
              className="ms-board-scroll"
              aria-label={copy('Papan Minesweeper', 'Minesweeper board')}
            >
              <div
                className={`ms-board ${paused ? 'is-paused' : ''}`}
                style={{ '--ms-cols': config.cols, '--ms-cell': `${boardSizing.cell}px` }}
              >
                {boardCells}
                {paused && (
                  <div className="ms-pause-cover">
                    <Icon name="brain" size={28} />
                    <strong>{copy('Permainan dijeda', 'Game paused')}</strong>
                    <span>{copy('Tekan Lanjut saat siap.', 'Resume when you are ready.')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ms-legend">
            <span>
              <span className="ms-legend-cell covered" />
              {copy('Belum dibuka', 'Covered')}
            </span>
            <span>
              <Icon name="flag" size={15} />
              {copy('Diduga ranjau', 'Suspected mine')}
            </span>
            <span>
              <span className="ms-legend-number">2</span>
              {copy('Ranjau di sekitar', 'Nearby mines')}
            </span>
            <small>
              {copy(
                'Desktop: klik kanan untuk bendera · F: Mode Bendera · P: Jeda · Mobile: tekan lama.',
                'Desktop: right-click to flag · F: Flag Mode · P: Pause · Mobile: long-press.'
              )}
            </small>
          </div>
        </div>
      )}

      {gameState === 'ended' && (
        <SoloEndCard
          heading={outcome === 'won' ? copy('Papan berhasil dibersihkan!', 'Board cleared!') : copy('Ranjau ditemukan.', 'Mine triggered.')}
          subtext={
            outcome === 'won'
              ? copy('Semua petak aman sudah terbuka. Coba kalahkan waktumu sendiri.', 'Every safe cell is open. Try to beat your own time.')
              : copy('Pola berikutnya mungkin lebih jelas. Coba lagi dari papan baru.', 'The next pattern may be clearer. Try again on a fresh board.')
          }
          onBack={onBack}
          onPlayAgain={startGame}
          playAgainLabel={copy('Main lagi', 'Play again')}
          lang={lang}
          outcome={outcome === 'won' ? 'completed' : 'loss'}
          stats={[
            { label: copy('Waktu', 'Time'), value: formatMinesweeperTime(elapsed) },
            { label: copy('Petak aman', 'Safe cells'), value: `${revealedSafeCount}/${safeCells}` },
            { label: copy('Progres', 'Cleared'), value: `${progressPct}%` },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => setGameState('setup')}>
            {copy('Ganti tingkat kesulitan', 'Change difficulty')}
          </button>
        </SoloEndCard>
      )}

      <RulesModal
        isOpen={showRules}
        onClose={() => setShowRules(false)}
        gameName={copy('Minesweeper', 'Minesweeper')}
        ruleList={rules}
      />
    </GameScreen>
  );
}
