import React, { useEffect, useRef, useState } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { gameTimeout } from '../utils/sessionClock.js';
import { currentUniversityVariant, shuffleValues } from '../utils/universityGameplay.js';
import { extendSequence, sequenceAnswer } from '../utils/newGameRules.js';

const SEQUENCE_STYLES = `
.seq-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 540px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD RONDE, NYAWA & STATUS FASE ──────────────────────────────────────── */
.seq-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.seq-hud-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.seq-round-dots {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.seq-round-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.seq-round-dot.is-done {
  background: #10b981;
}

.seq-round-dot.is-current {
  background: #6366f1;
  transform: scale(1.22);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.22);
}

.seq-hud-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.seq-lives-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #e2e8f0);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--uw-text, #334155);
}

.seq-heart {
  font-size: 0.96rem;
  line-height: 1;
}

.seq-heart.is-alive {
  color: #ef4444;
}

.seq-heart.is-lost {
  color: #cbd5e1;
}

.seq-variant-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: #fffbeb;
  border: 1px solid #fcd34d;
  color: #b45309;
  font-size: 0.76rem;
  font-weight: 700;
}

/* ─── BANNER FASE & PELACAK LANGKAH URUTAN ────────────────────────────────── */
.seq-phase-card {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1.5px solid var(--uw-border, #e2e8f0);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.seq-phase-card.is-preview {
  background: #eef2ff;
  border-color: #a5b4fc;
}

.seq-phase-card.is-playing {
  background: #f8fafc;
  border-color: #cbd5e1;
}

.seq-phase-card.is-correct {
  background: #ecfdf5;
  border-color: #6ee7b7;
}

.seq-phase-card.is-wrong {
  background: #fef2f2;
  border-color: #fca5a5;
  animation: seqShake 0.3s ease;
}

@keyframes seqShake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.seq-phase-top {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.seq-phase-tag {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.seq-phase-card.is-preview .seq-phase-tag {
  background: #6366f1;
  color: #ffffff;
}

.seq-phase-card.is-playing .seq-phase-tag {
  background: #0f172a;
  color: #ffffff;
}

.seq-phase-card.is-correct .seq-phase-tag {
  background: #10b981;
  color: #ffffff;
}

.seq-phase-card.is-wrong .seq-phase-tag {
  background: #ef4444;
  color: #ffffff;
}

.seq-phase-text {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--uw-text, #1e293b);
}

/* Pelacak Titik Langkah */
.seq-step-track {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.seq-step-node {
  width: 22px;
  height: 8px;
  border-radius: 999px;
  background: #cbd5e1;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.seq-step-node.is-past {
  background: #818cf8;
}

.seq-step-node.is-lit {
  background: #4f46e5;
  transform: scaleY(1.35);
  box-shadow: 0 0 8px rgba(79, 70, 229, 0.55);
}

.seq-step-node.is-done {
  background: #10b981;
}

.seq-step-node.is-next {
  background: #38bdf8;
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.28);
}

/* ─── BINGKAI & PAPAN TOMBOL URUTAN ───────────────────────────────────────── */
.seq-board-shell {
  width: 100%;
  padding: 16px;
  border-radius: 22px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2.5px solid #334155;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.26);
  box-sizing: border-box;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.seq-board-shell.is-preview {
  border-color: #6366f1;
  box-shadow: 0 14px 30px rgba(79, 70, 229, 0.25);
}

.seq-board-shell .sequence-board {
  display: grid;
  grid-template-columns: repeat(var(--keys, 3), minmax(0, 1fr));
  gap: 10px;
  width: 100%;
  margin: 0;
  outline: none;
  user-select: none;
}

.seq-board-shell .sequence-board:focus-visible {
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.45);
  border-radius: 14px;
}

/* Tombol Angka */
.seq-board-shell .seq-key {
  position: relative;
  width: 100%;
  aspect-ratio: 1.12 / 1;
  min-height: 76px;
  padding: 8px;
  border-radius: 14px;
  border: 2px solid color-mix(in srgb, var(--seq-color, #6366f1) 45%, #334155);
  border-bottom-width: 4px;
  background: linear-gradient(180deg, #1e293b 0%, #131c2e 100%);
  color: #f8fafc;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  overflow: hidden;
  box-sizing: border-box;
  transition:
    transform 0.11s ease,
    background 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease,
    opacity 0.16s ease;
}

/* Strip Aksen Warna Atas */
.seq-key-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: var(--seq-color, #6366f1);
  opacity: 0.85;
  pointer-events: none;
}

.seq-key-num {
  position: relative;
  z-index: 2;
  font-size: clamp(1.35rem, 4.4vw, 1.85rem);
  font-weight: 900;
  line-height: 1;
}

.seq-key-tag {
  position: relative;
  z-index: 2;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.25);
  font-family: inherit;
  font-size: 0.62rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #ffffff;
}

.seq-board-shell .seq-key:hover:not(:disabled) {
  transform: translateY(-2px);
  border-color: var(--seq-color, #818cf8);
  background: linear-gradient(180deg, #27354d 0%, #1a263b 100%);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
}

.seq-board-shell .seq-key:active:not(:disabled) {
  transform: translateY(1px) scale(0.96);
  border-bottom-width: 2px;
}

.seq-board-shell .seq-key:disabled {
  cursor: default;
}

.seq-board-shell.is-preview .seq-key:not([data-highlighted='true']) {
  opacity: 0.6;
}

/* Status Menyala saat Pratinjau */
.seq-board-shell .seq-key[data-highlighted='true'] {
  opacity: 1;
  background: var(--seq-color, #6366f1);
  border-color: #ffffff;
  border-bottom-color: rgba(15, 23, 42, 0.35);
  color: #ffffff;
  transform: scale(1.04);
  z-index: 3;
  box-shadow:
    0 0 24px color-mix(in srgb, var(--seq-color, #6366f1) 75%, transparent),
    inset 0 2px 6px rgba(255, 255, 255, 0.45);
}

.seq-flash-ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.42) 0%, transparent 72%);
  pointer-events: none;
  animation: seqKeyPulse 0.36s ease-out;
}

@keyframes seqKeyPulse {
  0% { opacity: 1; transform: scale(0.76); }
  100% { opacity: 0; transform: scale(1.18); }
}

/* Kilas Umpan Balik saat Pemain Menekan Tombol */
.seq-board-shell .seq-key.is-hit-ok {
  background: linear-gradient(145deg, #22c55e 0%, #15803d 100%);
  border-color: #bbf7d0;
  box-shadow: 0 0 18px rgba(34, 197, 94, 0.55);
  transform: scale(0.97);
}

.seq-board-shell .seq-key.is-hit-wrong {
  background: linear-gradient(145deg, #f87171 0%, #dc2626 100%);
  border-color: #fecaca;
  box-shadow: 0 0 18px rgba(239, 68, 68, 0.6);
  animation: seqShake 0.28s ease;
}

.seq-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

@media (max-width: 480px) {
  .seq-board-shell {
    padding: 10px;
    border-radius: 18px;
  }

  .seq-board-shell .sequence-board {
    gap: 7px;
  }

  .seq-board-shell .seq-key {
    min-height: 64px;
    border-radius: 12px;
  }
}
`;

const KEY_COLORS = [
  '#ef4444', // 1
  '#3b82f6', // 2
  '#10b981', // 3
  '#f59e0b', // 4
  '#8b5cf6', // 5
  '#ec4899', // 6
  '#06b6d4', // 7
  '#f97316', // 8
  '#84cc16', // 9
  '#6366f1', // 10
];

export function GameSequenceRecall(props) {
  const g = useExtra('sequence');
  const { config, data, setData, challenge, copy, random } = g;
  const inputRef = useRef(null);
  const flashTimerRef = useRef(null);
  const [pressedFeedback, setPressedFeedback] = useState(null);

  const start = () => {
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setPressedFeedback(null);
    let sequence = [];
    for (let i = 0; i < config.start; i++) sequence = extendSequence(sequence, config.symbols, random);
    setData({
      ...initial(),
      phase: 'preview',
      sequence,
      previewStep: -1,
      progress: 0,
      round: 1,
      lives: 3,
      order: Array.from({ length: config.symbols }, (_, i) => i + 1),
    });
  };

  useEffect(
    () => () => {
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    },
    []
  );

  useEffect(() => {
    if (data.phase !== 'preview') return undefined;
    const timer = gameTimeout(
      () =>
        setData((old) => {
          if (old.previewStep + 1 < old.sequence.length) return { ...old, previewStep: old.previewStep + 1 };
          return {
            ...old,
            phase: 'playing',
            progress: 0,
            order:
              currentUniversityVariant('sequence') === 'shuffled-sequence'
                ? shuffleValues(old.order, random)
                : old.order,
          };
        }),
      config.beat
    );
    return () => clearTimeout(timer);
  }, [data.phase, data.previewStep, config.beat, random, setData]);

  useEffect(() => {
    if (data.phase !== 'feedback') return undefined;
    const timer = gameTimeout(
      () =>
        setData((old) => ({
          ...old,
          phase: 'preview',
          previewStep: -1,
          progress: 0,
          message: '',
          round: old.correct ? old.round + 1 : old.round,
          sequence: old.correct ? extendSequence(old.sequence, config.symbols, random) : old.sequence,
        })),
      750
    );
    return () => clearTimeout(timer);
  }, [data.phase, config.symbols, random, setData]);

  useEffect(() => {
    if (data.phase === 'playing') inputRef.current?.focus({ preventScroll: true });
  }, [data.phase]);

  const triggerPressFlash = (number, ok) => {
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setPressedFeedback({ number, ok, id: Date.now() });
    flashTimerRef.current = gameTimeout(() => setPressedFeedback(null), 260);
  };

  const press = (number) => {
    if (data.phase !== 'playing') return;
    const expected = sequenceAnswer(data.sequence, config.symbols, challenge.id);
    if (number !== expected[data.progress]) {
      triggerPressFlash(number, false);
      const next = {
        ...data,
        lives: data.lives - 1,
        message: copy('Urutan belum tepat. Amati kembali.', 'Incorrect sequence. Watch again.'),
        correct: false,
      };
      setData(
        next.lives === 0
          ? finish(next, 'loss', copy('Tiga nyawa terpakai.', 'All three lives used.'))
          : { ...next, phase: 'feedback' }
      );
      return;
    }

    triggerPressFlash(number, true);
    const next = { ...data, progress: data.progress + 1 };
    setData(
      next.progress === expected.length
        ? data.round === config.rounds
          ? finish(next, 'completed', copy('Semua urutan berhasil diingat.', 'Every sequence was recalled.'))
          : { ...next, phase: 'feedback', correct: true, message: copy('Ronde selesai!', 'Round complete!') }
        : next
    );
  };

  const isShuffledVariant = currentUniversityVariant('sequence') === 'shuffled-sequence';
  const seqLength = data.sequence?.length || 0;
  const maxLives = 3;

  const phaseCardClass =
    data.phase === 'preview'
      ? 'is-preview'
      : data.phase === 'feedback'
        ? data.correct
          ? 'is-correct'
          : 'is-wrong'
        : 'is-playing';

  const phaseTagLabel =
    data.phase === 'preview'
      ? copy('Amati', 'Watch')
      : data.phase === 'feedback'
        ? data.correct
          ? copy('Benar', 'Correct')
          : copy('Ulangi', 'Retry')
        : copy('Giliranmu', 'Your Turn');

  const keyHintRange =
    config.symbols >= 10
      ? copy('Keyboard: tombol 1–9 dan 0 (untuk 10).', 'Keyboard: keys 1–9 and 0 (for 10).')
      : copy(`Keyboard: tekan angka 1–${config.symbols}.`, `Keyboard: press keys 1–${config.symbols}.`);

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.sequence
          ? [
              { label: copy('Ronde', 'Round'), value: `${data.round}/${config.rounds}` },
              { label: copy('Nyawa', 'Lives'), value: data.lives },
            ]
          : []
      }
    >
      <style>{SEQUENCE_STYLES}</style>

      {data.sequence && (
        <div className="seq-stage">
          {/* HUD Progres Ronde, Nyawa & Variasi */}
          <div className="seq-hud">
            <div className="seq-hud-row">
              <div className="seq-round-dots" aria-label={copy('Progres ronde', 'Round progress')}>
                {Array.from({ length: config.rounds }, (_, idx) => {
                  const rNum = idx + 1;
                  const dotState = rNum < data.round ? 'is-done' : rNum === data.round ? 'is-current' : '';
                  return <span key={rNum} className={`seq-round-dot ${dotState}`} />;
                })}
              </div>

              <div className="seq-hud-right">
                {isShuffledVariant && (
                  <span className="seq-variant-chip">
                    {copy('⇄ Posisi tombol diacak', '⇄ Buttons shuffle')}
                  </span>
                )}
                <span className="seq-lives-pill" aria-label={copy(`Nyawa: ${data.lives}`, `Lives: ${data.lives}`)}>
                  <span>{copy('Nyawa', 'Lives')}</span>
                  {Array.from({ length: maxLives }, (_, idx) => (
                    <span
                      key={idx}
                      className={`seq-heart ${idx < data.lives ? 'is-alive' : 'is-lost'}`}
                      aria-hidden="true"
                    >
                      ♥
                    </span>
                  ))}
                </span>
              </div>
            </div>

            {/* Banner Status Fase & Pelacak Langkah */}
            <div className={`seq-phase-card ${phaseCardClass}`} role="status">
              <div className="seq-phase-top">
                <span className="seq-phase-tag">{phaseTagLabel}</span>
                <p className="extra-instruction seq-phase-text">
                  {data.phase === 'preview'
                    ? copy(
                        `Amati urutan tombol (${Math.max(0, data.previewStep + 1)}/${seqLength}).`,
                        `Watch the highlighted buttons (${Math.max(0, data.previewStep + 1)}/${seqLength}).`
                      )
                    : data.phase === 'feedback'
                      ? data.message
                      : copy(
                          `Ulangi urutan: ${data.progress || 0}/${seqLength}.`,
                          `Repeat the sequence: ${data.progress || 0}/${seqLength}.`
                        )}
                </p>
              </div>

              <div className="seq-step-track" aria-hidden="true">
                {Array.from({ length: seqLength }, (_, idx) => {
                  let stepClass = '';
                  if (data.phase === 'preview') {
                    if (idx === data.previewStep) stepClass = 'is-lit';
                    else if (idx < data.previewStep) stepClass = 'is-past';
                  } else if (data.phase === 'playing') {
                    if (idx < (data.progress || 0)) stepClass = 'is-done';
                    else if (idx === (data.progress || 0)) stepClass = 'is-next';
                  } else if (data.phase === 'feedback' && data.correct) {
                    stepClass = 'is-done';
                  }
                  return <span key={idx} className={`seq-step-node ${stepClass}`} />;
                })}
              </div>
            </div>
          </div>

          {/* Papan Tombol Urutan */}
          <div className={`seq-board-shell ${data.phase === 'preview' ? 'is-preview' : ''}`}>
            <div
              ref={inputRef}
              tabIndex={0}
              className="sequence-board"
              style={{ '--keys': config.symbols > 6 ? 4 : 3 }}
              role="group"
              aria-label={copy('Tombol urutan', 'Sequence buttons')}
              onKeyDown={(e) => {
                const value = e.key === '0' ? 10 : Number(e.key);
                if (Number.isInteger(value) && value > 0 && value <= config.symbols) {
                  e.preventDefault();
                  press(value);
                }
              }}
            >
              {data.order?.map((number) => {
                const isHighlighted = data.phase === 'preview' && data.sequence[data.previewStep] === number;
                const isHit = pressedFeedback?.number === number;
                const keyColor = KEY_COLORS[(number - 1) % KEY_COLORS.length];

                const keyClasses = [
                  'seq-key',
                  isHit ? (pressedFeedback.ok ? 'is-hit-ok' : 'is-hit-wrong') : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={number}
                    data-sequence-number={number}
                    data-highlighted={isHighlighted}
                    className={keyClasses}
                    style={{ '--seq-color': keyColor }}
                    disabled={data.phase !== 'playing'}
                    aria-label={String(number)}
                    onClick={() => press(number)}
                  >
                    <span className="seq-key-accent" aria-hidden="true" />
                    {isHighlighted && (
                      <span key={`flash-${data.previewStep}`} className="seq-flash-ring" aria-hidden="true" />
                    )}
                    <span className="seq-key-num">{number}</span>
                    {isHighlighted && <small className="seq-key-tag">{copy('INGAT', 'REMEMBER')}</small>}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="seq-hint">{keyHintRange}</p>
        </div>
      )}
    </ExtraFrame>
  );
}

export default GameSequenceRecall;
