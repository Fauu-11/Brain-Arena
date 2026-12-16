import { useUniversityGameplay } from '../hooks/useUniversityGameplay.js';
import { currentUniversityVariant, encodeArithmeticQuestion } from '../utils/universityGameplay.js';
import { useArena } from '../context/ArenaContext.jsx';
import { sessionRandom } from '../utils/competitive.js';
import { gameTimeout as setTimeout } from '../utils/sessionClock.js';
import { addClockPenalty } from '../utils/sessionClock.js';
import { initialGameOption } from '../utils/sessionRules.js';
import { gameInterval as setInterval } from '../utils/sessionClock.js';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import GameScreen from '../components/GameScreen.jsx';
import Icon from '../components/Icon.jsx';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import RulesModal from '../components/RulesModal';
import { useLanguage } from '../context/LanguageContext';
import { SetupCard, SoloEndCard } from '../components/GameShell';

const BLITZ_STYLES = `
/* ─── SETUP SCREEN ────────────────────────────────────────────────────────── */
.blitz-setup {
  max-width: 620px;
  margin: 0 auto;
  padding: var(--uw-space-3, 12px);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.blitz-setup-header {
  text-align: center;
  margin-bottom: 4px;
}

.blitz-level-pill {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #f1f5f9);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-primary, #1e293b);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.blitz-setup-header h3 {
  font-size: 1.65rem;
  color: var(--uw-primary, #1e293b);
  margin: 0;
}

.blitz-card {
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #e2e8f0);
  border-radius: var(--uw-radius-md, 14px);
  padding: 16px 18px;
}

.blitz-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--uw-border, #e2e8f0);
}

.blitz-card-head strong {
  font-size: 1rem;
  color: var(--uw-primary, #1e293b);
  margin-right: 8px;
}

.blitz-count-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--uw-bg, #f8fafc);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text-muted, #64748b);
  font-size: 0.76rem;
  font-weight: 700;
}

.blitz-link-actions {
  display: flex;
  gap: 10px;
}

.blitz-link-actions button {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--uw-secondary, #2563eb);
  cursor: pointer;
  text-decoration: underline;
}

.blitz-topic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 8px;
}

.blitz-topic-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1.5px solid var(--uw-border, #e2e8f0);
  background: var(--uw-bg, #f8fafc);
  font-size: 0.9rem;
  color: var(--uw-text, #1e293b);
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.blitz-topic-card.is-checked {
  background: var(--uw-surface-strong, #ffffff);
  border-color: var(--uw-primary, #2563eb);
  font-weight: 600;
}

.blitz-topic-card input {
  width: 17px;
  height: 17px;
  accent-color: var(--uw-primary, #2563eb);
  cursor: pointer;
}

.blitz-slider-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.blitz-slider-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--uw-text, #1e293b);
}

.blitz-slider-value {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}

.blitz-slider-value strong {
  font-size: 1.45rem;
  color: var(--uw-primary, #2563eb);
}

.blitz-slider-value small {
  color: var(--uw-text-muted, #64748b);
  font-size: 0.82rem;
}

.blitz-range {
  width: 100%;
  accent-color: var(--uw-primary, #2563eb);
  cursor: pointer;
}

.blitz-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.blitz-preset-btn {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid var(--uw-border, #cbd5e1);
  background: var(--uw-bg, #f8fafc);
  color: var(--uw-text, #1e293b);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.blitz-preset-btn.is-active {
  background: var(--uw-primary, #2563eb);
  border-color: var(--uw-primary, #2563eb);
  color: #ffffff;
}

.blitz-setup-footer {
  display: flex;
  gap: 12px;
}

.blitz-setup-footer .uw-btn {
  flex: 1;
  padding: 12px;
  font-size: 1.05rem;
}

/* ─── PRACTICE MODE ───────────────────────────────────────────────────────── */
.blitz-practice-wrap {
  max-width: 520px;
  margin: 0 auto;
  padding: var(--uw-space-3, 12px) 0;
}

.blitz-practice-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--uw-text-muted, #64748b);
}

.blitz-streak-badge {
  padding: 3px 10px;
  border-radius: 999px;
  background: #fef3c7;
  border: 1px solid #fcd34d;
  color: #b45309;
  font-size: 0.8rem;
  font-weight: 800;
}

.blitz-progress-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: var(--uw-border, #e2e8f0);
  overflow: hidden;
  margin-bottom: 16px;
}

.blitz-progress-fill {
  height: 100%;
  background: var(--uw-primary, #2563eb);
  border-radius: 999px;
  transition: width 0.25s ease;
}

.blitz-practice-card {
  background: var(--uw-surface-strong, #ffffff);
  padding: 26px 22px;
  border-radius: var(--uw-radius-md, 16px);
  border: 2px solid var(--uw-border, #e2e8f0);
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
  text-align: center;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.blitz-practice-card.is-correct {
  border-color: var(--uw-success, #10b981);
  background: #f0fdf4;
}

.blitz-practice-card.is-wrong {
  border-color: var(--uw-danger, #ef4444);
  animation: blitzShake 0.28s ease;
}

@keyframes blitzShake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}

.blitz-eq-display {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 2.15rem;
  font-weight: 800;
  color: var(--uw-primary, #1e293b);
  margin-bottom: 20px;
  overflow-wrap: anywhere;
}

.blitz-eq-equals {
  opacity: 0.55;
  font-weight: 700;
}

.blitz-input-wrap {
  position: relative;
  margin-bottom: 14px;
}

.blitz-practice-input {
  width: 100%;
  padding: 12px 38px;
  font-size: 1.45rem;
  font-weight: 800;
  text-align: center;
  border-radius: var(--uw-radius-sm, 10px);
  border: 2px solid var(--uw-border, #cbd5e1);
  background: var(--uw-bg, #f8fafc);
  color: var(--uw-text, #0f172a);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.blitz-practice-input:focus {
  border-color: var(--uw-primary, #2563eb);
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.blitz-clear-input {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: #e2e8f0;
  color: #475569;
  font-size: 0.85rem;
  cursor: pointer;
}

.blitz-feedback-pill {
  display: inline-block;
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.92rem;
  font-weight: 700;
  margin-bottom: 14px;
}

.blitz-feedback-pill.is-correct {
  background: #dcfce7;
  color: #15803d;
}

.blitz-feedback-pill.is-wrong {
  background: #fee2e2;
  color: #b91c1c;
}

.blitz-practice-actions {
  display: flex;
  gap: 12px;
}

.blitz-practice-actions .uw-btn {
  flex: 1;
}

/* ─── ARENA / QUESTION SET MODE ───────────────────────────────────────────── */
.blitz-war-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  background: var(--uw-primary, #1e293b);
  color: #ffffff;
  padding: 12px 16px;
  border-radius: var(--uw-radius-sm, 12px);
  margin-bottom: 10px;
}

.blitz-war-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.blitz-war-page-badge {
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.blitz-war-range {
  font-size: 0.9rem;
  opacity: 0.85;
}

.blitz-war-filled {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  font-size: 0.8rem;
  font-weight: 700;
}

.blitz-war-filled.is-ready {
  background: #10b981;
  color: #ffffff;
}

.blitz-war-timer {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.45rem;
  font-weight: 800;
}

/* Stepper Halaman */
.blitz-page-stepper {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.blitz-step-pill {
  flex: 1;
  min-width: 28px;
  height: 26px;
  border-radius: 6px;
  background: var(--uw-surface-strong, #f1f5f9);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text-muted, #64748b);
  font-size: 0.78rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.blitz-step-pill.is-done {
  background: #dcfce7;
  border-color: #86efac;
  color: #15803d;
}

.blitz-step-pill.is-current {
  background: var(--uw-primary, #2563eb);
  border-color: var(--uw-primary, #2563eb);
  color: #ffffff;
}

/* Banner Penalti */
.blitz-penalty-banner {
  background: var(--uw-danger, #dc2626);
  color: #ffffff;
  border-radius: var(--uw-radius-sm, 10px);
  overflow: hidden;
  margin-bottom: 12px;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.35);
}

.blitz-penalty-text {
  padding: 10px 14px;
  text-align: center;
  font-weight: 800;
  font-size: 1rem;
}

.blitz-penalty-bar {
  height: 5px;
  background: rgba(0, 0, 0, 0.25);
}

.blitz-penalty-fill {
  height: 100%;
  background: #fecaca;
  transition: width 0.95s linear;
}

/* Grid 30 Soal */
.blitz-q-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));
  gap: 10px;
  max-height: 520px;
  overflow-y: auto;
  padding: 12px;
  background: var(--uw-bg-strong, #f1f5f9);
  border-radius: var(--uw-radius-md, 14px);
  border: 1px solid var(--uw-border, #cbd5e1);
  margin-bottom: 14px;
}

.blitz-q-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--uw-radius-sm, 10px);
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}

.blitz-q-card:focus-within {
  border-color: var(--uw-primary, #2563eb);
  box-shadow: 0 0 0 2.5px rgba(37, 99, 235, 0.18);
}

.blitz-q-card.is-filled {
  background: #f8fafc;
  border-color: #94a3b8;
}

.blitz-q-card.is-wrong {
  background: #fef2f2;
  border-color: var(--uw-danger, #ef4444);
}

.blitz-q-left {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.blitz-q-num {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--uw-text-muted, #64748b);
}

.blitz-q-eq {
  font-size: 0.98rem;
  font-weight: 800;
  color: var(--uw-primary, #0f172a);
  white-space: normal;
  overflow-wrap: anywhere;
}

.blitz-q-input {
  width: 74px;
  flex-shrink: 0;
  padding: 6px 4px;
  text-align: center;
  border-radius: 6px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  font-size: 1rem;
  font-weight: 800;
  background: #ffffff;
  color: var(--uw-text, #0f172a);
  outline: none;
}

.blitz-q-input:focus {
  border-color: var(--uw-primary, #2563eb);
}

.blitz-q-card.is-wrong .blitz-q-input {
  border-color: var(--uw-danger, #ef4444);
  color: #b91c1c;
}

.blitz-q-input:disabled {
  background: rgba(0, 0, 0, 0.05);
  cursor: not-allowed;
}

/* Footer Arena */
.blitz-war-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.blitz-war-submit-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.blitz-error-summary {
  color: var(--uw-danger, #dc2626);
  font-weight: 700;
  font-size: 0.92rem;
}

.blitz-unfilled-hint {
  padding: 4px 10px;
  border-radius: 999px;
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
  font-size: 0.82rem;
  font-weight: 700;
}

.blitz-submit-page-btn {
  padding: 11px 24px;
  font-size: 1.05rem;
  font-weight: 700;
}

.blitz-submit-page-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
`;

// Normalisasi jawaban untuk toleransi format (koma/titik desimal, pemisah ribuan, spasi, huruf besar/kecil)
const random = () => sessionRandom('300');

const normalizeAns = (val) => {
  if (val === undefined || val === null) return '';
  let s = val.toString().trim().toLowerCase();
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) {
    s = s.replace(/[.,]/g, '');
  } else if (/^\d+,\d+$/.test(s)) {
    s = s.replace(',', '.');
  }
  return s;
};

// Helper FPB & KPK
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

export default function Game300({ onBack, onNavigate }) {
  const { recordGameCompletion, beginGameSession } = useArena();
  const { lang } = useLanguage();
  const [mode, setMode] = useState(() => initialGameOption('300', 'mode', null));
  const [schoolLevel, setSchoolLevel] = useState(() => initialGameSetting('300', 'schoolLevels', 'universitas'));
  const [showRules, setShowRules] = useState(false);
  const [difficulty, setDifficulty] = useState(() => initialGameOption('300', 'difficulty', 'medium'));
  const [universityDifficulty, setUniversityDifficulty] = useState(() =>
    initialGameSetting('300', 'universityDifficulties', 'hard')
  );
  const [warPagesCount, setWarPagesCount] = useState(() => initialGameOption('300', 'warPagesCount', 10));
  const [practiceQuestionsCount, setPracticeQuestionsCount] = useState(() =>
    initialGameOption('300', 'practiceQuestionsCount', 30)
  );

  const [categories, setCategories] = useState(() =>
    initialGameOption('300', 'categories', {
      // SD
      sdIntegersValue: true,
      sdBasicOps: true,
      sdProperties: true,
      sdGcdLcm: true,
      sdFractionDecimal: true,
      sdProportionScale: true,
      sdSocialBasic: true,
      // SMP
      smpNegComplex: true,
      smpExponentRoot: true,
      smpNumberPattern: true,
      smpSequences: true,
      smpProportions: true,
      smpSocialMid: true,
      // SMA
      smaAdvLog: true,
      smaAdvSequences: true,
      smaInfiniteGeom: true,
      smaInduction: true,
      smaFinance: true,
      // Universitas
      basicArithmetic: true,
      additionSubtraction: true,
      multiplicationDivision: true,
      mixed: true,
      factorial: true,
      exponentiation: true,
      root: true,
      baseConversion: true,
    })
  );

  // Game Arena State
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [pages, setPages] = useState([]);
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [pageResults, setPageResults] = useState({});
  const [penaltyTime, setPenaltyTime] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [totalErrorsEncountered, setTotalErrorsEncountered] = useState(0);

  // Practice State
  const [practiceQuestion, setPracticeQuestion] = useState(null);
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceFeedback, setPracticeFeedback] = useState(null);
  const [practiceCount, setPracticeCount] = useState(0);
  const [practiceStreak, setPracticeStreak] = useState(0);

  const challenge = useUniversityGameplay(
    '300',
    schoolLevel,
    (mode === 'practice' && practiceCount < practiceQuestionsCount && !practiceFeedback) ||
      (mode === 'war' && timerActive && !isCompleted && penaltyTime === 0)
  );

  useEffect(() => {
    if (challenge.id === 'arithmetic-deadline' && challenge.active && challenge.seconds >= 180) {
      challenge.fail({
        id: 'Batas 180 detik habis sebelum seluruh soal selesai.',
        en: 'The 180-second limit expired before every question was completed.',
      });
    }
  }, [challenge]);

  // Refs
  const gridContainerRef = useRef(null);
  const inputsRef = useRef([]);
  const practiceInputRef = useRef(null);
  const timerRef = useRef(null);
  const penaltyRef = useRef(null);
  const practiceTimeoutRef = useRef(null);

  // Toggle checklist kategori dengan validasi minimal 1 aktif
  const toggleCategory = (key) => {
    setCategories((prev) => {
      const next = { ...prev, [key]: !prev[key] };

      if (key === 'basicArithmetic') {
        const val = next.basicArithmetic;
        next.additionSubtraction = val;
        next.multiplicationDivision = val;
        next.mixed = val;
      } else if (['additionSubtraction', 'multiplicationDivision', 'mixed'].includes(key)) {
        next.basicArithmetic = next.additionSubtraction || next.multiplicationDivision || next.mixed;
      }

      const sdKeys = ['sdIntegersValue', 'sdBasicOps', 'sdProperties', 'sdGcdLcm', 'sdFractionDecimal', 'sdProportionScale', 'sdSocialBasic'];
      if (sdKeys.includes(key) && !sdKeys.some((k) => next[k])) return prev;

      const smpKeys = ['smpNegComplex', 'smpExponentRoot', 'smpNumberPattern', 'smpSequences', 'smpProportions', 'smpSocialMid'];
      if (smpKeys.includes(key) && !smpKeys.some((k) => next[k])) return prev;

      const smaKeys = ['smaAdvLog', 'smaAdvSequences', 'smaInfiniteGeom', 'smaInduction', 'smaFinance'];
      if (smaKeys.includes(key) && !smaKeys.some((k) => next[k])) return prev;

      const univKeys = ['basicArithmetic', 'additionSubtraction', 'multiplicationDivision', 'mixed', 'factorial', 'exponentiation', 'root', 'baseConversion'];
      if (univKeys.includes(key) && !univKeys.some((k) => next[k])) return prev;

      return next;
    });
  };

  const setAllCategories = (enabled) => {
    setCategories((prev) => {
      const next = { ...prev };
      if (schoolLevel === 'sd') {
        ['sdIntegersValue', 'sdBasicOps', 'sdProperties', 'sdGcdLcm', 'sdFractionDecimal', 'sdProportionScale', 'sdSocialBasic'].forEach((k) => (next[k] = enabled));
        if (!enabled) next.sdBasicOps = true;
      } else if (schoolLevel === 'smp') {
        ['smpNegComplex', 'smpExponentRoot', 'smpNumberPattern', 'smpSequences', 'smpProportions', 'smpSocialMid'].forEach((k) => (next[k] = enabled));
        if (!enabled) next.smpNegComplex = true;
      } else if (schoolLevel === 'sma' || schoolLevel === 'sma-plus') {
        ['smaAdvLog', 'smaAdvSequences', 'smaInfiniteGeom', 'smaInduction', 'smaFinance'].forEach((k) => (next[k] = enabled));
        if (!enabled) next.smaAdvLog = true;
      } else {
        ['basicArithmetic', 'additionSubtraction', 'multiplicationDivision', 'mixed', 'factorial', 'exponentiation', 'root', 'baseConversion'].forEach((k) => (next[k] = enabled));
        if (!enabled) {
          next.basicArithmetic = true;
          next.additionSubtraction = true;
        }
      }
      return next;
    });
  };

  // ─── GENERATOR MATEMATIKA DINAMIS ──────────────────────────────────────────
  const baseEquation = useCallback(
    (lvl = schoolLevel) => {
      let multiplier = 1;
      if (lvl === 'sma-plus') {
        multiplier = 2.25;
      } else if (lvl === 'universitas') {
        multiplier = universityDifficulty === 'impossible' ? 3.4 : universityDifficulty === 'very-hard' ? 2.25 : 1.6;
      } else {
        if (difficulty === 'easy') multiplier = 0.5;
        else if (difficulty === 'hard') multiplier = 1.6;
        else if (difficulty === 'impossible') multiplier = 3.0;
      }

      // 1. SD (SEKOLAH DASAR)
      if (lvl === 'sd') {
        const active = [];
        if (categories.sdIntegersValue) active.push('integersValue');
        if (categories.sdBasicOps) active.push('basicOps');
        if (categories.sdProperties) active.push('properties');
        if (categories.sdGcdLcm) active.push('gcdLcm');
        if (categories.sdFractionDecimal) active.push('fractionDecimal');
        if (categories.sdProportionScale) active.push('proportionScale');
        if (categories.sdSocialBasic) active.push('socialBasic');
        const cat = active.length > 0 ? active[Math.floor(random() * active.length)] : 'basicOps';

        if (cat === 'integersValue') {
          const num = Math.floor(random() * 8999) + 1000;
          const sNum = num.toString();
          const types = [
            { labelId: 'Angka ribuan dari', labelEn: 'Thousands digit of', ans: sNum[0] },
            { labelId: 'Angka ratusan dari', labelEn: 'Hundreds digit of', ans: sNum[1] },
            { labelId: 'Angka puluhan dari', labelEn: 'Tens digit of', ans: sNum[2] },
            { labelId: 'Angka satuan dari', labelEn: 'Units digit of', ans: sNum[3] },
            { labelId: 'Nilai angka ' + sNum[1] + ' dalam', labelEn: 'Value of ' + sNum[1] + ' in', ans: (parseInt(sNum[1], 10) * 100).toString() },
            { labelId: 'Nilai angka ' + sNum[2] + ' dalam', labelEn: 'Value of ' + sNum[2] + ' in', ans: (parseInt(sNum[2], 10) * 10).toString() },
          ];
          const chosen = types[Math.floor(random() * types.length)];
          return {
            equation: `${lang === 'en' ? chosen.labelEn : chosen.labelId} ${num}`,
            answer: chosen.ans,
          };
        } else if (cat === 'basicOps') {
          const ops = ['+', '-', '×', '÷'];
          const op = ops[Math.floor(random() * (difficulty === 'easy' ? 2 : 4))];
          if (op === '+') {
            const a = Math.floor(random() * 80 * multiplier) + 10;
            const b = Math.floor(random() * 80 * multiplier) + 10;
            return { equation: `${a} + ${b}`, answer: (a + b).toString() };
          } else if (op === '-') {
            const b = Math.floor(random() * 60 * multiplier) + 10;
            const a = b + Math.floor(random() * 60 * multiplier) + 5;
            return { equation: `${a} - ${b}`, answer: (a - b).toString() };
          } else if (op === '×') {
            const a = Math.floor(random() * 12) + 2;
            const b = Math.floor(random() * 12) + 2;
            return { equation: `${a} × ${b}`, answer: (a * b).toString() };
          } else {
            const b = Math.floor(random() * 10) + 2;
            const ans = Math.floor(random() * 12) + 2;
            const a = b * ans;
            return { equation: `${a} ÷ ${b}`, answer: ans.toString() };
          }
        } else if (cat === 'properties') {
          const a = Math.floor(random() * 20) + 5;
          const b = Math.floor(random() * 15) + 3;
          const c = Math.floor(random() * 15) + 3;
          return {
            equation: `${a} × (${b} + ${c}) = (${a} × ${b}) + (${a} × x). x`,
            answer: c.toString(),
          };
        } else if (cat === 'gcdLcm') {
          const isGcd = random() < 0.5;
          const g = Math.floor(random() * 6) + 2;
          const m1 = [2, 3, 5][Math.floor(random() * 3)];
          let m2 = [2, 3, 5, 7][Math.floor(random() * 4)];
          if (m1 === m2) m2 += 1;
          const a = g * m1;
          const b = g * m2;
          const ans = isGcd ? gcd(a, b) : lcm(a, b);
          return {
            equation: `${isGcd ? (lang === 'en' ? 'GCD of' : 'FPB dari') : lang === 'en' ? 'LCM of' : 'KPK dari'} ${a} & ${b}`,
            answer: ans.toString(),
          };
        } else if (cat === 'fractionDecimal') {
          const pairs = [
            { f: '1/2', p: '50', d: '0.5' },
            { f: '1/4', p: '25', d: '0.25' },
            { f: '3/4', p: '75', d: '0.75' },
            { f: '1/5', p: '20', d: '0.2' },
            { f: '2/5', p: '40', d: '0.4' },
            { f: '3/5', p: '60', d: '0.6' },
            { f: '4/5', p: '80', d: '0.8' },
          ];
          const pick = pairs[Math.floor(random() * pairs.length)];
          const modeChoice = random();
          if (modeChoice < 0.5) {
            return {
              equation: `${pick.f} ${lang === 'en' ? 'in percent (%)' : 'dalam persen (%)'}`,
              answer: pick.p,
            };
          } else {
            return {
              equation: `${pick.f} + ${pick.d}`,
              answer: (parseFloat(pick.d) * 2).toString(),
            };
          }
        } else if (cat === 'proportionScale') {
          const scale = [100, 200, 500, 1000][Math.floor(random() * 4)];
          const mapCm = Math.floor(random() * 8) + 2;
          const realM = (mapCm * scale) / 100;
          return {
            equation: `${lang === 'en' ? 'Scale' : 'Skala'} 1:${scale}, ${lang === 'en' ? 'Map' : 'Peta'} ${mapCm}cm. ${lang === 'en' ? 'Real dist (m)' : 'Jarak asli (m)'}`,
            answer: realM.toString(),
          };
        } else {
          const buy = (Math.floor(random() * 40) + 10) * 1000;
          const profit = (Math.floor(random() * 15) + 5) * 1000;
          return {
            equation: `${lang === 'en' ? 'Buy' : 'Beli'} ${buy}, ${lang === 'en' ? 'Profit' : 'Untung'} ${profit}. ${lang === 'en' ? 'Sell price' : 'Harga jual'}`,
            answer: (buy + profit).toString(),
          };
        }
      }

      // 2. SMP
      if (lvl === 'smp') {
        const active = [];
        if (categories.smpNegComplex) active.push('negComplex');
        if (categories.smpExponentRoot) active.push('exponentRoot');
        if (categories.smpNumberPattern) active.push('numberPattern');
        if (categories.smpSequences) active.push('sequences');
        if (categories.smpProportions) active.push('proportions');
        if (categories.smpSocialMid) active.push('socialMid');
        const cat = active.length > 0 ? active[Math.floor(random() * active.length)] : 'negComplex';

        if (cat === 'negComplex') {
          const a = (Math.floor(random() * 15) + 3) * -1;
          const b = Math.floor(random() * 6) + 2;
          const c = Math.floor(random() * 5) + 1;
          const ans = a + b * c;
          return { equation: `${a} + (${b}) × ${c}`, answer: ans.toString() };
        } else if (cat === 'exponentRoot') {
          const a = Math.floor(random() * 12) + 4;
          const b = Math.floor(random() * 10) + 2;
          const isAdd = random() < 0.5;
          return {
            equation: `√${a * a} ${isAdd ? '+' : '-'} √${b * b}`,
            answer: (isAdd ? a + b : a - b).toString(),
          };
        } else if (cat === 'numberPattern') {
          const start = Math.floor(random() * 10) + 1;
          const diff = Math.floor(random() * 5) + 2;
          return {
            equation: `${start}, ${start + diff}, ${start + 2 * diff}, ${start + 3 * diff}, ... ?`,
            answer: (start + 4 * diff).toString(),
          };
        } else if (cat === 'sequences') {
          const a = Math.floor(random() * 8) + 2;
          const b = Math.floor(random() * 4) + 2;
          const n = Math.floor(random() * 5) + 6;
          const ans = a + (n - 1) * b;
          return {
            equation: `${lang === 'en' ? `Term ${n} of` : `Suku ke-${n} dari`} ${a}, ${a + b}, ${a + 2 * b}...`,
            answer: ans.toString(),
          };
        } else if (cat === 'proportions') {
          const w1 = [4, 6, 8, 10][Math.floor(random() * 4)];
          const days1 = [6, 12, 18, 24][Math.floor(random() * 4)];
          const totalWork = w1 * days1;
          const w2Options = [2, 3, 4, 6, 8, 9, 12].filter((w) => w !== w1 && totalWork % w === 0);
          const w2 = w2Options[Math.floor(random() * w2Options.length)] || 2;
          const days2 = totalWork / w2;
          return {
            equation: `${w1} ${lang === 'en' ? 'workers' : 'orang'} = ${days1} ${lang === 'en' ? 'days' : 'hari'}. ${w2} ${lang === 'en' ? 'workers' : 'orang'} = ?`,
            answer: days2.toString(),
          };
        } else {
          const price = (Math.floor(random() * 10) + 2) * 20000;
          const disc = [10, 20, 25, 50][Math.floor(random() * 4)];
          const paid = price * (1 - disc / 100);
          return {
            equation: `${price} ${lang === 'en' ? `discount ${disc}%` : `diskon ${disc}%`}`,
            answer: paid.toString(),
          };
        }
      }

      // 3. SMA
      if (lvl === 'sma' || lvl === 'sma-plus') {
        const active = [];
        if (categories.smaAdvLog) active.push('advLog');
        if (categories.smaAdvSequences) active.push('advSequences');
        if (categories.smaInfiniteGeom) active.push('infiniteGeom');
        if (categories.smaInduction) active.push('induction');
        if (categories.smaFinance) active.push('finance');
        const cat = active.length > 0 ? active[Math.floor(random() * active.length)] : 'advLog';

        if (cat === 'advLog') {
          const base = [2, 3, 5][Math.floor(random() * 3)];
          const p1 = Math.floor(random() * 3) + 2;
          const p2 = Math.floor(random() * 2) + 1;
          const val1 = Math.pow(base, p1);
          const val2 = Math.pow(base, p2);
          return {
            equation: `^${base}log(${val1}) + ^${base}log(${val2})`,
            answer: (p1 + p2).toString(),
          };
        } else if (cat === 'advSequences') {
          const a = Math.floor(random() * 5) + 1;
          const b = Math.floor(random() * 4) + 2;
          const n = [20, 25, 50][Math.floor(random() * 3)];
          const ans = a + (n - 1) * b;
          return {
            equation: `${lang === 'en' ? `Term ${n} of` : `Suku ke-${n} dari`} ${a}, ${a + b}, ${a + 2 * b}...`,
            answer: ans.toString(),
          };
        } else if (cat === 'infiniteGeom') {
          const rInv = [2, 3, 4][Math.floor(random() * 3)];
          const factor = Math.floor(random() * 8) + 2;
          const a = (rInv - 1) * factor * 2;
          const sInf = (a * rInv) / (rInv - 1);
          return {
            equation: `S∞ = ${a} + ${a / rInv} + ${a / (rInv * rInv)} + ...`,
            answer: sInf.toString(),
          };
        } else if (cat === 'induction') {
          const n = Math.floor(random() * 15) + 6;
          const isSquares = random() < 0.5;
          if (isSquares) {
            return { equation: `1 + 3 + ... + (2n-1). n=${n}`, answer: (n * n).toString() };
          } else {
            return { equation: `1 + 2 + ... + n. n=${n}`, answer: ((n * (n + 1)) / 2).toString() };
          }
        } else {
          const p = (Math.floor(random() * 5) + 1) * 100000;
          return {
            equation: `${lang === 'en' ? 'Compound 10%/yr' : 'Bunga Majemuk 10%/th'}: ${p} (2 ${lang === 'en' ? 'yrs' : 'thn'})`,
            answer: Math.round(p * 1.21).toString(),
          };
        }
      }

      // 4. UNIVERSITAS (University War 300 Questions Standard)
      const active = [];
      if (categories.additionSubtraction) active.push('addsub');
      if (categories.multiplicationDivision) active.push('muldiv');
      if (categories.mixed) active.push('mixed');
      if (categories.factorial) active.push('factorial');
      if (categories.exponentiation) active.push('exponentiation');
      if (categories.root) active.push('root');
      if (categories.baseConversion) active.push('baseConversion');
      const cat = active.length > 0 ? active[Math.floor(random() * active.length)] : 'addsub';

      if (cat === 'addsub') {
        const a = Math.floor((random() * 700 + 100) * multiplier);
        const b = Math.floor((random() * 500 + 50) * multiplier);
        const c = Math.floor((random() * 200 + 20) * multiplier);
        const isPlus = random() < 0.5;
        const ans = isPlus ? a + b - c : a - b + c;
        return {
          equation: `${a} ${isPlus ? '+' : '-'} ${b} ${isPlus ? '-' : '+'} ${c}`,
          answer: ans.toString(),
        };
      } else if (cat === 'muldiv') {
        const c = [2, 3, 4, 5, 6, 8, 9][Math.floor(random() * 7)];
        const k = Math.floor(random() * 12 * multiplier) + 2;
        const b = c * k;
        const a = Math.floor((random() * 200 + 50) * multiplier);
        const ans = (a * b) / c;
        return { equation: `${a} × ${b} ÷ ${c}`, answer: ans.toString() };
      } else if (cat === 'mixed') {
        const a = Math.floor((random() * 150 + 20) * multiplier);
        const b = Math.floor((random() * 30 + 5) * multiplier);
        const c = Math.floor(random() * 15) + 3;
        return { equation: `${a} + ${b} × ${c}`, answer: (a + b * c).toString() };
      } else if (cat === 'factorial') {
        const factorial = (n) => {
          let out = 1;
          for (let i = 2; i <= n; i++) out *= i;
          return out;
        };
        const minN = universityDifficulty === 'impossible' ? 8 : universityDifficulty === 'very-hard' ? 7 : 6;
        const maxN = universityDifficulty === 'impossible' ? 10 : universityDifficulty === 'very-hard' ? 9 : 8;
        const n = minN + Math.floor(random() * (maxN - minN + 1));
        const style = Math.floor(random() * 3);
        if (style === 0) return { equation: `${n}! - ${n - 1}!`, answer: (factorial(n) - factorial(n - 1)).toString() };
        if (style === 1) return { equation: `${n}! ÷ ${n - 2}!`, answer: (factorial(n) / factorial(n - 2)).toString() };
        return { equation: `${n - 1}! + ${n - 2}!`, answer: (factorial(n - 1) + factorial(n - 2)).toString() };
      } else if (cat === 'exponentiation') {
        const baseA = Math.floor(random() * (universityDifficulty === 'impossible' ? 7 : 5)) + 3;
        const baseB = Math.floor(random() * 4) + 2;
        const powA = universityDifficulty === 'impossible' ? Math.floor(random() * 3) + 4 : Math.floor(random() * 2) + 3;
        const powB = universityDifficulty === 'hard' ? 3 : Math.floor(random() * 2) + 3;
        const bonus = Math.floor(random() * 80 * multiplier) + 20;
        const answer = baseA ** powA - baseB ** powB + bonus;
        return { equation: `${baseA}^${powA} - ${baseB}^${powB} + ${bonus}`, answer: answer.toString() };
      } else if (cat === 'root') {
        const x = Math.floor(random() * 80 + 30);
        return { equation: `√${x * x}`, answer: x.toString() };
      } else {
        const val = Math.floor(random() * Math.round(120 * multiplier)) + 20;
        const bases = [
          { name: lang === 'en' ? 'bin' : 'biner', b: 2 },
          { name: lang === 'en' ? 'oct' : 'oktal', b: 8 },
          { name: lang === 'en' ? 'hex' : 'heksa', b: 16 },
        ];
        const base = bases[Math.floor(random() * bases.length)];
        const ans = val.toString(base.b).toUpperCase();
        return { equation: `${val} → ${base.name}`, answer: ans };
      }
    },
    [categories, difficulty, universityDifficulty, lang, schoolLevel]
  );

  const generateEquation = (lvl = schoolLevel) => {
    const question = baseEquation(lvl);
    return lvl === 'universitas' && currentUniversityVariant('300') === 'offset-arithmetic'
      ? encodeArithmeticQuestion(question, 2 + Math.floor(random() * 8))
      : question;
  };

  // ─── PEMBERSIHAN MEMORY SAAT UNMOUNT ────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (penaltyRef.current) clearInterval(penaltyRef.current);
      if (practiceTimeoutRef.current) clearTimeout(practiceTimeoutRef.current);
    };
  }, []);

  // Timer stopwatch Arena
  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive]);

  // Penalty countdown
  useEffect(() => {
    if (penaltyTime > 0) {
      penaltyRef.current = setInterval(() => {
        setPenaltyTime((p) => {
          if (p <= 1) {
            clearInterval(penaltyRef.current);
            setTimeout(() => {
              const firstWrong = inputsRef.current.find((input) => input && input.dataset.wrong === 'true');
              if (firstWrong) firstWrong.focus();
            }, 50);
            return 0;
          }
          return p - 1;
        });
      }, 1000);
    }
    return () => {
      if (penaltyRef.current) clearInterval(penaltyRef.current);
    };
  }, [penaltyTime]);

  // ─── PRACTICE MODE LOGIC ───────────────────────────────────────────────────
  const startPracticeMode = () => {
    if (practiceTimeoutRef.current) clearTimeout(practiceTimeoutRef.current);
    beginGameSession('300');
    setMode('practice');
    setPracticeCount(0);
    setPracticeStreak(0);
    setPracticeFeedback(null);
    setPracticeInput('');
    setPracticeQuestion(generateEquation());
    setTimeout(() => practiceInputRef.current?.focus(), 150);
  };

  const submitPractice = (e) => {
    e.preventDefault();
    if (practiceFeedback === 'correct' || !practiceQuestion || !practiceInput.trim()) return;

    const userAns = normalizeAns(practiceInput);
    const correctAns = normalizeAns(practiceQuestion.answer);

    if (userAns === correctAns) {
      setPracticeFeedback('correct');
      setPracticeStreak((s) => s + 1);
      setPracticeCount((c) => {
        const nextVal = c + 1;
        if (nextVal < practiceQuestionsCount) {
          practiceTimeoutRef.current = setTimeout(() => {
            setPracticeQuestion(generateEquation());
            setPracticeInput('');
            setPracticeFeedback(null);
            setTimeout(() => practiceInputRef.current?.focus(), 50);
          }, 650);
        }
        return nextVal;
      });
    } else {
      if (challenge.id === 'perfect-arithmetic') {
        challenge.fail({
          id: 'Satu jawaban salah mengakhiri tantangan ini.',
          en: 'One wrong answer ends this challenge.',
        });
        return;
      }
      setPracticeStreak(0);
      setPracticeFeedback('wrong');
      practiceInputRef.current?.select();
    }
  };

  // ─── ARENA / WAR MODE LOGIC ────────────────────────────────────────────────
  const startWarMode = () => {
    beginGameSession('300');
    const allPages = [];
    for (let p = 0; p < warPagesCount; p++) {
      const pageQs = [];
      for (let q = 0; q < 30; q++) {
        pageQs.push(generateEquation());
      }
      allPages.push(pageQs);
    }
    setPages(allPages);
    setUserAnswers({});
    setPageResults({});
    setCurrentPageIdx(0);
    setTimer(0);
    setPenaltyTime(0);
    setTotalErrorsEncountered(0);
    setIsCompleted(false);
    setTimerActive(true);
    setMode('war');

    setTimeout(() => {
      inputsRef.current[0]?.focus();
    }, 200);
  };

  const handleWarInput = (pageIdx, qIdx, val) => {
    setUserAnswers((prev) => ({
      ...prev,
      [`${pageIdx}_${qIdx}`]: val,
    }));
  };

  const handleKeyDown = (e, qIdx) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (qIdx < 29) {
        inputsRef.current[qIdx + 1]?.focus();
      } else {
        checkWarPage();
      }
    } else if (e.key === 'ArrowDown' && qIdx < 29) {
      e.preventDefault();
      inputsRef.current[qIdx + 1]?.focus();
    } else if (e.key === 'ArrowUp' && qIdx > 0) {
      e.preventDefault();
      inputsRef.current[qIdx - 1]?.focus();
    }
  };

  const checkWarPage = () => {
    if (penaltyTime > 0 || !pages[currentPageIdx]) return;

    const currentQs = pages[currentPageIdx];
    let errors = 0;

    for (let q = 0; q < 30; q++) {
      const u = normalizeAns(userAnswers[`${currentPageIdx}_${q}`]);
      const c = normalizeAns(currentQs[q].answer);
      if (u !== c) errors++;
    }

    if (errors === 0) {
      setPageResults((prev) => ({
        ...prev,
        [currentPageIdx]: { checked: true, errorsCount: 0 },
      }));

      if (currentPageIdx === pages.length - 1) {
        setTimerActive(false);
        setIsCompleted(true);
      } else {
        setCurrentPageIdx((p) => p + 1);
        if (gridContainerRef.current) gridContainerRef.current.scrollTop = 0;
        setTimeout(() => {
          inputsRef.current[0]?.focus();
        }, 150);
      }
    } else {
      if (challenge.id === 'perfect-arithmetic') {
        challenge.fail({
          id: 'Ada jawaban salah pada halaman yang dikirim.',
          en: 'The submitted page contains an incorrect answer.',
        });
        return;
      }
      setTotalErrorsEncountered((prev) => prev + errors);
      setPenaltyTime(10);
      addClockPenalty(10000);
      setPageResults((prev) => ({
        ...prev,
        [currentPageIdx]: { checked: true, errorsCount: errors },
      }));
    }
  };

  const handleExit = () => {
    if (practiceTimeoutRef.current) clearTimeout(practiceTimeoutRef.current);
    if (['war', 'practice'].includes(mode)) {
      recordGameCompletion('300', { outcome: 'loss', reason: 'surrender' });
    }
    setMode(null);
    setTimerActive(false);
    setPenaltyTime(0);
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ─── ATURAN & TEKS TERJEMAHAN ──────────────────────────────────────────────
  const rules =
    lang === 'en'
      ? [
          `In Question Set, solve a total of ${warPagesCount * 30} questions in rapid succession.`,
          `The test is split into ${warPagesCount} page(s) with exactly 30 questions per page.`,
          'You can only advance to the next page once ALL 30 questions on the current page are 100% correct.',
          'Submitting incorrect answers locks the inputs for a 10-second penalty.',
          'Five levels: SD, SMP, SMA, SMA+, Universitas. Universitas randomly selects one of three gameplay rules on every start.',
          'Use the Enter or Arrow keys to quickly jump between question inputs.',
        ]
      : [
          `Dalam Mode Paket Soal, selesaikan total ${warPagesCount * 30} soal hitungan secepat mungkin.`,
          `Ujian dibagi menjadi ${warPagesCount} halaman dengan tepat 30 soal per halaman.`,
          'Anda hanya dapat melanjutkan ke halaman berikutnya jika seluruh 30 soal di halaman tersebut 100% benar.',
          'Jika terdapat jawaban salah saat mengirim halaman, input akan terkunci selama 10 detik sebagai penalti.',
          'Lima tingkat: SD, SMP, SMA, SMA+, Universitas. Universitas memilih satu dari tiga aturan gameplay secara acak setiap mulai.',
          'Gunakan tombol Enter atau tombol Panah pada keyboard untuk berpindah soal secara cepat.',
        ];

  const t = {
    practiceMode: lang === 'en' ? 'Practice Mode' : 'Mode Latihan',
    warMode: lang === 'en' ? 'Question Set' : 'Mode Paket Soal',
    quit: lang === 'en' ? 'Quit' : 'Keluar',
    submit: lang === 'en' ? 'Submit' : 'Kirim',
    selectAll: lang === 'en' ? 'Select All' : 'Pilih Semua',
    clearAll: lang === 'en' ? 'Reset' : 'Reset',
  };

  useGameCheckpoint(
    '300',
    {
      mode,
      schoolLevel,
      difficulty,
      universityDifficulty,
      warPagesCount,
      practiceQuestionsCount,
      categories,
      timer,
      timerActive,
      pages,
      currentPageIdx,
      userAnswers,
      pageResults,
      penaltyTime,
      isCompleted,
      totalErrorsEncountered,
      practiceQuestion,
      practiceInput,
      practiceFeedback,
      practiceCount,
    },
    (saved) => {
      setMode(saved.mode);
      setSchoolLevel(saved.schoolLevel);
      setDifficulty(saved.difficulty);
      setUniversityDifficulty(saved.universityDifficulty);
      setWarPagesCount(saved.warPagesCount);
      setPracticeQuestionsCount(saved.practiceQuestionsCount);
      setCategories(saved.categories);
      setTimer(saved.timer);
      setTimerActive(saved.timerActive);
      setPages(saved.pages);
      setCurrentPageIdx(saved.currentPageIdx);
      setUserAnswers(saved.userAnswers);
      setPageResults(saved.pageResults);
      setPenaltyTime(saved.penaltyTime);
      setIsCompleted(saved.isCompleted);
      setTotalErrorsEncountered(saved.totalErrorsEncountered);
      setPracticeQuestion(saved.practiceQuestion);
      setPracticeInput(saved.practiceInput);
      setPracticeFeedback(saved.practiceFeedback);
      setPracticeCount(saved.practiceCount);
    },
    (mode === 'war' && !isCompleted && penaltyTime === 0) || (mode === 'practice' && !practiceFeedback),
    (mode === 'war' && timerActive && !isCompleted && penaltyTime === 0) || (mode === 'practice' && !practiceFeedback)
  );

  // Daftar kategori sesuai jenjang aktif untuk render & penghitung aktif
  const levelCategoryList =
    schoolLevel === 'sd'
      ? [
          { key: 'sdIntegersValue', label: lang === 'en' ? 'Place Values (Thousands, Hundreds)' : 'Nilai Tempat (Ribuan, Ratusan)' },
          { key: 'sdBasicOps', label: lang === 'en' ? 'Basic Operations (+, -, ×, ÷)' : 'Operasi Dasar (+, -, ×, ÷)' },
          { key: 'sdProperties', label: lang === 'en' ? 'Algebraic Properties (Distributive)' : 'Sifat Operasi (Distributif)' },
          { key: 'sdGcdLcm', label: lang === 'en' ? 'GCD & LCM (FPB & KPK)' : 'FPB & KPK' },
          { key: 'sdFractionDecimal', label: lang === 'en' ? 'Fractions, Decimals, & Percentages' : 'Pecahan, Desimal, & Persen' },
          { key: 'sdProportionScale', label: lang === 'en' ? 'Scale & Proportion' : 'Skala Peta & Perbandingan' },
          { key: 'sdSocialBasic', label: lang === 'en' ? 'Basic Social Arithmetic (Profit/Loss)' : 'Aritmetika Sosial Dasar (Laba/Rugi)' },
        ]
      : schoolLevel === 'smp'
        ? [
            { key: 'smpNegComplex', label: lang === 'en' ? 'Negative Integers Mixed Ops' : 'Bilangan Bulat Negatif Campuran' },
            { key: 'smpExponentRoot', label: lang === 'en' ? 'Square Roots & Powers' : 'Akar Kuadrat & Pangkat' },
            { key: 'smpNumberPattern', label: lang === 'en' ? 'Number Patterns' : 'Pola Bilangan' },
            { key: 'smpSequences', label: lang === 'en' ? 'Arithmetic Sequences' : 'Barisan & Deret Aritmetika' },
            { key: 'smpProportions', label: lang === 'en' ? 'Inverse & Direct Proportions' : 'Perbandingan Senilai & Berbalik Nilai' },
            { key: 'smpSocialMid', label: lang === 'en' ? 'Social Arithmetic (Discounts)' : 'Aritmetika Sosial (Diskon/Harga)' },
          ]
        : schoolLevel === 'sma' || schoolLevel === 'sma-plus'
          ? [
              { key: 'smaAdvLog', label: lang === 'en' ? 'Logarithms & Powers' : 'Eksponen & Logaritma' },
              { key: 'smaAdvSequences', label: lang === 'en' ? 'Advanced Sequences' : 'Barisan & Deret Lanjut' },
              { key: 'smaInfiniteGeom', label: lang === 'en' ? 'Infinite Geometric Series' : 'Deret Geometri Tak Hingga' },
              { key: 'smaInduction', label: lang === 'en' ? 'Summation & Induction' : 'Notasi Sigma & Induksi' },
              { key: 'smaFinance', label: lang === 'en' ? 'Financial Mathematics (Compound)' : 'Bunga Majemuk' },
            ]
          : [
              { key: 'additionSubtraction', label: lang === 'en' ? 'Addition & Subtraction (Large)' : 'Penjumlahan & Pengurangan Besar' },
              { key: 'multiplicationDivision', label: lang === 'en' ? 'Multiplication & Exact Division' : 'Perkalian & Pembagian' },
              { key: 'mixed', label: lang === 'en' ? 'Mixed Arithmetic (A + B × C)' : 'Operasi Campuran (A + B × C)' },
              { key: 'factorial', label: lang === 'en' ? 'Factorial Operations' : 'Operasi Faktorial' },
              { key: 'exponentiation', label: lang === 'en' ? 'High Exponents' : 'Eksponen Tinggi' },
              { key: 'root', label: lang === 'en' ? 'Square Root Extraction' : 'Penarikan Akar Kuadrat' },
              { key: 'baseConversion', label: lang === 'en' ? 'Base Conversion (Bin, Oct, Hex)' : 'Konversi Basis (Biner, Oktal, Heksa)' },
            ];

  const activeCategoryCount = levelCategoryList.filter((item) => categories[item.key]).length;

  // Hitung jumlah terisi pada halaman aktif di Mode Paket Soal
  const filledInCurrentPage =
    mode === 'war' && pages[currentPageIdx]
      ? pages[currentPageIdx].reduce(
          (acc, _, idx) => acc + (String(userAnswers[`${currentPageIdx}_${idx}`] || '').trim() ? 1 : 0),
          0
        )
      : 0;

  const totalWarQuestions = pages.length * 30;
  const questionsPerMin = timer > 0 && totalWarQuestions > 0 ? Math.round((totalWarQuestions / timer) * 60) : 0;

  return (
    <GameScreen
      universityMode={challenge}
      gameId="300"
      lang={lang}
      state={isCompleted || (mode === 'practice' && practiceCount >= practiceQuestionsCount) ? 'ended' : mode || 'setup'}
      level={schoolLevel}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setShowRules(true)}
    >
      <style>{BLITZ_STYLES}</style>

      <RulesModal
        isOpen={showRules}
        onClose={() => setShowRules(false)}
        ruleList={rules}
        gameName={lang === 'en' ? 'Arithmetic Blitz' : 'Blitz Aritmatika'}
      />

      {challenge.id === 'arithmetic-deadline' && challenge.active && (
        <p className="university-local-rule" role="timer">
          {lang === 'id' ? 'Sisa waktu' : 'Time left'}: {Math.max(0, 180 - challenge.seconds)}s
        </p>
      )}

      {/* ══════════════ 1. BERANDA / PILIH MODE ══════════════ */}
      {!mode ? (
        <SetupCard
          heading={lang === 'en' ? 'Find your rhythm' : 'Mulai dari ritmemu'}
          schoolLevel={schoolLevel}
          onLevelChange={setSchoolLevel}
          lang={lang}
          desc={
            lang === 'en'
              ? 'Practice one question at a time, or challenge yourself to 30-300 questions in question-set mode.'
              : 'Latihan satu per satu, atau tantang diri dengan 30-300 soal dalam mode paket soal.'
          }
        >
          <button
            className="uw-btn uw-btn-primary play-mode-button"
            onClick={() => {
              setDifficulty(schoolLevel === 'sd' ? 'easy' : schoolLevel === 'sma-plus' ? 'hard' : 'medium');
              setMode('practice_setup');
            }}
          >
            <Icon name="bolt" size={19} />
            <span>
              <strong>{t.practiceMode}</strong>
              <small>{lang === 'en' ? 'One question at a time' : 'Fokus satu soal setiap langkah'}</small>
            </span>
            <Icon name="arrow" size={17} />
          </button>
          <button
            className="uw-btn uw-btn-neutral play-mode-button"
            onClick={() => {
              setDifficulty(schoolLevel === 'sd' ? 'easy' : schoolLevel === 'sma-plus' ? 'hard' : 'medium');
              setMode('war_setup');
            }}
          >
            <Icon name="trophy" size={19} />
            <span>
              <strong>{t.warMode}</strong>
              <small>{lang === 'en' ? 'A bigger challenge' : 'Tantangan yang lebih besar'}</small>
            </span>
            <Icon name="arrow" size={17} />
          </button>
        </SetupCard>
      ) : mode === 'practice_setup' || mode === 'war_setup' ? (
        /* ══════════════ 2. SETUP (PRACTICE & WAR) ══════════════ */
        <div className="arithmetic-config blitz-setup">
          <div className="blitz-setup-header">
            <span className="blitz-level-pill">
              {schoolLevel === 'sma-plus'
                ? 'SMA+'
                : schoolLevel === 'universitas'
                  ? 'Universitas'
                  : schoolLevel.toUpperCase()}
            </span>
            <h3>
              {mode === 'war_setup'
                ? lang === 'en'
                  ? 'Question Set Settings'
                  : 'Pengaturan Paket Soal'
                : lang === 'en'
                  ? 'Practice Configuration'
                  : 'Pengaturan Latihan'}
            </h3>
          </div>

          {/* Checklist Topik */}
          <div className="blitz-card">
            <div className="blitz-card-head">
              <div>
                <strong>{lang === 'en' ? 'Topic Categories' : 'Kategori Materi'}</strong>
                <small className="blitz-count-tag">
                  {activeCategoryCount}/{levelCategoryList.length} {lang === 'en' ? 'selected' : 'dipilih'}
                </small>
              </div>
              <div className="blitz-link-actions">
                <button type="button" onClick={() => setAllCategories(true)}>
                  {t.selectAll}
                </button>
                <button type="button" onClick={() => setAllCategories(false)}>
                  {t.clearAll}
                </button>
              </div>
            </div>

            <div className="blitz-topic-grid">
              {levelCategoryList.map((item) => (
                <CategoryItem
                  key={item.key}
                  label={item.label}
                  checked={Boolean(categories[item.key])}
                  onChange={() => toggleCategory(item.key)}
                />
              ))}
            </div>
          </div>

          {/* Slider Jumlah Soal */}
          <div className="blitz-card">
            {mode === 'war_setup' ? (
              <div className="blitz-slider-block">
                <div className="blitz-slider-top">
                  <span className="blitz-slider-label">
                    <Icon name="trophy" size={16} />
                    {lang === 'en' ? 'Total Questions' : 'Total Jumlah Soal'}
                  </span>
                  <div className="blitz-slider-value">
                    <strong>{warPagesCount * 30}</strong>
                    <small>
                      ({warPagesCount} {lang === 'en' ? 'Pages × 30 Qs' : 'Halaman × 30 Soal'})
                    </small>
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  className="blitz-range"
                  value={warPagesCount}
                  onChange={(e) => setWarPagesCount(parseInt(e.target.value, 10))}
                />
                <div className="blitz-presets">
                  {[1, 2, 3, 5, 10].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`blitz-preset-btn ${warPagesCount === p ? 'is-active' : ''}`}
                      onClick={() => setWarPagesCount(p)}
                    >
                      {p * 30} {lang === 'en' ? 'Qs' : 'Soal'}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="blitz-slider-block">
                <div className="blitz-slider-top">
                  <span className="blitz-slider-label">
                    <Icon name="bolt" size={16} />
                    {lang === 'en' ? 'Practice Questions' : 'Jumlah Soal Latihan'}
                  </span>
                  <div className="blitz-slider-value">
                    <strong>{practiceQuestionsCount}</strong>
                    <small>{lang === 'en' ? 'questions' : 'soal'}</small>
                  </div>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  className="blitz-range"
                  value={practiceQuestionsCount}
                  onChange={(e) => setPracticeQuestionsCount(parseInt(e.target.value, 10))}
                />
                <div className="blitz-presets">
                  {[10, 20, 30, 50].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      className={`blitz-preset-btn ${practiceQuestionsCount === cnt ? 'is-active' : ''}`}
                      onClick={() => setPracticeQuestionsCount(cnt)}
                    >
                      {cnt} {lang === 'en' ? 'Qs' : 'Soal'}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="blitz-setup-footer">
            <button type="button" className="uw-btn uw-btn-neutral" onClick={() => setMode(null)}>
              {lang === 'en' ? 'Back' : 'Kembali'}
            </button>
            <button
              type="button"
              className="uw-btn uw-btn-primary"
              onClick={mode === 'war_setup' ? startWarMode : startPracticeMode}
            >
              {mode === 'war_setup'
                ? lang === 'en'
                  ? 'Start Question Set'
                  : 'Mulai Paket Soal'
                : lang === 'en'
                  ? 'Start Practice'
                  : 'Mulai Latihan'}
            </button>
          </div>
        </div>
      ) : mode === 'practice' ? (
        /* ══════════════ 3. MODE LATIHAN ══════════════ */
        <div className="blitz-practice-wrap">
          {practiceCount >= practiceQuestionsCount ? (
            <SoloEndCard
              heading={lang === 'en' ? 'PRACTICE COMPLETE!' : 'LATIHAN SELESAI!'}
              subtext={
                lang === 'en'
                  ? `Solved ${practiceQuestionsCount} problems successfully.`
                  : `Berhasil menyelesaikan ${practiceQuestionsCount} soal latihan.`
              }
              onBack={handleExit}
              onPlayAgain={startPracticeMode}
              playAgainLabel={lang === 'en' ? 'Practice Again' : 'Latihan Lagi'}
              lang={lang}
            />
          ) : (
            <div>
              {/* Header Progres & Streak */}
              <div className="blitz-practice-meta">
                <span className="blitz-progress-label">
                  {lang === 'en'
                    ? `Question ${practiceCount + 1} of ${practiceQuestionsCount}`
                    : `Soal ${practiceCount + 1} dari ${practiceQuestionsCount}`}
                </span>
                {practiceStreak >= 2 && (
                  <span className="blitz-streak-badge">
                    {lang === 'en' ? `${practiceStreak} streak` : `${practiceStreak} beruntun`}
                  </span>
                )}
              </div>

              <div className="blitz-progress-track" aria-hidden="true">
                <div
                  className="blitz-progress-fill"
                  style={{ width: `${Math.round((practiceCount / practiceQuestionsCount) * 100)}%` }}
                />
              </div>

              {practiceQuestion && (
                <form
                  className={`arithmetic-practice blitz-practice-card ${
                    practiceFeedback === 'correct'
                      ? 'is-correct'
                      : practiceFeedback === 'wrong'
                        ? 'is-wrong'
                        : ''
                  }`}
                  onSubmit={submitPractice}
                >
                  <div className="blitz-eq-display">
                    <span>{practiceQuestion.equation}</span>
                    <span className="blitz-eq-equals">= ?</span>
                  </div>

                  <div className="blitz-input-wrap">
                    <input
                      ref={practiceInputRef}
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      className="blitz-practice-input"
                      placeholder={lang === 'en' ? 'Type your answer' : 'Ketik jawaban Anda'}
                      value={practiceInput}
                      onChange={(e) => {
                        setPracticeInput(e.target.value);
                        if (practiceFeedback === 'wrong') setPracticeFeedback(null);
                      }}
                      disabled={practiceFeedback === 'correct'}
                    />
                    {practiceInput && practiceFeedback !== 'correct' && (
                      <button
                        type="button"
                        className="blitz-clear-input"
                        onClick={() => {
                          setPracticeInput('');
                          practiceInputRef.current?.focus();
                        }}
                        aria-label={lang === 'en' ? 'Clear answer' : 'Hapus jawaban'}
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {practiceFeedback && (
                    <div
                      className={`blitz-feedback-pill ${
                        practiceFeedback === 'correct' ? 'is-correct' : 'is-wrong'
                      }`}
                    >
                      {practiceFeedback === 'correct'
                        ? lang === 'en'
                          ? '✓ Correct!'
                          : '✓ Benar!'
                        : lang === 'en'
                          ? '✕ Incorrect, try again!'
                          : '✕ Belum tepat, coba lagi!'}
                    </div>
                  )}

                  <div className="blitz-practice-actions">
                    <button type="button" className="uw-btn uw-btn-neutral" onClick={handleExit}>
                      {t.quit}
                    </button>
                    <button
                      type="submit"
                      className="uw-btn uw-btn-primary"
                      disabled={!practiceInput.trim() || practiceFeedback === 'correct'}
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      ) : (
        /* ══════════════ 4. MODE ARENA (300 QUESTIONS WAR) ══════════════ */
        <div className="blitz-war-wrap">
          {/* Header Bar Arena */}
          <div className="blitz-war-header">
            <div className="blitz-war-title">
              <div className="blitz-war-page-badge">
                {lang === 'en' ? 'PAGE' : 'HALAMAN'} {currentPageIdx + 1} / {pages.length}
              </div>
              <span className="blitz-war-range">
                {lang === 'en' ? 'Questions' : 'Soal'} {currentPageIdx * 30 + 1}–{currentPageIdx * 30 + 30}
              </span>
              {!isCompleted && (
                <span className={`blitz-war-filled ${filledInCurrentPage === 30 ? 'is-ready' : ''}`}>
                  {lang === 'en' ? `Filled ${filledInCurrentPage}/30` : `Terisi ${filledInCurrentPage}/30`}
                </span>
              )}
            </div>

            <div className="blitz-war-timer">
              <Icon name="clock" size={18} />
              <span>{formatTime(timer)}</span>
            </div>
          </div>

          {/* Stepper Halaman (1..N) */}
          {pages.length > 1 && !isCompleted && (
            <div className="blitz-page-stepper" aria-label={lang === 'en' ? 'Page progress' : 'Progres halaman'}>
              {pages.map((_, pIdx) => {
                const isDone = pIdx < currentPageIdx || isCompleted;
                const isCurrent = pIdx === currentPageIdx && !isCompleted;
                return (
                  <span
                    key={pIdx}
                    className={`blitz-step-pill ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}
                  >
                    {isDone ? '✓' : pIdx + 1}
                  </span>
                );
              })}
            </div>
          )}

          {/* Banner Penalti dengan Countdown Bar */}
          {penaltyTime > 0 && (
            <div className="blitz-penalty-banner" role="alert">
              <div className="blitz-penalty-text">
                {lang === 'en'
                  ? `Wrong answers detected! Inputs locked for ${penaltyTime}s`
                  : `Ada jawaban salah! Input terkunci ${penaltyTime} detik`}
              </div>
              <div className="blitz-penalty-bar" aria-hidden="true">
                <div className="blitz-penalty-fill" style={{ width: `${(penaltyTime / 10) * 100}%` }} />
              </div>
            </div>
          )}

          {isCompleted ? (
            /* Halaman Tamat Arena */
            <div style={{ textAlign: 'center' }}>
              <SoloEndCard
                heading={lang === 'en' ? 'QUESTION SET COMPLETE!' : 'PAKET SOAL SELESAI!'}
                subtext={
                  lang === 'en'
                    ? `You finished all ${totalWarQuestions} arithmetic problems in ${formatTime(timer)} with ${totalErrorsEncountered} error penalties.`
                    : `Anda menyelesaikan seluruh ${totalWarQuestions} soal hitungan dalam waktu ${formatTime(timer)} dengan total ${totalErrorsEncountered} penalti kesalahan.`
                }
                onBack={handleExit}
                onPlayAgain={startWarMode}
                playAgainLabel={lang === 'en' ? 'Restart question set' : 'Ulang paket soal'}
                lang={lang}
                stats={[
                  { label: lang === 'en' ? 'Total Time' : 'Total Waktu', value: formatTime(timer) },
                  { label: lang === 'en' ? 'Speed' : 'Kecepatan', value: `${questionsPerMin} ${lang === 'en' ? 'Q/min' : 'soal/mnt'}` },
                  { label: lang === 'en' ? 'Penalties' : 'Penalti', value: totalErrorsEncountered },
                ]}
              />
            </div>
          ) : (
            /* Grid 30 Soal per Halaman */
            <div>
              <div ref={gridContainerRef} className="arithmetic-question-grid blitz-q-grid">
                {pages[currentPageIdx]?.map((q, idx) => {
                  const key = `${currentPageIdx}_${idx}`;
                  const val = userAnswers[key] || '';
                  const isFilled = String(val).trim().length > 0;
                  const isChecked = pageResults[currentPageIdx]?.checked;
                  const isWrong = isChecked && normalizeAns(val) !== normalizeAns(q.answer);

                  return (
                    <div
                      key={idx}
                      className={`blitz-q-card ${isWrong ? 'is-wrong' : isFilled ? 'is-filled' : ''}`}
                    >
                      <div className="blitz-q-left">
                        <span className="blitz-q-num">#{idx + 1}</span>
                        <span className="blitz-q-eq" title={q.equation}>
                          {q.equation}
                        </span>
                      </div>

                      <input
                        ref={(el) => (inputsRef.current[idx] = el)}
                        aria-label={`${lang === 'en' ? 'Answer' : 'Jawaban'} ${idx + 1}: ${q.equation}`}
                        data-wrong={isWrong ? 'true' : 'false'}
                        type="text"
                        inputMode="text"
                        autoComplete="off"
                        disabled={penaltyTime > 0}
                        value={val}
                        className="blitz-q-input"
                        onChange={(e) => handleWarInput(currentPageIdx, idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Panel Bawah Arena */}
              <div className="blitz-war-footer">
                <button type="button" className="uw-btn uw-btn-neutral" onClick={handleExit}>
                  {lang === 'en' ? 'Surrender / Exit' : 'Menyerah / Keluar'}
                </button>

                <div className="blitz-war-submit-group">
                  {pageResults[currentPageIdx]?.checked && pageResults[currentPageIdx].errorsCount > 0 && (
                    <span className="blitz-error-summary">
                      {pageResults[currentPageIdx].errorsCount}{' '}
                      {lang === 'en' ? 'errors on this page' : 'jawaban salah'}
                    </span>
                  )}

                  {filledInCurrentPage < 30 && penaltyTime === 0 && (
                    <span className="blitz-unfilled-hint">
                      {lang === 'en'
                        ? `${30 - filledInCurrentPage} empty`
                        : `${30 - filledInCurrentPage} kosong`}
                    </span>
                  )}

                  <button
                    type="button"
                    className="uw-btn uw-btn-primary blitz-submit-page-btn"
                    onClick={checkWarPage}
                    disabled={penaltyTime > 0}
                  >
                    {lang === 'en' ? `Submit Page ${currentPageIdx + 1}` : `Kirim Halaman ${currentPageIdx + 1}`}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </GameScreen>
  );
}

// Komponen Pembantu Item Checkbox
function CategoryItem({ label, checked, onChange }) {
  return (
    <label className={`arithmetic-topic blitz-topic-card ${checked ? 'is-checked' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}
