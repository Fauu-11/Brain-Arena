import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, shuffleValues, currentUniversityVariant } from '../utils/universityGameplay.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout } from '../utils/sessionClock.js';
import { initialGameOption } from '../utils/sessionRules.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import { getAudioContext, getAudioDestination } from '../utils/audio.js';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import RulesModal from '../components/RulesModal';
import Scoreboard from '../components/Scoreboard';
import { useLanguage } from '../context/LanguageContext';
import { SetupCard, TipsButton, MultiEndCard } from '../components/GameShell';

const PRIME_STYLES = `
/* ─── SETUP ACTIONS ───────────────────────────────────────────────────────── */
.prime-setup-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.prime-setup-actions .uw-btn {
  padding: 11px 22px;
  font-size: 1.02rem;
}

/* ─── ACTIVE GAMEPLAY WRAPPER ─────────────────────────────────────────────── */
.prime-gameplay {
  max-width: 560px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Status Bar & HUD */
.prime-status-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.prime-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.prime-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #334155);
  font-size: 0.78rem;
  font-weight: 700;
}

.prime-chip.is-goal {
  background: #f0fdf4;
  border-color: #86efac;
  color: #15803d;
}

.prime-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.prime-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.prime-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.prime-turn-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 800;
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  color: var(--uw-primary, #4338ca);
}

.prime-turn-pill.is-p2 {
  background: #fef3c7;
  border-color: #fde68a;
  color: #b45309;
}

.prime-turn-pill.is-ai {
  background: #1e293b;
  border-color: #334155;
  color: #f8fafc;
}

/* Notice Banner */
.prime-notice {
  padding: 9px 14px;
  border-radius: 12px;
  text-align: center;
  font-size: 0.88rem;
  font-weight: 700;
  background: var(--uw-surface-alt, #f8fafc);
  color: var(--uw-text, #1e293b);
  border: 1.5px solid var(--uw-border, #cbd5e1);
  animation: primeFadeIn 0.18s ease-out;
}

.prime-notice.is-success {
  background: #dcfce7;
  border-color: #86efac;
  color: #15803d;
}

.prime-notice.is-error {
  background: #fee2e2;
  border-color: #fca5a5;
  color: #b91c1c;
}

@keyframes primeFadeIn {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ─── 5x5 BOARD & NUMBER CUBES ────────────────────────────────────────────── */
.prime-board-shell {
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid #334155;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.2);
}

.prime-board {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
  user-select: none;
}

.prime-cube {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  padding: 4px 2px;
  border-radius: 12px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  line-height: 1.1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.22);
  transition: transform 0.12s ease, box-shadow 0.15s ease, background 0.18s ease, border-color 0.18s ease;
  box-sizing: border-box;
}

.prime-cube[data-digits='1'],
.prime-cube[data-digits='2'] {
  font-size: clamp(1.05rem, 3.6vw, 1.4rem);
}

.prime-cube[data-digits='3'] {
  font-size: clamp(0.95rem, 3.1vw, 1.2rem);
}

.prime-cube[data-digits='4'] {
  font-size: clamp(0.82rem, 2.5vw, 1.02rem);
}

.prime-cube[data-digits='5'] {
  font-size: clamp(0.72rem, 2.1vw, 0.9rem);
}

.prime-cube:hover:not(:disabled) {
  transform: translateY(-2px);
  border-color: #818cf8;
  box-shadow: 0 6px 14px rgba(99, 102, 241, 0.35);
}

.prime-cube:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.prime-cube:disabled:not(.is-found):not(.is-ai-target) {
  cursor: default;
  opacity: 0.92;
}

/* Kubus Misteri '?' (+3 Poin) */
.prime-cube.is-mystery {
  background: linear-gradient(145deg, #1e1b4b 0%, #312e81 100%);
  border-color: #fbbf24;
  color: #fbbf24;
  box-shadow: 0 0 14px rgba(251, 191, 36, 0.32), inset 0 1px 2px rgba(255, 255, 255, 0.2);
}

.prime-cube.is-mystery:hover:not(:disabled) {
  border-color: #fde047;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.5);
}

.prime-mystery-mark {
  font-size: clamp(1.3rem, 4vw, 1.7rem);
  font-weight: 900;
  line-height: 1;
}

.prime-mystery-bonus {
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: #fde68a;
  margin-top: 2px;
}

/* Kubus Disamarkan Sementara (Variasi hidden-numbers) */
.prime-cube.is-masked {
  background: linear-gradient(180deg, #334155 0%, #1e293b 100%);
  border-color: #475569;
  color: #94a3b8;
}

.prime-masked-dots {
  font-size: 1rem;
  letter-spacing: 2px;
  color: #94a3b8;
}

/* Target Pilihan AI */
.prime-cube.is-ai-target {
  background: linear-gradient(180deg, #fef08a 0%, #fde047 100%);
  border: 2.5px solid #ef4444;
  color: #0f172a;
  transform: scale(1.07);
  z-index: 2;
  box-shadow: 0 0 18px rgba(239, 68, 68, 0.55);
}

/* Kubus Sudah Terbuka: Prima */
.prime-cube.is-found.is-prime {
  background: linear-gradient(145deg, #22c55e 0%, #15803d 100%);
  border: 1.5px solid #86efac;
  color: #ffffff;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3);
  transform: scale(0.97);
  cursor: default;
  animation: primeRevealPop 0.22s ease-out;
}

/* Kubus Sudah Terbuka: Komposit (Bukan Prima) */
.prime-cube.is-found.is-composite {
  background: #1e293b;
  border: 1.5px solid #334155;
  color: #94a3b8;
  box-shadow: none;
  transform: scale(0.96);
  cursor: default;
}

@keyframes primeRevealPop {
  0% { transform: scale(0.88); }
  65% { transform: scale(1.04); }
  100% { transform: scale(0.97); }
}

.prime-cube-val {
  font-weight: 800;
}

.prime-cube.is-found.is-composite .prime-cube-val {
  text-decoration: line-through;
  text-decoration-color: rgba(248, 113, 113, 0.7);
  opacity: 0.85;
}

.prime-cube-tag {
  margin-top: 3px;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: clamp(0.54rem, 1.6vw, 0.65rem);
  font-weight: 700;
  line-height: 1.15;
  max-width: 94%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.prime-cube.is-prime .prime-cube-tag {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.prime-cube.is-composite .prime-cube-tag {
  background: rgba(239, 68, 68, 0.16);
  color: #fca5a5;
}

/* ─── FOOTER ACTION ROW ───────────────────────────────────────────────────── */
.prime-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.8rem;
  color: var(--uw-text-muted, #64748b);
}

.prime-footer .uw-btn {
  padding: 8px 18px;
  font-size: 0.86rem;
}

/* ─── HIDDEN MYSTERY MODAL ────────────────────────────────────────────────── */
.prime-modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 16px;
  backdrop-filter: blur(4px);
}

.prime-modal-card {
  background: var(--uw-surface-strong, #ffffff);
  border: 2.5px solid #fbbf24;
  border-radius: 20px;
  padding: 24px 22px;
  max-width: 440px;
  width: 100%;
  text-align: center;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
  animation: primeModalPop 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes primeModalPop {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}

.prime-modal-orb {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(145deg, #fef3c7 0%, #fde68a 100%);
  border: 2px solid #f59e0b;
  color: #b45309;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 900;
  margin: 0 auto 14px;
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.28);
}

.prime-modal-card h3 {
  font-size: 1.35rem;
  font-weight: 800;
  margin: 0 0 8px;
  color: var(--uw-text, #0f172a);
}

.prime-modal-card p {
  color: var(--uw-text-muted, #475569);
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0 0 20px;
}

.prime-modal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.prime-modal-actions .uw-btn {
  padding: 12px 10px;
  font-size: 0.94rem;
  font-weight: 800;
  justify-content: center;
}

@media (max-width: 460px) {
  .prime-board-shell {
    padding: 8px;
    border-radius: 16px;
  }

  .prime-board {
    gap: 5px;
  }

  .prime-cube {
    border-radius: 9px;
  }

  .prime-modal-actions {
    grid-template-columns: 1fr;
  }
}
`;

// Synthesized Audio Engine (No external files needed)
const random = () => sessionRandom('prime');

const playSound = (type) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'prime') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.22);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'bonus') {
      [440, 554.37, 659.25, 880, 1108.73].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.15, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.35);
      });
    } else if (type === 'tick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'fanfare') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.2, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.5);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.5);
      });
    }
  } catch {
    // AudioContext ignored if blocked
  }
};

// Math helpers
const isPrime = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

const getSmallestFactor = (num) => {
  if (num <= 1) return 1;
  if (num % 2 === 0) return 2;
  if (num % 3 === 0) return 3;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0) return i;
    if (num % (i + 2) === 0) return i + 2;
  }
  return num;
};

const UNIVERSITY_LEVELS = {
  hard: { min: 1501, max: 4000, seconds: 24, hitChance: 0.80, hiddenAccuracy: 0.82 },
  'very-hard': { min: 4001, max: 9000, seconds: 18, hitChance: 0.90, hiddenAccuracy: 0.90 },
  impossible: { min: 9001, max: 20000, seconds: 12, hitChance: 0.96, hiddenAccuracy: 0.97 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

export default function GamePrime({ onBack, onNavigate }) {
  const { lang } = useLanguage();
  const pendingTimers = useRef(new Set());
  const setTimeout = (callback, delay) => {
    const timer = gameTimeout(() => {
      pendingTimers.current.delete(timer);
      callback();
    }, delay);
    pendingTimers.current.add(timer);
    return timer;
  };
  useEffect(
    () => () => {
      pendingTimers.current.forEach(clearTimeout);
      pendingTimers.current.clear();
    },
    []
  );

  const [showRules, setShowRules] = useState(false);
  const [mode, setMode] = useState(() => initialGameOption('prime', 'mode', null));
  const [difficulty, setDifficulty] = useState(() => initialGameSetting('prime', 'schoolLevels', 'smp'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('prime', 'universityDifficulties', 'hard')
  );
  const [gameState, setGameState] = useState('setup');

  // Board & Game loop
  const [board, setBoard] = useState([]);
  const [activePlayer, setActivePlayer] = useState(1);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [turnTimer, setTurnTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [winner, setWinner] = useState(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [aiTargetIdx, setAiTargetIdx] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);
  const [hiddenGuessModal, setHiddenGuessModal] = useState(null);

  const challenge = useUniversityGameplay('prime', difficulty, gameState === 'playing' && hiddenGuessModal === null);
  const numbersVisible = challenge.id !== 'hidden-numbers' || revealWindow(challenge.seconds, 8, 20, 5);
  const numbersVisibleRef = useRef(numbersVisible);
  numbersVisibleRef.current = numbersVisible;

  useUniversityEvent(challenge, 'shuffled-numbers', 20, gameState === 'playing' && !aiThinking && hiddenGuessModal === null, () => {
    const pending = shuffleValues(
      board.filter((cell) => !cell.isFound),
      random
    );
    let index = 0;
    setBoard(board.map((cell) => (cell.isFound ? cell : pending[index++])));
  });

  const loseForMistake = (player) => {
    if (currentUniversityVariant('prime') !== 'prime-or-lose') return false;
    setWinner(3 - player);
    setGameState('ended');
    setIsTimerActive(false);
    setAiThinking(false);
    return true;
  };

  const universityConfig = UNIVERSITY_LEVELS[universityDifficulty] || UNIVERSITY_LEVELS.hard;
  const turnSeconds = difficulty === 'universitas' ? universityConfig.seconds : difficulty === 'sma-plus' ? 20 : 30;

  // Refs for race-condition prevention in AI timeouts
  const boardRef = useRef(board);
  boardRef.current = board;
  const activePlayerRef = useRef(activePlayer);
  activePlayerRef.current = activePlayer;
  const score1Ref = useRef(score1);
  score1Ref.current = score1;
  const score2Ref = useRef(score2);
  score2Ref.current = score2;
  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;
  const universityDifficultyRef = useRef(universityDifficulty);
  universityDifficultyRef.current = universityDifficulty;
  const turnSecondsRef = useRef(turnSeconds);
  turnSecondsRef.current = turnSeconds;
  const scheduleAITurnRef = useRef(() => {});

  const rules =
    lang === 'en'
      ? [
          'The board is filled with 25 unique number cubes. The goal is to identify Prime Numbers.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
          'Selecting a Prime Number scores +1 Point and lets you KEEP your turn for another guess!',
          'Selecting a Composite (Non-Prime) Number reveals its prime factor breakdown and passes the turn to your opponent immediately.',
          "One cube is hidden as '?'. If you choose it and correctly guess whether it is Prime or Not Prime, you earn +3 Points!",
          'First player to reach 6 points wins the match immediately. If the board runs out of primes, the highest score wins.',
        ]
      : [
          'Papan diisi dengan 25 kubus angka unik. Tujuannya adalah menemukan Bilangan Prima.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
          'Memilih Bilangan Prima menghasilkan +1 Poin dan Anda MEMPERTAHANKAN giliran untuk menebak lagi!',
          'Memilih Bilangan Komposit (Bukan Prima) akan mengungkap faktor pembaginya dan langsung mengalihkan giliran ke lawan.',
          "Satu kubus disembunyikan sebagai '?'. Jika Anda menebak dengan benar apakah nilainya Prima atau Bukan, Anda mendapat +3 Poin!",
          'Pemain pertama yang mencapai 6 poin langsung menang. Jika angka prima habis, pemain dengan poin terbanyak menang.',
        ];

  const generateUniqueBoard = useCallback(
    (level, arenaDifficulty = universityDifficulty) => {
      let min, max;
      if (level === 'sd') {
        min = 2;
        max = 99;
      } else if (level === 'smp') {
        min = 101;
        max = 500;
      } else if (level === 'sma') {
        min = 501;
        max = 1500;
      } else if (level === 'sma-plus') {
        min = 1501;
        max = 4000;
      } else {
        const arena = UNIVERSITY_LEVELS[arenaDifficulty] || UNIVERSITY_LEVELS.hard;
        min = arena.min;
        max = arena.max;
      }

      const usedNumbers = new Set();
      const getRandomNum = (forcePrime) => {
        let attempts = 0;
        while (attempts < 2500) {
          const num = Math.floor(random() * (max - min + 1)) + min;
          if (!usedNumbers.has(num)) {
            const prime = isPrime(num);
            if (forcePrime && prime) {
              usedNumbers.add(num);
              return num;
            }
            if (!forcePrime && !prime) {
              usedNumbers.add(num);
              return num;
            }
          }
          attempts++;
        }
        let fallback = min;
        while (usedNumbers.has(fallback) || (forcePrime ? !isPrime(fallback) : isPrime(fallback))) {
          fallback++;
        }
        usedNumbers.add(fallback);
        return fallback;
      };

      const cells = [];
      const primeCountTarget = 10;

      for (let i = 0; i < primeCountTarget; i++) {
        const val = getRandomNum(true);
        cells.push({
          value: val,
          isFound: false,
          isHidden: false,
          isPrime: true,
          factorHint: null,
        });
      }

      for (let i = 0; i < 14; i++) {
        const val = getRandomNum(false);
        const f = getSmallestFactor(val);
        cells.push({
          value: val,
          isFound: false,
          isHidden: false,
          isPrime: false,
          factorHint: `${f} × ${val / f}`,
        });
      }

      for (let i = cells.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
      }

      const hiddenIndex = Math.floor(random() * 25);
      const hiddenIsPrime = random() < 0.5;
      const hiddenValue = getRandomNum(hiddenIsPrime);
      const hiddenFactor = hiddenIsPrime
        ? null
        : `${getSmallestFactor(hiddenValue)} × ${hiddenValue / getSmallestFactor(hiddenValue)}`;

      cells.splice(hiddenIndex, 0, {
        value: hiddenValue,
        isFound: false,
        isHidden: true,
        isPrime: hiddenIsPrime,
        factorHint: hiddenFactor,
      });

      return cells;
    },
    [universityDifficulty]
  );

  const startChallenge = (chosenMode) => {
    pendingTimers.current.forEach(clearTimeout);
    pendingTimers.current.clear();
    const newBoard = generateUniqueBoard(difficulty, universityDifficulty);
    setBoard(newBoard);
    setScore1(0);
    setScore2(0);
    setActivePlayer(1);
    setTurnTimer(turnSecondsRef.current);
    setIsTimerActive(true);
    setWinner(null);
    setAiThinking(false);
    setAiTargetIdx(null);
    setActionNotice(null);
    setMode(chosenMode);
    setGameState('playing');
  };

  const handleTurnEnd = useCallback(() => {
    if (gameStateRef.current !== 'playing') return;

    setTurnTimer(turnSecondsRef.current);
    if (modeRef.current === 'pvp') {
      setActivePlayer((prev) => (prev === 1 ? 2 : 1));
      setIsTimerActive(true);
    } else {
      if (activePlayerRef.current === 1) {
        setActivePlayer(2);
        setIsTimerActive(false);
        scheduleAITurnRef.current();
      } else {
        setActivePlayer(1);
        setIsTimerActive(true);
      }
    }
  }, []);

  useEffect(() => {
    let timerId = null;
    if (isTimerActive && turnTimer > 0 && gameState === 'playing') {
      timerId = setInterval(() => {
        if (!numbersVisibleRef.current) return;
        setTurnTimer((t) => {
          if (t <= 4 && t > 1) playSound('tick');
          return t - 1;
        });
      }, 1000);
    } else if (turnTimer === 0 && gameState === 'playing') {
      playSound('wrong');
      setActionNotice({
        type: 'error',
        text: lang === 'en' ? 'Time out! Turn passed.' : 'Waktu habis! Giliran berpindah.',
      });
      handleTurnEnd();
    }
    return () => clearInterval(timerId);
  }, [isTimerActive, turnTimer, gameState, handleTurnEnd, lang]);

  const checkGameConditions = (updatedBoard, s1, s2) => {
    if (s1 >= 6) {
      playSound('fanfare');
      setWinner(1);
      setGameState('ended');
      setIsTimerActive(false);
      return true;
    }
    if (s2 >= 6) {
      playSound('fanfare');
      setWinner(2);
      setGameState('ended');
      setIsTimerActive(false);
      return true;
    }

    const remainingValuable = updatedBoard.some((c) => !c.isFound && (c.isPrime || c.isHidden));
    if (!remainingValuable) {
      playSound('fanfare');
      setGameState('ended');
      setIsTimerActive(false);
      if (s1 > s2) setWinner(1);
      else if (s2 > s1) setWinner(2);
      else setWinner('draw');
      return true;
    }

    return false;
  };

  const scheduleAITurn = () => {
    setAiThinking(true);
    setTimeout(() => {
      if (gameStateRef.current !== 'playing') return;

      const currentBoard = boardRef.current;
      const unrevealedIdxs = [];
      currentBoard.forEach((cell, idx) => {
        if (!cell.isFound) unrevealedIdxs.push(idx);
      });

      if (unrevealedIdxs.length === 0) {
        checkGameConditions(currentBoard, score1Ref.current, score2Ref.current);
        return;
      }

      const primesAvailable = unrevealedIdxs.filter((i) => currentBoard[i].isPrime && !currentBoard[i].isHidden);
      const hiddenAvailable = unrevealedIdxs.filter((i) => currentBoard[i].isHidden);
      const compositesAvailable = unrevealedIdxs.filter((i) => !currentBoard[i].isPrime && !currentBoard[i].isHidden);

      let targetIdx;
      const activeDifficulty = difficultyRef.current;
      const activeArena = UNIVERSITY_LEVELS[universityDifficultyRef.current] || UNIVERSITY_LEVELS.hard;
      const hitChance =
        activeDifficulty === 'universitas'
          ? activeArena.hitChance
          : activeDifficulty === 'sma-plus'
            ? 0.82
            : activeDifficulty === 'sma'
              ? 0.65
              : 0.45;

      if (hiddenAvailable.length > 0 && random() < 0.25) {
        targetIdx = hiddenAvailable[0];
      } else if (primesAvailable.length > 0 && random() < hitChance) {
        targetIdx = primesAvailable[Math.floor(random() * primesAvailable.length)];
      } else {
        targetIdx =
          compositesAvailable.length > 0
            ? compositesAvailable[Math.floor(random() * compositesAvailable.length)]
            : unrevealedIdxs[Math.floor(random() * unrevealedIdxs.length)];
      }

      setAiTargetIdx(targetIdx);

      setTimeout(() => {
        setAiThinking(false);
        setAiTargetIdx(null);
        executeAIMove(targetIdx);
      }, 700);
    }, 1200);
  };
  scheduleAITurnRef.current = scheduleAITurn;

  const executeAIMove = (targetIdx) => {
    if (!numbersVisibleRef.current) {
      setAiThinking(true);
      setTimeout(() => {
        setAiThinking(false);
        executeAIMove(targetIdx);
      }, 500);
      return;
    }
    const currentBoard = [...boardRef.current];
    const cell = currentBoard[targetIdx];
    cell.isFound = true;
    setBoard(currentBoard);

    if (cell.isHidden) {
      const activeDifficulty = difficultyRef.current;
      const activeArena = UNIVERSITY_LEVELS[universityDifficultyRef.current] || UNIVERSITY_LEVELS.hard;
      const aiAccuracy = activeDifficulty === 'universitas' ? activeArena.hiddenAccuracy : 0.6;
      const guessedPrime = random() < aiAccuracy ? cell.isPrime : !cell.isPrime;
      const isCorrect = guessedPrime === cell.isPrime;

      if (isCorrect) {
        playSound('bonus');
        const newScore2 = score2Ref.current + 3;
        setScore2(newScore2);
        setActionNotice({
          type: 'success',
          text:
            lang === 'en'
              ? `AI guessed the hidden '?' (${cell.value}) correctly! +3 PTS`
              : `AI menebak kubus '?' (${cell.value}) dengan benar! +3 POIN`,
        });

        if (!checkGameConditions(currentBoard, score1Ref.current, newScore2)) {
          setTurnTimer(turnSecondsRef.current);
          scheduleAITurn();
        }
      } else {
        if (loseForMistake(2)) return;
        playSound('wrong');
        setActionNotice({
          type: 'error',
          text: lang === 'en' ? `AI guessed the hidden '?' incorrectly!` : `AI salah menebak kubus '?'!`,
        });
        handleTurnEnd();
      }
    } else {
      if (cell.isPrime) {
        playSound('prime');
        const newScore2 = score2Ref.current + 1;
        setScore2(newScore2);
        setActionNotice({
          type: 'success',
          text: lang === 'en' ? `AI found Prime ${cell.value}! +1 PT` : `AI menemukan Prima ${cell.value}! +1 POIN`,
        });

        if (!checkGameConditions(currentBoard, score1Ref.current, newScore2)) {
          setTurnTimer(turnSecondsRef.current);
          scheduleAITurn();
        }
      } else {
        if (loseForMistake(2)) return;
        playSound('wrong');
        setActionNotice({
          type: 'info',
          text:
            lang === 'en'
              ? `AI picked ${cell.value} (${cell.factorHint}). Turn passes!`
              : `AI memilih ${cell.value} (${cell.factorHint}). Giliran Anda!`,
        });
        handleTurnEnd();
      }
    }
  };

  const handleCellClick = (idx) => {
    if (gameState !== 'playing' || board[idx].isFound || aiThinking || (mode === 'pve' && activePlayer === 2)) {
      return;
    }

    const cell = board[idx];
    if (cell.isHidden) {
      setHiddenGuessModal(idx);
      setIsTimerActive(false);
      return;
    }

    const newBoard = [...board];
    newBoard[idx].isFound = true;
    setBoard(newBoard);

    if (cell.isPrime) {
      playSound('prime');
      const nextScore = activePlayer === 1 ? score1 + 1 : score2 + 1;
      if (activePlayer === 1) setScore1(nextScore);
      else setScore2(nextScore);

      setActionNotice({
        type: 'success',
        text:
          lang === 'en'
            ? `${cell.value} is Prime! +1 Point & Keep Turn!`
            : `${cell.value} adalah Prima! +1 Poin & Lanjut Giliran!`,
      });

      if (
        !checkGameConditions(
          newBoard,
          activePlayer === 1 ? nextScore : score1,
          activePlayer === 2 ? nextScore : score2
        )
      ) {
        setTurnTimer(turnSecondsRef.current);
      }
    } else {
      if (loseForMistake(activePlayer)) return;
      playSound('wrong');
      setActionNotice({
        type: 'error',
        text:
          lang === 'en'
            ? `${cell.value} is Composite (${cell.factorHint})`
            : `${cell.value} Bukan Prima (${cell.factorHint})`,
      });
      handleTurnEnd();
    }
  };

  const submitHiddenGuess = (guessIsPrime) => {
    const idx = hiddenGuessModal;
    setHiddenGuessModal(null);
    setIsTimerActive(true);

    const newBoard = [...board];
    const cell = newBoard[idx];
    cell.isFound = true;
    setBoard(newBoard);

    const isCorrect = cell.isPrime === guessIsPrime;

    if (isCorrect) {
      playSound('bonus');
      const nextScore = activePlayer === 1 ? score1 + 3 : score2 + 3;
      if (activePlayer === 1) setScore1(nextScore);
      else setScore2(nextScore);

      setActionNotice({
        type: 'success',
        text:
          lang === 'en'
            ? `Bravo! '?' was ${cell.value} (${cell.isPrime ? 'Prime' : 'Composite'}). +3 Points!`
            : `Tepat Sekali! '?' adalah ${cell.value} (${cell.isPrime ? 'Prima' : 'Komposit'}). +3 Poin!`,
      });

      if (
        !checkGameConditions(
          newBoard,
          activePlayer === 1 ? nextScore : score1,
          activePlayer === 2 ? nextScore : score2
        )
      ) {
        setTurnTimer(turnSecondsRef.current);
      }
    } else {
      if (loseForMistake(activePlayer)) return;
      playSound('wrong');
      setActionNotice({
        type: 'error',
        text:
          lang === 'en'
            ? `Wrong! '?' was ${cell.value} (${cell.isPrime ? 'Prime' : 'Composite'}). Turn passes!`
            : `Salah! '?' adalah ${cell.value} (${cell.isPrime ? 'Prima' : 'Komposit'}). Giliran beralih!`,
      });
      handleTurnEnd();
    }
  };

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const t = {
    title: lang === 'en' ? 'Check Your Prime Number' : 'Cek Angka Prima',
    sdDesc: lang === 'en' ? 'SD Level: Numbers 2 – 99 (Fundamentals)' : 'Level SD: Angka 2 – 99 (Dasar)',
    smpDesc: lang === 'en' ? 'SMP Level: Numbers 101 – 500 (Intermediate)' : 'Level SMP: Angka 101 – 500 (Menengah)',
    smaDesc:
      lang === 'en'
        ? 'SMA Level: Numbers 501 – 1500 (Advanced divisibility)'
        : 'Level SMA: Angka 501 – 1500 (Keterbagian lanjutan)',
    smaPlusDesc:
      lang === 'en'
        ? 'SMA+ Level: Numbers 1501 – 4000 (20s turns)'
        : 'Level SMA+: Angka 1501 – 4000 (20 dtk/giliran)',
    univDesc:
      lang === 'en'
        ? `Universitas · ${uniLabel} · Numbers ${universityConfig.min}–${universityConfig.max} · ${turnSeconds}s turns · randomized board`
        : `Universitas · ${uniLabel} · Angka ${universityConfig.min}–${universityConfig.max} · ${turnSeconds} dtk/giliran · papan acak`,
    pvp: lang === 'en' ? 'Local 1v1 Hotseat' : 'Duel 1v1 Lokal',
    pve: lang === 'en' ? 'vs AI Bot' : 'Lawan AI Bot',
    passTurn: lang === 'en' ? 'Skip / Pass Turn' : 'Lewati Giliran',
    player1: lang === 'en' ? 'Player 1' : 'Pemain 1',
    player2: mode === 'pve' ? (lang === 'en' ? 'AI Bot' : 'Bot AI') : lang === 'en' ? 'Player 2' : 'Pemain 2',
    hiddenGuess: lang === 'en' ? 'Hidden Number Mystery' : 'Misteri Kubus Tersembunyi',
    hiddenDesc:
      lang === 'en'
        ? 'Can you deduce if the secret number concealed in this cube is Prime or Composite? A correct guess awards +3 Points!'
        : 'Dapatkah Anda menebak apakah angka rahasia di balik kubus ini adalah Bilangan Prima atau Komposit? Tebakan benar bernilai +3 Poin!',
    prime: lang === 'en' ? 'Is Prime (+3 Pts)' : 'Bilangan Prima (+3 Poin)',
    notPrime: lang === 'en' ? 'Not Prime (+3 Pts)' : 'Bukan Prima (+3 Poin)',
    aiThinking: lang === 'en' ? 'AI is analyzing cubes...' : 'AI sedang menghitung kubus...',
    firstTo6: lang === 'en' ? 'First to 6 points wins' : 'Target 6 poin',
  };

  const setupDesc =
    difficulty === 'sd'
      ? t.sdDesc
      : difficulty === 'smp'
        ? t.smpDesc
        : difficulty === 'sma'
          ? t.smaDesc
          : difficulty === 'sma-plus'
            ? t.smaPlusDesc
            : t.univDesc;

  const primesFoundCount = board.filter((c) => c.isFound && c.isPrime && !c.isHidden).length;
  const primesLeftCount = Math.max(0, 10 - primesFoundCount);
  const mysteryCell = board.find((c) => c.isHidden);
  const shuffleCountdown = challenge.id === 'shuffled-numbers' ? 20 - (challenge.seconds % 20) : null;

  useGameCheckpoint(
    'prime',
    {
      mode,
      difficulty,
      universityDifficulty,
      gameState,
      board,
      activePlayer,
      score1,
      score2,
      turnTimer,
      isTimerActive,
      winner,
      aiThinking,
      aiTargetIdx,
      actionNotice,
      hiddenGuessModal,
    },
    (saved) => {
      setMode(saved.mode);
      setDifficulty(saved.difficulty);
      setUniversityDifficulty(saved.universityDifficulty);
      setGameState(saved.gameState);
      setBoard(saved.board);
      setActivePlayer(saved.activePlayer);
      setScore1(saved.score1);
      setScore2(saved.score2);
      setTurnTimer(saved.turnTimer);
      setIsTimerActive(saved.isTimerActive);
      setWinner(saved.winner);
      setAiThinking(saved.aiThinking);
      setAiTargetIdx(saved.aiTargetIdx);
      setActionNotice(saved.actionNotice);
      setHiddenGuessModal(saved.hiddenGuessModal);
    },
    gameState === 'playing' && !aiThinking && !hiddenGuessModal && (activePlayer === 1 || mode === 'pvp'),
    gameState === 'playing' && isTimerActive && (activePlayer === 1 || mode === 'pvp')
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="prime"
      lang={lang}
      state={gameState}
      level={difficulty}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
    >
      <style>{PRIME_STYLES}</style>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} ruleList={rules} gameName={t.title} />

      {gameState === 'setup' ? (
        <SetupCard
          heading={lang === 'en' ? 'Configure Match' : 'Atur Pertandingan'}
          schoolLevel={difficulty}
          onLevelChange={setDifficulty}
          desc={setupDesc}
          lang={lang}
        >
          <div className="prime-setup-actions">
            <button className="uw-btn uw-btn-primary" onClick={() => startChallenge('pve')}>
              <Icon name="bot" size={18} />
              {t.pve}
            </button>
            <button className="uw-btn uw-btn-secondary" onClick={() => startChallenge('pvp')}>
              <Icon name="users" size={18} />
              {t.pvp}
            </button>
            <button className="uw-btn uw-btn-neutral" onClick={() => setShowRules(true)}>
              <Icon name="book" size={16} />
              {lang === 'en' ? 'Rules' : 'Aturan'}
            </button>
            <TipsButton onClick={() => onNavigate?.('tips-prime')} lang={lang} />
          </div>
        </SetupCard>
      ) : gameState === 'playing' ? (
        <div className="prime-gameplay">
          {/* Header Scoreboard */}
          <Scoreboard
            activePlayer={activePlayer}
            score1={score1}
            score2={score2}
            timer={turnTimer}
            maxTime={turnSeconds}
            lang={lang}
            mode={mode}
          />

          {/* Status & University Variant Strip */}
          <div className="prime-status-row">
            <div className="prime-hud-chips">
              <span className="prime-chip is-goal">{t.firstTo6}</span>
              <span className="prime-chip">
                {lang === 'en' ? `Primes left: ${primesLeftCount}/10` : `Sisa prima: ${primesLeftCount}/10`}
              </span>
              {mysteryCell && !mysteryCell.isFound && (
                <span className="prime-chip is-warn">
                  {lang === 'en' ? '? Mystery (+3)' : '? Misteri (+3)'}
                </span>
              )}
            </div>

            <span
              className={`prime-turn-pill ${
                mode === 'pve' && activePlayer === 2 ? 'is-ai' : activePlayer === 2 ? 'is-p2' : ''
              }`}
            >
              {mode === 'pve' && activePlayer === 2 ? (
                <>
                  <Icon name="bot" size={14} />
                  {aiThinking
                    ? t.aiThinking
                    : lang === 'id'
                      ? `Giliran ${t.player2}`
                      : `${t.player2}'s Turn`}
                </>
              ) : lang === 'id' ? (
                `Giliran ${activePlayer === 1 ? t.player1 : t.player2}`
              ) : (
                `${activePlayer === 1 ? t.player1 : t.player2}'s Turn`
              )}
            </span>
          </div>

          {/* University Challenge Indicators */}
          {(currentUniversityVariant('prime') === 'prime-or-lose' && difficulty === 'universitas') ||
          challenge.id === 'hidden-numbers' ||
          shuffleCountdown !== null ? (
            <div className="prime-hud-chips">
              {currentUniversityVariant('prime') === 'prime-or-lose' && difficulty === 'universitas' && (
                <span className="prime-chip is-danger">
                  {lang === 'en'
                    ? '⚠ Prime or Lose: 1 mistake = instant loss'
                    : '⚠ Prima atau Kalah: 1 salah = langsung kalah'}
                </span>
              )}
              {challenge.id === 'hidden-numbers' && (
                <span className={`prime-chip ${numbersVisible ? 'is-info' : 'is-warn'}`}>
                  {numbersVisible
                    ? lang === 'en'
                      ? '👁 Numbers visible'
                      : '👁 Angka terlihat'
                    : lang === 'en'
                      ? '◌ Numbers hidden (timer paused)'
                      : '◌ Angka tersembunyi (waktu jeda)'}
                </span>
              )}
              {shuffleCountdown !== null && (
                <span className={`prime-chip ${shuffleCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {lang === 'en' ? `↻ Shuffling in ${shuffleCountdown}s` : `↻ Diacak ${shuffleCountdown}d`}
                </span>
              )}
            </div>
          ) : null}

          {/* Notice Banner */}
          {actionNotice && (
            <div
              className={`prime-notice ${
                actionNotice.type === 'success' ? 'is-success' : actionNotice.type === 'error' ? 'is-error' : ''
              }`}
              role="status"
            >
              {actionNotice.text}
            </div>
          )}

          {/* 5x5 Grid Board */}
          <div className="prime-board-shell">
            <div className="prime-board">
              {board.map((cell, idx) => {
                const isCellClickable = !cell.isFound && !(mode === 'pve' && activePlayer === 2) && !aiThinking;
                const isAiTarget = aiTargetIdx === idx;
                const isMystery = !cell.isFound && cell.isHidden;
                const isMasked = !cell.isFound && !cell.isHidden && !numbersVisible;

                const cubeClasses = [
                  'prime-cube',
                  isAiTarget ? 'is-ai-target' : '',
                  cell.isFound ? (cell.isPrime ? 'is-found is-prime' : 'is-found is-composite') : '',
                  isMystery ? 'is-mystery' : '',
                  isMasked ? 'is-masked' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={idx}
                    data-digits={String(cell.value).length}
                    className={cubeClasses}
                    aria-label={`${lang === 'en' ? 'Number' : 'Angka'} ${
                      !numbersVisible && !cell.isFound ? '?' : cell.isHidden && !cell.isFound ? '?' : cell.value
                    }`}
                    disabled={!isCellClickable}
                    onClick={() => handleCellClick(idx)}
                  >
                    {cell.isFound ? (
                      <>
                        <span className="prime-cube-val">{cell.value}</span>
                        <span className="prime-cube-tag">
                          {cell.isPrime ? (lang === 'en' ? '✓ PRIME' : '✓ PRIMA') : cell.factorHint}
                        </span>
                      </>
                    ) : cell.isHidden ? (
                      <>
                        <span className="prime-mystery-mark">?</span>
                        <span className="prime-mystery-bonus">+3</span>
                      </>
                    ) : !numbersVisible ? (
                      <span className="prime-masked-dots" aria-hidden="true">
                        •••
                      </span>
                    ) : (
                      <span className="prime-cube-val">{cell.value}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="prime-footer">
            <span>
              {lang === 'en'
                ? 'Prime = +1 pt & keep turn · Composite = reveals factor & passes turn.'
                : 'Prima = +1 poin & lanjut · Komposit = buka faktor & giliran berpindah.'}
            </span>
            <button
              type="button"
              className="uw-btn uw-btn-neutral"
              onClick={handleTurnEnd}
              disabled={(mode === 'pve' && activePlayer === 2) || aiThinking}
            >
              ⏭ {t.passTurn}
            </button>
          </div>
        </div>
      ) : (
        <MultiEndCard
          mode={mode}
          winner={winner}
          score1={score1}
          score2={score2}
          p1Label={t.player1}
          p2Label={t.player2}
          onBack={onBack}
          onPlayAgain={() => startChallenge(mode)}
          lang={lang}
        />
      )}

      {/* Hidden Mystery Cube Guess Modal */}
      {hiddenGuessModal !== null && (
        <div className="prime-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="prime-mystery-title">
          <div className="prime-modal-card">
            <div className="prime-modal-orb" aria-hidden="true">
              ?
            </div>

            <h3 id="prime-mystery-title">{t.hiddenGuess}</h3>
            <p>{t.hiddenDesc}</p>

            <div className="prime-modal-actions">
              <button type="button" className="uw-btn uw-btn-primary" onClick={() => submitHiddenGuess(true)}>
                {t.prime}
              </button>
              <button type="button" className="uw-btn uw-btn-neutral" onClick={() => submitHiddenGuess(false)}>
                {t.notPrime}
              </button>
            </div>
          </div>
        </div>
      )}
    </GameScreen>
  );
}
