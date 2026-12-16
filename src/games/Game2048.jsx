import { useUniversityGameplay } from '../hooks/useUniversityGameplay.js';
import { revealWindow } from '../utils/universityGameplay.js';
import { sessionRandom } from '../utils/competitive.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import RulesModal from '../components/RulesModal.jsx';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { create2048 } from '../utils/game2048.js';
import { initial2048Session, reduce2048Session } from '../utils/boardSessions.js';
import { useArena } from '../context/ArenaContext.jsx';

const G2048_STYLES = `
.g2048-gameplay {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 440px;
  margin: 0 auto;
}

/* HUD Skor & Progres Target */
.g2048-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.g2048-stat-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.g2048-stat-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 10px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
}

.g2048-stat-box.is-highlight {
  background: #fffbeb;
  border-color: #fde68a;
}

.g2048-stat-box small {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #64748b;
}

.g2048-stat-box strong {
  font-size: 1.2rem;
  font-weight: 800;
  color: #0f172a;
}

.g2048-stat-box.is-highlight strong {
  color: #b45309;
}

.g2048-progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.g2048-progress-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 700;
  color: #64748b;
}

.g2048-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.g2048-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #f59e0b 0%, #ea580c 100%);
  transition: width 0.25s ease;
}

/* Banner Status Variasi */
.g2048-rule-banner {
  width: 100%;
  text-align: center;
  padding: 7px 12px;
  border-radius: 10px;
  font-size: 0.84rem;
  margin: 0;
}

.g2048-rule-banner.is-locked {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
}

/* Bingkai & Grid Papan 4x4 */
.g2048-board-shell {
  width: 100%;
  padding: 12px;
  border-radius: 18px;
  background: #bbada0;
  box-shadow: 0 8px 22px rgba(119, 110, 101, 0.24);
}

.g2048-board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  aspect-ratio: 1 / 1;
  user-select: none;
  touch-action: none;
}

/* Ubin 2048 */
.g2048-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-weight: 800;
  font-size: 1.75rem;
  line-height: 1;
  transition: background-color 0.14s ease, color 0.14s ease;
}

.g2048-tile[data-digits='3'] {
  font-size: 1.5rem;
}

.g2048-tile[data-digits='4'] {
  font-size: 1.25rem;
}

.g2048-tile.empty {
  background: rgba(238, 228, 218, 0.35);
}

/* Tingkatan Warna Ubin */
.g2048-tile.t-base {
  background: #eee4da;
  color: #776e65;
  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.08);
}

.g2048-tile.t-base[data-val='4'] {
  background: #ede0c8;
}

.g2048-tile.t-8 {
  background: #f2b179;
  color: #f9f6f2;
  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.12);
}

.g2048-tile.t-8[data-val='16'] {
  background: #f59563;
}

.g2048-tile.t-32 {
  background: #f67c5f;
  color: #f9f6f2;
  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.14);
}

.g2048-tile.t-32[data-val='64'] {
  background: #f65e3b;
}

.g2048-tile.t-128 {
  background: #edcf72;
  color: #f9f6f2;
  box-shadow: 0 0 12px rgba(237, 207, 114, 0.45), inset 0 -3px 0 rgba(0, 0, 0, 0.14);
}

.g2048-tile.t-128[data-val='256'] {
  background: #edcc61;
}

.g2048-tile.t-512 {
  background: #edc850;
  color: #f9f6f2;
  box-shadow: 0 0 16px rgba(237, 200, 80, 0.55), inset 0 -3px 0 rgba(0, 0, 0, 0.15);
}

.g2048-tile.t-512[data-val='1024'] {
  background: #edc53f;
}

.g2048-tile.t-super {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #ffffff;
  box-shadow: 0 0 22px rgba(245, 158, 11, 0.7), inset 0 -3px 0 rgba(0, 0, 0, 0.2);
}

/* Animasi Pop saat Ubin Muncul / Bergabung */
.g2048-tile.is-pop {
  animation: g2048Pop 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes g2048Pop {
  0% { transform: scale(0.84); }
  65% { transform: scale(1.07); }
  100% { transform: scale(1); }
}

/* Kontrol D-Pad Salib */
.g2048-controls-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.g2048-cross-pad {
  display: grid;
  grid-template-areas:
    '. up .'
    'left center right'
    '. down .';
  grid-template-columns: repeat(3, 48px);
  grid-template-rows: repeat(3, 44px);
  gap: 6px;
}

.g2048-cross-pad .pad-up { grid-area: up; }
.g2048-cross-pad .pad-left { grid-area: left; }
.g2048-cross-pad .pad-center {
  grid-area: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #f1f5f9;
  color: #94a3b8;
}
.g2048-cross-pad .pad-right { grid-area: right; }
.g2048-cross-pad .pad-down { grid-area: down; }

.g2048-cross-pad button {
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  background: #ffffff;
  color: #1e293b;
  font-size: 1.15rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease;
}

.g2048-cross-pad button:hover:not(:disabled) {
  background: #f8fafc;
}

.g2048-cross-pad button:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.g2048-cross-pad button:disabled {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
  font-size: 0.9rem;
  cursor: not-allowed;
}
`;

const random = () => sessionRandom('game2048');

const TARGETS = { sd: 128, smp: 256, sma: 512, 'sma-plus': 1024 };
const UNI = { hard: 1024, 'very-hard': 2048, impossible: 4096 };
const UL = { impossible: 'Universitas' };
const KEY = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
};

export default function Game2048({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const copy = (id, en) => (lang === 'en' ? en : id);

  const [showRules, setShowRules] = useState(false);
  const [{ state, board, score, moves }, dispatch] = useReducer(reduce2048Session, initial2048Session);
  const { restartGameSession } = useArena();
  const [level, setLevel] = useState(() => initialGameSetting('game2048', 'schoolLevels', 'sd'));
  const [uni, setUni] = useState(() => initialGameSetting('game2048', 'universityDifficulties', 'hard'));

  const challenge = useUniversityGameplay('game2048', level, state === 'playing');
  const valuesVisible = challenge.id !== 'hidden-values' || revealWindow(challenge.seconds, 6, 20, 3);
  const lockedDirection =
    challenge.id === 'locked-direction'
      ? ['up', 'right', 'down', 'left'][Math.floor(challenge.seconds / 20) % 4]
      : null;

  const touch = useRef(null);
  const prevBoardRef = useRef(board);
  const prevMovesRef = useRef(moves);
  const [popIndices, setPopIndices] = useState(() => new Set());
  const [lastDir, setLastDir] = useState(null);

  const target = level === 'universitas' ? UNI[uni] : TARGETS[level];

  useEffect(() => {
    if (moves !== prevMovesRef.current) {
      const changed = new Set();
      board.forEach((val, idx) => {
        if (val > 0 && val !== prevBoardRef.current[idx]) {
          changed.add(idx);
        }
      });
      setPopIndices(changed);
    }
    prevBoardRef.current = board;
    prevMovesRef.current = moves;
  }, [board, moves]);

  const start = useCallback(() => {
    touch.current = null;
    setPopIndices(new Set());
    setLastDir(null);
    dispatch({ type: 'start', board: create2048(random) });
  }, []);

  const restart = () => {
    restartGameSession('game2048');
    start();
  };

  const move = useCallback(
    (direction) => {
      if (state !== 'playing' || direction === lockedDirection) return;
      setLastDir(direction);
      dispatch({
        type: 'move',
        direction,
        target,
        randomValues: [random(), challenge.id === 'heavy-spawn' ? 0.99 : random()],
      });
    },
    [state, target, lockedDirection, challenge.id]
  );

  useEffect(() => {
    const handler = (e) => {
      const dir = KEY[e.key];
      if (!dir || state !== 'playing' || document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;
      e.preventDefault();
      move(dir);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [move, state]);

  const maxTile = Math.max(...board, 0);
  const won = maxTile >= target;
  const uniLabel = UL[uni] || uni;

  const descriptions = {
    sd: copy(
      'Target 128 · Kenali cara menggabungkan ubin tanpa memenuhi papan.',
      'Target 128 · Learn merging without filling the board.'
    ),
    smp: copy(
      'Target 256 · Mulai bangun sudut utama dan rantai angka.',
      'Target 256 · Build a main corner and number chain.'
    ),
    sma: copy(
      'Target 512 · Perlu disiplin arah dan perencanaan beberapa langkah.',
      'Target 512 · Requires directional discipline and multi-move planning.'
    ),
    'sma-plus': copy(
      'Target 1024 · Jaga alur penggabungan tetap rapi hingga empat digit.',
      'Target 1024 · Keep merge chains tidy all the way to four digits.'
    ),
    universitas: copy(
      `Target ${target} · ${uniLabel} · Jaga ubin terbesar tetap terkunci di sudut.`,
      `Target ${target} · ${uniLabel} · Keep your largest tile anchored in a corner.`
    ),
  };

  const rules =
    lang === 'en'
      ? [
          'Use Arrow Keys/WASD, swipe, or the D-pad to slide every tile.',
          'Equal tiles merge when they collide. Each merged value is added to your score.',
          'The opening tiles and every new 2 or 4 use randomized empty positions after valid moves.',
          'Reach the target tile to complete the challenge.',
          'Targets: SD 128, SMP 256, SMA 512, SMA+ 1024, Universitas 4096 with a random gameplay rule.',
        ]
      : [
          'Gunakan panah/WASD, swipe, atau D-pad untuk menggeser semua ubin.',
          'Ubin bernilai sama bergabung saat bertabrakan. Nilai gabungan menambah skor.',
          'Posisi dua ubin awal dan setiap angka 2 atau 4 baru selalu dipilih secara acak dari petak kosong.',
          'Capai ubin target untuk menyelesaikan tantangan.',
          'Target: SD 128, SMP 256, SMA 512, SMA+ 1024, Universitas 4096 dengan aturan acak.',
        ];

  const tileClass = (value) =>
    value >= 2048
      ? 't-super'
      : value >= 512
        ? 't-512'
        : value >= 128
          ? 't-128'
          : value >= 32
            ? 't-32'
            : value >= 8
              ? 't-8'
              : value
                ? 't-base'
                : 'empty';

  const commitSwipe = (dx, dy) => {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  };

  const swipeStart = (e) => {
    const p = e.touches?.[0];
    if (p) touch.current = { x: p.clientX, y: p.clientY };
  };

  const swipeEnd = (e) => {
    if (!touch.current) return;
    const p = e.changedTouches?.[0];
    if (!p) return;
    const dx = p.clientX - touch.current.x;
    const dy = p.clientY - touch.current.y;
    touch.current = null;
    commitSwipe(dx, dy);
  };

  const mouseDown = (e) => {
    if (e.button !== 0) return;
    touch.current = { x: e.clientX, y: e.clientY };
  };

  const mouseUp = (e) => {
    if (!touch.current) return;
    const dx = e.clientX - touch.current.x;
    const dy = e.clientY - touch.current.y;
    touch.current = null;
    commitSwipe(dx, dy);
  };

  const dirNames = {
    up: copy('Atas', 'Up'),
    right: copy('Kanan', 'Right'),
    down: copy('Bawah', 'Down'),
    left: copy('Kiri', 'Left'),
  };

  const lockCountdown = lockedDirection ? 20 - (challenge.seconds % 20) : null;
  const progressPct =
    valuesVisible && maxTile >= 2
      ? Math.min(100, Math.max(8, Math.round((Math.log2(maxTile) / Math.log2(target)) * 100)))
      : 0;

  const stats =
    state === 'playing' ? (
      <>
        <span>
          <Icon name="hash" size={14} />
          {score.toLocaleString()}
        </span>
        <span>
          <Icon name="grid" size={14} />
          {copy('Target', 'Target')} {target}
        </span>
      </>
    ) : null;

  useGameCheckpoint(
    'game2048',
    { level, uni, session: { state, board, score, moves } },
    (saved) => {
      setLevel(saved.level);
      setUni(saved.uni);
      dispatch({ type: 'restore', session: saved.session });
    },
    state === 'playing',
    state === 'playing'
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="game2048"
      lang={lang}
      state={state}
      level={level}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={stats}
    >
      <style>{G2048_STYLES}</style>

      {state === 'setup' && (
        <SetupCard
          heading={copy('Pilih target 2048', 'Choose your 2048 target')}
          schoolLevel={level}
          onLevelChange={setLevel}
          desc={descriptions[level]}
          lang={lang}
          badge={`${copy('Target', 'Target')} ${target}`}
        >
          <button className="uw-btn uw-btn-primary" onClick={start}>
            <Icon name="play" size={16} />
            {copy('Mulai 2048', 'Start 2048')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.('tips-game2048')} />
        </SetupCard>
      )}

      {state === 'playing' && (
        <div className="g2048-gameplay">
          <div className="g2048-toolbar">
            <div>
              <span className="play-kicker">2048</span>
              <strong>
                {copy('Target', 'Target')} {target}
              </strong>
              <small>
                {copy(
                  'Gabungkan angka yang sama tanpa memutus rantai terbesar.',
                  'Merge equal numbers without breaking your largest chain.'
                )}
              </small>
            </div>
            <button type="button" onClick={restart}>
              <Icon name="refresh" size={15} />
              {copy('Ulang', 'Restart')}
            </button>
          </div>

          {/* Kartu Metrik & Progres Target */}
          <div className="g2048-hud">
            <div className="g2048-stat-cards">
              <div className="g2048-stat-box">
                <small>{copy('SKOR', 'SCORE')}</small>
                <strong>{score.toLocaleString()}</strong>
              </div>
              <div className="g2048-stat-box is-highlight">
                <small>{copy('TERTINGGI', 'HIGHEST')}</small>
                <strong>{valuesVisible ? maxTile : '?'}</strong>
              </div>
              <div className="g2048-stat-box">
                <small>{copy('LANGKAH', 'MOVES')}</small>
                <strong>{moves}</strong>
              </div>
            </div>

            <div className="g2048-progress-wrap" aria-label={copy('Progres menuju target', 'Progress toward target')}>
              <div className="g2048-progress-labels">
                <span>{copy('Progres Target', 'Target Progress')}</span>
                <span>
                  {valuesVisible ? maxTile : '?'} / {target}
                </span>
              </div>
              <div className="g2048-progress-track">
                <div className="g2048-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>

          {/* Banner Status Variasi Universitas */}
          {lockedDirection && (
            <p className="university-local-rule g2048-rule-banner is-locked" role="status">
              {copy('Arah terkunci', 'Locked direction')}: <b>{dirNames[lockedDirection]}</b> (
              {copy(`ganti ${lockCountdown}d`, `switches in ${lockCountdown}s`)})
            </p>
          )}
          {challenge.id === 'hidden-values' && (
            <p className="university-local-rule g2048-rule-banner" role="status">
              {valuesVisible
                ? copy('Angka terlihat sementara', 'Tile values temporarily visible')
                : copy('Angka disembunyikan sementara', 'Tile values temporarily hidden')}
            </p>
          )}
          {challenge.id === 'heavy-spawn' && (
            <p className="university-local-rule g2048-rule-banner" role="status">
              {copy('Variasi Muncul Berat: ubin baru cenderung bernilai 4', 'Heavy Spawn: new tiles favor value 4')}
            </p>
          )}

          {/* Papan 4x4 */}
          <div className="g2048-board-shell">
            <div
              className={`g2048-board ${lastDir ? `last-${lastDir}` : ''}`}
              onTouchStart={swipeStart}
              onTouchEnd={swipeEnd}
              onTouchCancel={() => {
                touch.current = null;
              }}
              onMouseDown={mouseDown}
              onMouseUp={mouseUp}
              onMouseLeave={() => {
                touch.current = null;
              }}
            >
              {board.map((value, index) => {
                const isPop = popIndices.has(index);
                const digits = String(valuesVisible ? value : '?').length;
                return (
                  <div
                    key={`${index}-${isPop ? moves : 'idle'}`}
                    data-val={valuesVisible ? value : 'hidden'}
                    data-digits={digits}
                    className={`g2048-tile ${tileClass(value)} ${isPop ? 'is-pop' : ''}`}
                  >
                    {value ? (valuesVisible ? value : '?') : ''}
                  </div>
                );
              })}
            </div>
          </div>

          {/* D-Pad Salib + Panduan Kontrol */}
          <div className="g2048-controls-area">
            <div className="g2048-dpad g2048-cross-pad" role="group" aria-label={copy('Kontrol arah', 'Direction controls')}>
              <button
                type="button"
                className="pad-up"
                aria-label={copy('Atas', 'Up')}
                disabled={lockedDirection === 'up'}
                onClick={() => move('up')}
              >
                {lockedDirection === 'up' ? '🔒' : '↑'}
              </button>
              <button
                type="button"
                className="pad-left"
                aria-label={copy('Kiri', 'Left')}
                disabled={lockedDirection === 'left'}
                onClick={() => move('left')}
              >
                {lockedDirection === 'left' ? '🔒' : '←'}
              </button>
              <span className="pad-center" aria-hidden="true">
                <Icon name="grid" size={16} />
              </span>
              <button
                type="button"
                className="pad-right"
                aria-label={copy('Kanan', 'Right')}
                disabled={lockedDirection === 'right'}
                onClick={() => move('right')}
              >
                {lockedDirection === 'right' ? '🔒' : '→'}
              </button>
              <button
                type="button"
                className="pad-down"
                aria-label={copy('Bawah', 'Down')}
                disabled={lockedDirection === 'down'}
                onClick={() => move('down')}
              >
                {lockedDirection === 'down' ? '🔒' : '↓'}
              </button>
            </div>

            <p className="nonogram-hint">
              {copy(
                'Desktop: Panah / WASD / geser mouse · Mobile: Swipe atau tombol arah.',
                'Desktop: Arrows / WASD / drag mouse · Mobile: Swipe or direction buttons.'
              )}
            </p>
          </div>
        </div>
      )}

      {state === 'ended' && (
        <SoloEndCard
          heading={won ? copy(`Ubin ${target} tercapai!`, `You reached ${target}!`) : copy('Papan terkunci.', 'No moves left.')}
          subtext={
            won
              ? copy(
                  'Strategi sudutmu berhasil. Coba target berikutnya atau kejar skor lebih tinggi.',
                  'Your corner strategy worked. Try the next target or chase a higher score.'
                )
              : copy(
                  'Tidak ada langkah valid tersisa. Susun rantai lebih rapat pada percobaan berikutnya.',
                  'No valid moves remain. Build a tighter chain next run.'
                )
          }
          onBack={onBack}
          onPlayAgain={start}
          lang={lang}
          outcome={won ? 'completed' : 'loss'}
          stats={[
            { label: copy('Skor', 'Score'), value: score.toLocaleString() },
            { label: copy('Langkah', 'Moves'), value: moves },
            { label: copy('Ubin terbesar', 'Largest tile'), value: maxTile },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => dispatch({ type: 'setup' })}>
            {copy('Ganti target', 'Change target')}
          </button>
        </SoloEndCard>
      )}

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} gameName="2048" ruleList={rules} />
    </GameScreen>
  );
}
