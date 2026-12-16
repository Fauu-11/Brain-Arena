import { useUniversityGameplay, useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow, rotate180 } from '../utils/universityGameplay.js';
import { useArena } from '../context/ArenaContext.jsx';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { addClockPenalty } from '../utils/sessionClock.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import { generateSudokuMatrix } from '../utils/sudoku.js';
import { getAudioContext, getAudioDestination } from '../utils/audio.js';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import RulesModal from '../components/RulesModal';
import { useLanguage } from '../context/LanguageContext';
import { SetupCard, TipsButton, SoloEndCard } from '../components/GameShell';

const SUDOKU_STYLES = `
/* ─── SETUP ACTIONS ───────────────────────────────────────────────────────── */
.sudoku-setup-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.sudoku-setup-actions .uw-btn {
  padding: 11px 24px;
  font-size: 1.02rem;
}

/* ─── MEMORIZATION PHASE ──────────────────────────────────────────────────── */
.sudoku-memo-wrap {
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.sudoku-memo-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ede9fe;
  border: 1px solid #c4b5fd;
  color: #5b21b6;
  padding: 6px 16px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.86rem;
}

.sudoku-memo-desc {
  margin: 0;
  max-width: 460px;
  color: var(--uw-text-muted, #64748b);
  font-size: 0.9rem;
  line-height: 1.45;
}

.sudoku-start-btn {
  padding: 11px 30px;
  font-size: 1.05rem;
  font-weight: 800;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);
}

/* ─── ACTIVE GAMEPLAY WRAPPER ─────────────────────────────────────────────── */
.sudoku-gameplay {
  max-width: var(--sd-max, 460px);
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sudoku-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.sudoku-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.sudoku-chip {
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

.sudoku-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.sudoku-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.sudoku-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.sudoku-peek-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1.5px solid #c4b5fd;
  background: #f5f3ff;
  color: #5b21b6;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
}

.sudoku-peek-btn:hover:not(:disabled) {
  background: #ede9fe;
  border-color: #8b5cf6;
}

.sudoku-peek-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.sudoku-peek-btn.is-peeking {
  background: #6d28d9;
  border-color: #5b21b6;
  color: #ffffff;
}

/* Feedback Banner */
.sudoku-feedback {
  padding: 9px 14px;
  border-radius: 12px;
  text-align: center;
  font-weight: 700;
  font-size: 0.88rem;
  animation: sudokuFadeIn 0.18s ease-out;
}

.sudoku-feedback.is-correct {
  background: #dcfce7;
  color: #15803d;
  border: 1.5px solid #86efac;
}

.sudoku-feedback.is-wrong {
  background: #fee2e2;
  color: #b91c1c;
  border: 1.5px solid #fca5a5;
}

@keyframes sudokuFadeIn {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ─── SUDOKU GRID BOARD ───────────────────────────────────────────────────── */
.sudoku-board-shell {
  width: 100%;
  max-width: var(--sd-max, 460px);
  margin: 0 auto;
  padding: 6px;
  border-radius: 16px;
  background: var(--uw-primary, #4f46e5);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.15);
  box-sizing: border-box;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.sudoku-board-shell.is-peeking {
  background: #7c3aed;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.35), 0 10px 26px rgba(109, 40, 217, 0.28);
}

.sudoku-grid {
  display: grid;
  grid-template-columns: repeat(var(--sd-size, 6), minmax(0, 1fr));
  grid-template-rows: repeat(var(--sd-size, 6), minmax(0, 1fr));
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #ffffff;
  border-radius: 11px;
  overflow: hidden;
  user-select: none;
}

.sudoku-cell {
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-right: 1px solid #cbd5e1;
  border-bottom: 1px solid #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  font-size: var(--sd-font, 1.45rem);
  font-weight: 700;
  color: var(--uw-primary, #4338ca);
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  transition: background-color 0.1s ease, color 0.12s ease;
}

.sudoku-cell.is-last-col {
  border-right: none;
}

.sudoku-cell.is-last-row {
  border-bottom: none;
}

.sudoku-cell.box-right {
  border-right: 2.5px solid var(--uw-primary, #4f46e5);
}

.sudoku-cell.box-bottom {
  border-bottom: 2.5px solid var(--uw-primary, #4f46e5);
}

/* Clue vs Editable */
.sudoku-cell.is-clue {
  background: #f8fafc;
  color: #0f172a;
  font-weight: 900;
  cursor: default;
}

.sudoku-cell.is-memo {
  background: #ffffff;
  color: var(--uw-primary, #4338ca);
  font-weight: 800;
  cursor: default;
}

/* Highlights */
.sudoku-cell.is-related {
  background: #eef2ff;
}

.sudoku-cell.is-clue.is-related {
  background: #e0e7ff;
}

.sudoku-cell.is-same-val {
  background: #ddd6fe;
}

.sudoku-cell.is-selected {
  background: #c7d2fe;
  outline: 2.5px solid var(--uw-primary, #4f46e5);
  outline-offset: -2.5px;
  z-index: 2;
}

.sudoku-cell.is-peek-val {
  color: #7c3aed;
}

.sudoku-cell.is-masked-dot {
  color: #94a3b8;
}

/* ─── VIRTUAL KEYPAD ──────────────────────────────────────────────────────── */
.sudoku-keypad {
  display: grid;
  grid-template-columns: repeat(var(--sd-keys, 5), minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.sudoku-key {
  height: 46px;
  padding: 0 4px;
  border-radius: 10px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: var(--uw-primary, #312e81);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.25rem;
  font-weight: 800;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1;
  cursor: pointer;
  transition: transform 0.08s ease, background-color 0.14s ease, opacity 0.14s ease;
}

.sudoku-key:hover:not(:disabled) {
  background: #eef2ff;
  border-color: #818cf8;
}

.sudoku-key:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.sudoku-key:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.sudoku-key.is-complete:not(:disabled) {
  opacity: 0.55;
}

.sudoku-key-rem {
  font-size: 0.6rem;
  font-weight: 700;
  color: #64748b;
  margin-top: 2px;
}

.sudoku-key.is-erase {
  background: #fef2f2;
  border-color: #fecaca;
  color: #b91c1c;
  font-family: inherit;
  font-size: 0.84rem;
}

.sudoku-key.is-erase:hover:not(:disabled) {
  background: #fee2e2;
  border-color: #f87171;
}

/* ─── ACTION BUTTONS ──────────────────────────────────────────────────────── */
.sudoku-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.sudoku-actions .uw-btn {
  padding: 11px 20px;
  font-size: 1rem;
  font-weight: 800;
}

.sudoku-actions .uw-btn-primary {
  flex: 1;
}

.sudoku-hint-note {
  margin: 0;
  text-align: center;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
}
`;

// Synthesized Audio Engine (No external sound files required)
const random = () => sessionRandom('sudoku');

const playSound = (type) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'tap') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'place') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(560, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'erase') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(220, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'error') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(130, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'peek') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.15);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(getAudioDestination());
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === 'victory') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.15, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(getAudioDestination());
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.35);
      });
    }
  } catch {
    // AudioContext ignored if blocked
  }
};

// Configuration specs for each difficulty level
const LEVEL_CONFIG = {
  sd: { size: 4, boxRows: 2, boxCols: 2, hiddenMin: 4, hiddenMax: 6, maxPeeks: 3 },
  smp: { size: 6, boxRows: 2, boxCols: 3, hiddenMin: 10, hiddenMax: 14, maxPeeks: 2 },
  sma: { size: 9, boxRows: 3, boxCols: 3, hiddenMin: 22, hiddenMax: 26, maxPeeks: 2 },
  'sma-plus': { size: 9, boxRows: 3, boxCols: 3, hiddenMin: 38, hiddenMax: 44, maxPeeks: 1 },
};
const UNIVERSITY_LEVELS = {
  hard: { size: 9, boxRows: 3, boxCols: 3, hiddenMin: 34, hiddenMax: 40, maxPeeks: 1 },
  'very-hard': { size: 9, boxRows: 3, boxCols: 3, hiddenMin: 44, hiddenMax: 50, maxPeeks: 1 },
  impossible: { size: 9, boxRows: 3, boxCols: 3, hiddenMin: 52, hiddenMax: 58, maxPeeks: 0 },
};
const UNIVERSITY_LABELS = { impossible: 'Universitas' };

export default function GameSudoku({ onBack, onNavigate }) {
  const { restartGameSession } = useArena();
  const { lang } = useLanguage();
  const [showRules, setShowRules] = useState(false);
  const [phase, setPhase] = useState('setup');
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('sudoku', 'schoolLevels', 'smp'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('sudoku', 'universityDifficulties', 'hard')
  );

  // Sudoku Board Data
  const [solution, setSolution] = useState([]);
  const [cluesMask, setCluesMask] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [memoTime, setMemoTime] = useState(0);
  const [peeksLeft, setPeeksLeft] = useState(2);
  const [isPeeking, setIsPeeking] = useState(false);

  const peekTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);
  const endTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    },
    []
  );

  const activeConfig =
    schoolLevel === 'universitas'
      ? UNIVERSITY_LEVELS[universityDifficulty]
      : LEVEL_CONFIG[schoolLevel] || LEVEL_CONFIG.smp;
  const { size, boxRows, boxCols } = activeConfig;
  const challenge = useUniversityGameplay('sudoku', schoolLevel, phase === 'playing' && !feedback && !isPeeking);
  const entriesVisible = challenge.id !== 'fading-entries' || revealWindow(challenge.seconds, 3, 20, 3);

  useUniversityEvent(challenge, 'rotating-sudoku', 20, phase === 'playing' && !feedback && !isPeeking, () => {
    setSolution(rotate180(solution));
    setCluesMask(rotate180(cluesMask));
    setUserAnswers(rotate180(userAnswers));
    setSelectedCell((old) => (old === null ? null : solution.length - 1 - old));
  });

  const rules =
    lang === 'en'
      ? [
          'Blind Sudoku tests your visual memory and logical deduction combined!',
          'Format Levels: SD (4×4 Mini), SMP (6×6 Midi), SMA (9×9 Classic), SMA+ (9×9), Universitas (9×9 without peek).',
          'Memorization Phase: A completed solution grid is revealed. Take your time to study and memorize the layout.',
          'Active Play Phase: Hidden cells are masked. Rely on your memory and standard Sudoku rules (no duplicate numbers in any row, column, or block).',
          'Controls: Tap any editable cell, then use the on-screen keypad (or physical keyboard 1–9, Arrow Keys, Backspace) to enter digits.',
          "Peek Assistance: Stuck? Use 'Quick Peek' to glimpse the original board for 2 seconds (limited charges, +4s time penalty).",
          'Submit your board once filled to complete the game!',
        ]
      : [
          'Sudoku Buta memadukan daya ingat visual dengan logika deduktif angka!',
          'Format Grid: SD (4×4 Mini), SMP (6×6 Midi), SMA (9×9 Klasik), SMA+ (9×9), Universitas (9×9 tanpa intip).',
          'Fase Memorisasi: Papan solusi penuh ditampilkan. Gunakan waktu Anda untuk menghafal pola angka di dalamnya.',
          'Fase Bermain: Sel rahasia ditutup. Isi sel kosong dari ingatan dan logika Sudoku (tidak boleh ada angka kembar dalam baris, kolom, atau blok).',
          'Kontrol: Ketuk sel kosong, lalu gunakan keypad angka di layar (atau keyboard fisik 1–9, tombol panah, Backspace).',
          "Bantuan Intip: Terjebak? Gunakan 'Intip Kilat' untuk melihat papan asli selama 2 detik (jumlah terbatas, penalti waktu +4d).",
          "Tekan 'Periksa Papan' saat selesai untuk menyelesaikan permainan!",
        ];

  const startNewSudoku = useCallback(
    (lvl = schoolLevel) => {
      if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);

      const conf =
        lvl === 'universitas' ? UNIVERSITY_LEVELS[universityDifficulty] : LEVEL_CONFIG[lvl] || LEVEL_CONFIG.smp;
      const fullGrid = generateSudokuMatrix(conf.size, conf.boxRows, conf.boxCols, random);
      const totalCells = conf.size * conf.size;

      const mask = Array(totalCells).fill(true);
      const hiddenCount = Math.floor(random() * (conf.hiddenMax - conf.hiddenMin + 1)) + conf.hiddenMin;

      let placed = 0;
      while (placed < hiddenCount) {
        const randIdx = Math.floor(random() * totalCells);
        if (mask[randIdx]) {
          mask[randIdx] = false;
          placed++;
        }
      }

      setSolution(fullGrid);
      setCluesMask(mask);
      setUserAnswers(fullGrid.map((val, idx) => (mask[idx] ? val.toString() : '')));
      setSelectedCell(null);
      setFeedback(null);
      setPeeksLeft(conf.maxPeeks);
      setIsPeeking(false);
      setElapsedTime(0);
      setMemoTime(0);
      setPhase('start');
    },
    [schoolLevel, universityDifficulty]
  );

  const isSolved = feedback?.type === 'correct';

  // Timers
  useEffect(() => {
    let timer = null;
    if (phase === 'start') {
      timer = setInterval(() => setMemoTime((t) => t + 1), 1000);
    } else if (phase === 'playing' && !isSolved) {
      timer = setInterval(() => setElapsedTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [phase, isSolved]);

  const enterValueAtCell = useCallback(
    (cellIdx, val) => {
      if (cellIdx === null || cluesMask[cellIdx] || isPeeking || isSolved) return;
      if (challenge.id === 'perfect-entry' && val !== '' && Number(val) !== solution[cellIdx]) {
        challenge.fail({
          id: 'Angka yang dimasukkan tidak cocok dengan papan hafalan.',
          en: 'The entered digit does not match the memorized board.',
        });
        return;
      }
      if (val === '') {
        playSound('erase');
      } else {
        playSound('place');
      }

      setUserAnswers((prev) => {
        const next = [...prev];
        next[cellIdx] = val;
        return next;
      });
    },
    [cluesMask, isPeeking, isSolved, challenge, solution]
  );

  // Keyboard navigation & inputs
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (phase !== 'playing' || selectedCell === null || document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= size) {
        e.preventDefault();
        enterValueAtCell(selectedCell, num.toString());
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        enterValueAtCell(selectedCell, '');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedCell((prev) => (prev - size >= 0 ? prev - size : prev));
        playSound('tap');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedCell((prev) => (prev + size < size * size ? prev + size : prev));
        playSound('tap');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedCell((prev) => (prev % size !== 0 ? prev - 1 : prev));
        playSound('tap');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedCell((prev) => ((prev + 1) % size !== 0 ? prev + 1 : prev));
        playSound('tap');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, selectedCell, size, enterValueAtCell]);

  const handleQuickPeek = () => {
    if (peeksLeft <= 0 || isPeeking || phase !== 'playing' || isSolved) return;
    playSound('peek');
    setIsPeeking(true);
    setPeeksLeft((p) => p - 1);
    setElapsedTime((t) => t + 4);
    addClockPenalty(4000);

    if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
    peekTimerRef.current = setTimeout(() => {
      setIsPeeking(false);
    }, 2000);
  };

  const checkSudoku = () => {
    if (isSolved || phase !== 'playing') return;
    const totalCells = size * size;
    let isComplete = true;
    let hasMistake = false;

    for (let i = 0; i < totalCells; i++) {
      const val = parseInt(userAnswers[i], 10);
      if (isNaN(val)) {
        isComplete = false;
      } else if (val !== solution[i]) {
        hasMistake = true;
      }
    }

    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);

    if (!isComplete) {
      playSound('error');
      setFeedback({
        type: 'wrong',
        msg:
          lang === 'en'
            ? 'Incomplete! Fill all empty cells before checking.'
            : 'Belum lengkap! Isi semua sel kosong terlebih dahulu.',
      });
      feedbackTimerRef.current = setTimeout(() => setFeedback(null), 3000);
      return;
    }

    if (!hasMistake) {
      playSound('victory');
      setFeedback({
        type: 'correct',
        msg: lang === 'en' ? 'Brilliant! Board perfectly solved!' : 'Luar Biasa! Semua angka tepat!',
      });

      endTimerRef.current = setTimeout(() => {
        setPhase('ended');
      }, 1200);
    } else {
      playSound('error');
      setFeedback({
        type: 'wrong',
        msg: lang === 'en' ? 'Some numbers are incorrect. Check again!' : 'Ada angka yang keliru. Cek dan teliti lagi!',
      });
      feedbackTimerRef.current = setTimeout(() => setFeedback(null), 3000);
    }
  };

  const uniLabel = UNIVERSITY_LABELS[universityDifficulty] || universityDifficulty;

  const t = {
    title: lang === 'en' ? 'Blind Sudoku' : 'Sudoku Buta',
    sdDesc: lang === 'en' ? 'SD: 4×4 Mini Grid (Quick memory intro)' : 'Level SD: Grid 4×4 Mini (Pengenalan memori)',
    smpDesc: lang === 'en' ? 'SMP: 6×6 Midi Grid (Moderate logic & recall)' : 'Level SMP: Grid 6×6 Midi (Logika & ingatan seimbang)',
    smaDesc: lang === 'en' ? 'SMA: 9×9 Classic Grid (Challenging full Sudoku)' : 'Level SMA: Grid 9×9 Klasik (Sudoku standar menantang)',
    smaPlusDesc:
      lang === 'en'
        ? 'SMA+: 9×9 Grid · 38–44 hidden cells · 1 peek'
        : 'Level SMA+: Grid 9×9 · 38–44 sel tersembunyi · 1 intip',
    univDesc:
      lang === 'en'
        ? `Universitas: 9×9 · ${uniLabel} · ${activeConfig.hiddenMin}–${activeConfig.hiddenMax} hidden cells · ${activeConfig.maxPeeks} peek`
        : `Universitas: 9×9 · ${uniLabel} · ${activeConfig.hiddenMin}–${activeConfig.hiddenMax} sel tersembunyi · ${activeConfig.maxPeeks} intip`,
    startSetup: lang === 'en' ? 'Generate Puzzle' : 'Buat Teka-Teki',
    memoPhase: lang === 'en' ? 'Memorization Phase' : 'Fase Memorisasi',
    memoDesc:
      lang === 'en'
        ? "Study the full solved grid below. Memorize the digits and their positions, then click 'I Am Ready! Start Game'."
        : "Pelajari dan hafalkan posisi angka pada papan di bawah ini. Jika sudah siap, tekan 'Saya Siap! Mulai Game'.",
    startGame: lang === 'en' ? 'I Am Ready! Start Game' : 'Saya Siap! Mulai Game',
    completed: lang === 'en' ? 'PUZZLE COMPLETED!' : 'TEKA-TEKI SELESAI!',
    solvedDesc:
      lang === 'en'
        ? `You conquered the ${size}×${size} Blind Sudoku in ${elapsedTime}s (Memorized in ${memoTime}s)!`
        : `Anda menaklukkan Sudoku Buta ${size}×${size} dalam ${elapsedTime} detik (Waktu hafalan: ${memoTime} detik)!`,
    peek: lang === 'en' ? 'Quick Peek (2s)' : 'Intip Kilat (2s)',
    checkBoard: lang === 'en' ? 'Check Board' : 'Periksa Papan',
    newPuzzle: lang === 'en' ? 'New Game' : 'Game Baru',
    clearCell: lang === 'en' ? 'Erase' : 'Hapus',
  };

  const setupDesc =
    schoolLevel === 'sd'
      ? t.sdDesc
      : schoolLevel === 'smp'
        ? t.smpDesc
        : schoolLevel === 'sma'
          ? t.smaDesc
          : schoolLevel === 'sma-plus'
            ? t.smaPlusDesc
            : t.univDesc;

  const getHighlightStatus = (idx) => {
    if (selectedCell === null) return { isSelected: false, isRelated: false, isSameVal: false };
    const isSelected = idx === selectedCell;
    const r = Math.floor(idx / size);
    const c = idx % size;
    const selR = Math.floor(selectedCell / size);
    const selC = selectedCell % size;

    const inSameRow = r === selR;
    const inSameCol = c === selC;
    const inSameBox =
      Math.floor(r / boxRows) === Math.floor(selR / boxRows) &&
      Math.floor(c / boxCols) === Math.floor(selC / boxCols);

    const selVal = isPeeking ? solution[selectedCell] : userAnswers[selectedCell];
    const thisVal = isPeeking ? solution[idx] : userAnswers[idx];
    const isSameVal = Boolean(selVal && thisVal && selVal.toString() === thisVal.toString());

    return {
      isSelected,
      isRelated: inSameRow || inSameCol || inSameBox,
      isSameVal,
    };
  };

  // Progres pengisian sel kosong & sisa kuota angka pada keypad
  const totalHiddenCells = cluesMask.filter((isClue) => !isClue).length;
  const filledHiddenCells = cluesMask.reduce(
    (acc, isClue, idx) => acc + (!isClue && String(userAnswers[idx] || '').trim() !== '' ? 1 : 0),
    0
  );

  const digitCounts = Array(size + 1).fill(0);
  if (entriesVisible || isPeeking) {
    userAnswers.forEach((val, idx) => {
      const activeVal = isPeeking ? solution[idx] : Number(val);
      if (activeVal >= 1 && activeVal <= size) {
        digitCounts[activeVal] += 1;
      }
    });
  }

  const boardMaxWidth = size === 9 ? '460px' : size === 6 ? '390px' : '310px';
  const cellFontSize = size === 9 ? '1.22rem' : size === 6 ? '1.48rem' : '1.78rem';
  const keypadCols = size === 9 ? 5 : size === 6 ? 4 : 5;
  const rotateCountdown = challenge.id === 'rotating-sudoku' ? 20 - (challenge.seconds % 20) : null;
  const canEditSelected = selectedCell !== null && !cluesMask[selectedCell] && !isPeeking;

  useGameCheckpoint(
    'sudoku',
    {
      phase,
      schoolLevel,
      universityDifficulty,
      solution,
      cluesMask,
      userAnswers,
      selectedCell,
      feedback,
      elapsedTime,
      memoTime,
      peeksLeft,
      isPeeking,
    },
    (saved) => {
      setPhase(saved.phase);
      setSchoolLevel(saved.schoolLevel);
      setUniversityDifficulty(saved.universityDifficulty);
      setSolution(saved.solution);
      setCluesMask(saved.cluesMask);
      setUserAnswers(saved.userAnswers);
      setSelectedCell(saved.selectedCell);
      setFeedback(saved.feedback);
      setElapsedTime(saved.elapsedTime);
      setMemoTime(saved.memoTime);
      setPeeksLeft(saved.peeksLeft);
      setIsPeeking(saved.isPeeking);
    },
    ['start', 'playing'].includes(phase) && !feedback && !isPeeking,
    phase === 'playing'
  );

  return (
    <GameScreen
      universityMode={challenge}
      gameId="sudoku"
      lang={lang}
      state={phase}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
      stats={
        <>
          <span>
            <Icon name="clock" size={14} />
            {phase === 'start' ? `${memoTime}s` : `${elapsedTime}s`}
          </span>
        </>
      }
    >
      <style>{SUDOKU_STYLES}</style>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} ruleList={rules} gameName={t.title} />

      {phase === 'setup' ? (
        <SetupCard
          heading={lang === 'en' ? 'Select Grid Difficulty' : 'Pilih Tingkat Grid'}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          desc={setupDesc}
          lang={lang}
          badge={`${size}×${size}${schoolLevel === 'universitas' ? ` · ${uniLabel}` : ''}`}
        >
          <div className="sudoku-setup-actions">
            <button className="uw-btn uw-btn-primary" onClick={() => startNewSudoku(schoolLevel)}>
              <Icon name="play" size={16} />
              {t.startSetup}
            </button>
            <button className="uw-btn uw-btn-neutral" onClick={() => setShowRules(true)}>
              <Icon name="book" size={16} />
              {lang === 'en' ? 'Rules' : 'Aturan'}
            </button>
            <TipsButton onClick={() => onNavigate?.('tips-sudoku')} lang={lang} />
          </div>
        </SetupCard>
      ) : phase === 'start' ? (
        /* ─── MEMORIZATION PHASE SCREEN ─── */
        <div className="memory-phase sudoku-memo-wrap">
          <div className="sudoku-memo-badge">
            <Icon name="brain" size={16} />
            <span>
              {t.memoPhase} • {size}×{size} ({size === 4 ? 'Mini' : size === 6 ? 'Midi' : 'Classic'}) • {memoTime}s
            </span>
          </div>

          <p className="sudoku-memo-desc">{t.memoDesc}</p>

          <button
            type="button"
            className="uw-btn uw-btn-secondary sudoku-start-btn"
            onClick={() => {
              playSound('tap');
              setPhase('playing');
              setElapsedTime(0);
            }}
          >
            <Icon name="play" size={17} />
            {t.startGame}
          </button>

          <div
            className="sudoku-board-shell"
            style={{ '--sd-max': boardMaxWidth, '--sd-size': size, '--sd-font': cellFontSize }}
          >
            <div className="sudoku-memory-board sudoku-grid">
              {solution.map((val, idx) => {
                const r = Math.floor(idx / size);
                const c = idx % size;
                const inBoxRight = (c + 1) % boxCols === 0 && c !== size - 1;
                const inBoxBottom = (r + 1) % boxRows === 0 && r !== size - 1;

                const classes = [
                  'sudoku-cell is-memo',
                  inBoxRight ? 'box-right' : '',
                  inBoxBottom ? 'box-bottom' : '',
                  c === size - 1 ? 'is-last-col' : '',
                  r === size - 1 ? 'is-last-row' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <div key={idx} data-sudoku-memo={idx} className={classes}>
                    {val}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : phase === 'ended' ? (
        <SoloEndCard
          heading={t.completed}
          subtext={t.solvedDesc}
          onBack={onBack}
          onPlayAgain={() => startNewSudoku(schoolLevel)}
          lang={lang}
          stats={[
            { label: lang === 'en' ? 'Solve Time' : 'Waktu Isi', value: `${elapsedTime}s` },
            { label: lang === 'en' ? 'Memo Time' : 'Waktu Hafal', value: `${memoTime}s` },
            { label: 'Grid', value: `${size}×${size}` },
          ]}
        >
          <button type="button" className="ms-change-level" onClick={() => setPhase('setup')}>
            {lang === 'en' ? 'Change difficulty' : 'Ganti tingkat kesulitan'}
          </button>
        </SoloEndCard>
      ) : (
        /* ─── ACTIVE PLAY SCREEN ─── */
        <div
          className="sudoku-gameplay"
          style={{ '--sd-max': boardMaxWidth, '--sd-size': size, '--sd-font': cellFontSize }}
        >
          <div className="sudoku-topbar">
            <div className="sudoku-hud-chips">
              <span className="sudoku-chip">
                {size}×{size} · {filledHiddenCells}/{totalHiddenCells}
              </span>
            </div>

            <button
              type="button"
              className={`sudoku-peek-btn ${isPeeking ? 'is-peeking' : ''}`}
              onClick={handleQuickPeek}
              disabled={peeksLeft <= 0 || isPeeking}
              title={lang === 'en' ? 'Adds +4s time penalty' : 'Menambah penalti waktu +4 detik'}
            >
              <Icon name="brain" size={14} />
              {t.peek} ({peeksLeft})
            </button>
          </div>

          {/* University Challenge Indicators */}
          {(challenge.id === 'perfect-entry' || challenge.id === 'fading-entries' || rotateCountdown !== null) && (
            <div className="sudoku-hud-chips">
              {challenge.id === 'perfect-entry' && (
                <span className="sudoku-chip is-danger">
                  {lang === 'en' ? '⚠ Perfect Entry: 1 wrong digit = loss' : '⚠ Isian Sempurna: 1 salah = kalah'}
                </span>
              )}
              {challenge.id === 'fading-entries' && (
                <span className={`sudoku-chip ${entriesVisible ? 'is-info' : 'is-warn'}`}>
                  {entriesVisible
                    ? lang === 'en'
                      ? '👁 Entries visible'
                      : '👁 Isian terlihat'
                    : lang === 'en'
                      ? '◌ Entries masked'
                      : '◌ Isian disamarkan'}
                </span>
              )}
              {rotateCountdown !== null && (
                <span className={`sudoku-chip ${rotateCountdown <= 5 ? 'is-danger' : 'is-warn'}`}>
                  {lang === 'en' ? `↻ Rotating 180° in ${rotateCountdown}s` : `↻ Putar 180° dalam ${rotateCountdown}d`}
                </span>
              )}
            </div>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`sudoku-feedback ${feedback.type === 'correct' ? 'is-correct' : 'is-wrong'}`}
              role="status"
            >
              {feedback.msg}
            </div>
          )}

          {/* Interactive Sudoku Grid */}
          <div className={`sudoku-board-shell ${isPeeking ? 'is-peeking' : ''}`}>
            <div className="sudoku-board sudoku-grid">
              {userAnswers.map((val, idx) => {
                const isClue = cluesMask[idx];
                const r = Math.floor(idx / size);
                const c = idx % size;
                const inBoxRight = (c + 1) % boxCols === 0 && c !== size - 1;
                const inBoxBottom = (r + 1) % boxRows === 0 && r !== size - 1;

                const { isSelected, isRelated, isSameVal } = getHighlightStatus(idx);
                const isMaskedDot = !isPeeking && !isClue && !isSelected && !entriesVisible && Boolean(val);
                const displayVal = isPeeking
                  ? solution[idx]
                  : isClue || isSelected || entriesVisible
                    ? val
                    : val
                      ? '·'
                      : '';

                const classes = [
                  'sudoku-cell',
                  isClue ? 'is-clue' : '',
                  isSelected ? 'is-selected' : '',
                  !isSelected && isSameVal && displayVal && !isMaskedDot ? 'is-same-val' : '',
                  !isSelected && isRelated ? 'is-related' : '',
                  inBoxRight ? 'box-right' : '',
                  inBoxBottom ? 'box-bottom' : '',
                  c === size - 1 ? 'is-last-col' : '',
                  r === size - 1 ? 'is-last-row' : '',
                  isPeeking && !isClue ? 'is-peek-val' : '',
                  isMaskedDot ? 'is-masked-dot' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <div
                    key={idx}
                    data-sudoku-cell={idx}
                    role="button"
                    tabIndex={isClue || isPeeking ? -1 : 0}
                    aria-label={`${lang === 'id' ? 'Baris' : 'Row'} ${r + 1}, ${lang === 'id' ? 'kolom' : 'column'} ${
                      c + 1
                    }: ${displayVal || (lang === 'id' ? 'kosong' : 'empty')}`}
                    aria-disabled={isClue || isPeeking}
                    aria-pressed={isSelected}
                    onKeyDown={(event) => {
                      if ((event.key === 'Enter' || event.key === ' ') && !isClue && !isPeeking) {
                        event.preventDefault();
                        event.stopPropagation();
                        playSound('tap');
                        setSelectedCell(idx);
                      }
                    }}
                    onClick={() => {
                      if (!isPeeking) {
                        playSound('tap');
                        setSelectedCell(idx);
                      }
                    }}
                    className={classes}
                  >
                    {displayVal}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Virtual Keypad */}
          <div className="sudoku-keypad" style={{ '--sd-keys': keypadCols }}>
            {Array.from({ length: size }, (_, i) => i + 1).map((digit) => {
              const remaining = Math.max(0, size - digitCounts[digit]);
              const showRemaining = entriesVisible || isPeeking;
              return (
                <button
                  type="button"
                  key={digit}
                  className={`sudoku-key ${showRemaining && remaining === 0 ? 'is-complete' : ''}`}
                  onClick={() => enterValueAtCell(selectedCell, digit.toString())}
                  disabled={!canEditSelected}
                >
                  <span>{digit}</span>
                  {showRemaining && <span className="sudoku-key-rem">{remaining}</span>}
                </button>
              );
            })}

            <button
              type="button"
              className="sudoku-key is-erase"
              onClick={() => enterValueAtCell(selectedCell, '')}
              disabled={!canEditSelected}
            >
              ⌫ {t.clearCell}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="sudoku-actions">
            <button
              type="button"
              className="uw-btn uw-btn-neutral"
              onClick={() => {
                restartGameSession('sudoku');
                startNewSudoku(schoolLevel);
              }}
            >
              ↻ {t.newPuzzle}
            </button>
            <button type="button" className="uw-btn uw-btn-primary" onClick={checkSudoku}>
              ✓ {t.checkBoard}
            </button>
          </div>

          <p className="sudoku-hint-note">
            {lang === 'en'
              ? `Keyboard: 1–${size} to fill · Arrows to move · Backspace to erase.`
              : `Keyboard: 1–${size} untuk mengisi · Panah untuk pindah · Backspace untuk hapus.`}
          </p>
        </div>
      )}
    </GameScreen>
  );
}
