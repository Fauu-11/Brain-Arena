import { useUniversityGameplay } from '../hooks/useUniversityGameplay.js';
import { transformMemoryPattern } from '../utils/universityGameplay.js';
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
import { memoryRoundTarget, sampleMemoryCells } from '../utils/memoryMatrix.js';

const MEMORY_MATRIX_STYLES = `
.memory-gameplay {
  max-width: 560px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* Header & Toolbar */
.memory-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.memory-toolbar-left {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.memory-phase-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: max-content;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.memory-phase-badge.is-memorize {
  background: #ede9fe;
  color: #6d28d9;
}

.memory-phase-badge.is-recall {
  background: #dcfce7;
  color: #15803d;
}

.memory-toolbar-left strong {
  font-size: 1.15rem;
  color: var(--uw-text, #0f172a);
}

.memory-toolbar-left small {
  font-size: 0.84rem;
  color: var(--uw-text-muted, #64748b);
  line-height: 1.35;
}

.memory-score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 6px 12px;
  border-radius: 12px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #e2e8f0);
  flex-shrink: 0;
}

.memory-score span {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--uw-text-muted, #64748b);
}

.memory-score strong {
  font-size: 1.25rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--uw-primary, #4f46e5);
}

/* Bar Progres Ronde & Target */
.mm-meta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 0 2px;
}

.mm-round-dots {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.mm-round-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.mm-round-dot.is-done {
  background: #10b981;
}

.mm-round-dot.is-current {
  background: #6366f1;
  transform: scale(1.25);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

.mm-lives-hearts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  font-size: 0.85rem;
  font-weight: 700;
  color: #334155;
}

.mm-heart {
  font-size: 0.95rem;
  line-height: 1;
}

.mm-heart.is-alive {
  color: #ef4444;
}

.mm-heart.is-lost {
  color: #cbd5e1;
}

/* Banner Variasi Universitas */
.mm-variant-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 12px;
  background: #eef2ff;
  border: 1.5px solid #c7d2fe;
  color: #3730a3;
  font-size: 0.85rem;
  font-weight: 700;
  text-align: center;
}

/* Wadah Papan Matrix */
.memory-board-shell {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 20px;
  background: #1e1b4b;
  border: 2.5px solid #312e81;
  box-shadow: 0 12px 28px rgba(30, 27, 75, 0.22);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.memory-board-shell.memorizing {
  border-color: #818cf8;
  box-shadow: 0 12px 30px rgba(99, 102, 241, 0.28);
}

.memory-board-shell.recalling {
  border-color: #334155;
  background: #0f172a;
}

/* Bar Status Atas di dalam Wadah Papan */
.mm-shell-top {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.memory-countdown {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  border-radius: 10px;
  background: rgba(129, 140, 248, 0.16);
  border: 1px solid rgba(165, 180, 252, 0.35);
  color: #e0e7ff;
  font-size: 0.86rem;
  font-weight: 700;
}

.memory-countdown-left {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.memory-countdown strong {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 7px;
  border-radius: 999px;
  background: #6366f1;
  color: #ffffff;
  font-size: 0.85rem;
}

.mm-preview-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.mm-preview-fill {
  height: 100%;
  width: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #38bdf8 0%, #818cf8 100%);
  transform-origin: left center;
  animation: mmShrink linear forwards;
}

@keyframes mmShrink {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}

.mm-recall-progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #cbd5e1;
}

.mm-recall-bar {
  flex: 1;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.mm-recall-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #10b981 0%, #34d399 100%);
  transition: width 0.2s ease;
}

/* Grid Petak Matrix */
.memory-board-shell .memory-board {
  display: grid;
  grid-template-columns: repeat(var(--matrix-size, 4), minmax(0, 1fr));
  gap: clamp(4px, calc(18px - var(--matrix-size, 4) * 1.6px), 10px);
  width: 100%;
  max-width: 420px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
}

.memory-board-shell .memory-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: clamp(6px, calc(16px - var(--matrix-size, 4) * 1.2px), 12px);
  background: rgba(255, 255, 255, 0.08);
  border: 1.5px solid rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #ffffff;
  font-weight: 800;
  font-size: clamp(0.7rem, calc(1.35rem - var(--matrix-size, 4) * 0.09rem), 1.05rem);
  transition: transform 0.12s ease, background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.memory-board-shell .memory-cell:hover:not(:disabled):not(.chosen):not(.wrong) {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(148, 163, 184, 0.55);
  transform: translateY(-1px);
}

.memory-board-shell .memory-cell:active:not(:disabled) {
  transform: scale(0.94);
}

.memory-board-shell .memory-cell:disabled {
  cursor: default;
}

/* Petak Menyala (Fase Menghafal) */
.memory-board-shell .memory-cell.memory-on {
  background: linear-gradient(145deg, #38bdf8 0%, #6366f1 100%);
  border-color: #bae6fd;
  box-shadow: 0 0 16px rgba(56, 189, 248, 0.55), inset 0 2px 4px rgba(255, 255, 255, 0.4);
  animation: mmTilePop 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Petak Benar Terpilih */
.memory-board-shell .memory-cell.chosen {
  background: linear-gradient(145deg, #34d399 0%, #059669 100%);
  border-color: #a7f3d0;
  box-shadow: 0 0 14px rgba(16, 185, 129, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.35);
  animation: mmTilePop 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Petak Salah */
.memory-board-shell .memory-cell.wrong {
  background: linear-gradient(145deg, #f87171 0%, #dc2626 100%);
  border-color: #fecaca;
  box-shadow: 0 0 14px rgba(239, 68, 68, 0.5);
  animation: mmTileShake 0.32s ease;
}

/* Petak Terlewat (ditampilkan singkat saat nyawa habis) */
.memory-board-shell .memory-cell.is-missed {
  background: rgba(251, 191, 36, 0.24);
  border: 2px dashed #fbbf24;
  box-shadow: 0 0 10px rgba(251, 191, 36, 0.3);
}

.mm-cell-mark {
  line-height: 1;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
}

@keyframes mmTilePop {
  0% { transform: scale(0.84); }
  70% { transform: scale(1.06); }
  100% { transform: scale(1); }
}

@keyframes mmTileShake {
  0%, 100% { transform: translateX(0); }
  22% { transform: translateX(-4px); }
  45% { transform: translateX(4px); }
  70% { transform: translateX(-3px); }
}

/* Overlay Ronde Selesai */
.memory-round-success {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: rgba(6, 78, 59, 0.72);
  backdrop-filter: blur(3px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #ecfdf5;
  animation: mmOverlayIn 0.2s ease-out;
  z-index: 4;
}

.memory-round-success strong {
  font-size: 1.25rem;
  letter-spacing: 0.02em;
}

.memory-round-success span {
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.32);
  border: 1px solid #6ee7b7;
  font-size: 0.84rem;
  font-weight: 700;
}

@keyframes mmOverlayIn {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}

/* Footer Panduan */
.memory-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.84rem;
  color: var(--uw-text-muted, #475569);
}

.memory-footer > span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.memory-footer small {
  width: 100%;
  font-size: 0.78rem;
  color: #64748b;
}

@media (max-width: 480px) {
  .memory-toolbar {
    padding: 11px 12px;
  }

  .memory-board-shell {
    padding: 12px 10px;
  }
}
`;

const random = () => sessionRandom('matrix');

const BASE_LEVELS = {
  sd: { size: 3, startTargets: 3, rounds: 5, previewMs: 2600, growth: 1, lives: 3 },
  smp: { size: 4, startTargets: 4, rounds: 6, previewMs: 2350, growth: 1, lives: 3 },
  sma: { size: 5, startTargets: 5, rounds: 7, previewMs: 2100, growth: 1, lives: 3 },
  'sma-plus': { size: 6, startTargets: 7, rounds: 8, previewMs: 1800, growth: 1, lives: 3 },
};
const UNIVERSITY_LEVELS = {
  hard: { size: 6, startTargets: 7, rounds: 7, previewMs: 1900, growth: 1, lives: 3 },
  'very-hard': { size: 7, startTargets: 9, rounds: 8, previewMs: 1650, growth: 1, lives: 3 },
  impossible: { size: 8, startTargets: 12, rounds: 9, previewMs: 1400, growth: 2, lives: 3 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

export default function GameMemoryMatrix({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const copy = useCallback((id, en) => (lang === 'en' ? en : id), [lang]);
  const [showRules, setShowRules] = useState(false);
  const [gameState, setGameState] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('matrix', 'schoolLevels', 'sd'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('matrix', 'universityDifficulties', 'hard')
  );
  const [round, setRound] = useState(1);
  const [pattern, setPattern] = useState(() => new Set());
  const [selected, setSelected] = useState(() => new Set());
  const [wrongCells, setWrongCells] = useState(() => new Set());
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [previewRemaining, setPreviewRemaining] = useState(0);
  const [roundFeedback, setRoundFeedback] = useState('');
  const timeoutRef = useRef(null);

  const config = schoolLevel === 'universitas' ? UNIVERSITY_LEVELS[universityDifficulty] : BASE_LEVELS[schoolLevel];
  const challenge = useUniversityGameplay('matrix', schoolLevel, ['start', 'playing'].includes(gameState) && !roundFeedback);
  const totalCells = config.size * config.size;
  const targetCount = memoryRoundTarget(config.startTargets, round, totalCells, config.growth);
  const expectedTargetCount = challenge.id === 'inverse-recall' ? totalCells - targetCount : targetCount;

  const expectedSet = useMemo(
    () => transformMemoryPattern(pattern, totalCells, challenge.id),
    [pattern, totalCells, challenge.id]
  );

  // Urutan indeks untuk menampilkan nomor urutan pada ubin yang sudah dipilih saat mode ordered-recall
  const orderedRankMap = useMemo(() => {
    if (challenge.id !== 'ordered-recall') return null;
    const sorted = [...expectedSet].sort((a, b) => a - b);
    const map = new Map();
    sorted.forEach((cellIdx, rank) => map.set(cellIdx, rank + 1));
    return map;
  }, [challenge.id, expectedSet]);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  useEffect(() => {
    if (gameState !== 'start') return undefined;
    setPreviewRemaining(Math.ceil(config.previewMs / 1000));
    const interval = setInterval(() => setPreviewRemaining((value) => Math.max(1, value - 1)), 1000);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setPreviewRemaining(0);
      setGameState('playing');
    }, config.previewMs);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [gameState, config.previewMs, round, pattern]);

  const beginRound = useCallback(
    (roundNumber) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      const count = memoryRoundTarget(config.startTargets, roundNumber, totalCells, config.growth);
      setRound(roundNumber);
      setPattern(new Set(sampleMemoryCells(totalCells, count, random)));
      setSelected(new Set());
      setWrongCells(new Set());
      setRoundFeedback('');
      setGameState('start');
    },
    [config.startTargets, config.growth, totalCells]
  );

  const startGame = useCallback(() => {
    setLives(config.lives);
    setScore(0);
    beginRound(1);
  }, [config.lives, beginRound]);

  const finish = useCallback((result, finalScore) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setScore(finalScore);
    setRoundFeedback(result);
    setGameState('ended');
  }, []);

  const chooseCell = useCallback(
    (index) => {
      if (gameState !== 'playing' || selected.has(index) || wrongCells.has(index)) return;
      const expected = transformMemoryPattern(pattern, totalCells, challenge.id);
      const nextOrdered = [...expected].sort((a, b) => a - b).find((i) => !selected.has(i));
      if (expected.has(index) && (challenge.id !== 'ordered-recall' || index === nextOrdered)) {
        const nextSelected = new Set(selected);
        nextSelected.add(index);
        const nextScore = score + 100;
        setSelected(nextSelected);
        setScore(nextScore);
        if (nextSelected.size === expected.size) {
          const roundBonus = round * 50;
          const completedScore = nextScore + roundBonus;
          setScore(completedScore);
          setRoundFeedback('round-win');
          if (round >= config.rounds) {
            timeoutRef.current = setTimeout(() => finish('won', completedScore + lives * 100), 650);
          } else {
            timeoutRef.current = setTimeout(() => beginRound(round + 1), 650);
          }
        }
        return;
      }
      const nextWrong = new Set(wrongCells);
      nextWrong.add(index);
      setWrongCells(nextWrong);
      const nextLives = lives - 1;
      const nextScore = Math.max(0, score - 50);
      setLives(nextLives);
      setScore(nextScore);
      if (nextLives <= 0) setRoundFeedback('lost-pending');
      timeoutRef.current = setTimeout(() => {
        setWrongCells((previous) => {
          const next = new Set(previous);
          next.delete(index);
          return next;
        });
        if (nextLives <= 0) finish('lost', nextScore);
      }, 430);
    },
    [gameState, selected, wrongCells, pattern, score, round, config.rounds, lives, finish, beginRound, challenge.id, totalCells]
  );

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const descriptions = {
    sd: copy('3×3 · 5 ronde · Pola kecil dengan waktu hafalan paling longgar.', '3×3 · 5 rounds · Small patterns with the most generous preview time.'),
    smp: copy('4×4 · 6 ronde · Pola bertambah satu petak setiap ronde.', '4×4 · 6 rounds · The pattern grows by one cell each round.'),
    sma: copy('5×5 · 7 ronde · Area lebih luas dengan waktu hafalan lebih singkat.', '5×5 · 7 rounds · A larger field with shorter preview time.'),
    'sma-plus': copy('6×6 · 8 ronde · Pola padat dengan waktu hafalan cepat.', '6×6 · 8 rounds · Dense patterns with a brisk preview window.'),
    universitas: copy(
      `${config.size}×${config.size} · ${uniLabel} · ${config.rounds} ronde dengan pola semakin padat.`,
      `${config.size}×${config.size} · ${uniLabel} · ${config.rounds} rounds with increasingly dense patterns.`
    ),
  };

  const rules =
    lang === 'en'
      ? [
          'Watch the highlighted cells during the memorize phase. When they disappear, rebuild the pattern from memory.',
          'Correct cells stay selected and award 100 points. A wrong cell costs one life and 50 points.',
          'You have three lives for the entire challenge. Lose all lives and the run ends.',
          'Complete every target cell to advance. Every round generates a new random pattern that becomes denser over time.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
        ]
      : [
          'Amati petak yang menyala pada fase menghafal. Setelah petak menghilang, bangun kembali polanya dari ingatan.',
          'Petak benar tetap terpilih dan memberi 100 poin. Petak salah mengurangi satu nyawa dan 50 poin.',
          'Kamu memiliki tiga nyawa untuk satu tantangan. Jika semua nyawa habis, permainan berakhir.',
          'Pilih semua petak target untuk lanjut. Setiap ronde menghasilkan pola acak baru yang semakin padat.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
        ];

  const variantHint =
    challenge.id === 'mirror-recall'
      ? copy('Variasi Cermin: pilih pola setelah diputar 180°.', 'Mirror Recall: select the pattern rotated 180°.')
      : challenge.id === 'inverse-recall'
        ? copy('Variasi Kebalikan: pilih petak yang TIDAK menyala.', 'Inverse Recall: select cells that were NOT lit.')
        : challenge.id === 'ordered-recall'
          ? copy('Variasi Berurutan: pilih dari kiri ke kanan, atas ke bawah.', 'Ordered Recall: select left-to-right, top-to-bottom.')
          : null;

  const cells = useMemo(
    () =>
      Array.from({ length: totalCells }, (_, index) => {
        const reveal = gameState === 'start' && pattern.has(index);
        const chosen = selected.has(index);
        const wrong = wrongCells.has(index);
        const missed = roundFeedback === 'lost-pending' && expectedSet.has(index) && !chosen;
        const rank = chosen && orderedRankMap ? orderedRankMap.get(index) : null;

        return (
          <button
            type="button"
            key={index}
            data-matrix-cell="true"
            className={`memory-cell ${reveal ? 'memory-on' : ''} ${chosen ? 'chosen' : ''} ${
              wrong ? 'wrong' : ''
            } ${missed ? 'is-missed' : ''}`}
            onClick={() => chooseCell(index)}
            disabled={gameState !== 'playing' || Boolean(roundFeedback)}
            aria-label={copy(`Petak ${index + 1}`, `Cell ${index + 1}`)}
            aria-pressed={chosen}
          >
            <span className="mm-cell-mark" aria-hidden="true">
              {wrong ? '✕' : chosen ? rank || '✓' : ''}
            </span>
          </button>
        );
      }),
    [totalCells, gameState, pattern, selected, wrongCells, roundFeedback, expectedSet, orderedRankMap, chooseCell, copy]
  );

  const recallPct = expectedTargetCount > 0 ? Math.min(100, Math.round((selected.size / expectedTargetCount) * 100)) : 0;

  const stats = ['start', 'playing'].includes(gameState) ? (
    <>
      <span>
        <Icon name="matrix" size={14} />
        {copy('Ronde', 'Round')} {round}/{config.rounds}
      </span>
      <span>
        <Icon name="brain" size={14} />
        {selected.size}/{expectedTargetCount}
      </span>
      <span>
        <Icon name="shield" size={14} />
        {'♥'.repeat(lives) || '0'}
      </span>
    </>
  ) : null;

  const outcomeWon = roundFeedback === 'won';

  useGameCheckpoint(
    'matrix',
    {
      gameState,
      schoolLevel,
      universityDifficulty,
      round,
      pattern,
      selected,
      wrongCells,
      lives,
      score,
      previewRemaining,
      roundFeedback,
    },
    (saved) => {
      setGameState(saved.gameState);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setRound(saved.round);
      setPattern(saved.pattern);
      setSelected(saved.selected);
      setWrongCells(saved.wrongCells);
      setLives(saved.lives);
      setScore(saved.score);
      setPreviewRemaining(saved.previewRemaining);
      setRoundFeedback(saved.roundFeedback);
    },
    gameState === 'playing' && !roundFeedback && wrongCells.size === 0,
    gameState === 'playing' && !roundFeedback
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="matrix"
      lang={lang}
      state={gameState}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={stats}
    >
      <style>{MEMORY_MATRIX_STYLES}</style>

      {gameState === 'setup' && (
        <SetupCard
          heading={copy('Pilih tantangan Memory Matrix', 'Choose your Memory Matrix challenge')}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={descriptions[schoolLevel]}
          lang={lang}
          badge={`${config.size}×${config.size}${schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''}`}
        >
          <button className="uw-btn uw-btn-primary" onClick={startGame}>
            <Icon name="play" size={16} />
            {copy('Mulai menghafal', 'Start memorizing')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.('tips-matrix')} />
        </SetupCard>
      )}

      {['start', 'playing'].includes(gameState) && (
        <div className="memory-gameplay">
          <div className="memory-toolbar">
            <div className="memory-toolbar-left">
              <span className={`memory-phase-badge ${gameState === 'start' ? 'is-memorize' : 'is-recall'}`}>
                {gameState === 'start' ? copy('Fase Menghafal', 'Memorize') : copy('Bangun Polanya', 'Rebuild Pattern')}
              </span>
              <strong>
                {copy('Ronde', 'Round')} {round} / {config.rounds}
              </strong>
              <small>
                {gameState === 'start'
                  ? copy(`Ingat ${targetCount} petak yang menyala.`, `Remember the ${targetCount} highlighted cells.`)
                  : challenge.id === 'mirror-recall'
                    ? copy('Pilih pola setelah diputar 180°.', 'Select the pattern after a 180° rotation.')
                    : challenge.id === 'inverse-recall'
                      ? copy('Pilih petak yang TIDAK menyala.', 'Select cells that were NOT lit.')
                      : challenge.id === 'ordered-recall'
                        ? copy('Pilih target berurutan: kiri ke kanan, atas ke bawah.', 'Select targets in reading order.')
                        : copy('Pilih semua petak yang tadi menyala.', 'Select every cell that was highlighted.')}
              </small>
            </div>

            <div className="memory-score">
              <span>{copy('Skor', 'Score')}</span>
              <strong>{score.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}</strong>
            </div>
          </div>

          {/* Progres Ronde & Indikator Nyawa */}
          <div className="mm-meta-row">
            <div className="mm-round-dots" aria-label={copy('Progres ronde', 'Round progress')}>
              {Array.from({ length: config.rounds }, (_, idx) => {
                const rNum = idx + 1;
                const status = rNum < round ? 'is-done' : rNum === round ? 'is-current' : '';
                return <span key={rNum} className={`mm-round-dot ${status}`} />;
              })}
            </div>

            <div className="mm-lives-hearts" aria-label={copy(`Nyawa: ${lives}`, `Lives: ${lives}`)}>
              <span>{copy('Nyawa', 'Lives')}</span>
              {Array.from({ length: config.lives }, (_, idx) => (
                <span key={idx} className={`mm-heart ${idx < lives ? 'is-alive' : 'is-lost'}`} aria-hidden="true">
                  ♥
                </span>
              ))}
            </div>
          </div>

          {variantHint && (
            <div className="mm-variant-banner" role="status">
              <Icon name="brain" size={16} />
              <span>{variantHint}</span>
            </div>
          )}

          {/* Papan Utama Matrix */}
          <div className={`memory-board-shell ${gameState === 'start' ? 'memorizing' : 'recalling'}`}>
            <div className="mm-shell-top">
              {gameState === 'start' ? (
                <>
                  <div className="memory-countdown">
                    <span className="memory-countdown-left">
                      <Icon name="brain" size={17} />
                      <span>{copy('Hafalkan pola', 'Memorize the pattern')}</span>
                    </span>
                    <strong>{previewRemaining || 1}s</strong>
                  </div>
                  <div className="mm-preview-track" aria-hidden="true">
                    <div
                      key={`bar-${round}-${pattern.size}`}
                      className="mm-preview-fill"
                      style={{ animationDuration: `${config.previewMs}ms` }}
                    />
                  </div>
                </>
              ) : (
                <div className="mm-recall-progress">
                  <span>
                    {copy('Terpilih', 'Selected')}: {selected.size}/{expectedTargetCount}
                  </span>
                  <div className="mm-recall-bar" aria-hidden="true">
                    <div className="mm-recall-fill" style={{ width: `${recallPct}%` }} />
                  </div>
                  <span>{recallPct}%</span>
                </div>
              )}
            </div>

            <div className="memory-board" style={{ '--matrix-size': config.size }}>
              {cells}
            </div>

            {roundFeedback === 'round-win' && (
              <div className="memory-round-success" role="status">
                <Icon name="check" size={28} />
                <strong>{copy('Ronde selesai!', 'Round complete!')}</strong>
                <span>+{round * 50} {copy('bonus ronde', 'round bonus')}</span>
              </div>
            )}
          </div>

          <div className="memory-footer">
            <span>
              <Icon name="matrix" size={15} />
              {copy('Target jawaban', 'Recall target')}: <b>{expectedTargetCount}</b>
            </span>
            <span>
              <Icon name="shield" size={15} />
              {copy('Salah', 'Mistake')}: <b>−1 ♥ & −50</b>
            </span>
            <small>
              {copy(
                'Petak yang benar tetap terkunci agar kamu tidak memilihnya dua kali.',
                'Correct cells stay locked so you cannot select them twice.'
              )}
            </small>
          </div>
        </div>
      )}

      {gameState === 'ended' && (
        <SoloEndCard
          heading={
            outcomeWon
              ? copy('Ingatanmu menaklukkan semua ronde!', 'You cleared every memory round!')
              : copy('Nyawamu habis.', 'You ran out of lives.')
          }
          subtext={
            outcomeWon
              ? copy(
                  'Pola berhasil kamu bangun sampai ronde terakhir.',
                  'You rebuilt every pattern through the final round.'
                )
              : copy(
                  'Coba lagi dan pecah pola menjadi kelompok-kelompok kecil saat menghafal.',
                  'Try again and chunk the pattern into smaller groups while memorizing.'
                )
          }
          onBack={onBack}
          onPlayAgain={startGame}
          lang={lang}
          outcome={outcomeWon ? 'completed' : 'loss'}
          stats={[
            { label: copy('Skor', 'Score'), value: score.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US') },
            { label: copy('Ronde', 'Round'), value: `${Math.min(round, config.rounds)}/${config.rounds}` },
            { label: copy('Sisa nyawa', 'Lives left'), value: lives },
          ]}
        >
          <button
            type="button"
            className="ms-change-level"
            onClick={() => {
              setRoundFeedback('');
              setGameState('setup');
            }}
          >
            {copy('Ganti tingkat kesulitan', 'Change difficulty')}
          </button>
        </SoloEndCard>
      )}

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} gameName="Memory Matrix" ruleList={rules} />
    </GameScreen>
  );
}
