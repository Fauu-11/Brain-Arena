import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow } from '../utils/universityGameplay.js';
import BoardZoom from '../components/BoardZoom.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { sessionRandom } from '../utils/competitive.js';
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
import { formatMinesweeperTime } from '../utils/minesweeper.js';
import { chooseMazeEndpoints, generateMaze, moveInMaze } from '../utils/maze.js';

const MAZE_STYLES = `
/* Strip HUD Kompas, Status Variasi, dan Zoom */
.maze-hud-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}

.maze-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.maze-compass-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px 5px 7px;
  border-radius: 999px;
  background: #f5f3ff;
  border: 1px solid #ddd6fe;
  color: #4c1d95;
  font-size: 0.82rem;
  font-weight: 700;
}

.compass-dial {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #7c3aed;
  color: #ffffff;
}

.compass-arrow {
  display: inline-block;
  font-style: normal;
  font-size: 0.65rem;
  line-height: 1;
  transition: transform 0.2s ease-out;
}

.maze-alert-chip {
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.maze-alert-chip.is-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #b91c1c;
}

.maze-alert-chip.is-warn {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
}

.maze-alert-chip.is-info {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* Wadah & Papan Labirin */
.maze-shell {
  padding: 10px;
  border-radius: 16px;
  background: #ede9fe;
  border: 2px solid #c4b5fd;
  box-shadow: 0 8px 20px rgba(76, 29, 149, 0.1);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.maze-shell.is-blind {
  background: #1e1b4b;
  border-color: #4338ca;
}

.maze-scroll {
  overflow: auto;
  max-height: 520px;
  border-radius: 10px;
  outline: none;
}

.maze-board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--maze-cols), var(--maze-cell));
  grid-auto-rows: var(--maze-cell);
  margin: 0 auto;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(76, 59, 99, 0.15);
}

.maze-shell.is-blind .maze-board {
  background: #0f172a;
}

/* Petak Labirin */
.maze-cell {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
}

.maze-cell.visited {
  background: rgba(139, 92, 246, 0.1);
}

.maze-cell.is-adjacent {
  cursor: pointer;
}

.maze-cell.is-adjacent:hover {
  background: rgba(139, 92, 246, 0.18);
}

/* Titik Jejak & Titik Mulai */
.maze-trail-dot {
  width: 22%;
  height: 22%;
  border-radius: 50%;
  background: rgba(124, 58, 237, 0.32);
}

.maze-start-dot {
  width: 34%;
  height: 34%;
  border-radius: 50%;
  background: #a78bfa;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.35);
}

/* Bendera Pintu Keluar */
.maze-cell.exit {
  background: rgba(16, 185, 129, 0.16);
}

.maze-exit-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #059669;
  animation: mazeExitPulse 1.8s ease-in-out infinite;
}

@keyframes mazeExitPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.16); }
}

/* Avatar Pemain */
.maze-player {
  position: relative;
  width: 68%;
  height: 68%;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
  border: 2px solid #ffffff;
  box-shadow: 0 2px 8px rgba(109, 40, 217, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: transform 0.12s ease, background-color 0.12s ease;
}

.maze-player span {
  width: 32%;
  height: 32%;
  border-radius: 50%;
  background: #ede9fe;
  transition: transform 0.12s ease;
}

/* Arah hadap mata/titik pemain */
.maze-player.dir-up span { transform: translateY(-35%); }
.maze-player.dir-down span { transform: translateY(35%); }
.maze-player.dir-left span { transform: translateX(-35%); }
.maze-player.dir-right span { transform: translateX(35%); }

/* Efek benturan dinding singkat */
.maze-player.bump-up { transform: translateY(-22%); background: #ef4444; }
.maze-player.bump-down { transform: translateY(22%); background: #ef4444; }
.maze-player.bump-left { transform: translateX(-22%); background: #ef4444; }
.maze-player.bump-right { transform: translateX(22%); background: #ef4444; }

/* D-Pad dengan kompas tengah */
.maze-dpad button {
  transition: transform 0.08s ease, background-color 0.15s ease;
}

.maze-dpad button:active {
  transform: scale(0.92);
}

.maze-dpad .center {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f5f3ff;
  border-radius: 50%;
}

.dpad-compass {
  display: inline-block;
  font-style: normal;
  font-size: 0.72rem;
  color: #7c3aed;
  transition: transform 0.2s ease-out;
}

.maze-optimal-hint {
  color: #6d28d9;
  font-weight: 600;
}

@media (max-width: 520px) {
  .maze-hud-strip {
    justify-content: center;
  }

  .maze-shell {
    padding: 6px;
  }
}
`;

const random = () => sessionRandom('maze');

const BASE_LEVELS = {
  sd: { rows: 7, cols: 7 },
  smp: { rows: 10, cols: 10 },
  sma: { rows: 14, cols: 14 },
  'sma-plus': { rows: 20, cols: 20 },
};
const UNIVERSITY_LEVELS = {
  hard: { rows: 18, cols: 18 },
  'very-hard': { rows: 24, cols: 24 },
  impossible: { rows: 32, cols: 32 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };
const DIR_KEYS = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowRight: 'right', d: 'right', D: 'right',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
};

export default function GameMaze({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const { restartGameSession } = useArena();
  const copy = (id, en) => (lang === 'en' ? en : id);

  const [showRules, setShowRules] = useState(false);
  const [gameState, setGameState] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('maze', 'schoolLevels', 'sd'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('maze', 'universityDifficulties', 'hard')
  );
  const [maze, setMaze] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [target, setTarget] = useState(0);
  const [position, setPosition] = useState(0);
  const [visited, setVisited] = useState(() => new Set());
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [optimalMoves, setOptimalMoves] = useState(0);

  // State visual tambahan (tidak memengaruhi struktur checkpoint)
  const [facing, setFacing] = useState('right');
  const [bumpDir, setBumpDir] = useState(null);
  const bumpTimerRef = useRef(null);

  const config =
    schoolLevel === 'universitas' ? UNIVERSITY_LEVELS[universityDifficulty] : BASE_LEVELS[schoolLevel];
  const challenge = useUniversityGameplay('maze', schoolLevel, gameState === 'playing' && !paused);
  const wallsVisible = challenge.id !== 'vanishing-walls' || revealWindow(challenge.seconds, 8, 60, 5);

  useUniversityEvent(challenge, 'shifting-maze', 20, gameState === 'playing' && !paused, () => {
    setMaze(generateMaze(config.rows, config.cols, random));
    setVisited(new Set([position]));
    setOptimalMoves(0);
  });

  const boardSizing = useBoardSizing(config.cols, { min: 18, max: 44, gutter: 8 });

  useEffect(() => {
    const node = boardSizing.element;
    if (!node || gameState !== 'playing') return;
    const left = ((position % config.cols) + 0.5) * boardSizing.cell - node.clientWidth / 2;
    const top = (Math.floor(position / config.cols) + 0.5) * boardSizing.cell - node.clientHeight / 2;
    node.scrollTo({ left: Math.max(0, left), top: Math.max(0, top), behavior: 'smooth' });
  }, [position, config.cols, boardSizing.cell, boardSizing.element, gameState]);

  useEffect(() => {
    if (gameState !== 'playing' || paused) return undefined;
    const timer = setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [gameState, paused]);

  useEffect(() => () => clearTimeout(bumpTimerRef.current), []);

  const finishGame = useCallback((finalMoves) => {
    setMoves(finalMoves);
    setPaused(false);
    setGameState('ended');
  }, []);

  const triggerBump = useCallback((direction) => {
    setBumpDir(direction);
    clearTimeout(bumpTimerRef.current);
    bumpTimerRef.current = setTimeout(() => setBumpDir(null), 180);
  }, []);

  const move = useCallback(
    (direction) => {
      if (gameState !== 'playing' || paused || challenge.failed || !maze.length) return;
      setFacing(direction);
      const next = moveInMaze(maze, config.rows, config.cols, position, direction);
      if (next === position) {
        triggerBump(direction);
        if (challenge.id === 'fatal-wall') {
          challenge.fail({
            id: 'Kamu menabrak dinding. Pada variasi ini satu benturan langsung kalah.',
            en: 'You hit a wall. In this variation, one collision ends the run.',
          });
        }
        return;
      }
      const nextMoves = moves + 1;
      setPosition(next);
      setMoves(nextMoves);
      setVisited((previous) => {
        const nextVisited = new Set(previous);
        nextVisited.add(next);
        return nextVisited;
      });
      if (next === target) finishGame(nextMoves);
    },
    [gameState, paused, maze, config.rows, config.cols, position, moves, target, finishGame, challenge, triggerBump]
  );

  // Memungkinkan pemain mengetuk petak tetangga langsung untuk melangkah
  const handleCellStep = useCallback(
    (index) => {
      if (gameState !== 'playing' || paused || challenge.failed) return;
      const pRow = Math.floor(position / config.cols);
      const pCol = position % config.cols;
      const cRow = Math.floor(index / config.cols);
      const cCol = index % config.cols;
      const dr = cRow - pRow;
      const dc = cCol - pCol;
      if (Math.abs(dr) + Math.abs(dc) !== 1) return;
      if (dr === -1) move('up');
      else if (dr === 1) move('down');
      else if (dc === -1) move('left');
      else if (dc === 1) move('right');
    },
    [gameState, paused, position, config.cols, move]
  );

  useEffect(() => {
    const handleKey = (event) => {
      if (document.querySelector('dialog[open]')) return;
      const element = event.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(element?.tagName) || element?.isContentEditable) return;

      if ((event.key === 'p' || event.key === 'P') && gameState === 'playing' && !challenge.failed) {
        event.preventDefault();
        setPaused((v) => !v);
        return;
      }

      const direction = DIR_KEYS[event.key];
      if (!direction) return;
      if (gameState === 'playing' && !paused && !challenge.failed) {
        event.preventDefault();
        move(direction);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameState, paused, challenge.failed, move]);

  const startGame = useCallback(() => {
    const nextMaze = generateMaze(config.rows, config.cols, random);
    const endpoints = chooseMazeEndpoints(nextMaze, config.rows, config.cols, random);
    setMaze(nextMaze);
    setStartIndex(endpoints.start);
    setTarget(endpoints.target);
    setPosition(endpoints.start);
    setVisited(new Set([endpoints.start]));
    setMoves(0);
    setElapsed(0);
    setPaused(false);
    setOptimalMoves(endpoints.distance);
    setFacing('right');
    setBumpDir(null);
    setGameState('playing');
  }, [config.rows, config.cols]);

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const descriptions = {
    sd: copy('7×7 · Jalur pendek untuk belajar membaca belokan dan jalan buntu.', '7×7 · Short routes for learning turns and dead ends.'),
    smp: copy('10×10 · Lebih banyak cabang dengan jalur solusi yang lebih panjang.', '10×10 · More branches with a longer solution path.'),
    sma: copy('14×14 · Labirin padat yang menuntut orientasi dan keputusan cepat.', '14×14 · A denser maze that demands orientation and quick decisions.'),
    'sma-plus': copy('20×20 · Labirin luas yang menuntut navigasi peta dan ingatan rute.', '20×20 · A large maze demanding map navigation and route memory.'),
    universitas: copy(
      `${config.rows}×${config.cols} · ${uniLabel} · Labirin lanjutan untuk navigasi presisi.`,
      `${config.rows}×${config.cols} · ${uniLabel} · Advanced maze navigation.`
    ),
  };

  const rules =
    lang === 'en'
      ? [
          'Every new run randomizes both the maze layout and the START/EXIT positions along the outer edge. Reach the flag from the purple start position.',
          'Move with Arrow Keys or WASD on desktop, click an adjacent tile, or use the direction pad below the maze.',
          'Walls block movement. Valid steps are counted; bumping into a wall does not add a move.',
          'The maze is generated as a perfect maze, so every board is solvable and has one unique route between any two cells.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
        ]
      : [
          'Setiap permainan baru mengacak bentuk labirin sekaligus posisi START dan EXIT di sisi luar papan. Capai bendera dari titik mulai ungu.',
          'Gunakan tombol panah atau WASD di desktop, ketuk petak tetangga, atau gunakan tombol arah di bawah labirin.',
          'Dinding menghalangi gerakan. Hanya langkah yang berhasil yang dihitung; menabrak dinding tidak menambah langkah.',
          'Labirin dibuat sebagai perfect maze, sehingga setiap papan pasti dapat diselesaikan dan memiliki satu jalur unik antara dua petak.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
        ];

  // Orientasi kompas ke pintu keluar
  const playerRow = Math.floor(position / config.cols);
  const playerCol = position % config.cols;
  const exitRow = Math.floor(target / config.cols);
  const exitCol = target % config.cols;
  const exitAngle = Math.round((Math.atan2(exitRow - playerRow, exitCol - playerCol) * 180) / Math.PI) + 90;
  const manhattanDist = Math.abs(exitRow - playerRow) + Math.abs(exitCol - playerCol);

  const shiftCountdown = challenge.id === 'shifting-maze' ? 20 - (challenge.seconds % 20) : null;

  const mazeCells = useMemo(() => {
    const wallColor = wallsVisible ? '#4c3b63' : 'transparent';
    const flagSize = Math.max(10, Math.min(18, Math.round(boardSizing.cell * 0.55)));

    return maze.map((walls, index) => {
      const row = Math.floor(index / config.cols);
      const col = index % config.cols;
      const isPlayer = index === position;
      const isExit = index === target;
      const isVisited = visited.has(index);
      const isAdjacent = Math.abs(row - playerRow) + Math.abs(col - playerCol) === 1;

      const style = {
        borderTop: walls & 1 ? `2.5px solid ${wallColor}` : '2.5px solid transparent',
        borderLeft: walls & 8 ? `2.5px solid ${wallColor}` : '2.5px solid transparent',
        borderRight: col === config.cols - 1 && walls & 2 ? `2.5px solid ${wallColor}` : '2.5px solid transparent',
        borderBottom: row === config.rows - 1 && walls & 4 ? `2.5px solid ${wallColor}` : '2.5px solid transparent',
      };

      return (
        <div
          key={index}
          className={`maze-cell ${isVisited ? 'visited' : ''} ${isExit ? 'exit' : ''} ${
            isAdjacent ? 'is-adjacent' : ''
          }`}
          style={style}
          onClick={isAdjacent ? () => handleCellStep(index) : undefined}
          aria-hidden="true"
        >
          {index === startIndex && !isPlayer && <span className="maze-start-dot" title="START" />}
          {isVisited && !isPlayer && !isExit && index !== startIndex && <span className="maze-trail-dot" />}
          {isExit && (
            <span className="maze-exit-badge">
              <Icon name="flag" size={flagSize} />
            </span>
          )}
          {isPlayer && (
            <span className={`maze-player dir-${facing} ${bumpDir ? `bump-${bumpDir}` : ''}`}>
              <span />
            </span>
          )}
        </div>
      );
    });
  }, [
    maze,
    config.cols,
    config.rows,
    position,
    playerRow,
    playerCol,
    startIndex,
    target,
    visited,
    wallsVisible,
    boardSizing.cell,
    facing,
    bumpDir,
    handleCellStep,
  ]);

  const efficiency = optimalMoves > 0 ? Math.max(1, Math.round((optimalMoves / Math.max(moves, 1)) * 100)) : 100;
  const boardWidth = config.cols * boardSizing.cell;
  const stats =
    gameState === 'playing' ? (
      <>
        <span>
          <Icon name="clock" size={14} />
          {formatMinesweeperTime(elapsed)}
        </span>
        <span>
          <Icon name="maze" size={14} />
          {moves} {copy('langkah', 'moves')}
        </span>
      </>
    ) : null;

  useGameCheckpoint(
    'maze',
    {
      gameState,
      schoolLevel,
      universityDifficulty,
      maze,
      startIndex,
      target,
      position,
      visited,
      moves,
      elapsed,
      paused,
      optimalMoves,
    },
    (saved) => {
      setGameState(saved.gameState);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setMaze(saved.maze);
      setStartIndex(saved.startIndex);
      setTarget(saved.target);
      setPosition(saved.position);
      setVisited(saved.visited);
      setMoves(saved.moves);
      setElapsed(saved.elapsed);
      setPaused(saved.paused);
      setOptimalMoves(saved.optimalMoves);
    },
    gameState === 'playing',
    gameState === 'playing' && !paused
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="maze"
      lang={lang}
      state={gameState}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={stats}
    >
      <style>{MAZE_STYLES}</style>

      {gameState === 'setup' && (
        <SetupCard
          heading={copy('Pilih labirin Maze Escape', 'Choose your Maze Escape')}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={descriptions[schoolLevel]}
          lang={lang}
          badge={`${config.rows}×${config.cols}${schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''}`}
        >
          <button className="uw-btn uw-btn-primary" onClick={startGame}>
            <Icon name="play" size={16} />
            {copy('Masuk labirin', 'Enter maze')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.('tips-maze')} />
        </SetupCard>
      )}

      {gameState === 'playing' && (
        <div className="maze-gameplay">
          <div className="maze-toolbar">
            <div className="maze-toolbar-info">
              <span className="play-kicker">{copy('CARI JALAN KELUAR', 'FIND THE EXIT')}</span>
              <strong>
                {config.rows}×{config.cols}
                {schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''}
              </strong>
              <small>{copy('Ungu = posisi kamu · bendera = pintu keluar.', 'Purple = your position · flag = the exit.')}</small>
            </div>

            <div className="maze-toolbar-actions">
              <button type="button" onClick={() => setPaused((value) => !value)}>
                <Icon name={paused ? 'play' : 'clock'} size={15} />
                {paused ? copy('Lanjut', 'Resume') : copy('Jeda', 'Pause')}
              </button>
              <button
                type="button"
                onClick={() => {
                  restartGameSession('maze');
                  startGame();
                }}
              >
                <Icon name="refresh" size={15} />
                {copy('Labirin baru', 'New maze')}
              </button>
            </div>
          </div>

          {/* Bar HUD: Kompas Keluar, Status Variasi, dan Zoom */}
          <div className="maze-hud-strip">
            <div className="maze-hud-chips">
              <span className="maze-compass-chip" title={copy('Arah umum pintu keluar', 'General direction to exit')}>
                <span className="compass-dial" aria-hidden="true">
                  <i className="compass-arrow" style={{ transform: `rotate(${exitAngle}deg)` }}>
                    ▲
                  </i>
                </span>
                <span>
                  {copy(`Keluar ~${manhattanDist} petak`, `Exit ~${manhattanDist} cells`)}
                </span>
              </span>

              {challenge.id === 'fatal-wall' && (
                <span className="maze-alert-chip is-danger">
                  {copy('⚠ Dinding mematikan', '⚠ Fatal walls')}
                </span>
              )}
              {challenge.id === 'vanishing-walls' && (
                <span className={`maze-alert-chip ${wallsVisible ? 'is-info' : 'is-warn'}`}>
                  {wallsVisible
                    ? copy('👁 Dinding terlihat', '👁 Walls visible')
                    : copy('◌ Dinding memudar', '◌ Walls hidden')}
                </span>
              )}
              {shiftCountdown !== null && (
                <span className={`maze-alert-chip ${shiftCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {copy(`↻ Bergeser ${shiftCountdown}d`, `↻ Shift in ${shiftCountdown}s`)}
                </span>
              )}
            </div>

            <BoardZoom value={boardSizing.zoom} onChange={boardSizing.setZoom} lang={lang} />
          </div>

          <p className="board-pan-hint">
            {copy(
              'Papan mengikuti posisimu. Gunakan panah/WASD, ketuk petak tetangga, atau +/− untuk zoom.',
              'The board follows your position. Use arrows/WASD, tap adjacent cells, or +/− to zoom.'
            )}
          </p>

          <div className={`maze-shell ${!wallsVisible ? 'is-blind' : ''}`}>
            <div
              ref={boardSizing.ref}
              tabIndex={0}
              role="region"
              className="maze-scroll"
              aria-label={copy('Labirin Maze Escape', 'Maze Escape maze')}
            >
              <div
                className={`maze-board ${paused ? 'is-paused' : ''}`}
                style={{
                  '--maze-cols': config.cols,
                  '--maze-rows': config.rows,
                  '--maze-cell': `${boardSizing.cell}px`,
                  width: `${boardWidth}px`,
                }}
              >
                {mazeCells}
                {paused && (
                  <div className="maze-pause">
                    <Icon name="brain" size={28} />
                    <strong>{copy('Labirin dijeda', 'Maze paused')}</strong>
                    <span>{copy('Lanjutkan saat siap.', 'Resume when you are ready.')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="maze-controls">
            <div className="maze-dpad" role="group" aria-label={copy('Kontrol arah', 'Direction controls')}>
              <button type="button" className="up" onClick={() => move('up')} aria-label={copy('Atas', 'Up')}>
                ↑
              </button>
              <button type="button" className="left" onClick={() => move('left')} aria-label={copy('Kiri', 'Left')}>
                ←
              </button>
              <span className="center" aria-hidden="true">
                <i className="dpad-compass" style={{ transform: `rotate(${exitAngle}deg)` }}>
                  ▲
                </i>
              </span>
              <button type="button" className="right" onClick={() => move('right')} aria-label={copy('Kanan', 'Right')}>
                →
              </button>
              <button type="button" className="down" onClick={() => move('down')} aria-label={copy('Bawah', 'Down')}>
                ↓
              </button>
            </div>

            <div className="maze-route-note">
              <strong>{moves}</strong>
              <span>{copy('langkah valid', 'valid moves')}</span>
              {optimalMoves > 0 && (
                <small className="maze-optimal-hint">
                  {copy(`Rute terpendek: ${optimalMoves}`, `Shortest path: ${optimalMoves}`)}
                </small>
              )}
              <small>{copy('Keyboard: Panah / WASD · P: Jeda', 'Keyboard: Arrows / WASD · P: Pause')}</small>
            </div>
          </div>
        </div>
      )}

      {gameState === 'ended' && (
        <SoloEndCard
          heading={copy('Kamu menemukan jalan keluar!', 'You found the exit!')}
          subtext={copy(
            'Labirin selesai. Coba lagi untuk menemukan rute yang lebih efisien dan lebih cepat.',
            'Maze cleared. Play again for a faster, more efficient run.'
          )}
          onBack={onBack}
          onPlayAgain={startGame}
          lang={lang}
          stats={[
            { label: copy('Waktu', 'Time'), value: formatMinesweeperTime(elapsed) },
            { label: copy('Langkah', 'Moves'), value: moves },
            {
              label: challenge.id === 'shifting-maze' ? copy('Perubahan', 'Shifts') : copy('Efisiensi', 'Efficiency'),
              value:
                challenge.id === 'shifting-maze'
                  ? Math.floor(challenge.seconds / 20)
                  : `${Math.min(100, efficiency)}%`,
            },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => setGameState('setup')}>
            {copy('Ganti tingkat kesulitan', 'Change difficulty')}
          </button>
        </SoloEndCard>
      )}

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} gameName="Maze Escape" ruleList={rules} />
    </GameScreen>
  );
}
