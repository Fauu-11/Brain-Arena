import React, { useCallback, useEffect, useMemo } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { currentUniversityVariant } from '../utils/universityGameplay.js';
import { WORDLE_WORDS_EN, WORDLE_WORDS_ID, wordleFeedback } from '../utils/newGames2.js';

const WORDLE_STYLES = `
.wd-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 540px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD PERCOBAAN & VARIASI UNIVERSITAS ─────────────────────────────────── */
.wd-hud-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
}

.wd-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #f8fafc);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #475569);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.wd-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.wd-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.wd-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

/* ─── PAPAN UBIN WORDLE 5×N ───────────────────────────────────────────────── */
.wd-board-shell {
  width: 100%;
  max-width: 348px;
  padding: 14px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid #334155;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.24);
  display: flex;
  flex-direction: column;
  gap: 7px;
  box-sizing: border-box;
  user-select: none;
}

.wd-board-shell .wordle-history {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.wd-board-shell .wordle-history li,
.wd-preview-row {
  display: grid;
  grid-template-columns: 24px 1fr;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0;
}

.wd-row-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.72rem;
  font-weight: 800;
  color: #64748b;
  text-align: right;
}

.wd-preview-row.is-active .wd-row-num {
  color: #38bdf8;
}

.wd-board-shell .wordle-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.wd-tile {
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(1.15rem, 4.2vw, 1.55rem);
  font-weight: 900;
  line-height: 1;
  text-transform: uppercase;
  box-sizing: border-box;
  transition: transform 0.14s ease, background-color 0.25s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

/* Ubin Riwayat Terkirim */
.wd-tile.is-submitted {
  color: #ffffff;
  border: 2px solid rgba(255, 255, 255, 0.18);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  animation: wdTileFlip 0.26s ease-out both;
}

.wd-tile.is-faded {
  opacity: 0.78;
  border-style: dashed;
  border-color: rgba(255, 255, 255, 0.22);
}

@keyframes wdTileFlip {
  0% { transform: scale(0.88) rotateX(45deg); opacity: 0.75; }
  65% { transform: scale(1.04) rotateX(0deg); opacity: 1; }
  100% { transform: scale(1) rotateX(0deg); opacity: 1; }
}

/* Ubin Baris Aktif */
.wd-tile.is-draft {
  background: rgba(255, 255, 255, 0.06);
  border: 2px solid #475569;
  color: #f8fafc;
}

.wd-tile.is-draft.has-letter {
  background: #1e293b;
  border-color: #38bdf8;
  color: #ffffff;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.22);
  animation: wdPop 0.14s ease-out;
}

.wd-tile.is-draft.is-cursor {
  border-color: #facc15;
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.28);
}

@keyframes wdPop {
  0% { transform: scale(0.88); }
  65% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

/* Ubin Baris Kosong Tersisa */
.wd-tile.is-empty {
  background: rgba(15, 23, 42, 0.55);
  border: 1.5px solid rgba(71, 85, 105, 0.45);
  color: transparent;
}

/* ─── FORM INPUT TEKS ─────────────────────────────────────────────────────── */
.wd-stage .code-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: 390px;
}

.wd-stage .code-form label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.wd-stage .code-form input {
  flex: 1;
  min-width: 160px;
  height: 44px;
  padding: 0 14px;
  border-radius: 12px;
  border: 2px solid var(--uw-border, #cbd5e1);
  background: var(--uw-surface-strong, #ffffff);
  color: var(--uw-text, #0f172a);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 0.35em;
  text-align: center;
  text-transform: uppercase;
  box-sizing: border-box;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.wd-stage .code-form input:focus {
  outline: none;
  border-color: var(--uw-primary, #4f46e5);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.16);
}

.wd-stage .code-form button {
  height: 44px;
  padding: 0 20px;
  border-radius: 12px;
  font-weight: 800;
}

.wd-stage .code-form button:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

/* ─── KEYBOARD QWERTY VIRTUAL ─────────────────────────────────────────────── */
.wd-keyboard {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  user-select: none;
}

.wd-kb-row {
  display: flex;
  justify-content: center;
  gap: 5px;
}

.wd-key {
  flex: 1;
  max-width: 44px;
  height: 44px;
  padding: 0 4px;
  border-radius: 9px;
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.92rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.08s ease, background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.wd-key:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: #94a3b8;
}

.wd-key:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.wd-key:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.wd-key.is-wide {
  flex: 1.55;
  max-width: 74px;
  font-family: inherit;
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

.wd-key.is-enter {
  background: var(--uw-primary, #4f46e5);
  border-color: #3730a3;
  color: #ffffff;
}

.wd-key.is-del {
  background: #fef2f2;
  border-color: #fecaca;
  color: #b91c1c;
  font-size: 1rem;
}

/* Status Warna Huruf Keyboard */
.wd-key.st-correct {
  background: #3d9b5f;
  border-color: #2b7546;
  color: #ffffff;
}

.wd-key.st-present {
  background: #d9a441;
  border-color: #b08027;
  color: #ffffff;
}

.wd-key.st-absent {
  background: #64748b;
  border-color: #475569;
  color: #e2e8f0;
  opacity: 0.72;
}

/* ─── LEGENDA & PESAN PERINGATAN ──────────────────────────────────────────── */
.wd-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--uw-text-muted, #64748b);
}

.wd-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.wd-legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  display: inline-block;
}

.wd-alert {
  margin: 4px auto 0;
  max-width: 460px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 440px) {
  .wd-board-shell {
    padding: 10px;
    border-radius: 16px;
  }

  .wd-kb-row {
    gap: 4px;
  }

  .wd-key {
    height: 40px;
    font-size: 0.84rem;
    border-radius: 7px;
  }
}
`;

const COLORS = {
  correct: '#3d9b5f',
  present: '#d9a441',
  absent: '#8a8a96',
};

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const STATUS_PRIORITY = { absent: 1, present: 2, correct: 3 };

export function GameWordle(props) {
  const g = useExtra('wordle');
  const { config, data, setData, challenge, copy, random, lang } = g;

  const variant = currentUniversityVariant('wordle');

  const start = () => {
    const list = (lang === 'en' ? WORDLE_WORDS_EN : WORDLE_WORDS_ID).filter(
      (w) => w.length === 5 && (currentUniversityVariant('wordle') !== 'distinct-wordle' || new Set(w).size === 5)
    );
    const secret = list[Math.floor(random() * list.length)];
    setData({
      ...initial(),
      phase: 'playing',
      secret,
      guess: '',
      history: [],
      attempts: currentUniversityVariant('wordle') === 'limited-wordle' ? 4 : config.attempts,
    });
  };

  const submitGuess = useCallback(() => {
    if (data.phase !== 'playing' || !data.guess || data.guess.length !== 5) return;
    const feedback = wordleFeedback(data.secret, data.guess);
    const history = [...data.history, { guess: data.guess, feedback, time: challenge.seconds }];
    const next = { ...data, history, guess: '', message: '' };
    setData(
      data.guess === data.secret
        ? finish(next, 'completed', copy(`Kata ditemukan: ${data.secret}.`, `Word found: ${data.secret}.`))
        : history.length >= data.attempts
          ? finish(
              next,
              'loss',
              copy(`Kesempatan habis. Kata: ${data.secret}`, `No attempts left. Word: ${data.secret}`)
            )
          : next
    );
  }, [data, setData, challenge.seconds, copy]);

  const submit = (event) => {
    event.preventDefault();
    submitGuess();
  };

  const input = useCallback(
    (value) => {
      if (data.phase !== 'playing') return;
      setData({
        ...data,
        guess: value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5),
        message: '',
      });
    },
    [data, setData]
  );

  const pressKey = useCallback(
    (key) => {
      if (data.phase !== 'playing') return;
      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACK') {
        input((data.guess || '').slice(0, -1));
      } else if ((data.guess || '').length < 5) {
        input(`${data.guess || ''}${key}`);
      }
    },
    [data.phase, data.guess, submitGuess, input]
  );

  // Dukungan keyboard fisik langsung saat fokus tidak berada di kolom teks
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        submitGuess();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        pressKey('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        pressKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, submitGuess, pressKey]);

  // Peta status huruf keyboard (tidak membocorkan warna baris yang sudah memudar pada fading-wordle)
  const keyStates = useMemo(() => {
    const map = {};
    if (!data.history) return map;
    data.history.forEach((row) => {
      const faded = challenge.id === 'fading-wordle' && challenge.seconds - row.time >= 5;
      if (faded) return;
      row.guess.split('').forEach((letter, idx) => {
        const st = row.feedback[idx];
        if (!map[letter] || STATUS_PRIORITY[st] > STATUS_PRIORITY[map[letter]]) {
          map[letter] = st;
        }
      });
    });
    return map;
  }, [data.history, challenge.id, challenge.seconds]);

  const history = data.history || [];
  const totalAttempts = data.attempts || config.attempts || 6;
  const guess = data.guess || '';
  const showActiveRow = data.phase === 'playing' && history.length < totalAttempts;
  const emptyRowsCount = Math.max(0, totalAttempts - history.length - (showActiveRow ? 1 : 0));
  const attemptsLeft = Math.max(0, totalAttempts - history.length);

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.history
          ? [{ label: copy('Percobaan', 'Attempts'), value: `${history.length}/${totalAttempts}` }]
          : []
      }
    >
      <style>{WORDLE_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Tebak kata lima huruf. Hijau berarti tepat, kuning berarti ada tapi salah posisi, abu-abu berarti tidak ada.',
          'Guess the five-letter word. Green is exact, yellow is in the word but misplaced, gray is absent.'
        )}
      </p>

      {data.history && (
        <div className="wd-stage">
          {/* HUD Sisa Percobaan & Variasi Universitas */}
          <div className="wd-hud-row">
            <span className={`wd-chip ${attemptsLeft <= 1 && data.phase === 'playing' ? 'is-danger' : ''}`}>
              {copy(`Sisa percobaan: ${attemptsLeft}/${totalAttempts}`, `Attempts left: ${attemptsLeft}/${totalAttempts}`)}
            </span>

            {variant === 'distinct-wordle' && (
              <span className="wd-chip is-info">
                {copy('✦ 5 huruf unik tanpa pengulangan', '✦ 5 distinct letters')}
              </span>
            )}
            {variant === 'limited-wordle' && (
              <span className="wd-chip is-warn">
                {copy('⚡ Mode Ketat: maks 4 tebakan', '⚡ Tight Limit: max 4 guesses')}
              </span>
            )}
            {challenge.id === 'fading-wordle' && (
              <span className="wd-chip is-warn">
                {copy('◌ Warna petunjuk memudar setelah 5d', '◌ Tile colours fade after 5s')}
              </span>
            )}
          </div>

          {/* Papan Utama Wordle (Riwayat + Baris Aktif + Baris Tersisa) */}
          <div className="wd-board-shell">
            <ol className="wordle-history" aria-label={copy('Riwayat tebakan sesi ini', 'Guesses this session')}>
              {history.map((row, i) => {
                const isFaded = challenge.id === 'fading-wordle' && challenge.seconds - row.time >= 5;
                return (
                  <li key={i}>
                    <span className="wd-row-num">#{i + 1}</span>
                    <span className="wordle-row">
                      {row.guess.split('').map((letter, j) => (
                        <b
                          key={j}
                          className={`wd-tile is-submitted ${isFaded ? 'is-faded' : ''}`}
                          style={{
                            background: isFaded ? COLORS.absent : COLORS[row.feedback[j]],
                            animationDelay: `${j * 45}ms`,
                          }}
                        >
                          {letter}
                        </b>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ol>

            {showActiveRow && (
              <div className="wd-preview-row is-active" aria-hidden="true">
                <span className="wd-row-num">#{history.length + 1}</span>
                <span className="wordle-row">
                  {Array.from({ length: 5 }, (_, j) => {
                    const ch = guess[j] || '';
                    const isCursor = j === guess.length;
                    return (
                      <span
                        key={j}
                        className={`wd-tile is-draft ${ch ? 'has-letter' : ''} ${isCursor ? 'is-cursor' : ''}`}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              </div>
            )}

            {Array.from({ length: emptyRowsCount }, (_, idx) => {
              const rowNumber = history.length + (showActiveRow ? 2 : 1) + idx;
              return (
                <div key={`empty-${idx}`} className="wd-preview-row" aria-hidden="true">
                  <span className="wd-row-num">#{rowNumber}</span>
                  <span className="wordle-row">
                    {Array.from({ length: 5 }, (_, j) => (
                      <span key={j} className="wd-tile is-empty" />
                    ))}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Form Input Teks (Aksesibilitas & Ketik Cepat) */}
          <form className="code-form" onSubmit={submit}>
            <label htmlFor="wordle-guess">{copy('Tebakan kata', 'Word guess')}</label>
            <input
              id="wordle-guess"
              autoComplete="off"
              spellCheck={false}
              maxLength={5}
              value={guess}
              disabled={data.phase !== 'playing'}
              onChange={(e) => input(e.target.value)}
              placeholder="·····"
            />
            <button type="submit" className="ba-button primary" disabled={data.phase !== 'playing' || guess.length !== 5}>
              {copy('Periksa kata', 'Check word')}
            </button>
          </form>

          {data.message && (
            <p className="wd-alert" role="alert">
              {data.message}
            </p>
          )}

          {/* Keyboard QWERTY Virtual */}
          <div className="wd-keyboard" role="group" aria-label={copy('Keyboard huruf', 'Letter keyboard')}>
            {KEYBOARD_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="wd-kb-row">
                {row.map((key) => {
                  const isEnter = key === 'ENTER';
                  const isBack = key === 'BACK';
                  const state = !isEnter && !isBack ? keyStates[key] : null;
                  const disabled =
                    data.phase !== 'playing' ||
                    (isEnter && guess.length !== 5) ||
                    (isBack && guess.length === 0);

                  const keyClasses = [
                    'wd-key',
                    isEnter || isBack ? 'is-wide' : '',
                    isEnter ? 'is-enter' : '',
                    isBack ? 'is-del' : '',
                    state ? `st-${state}` : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      type="button"
                      key={key}
                      className={keyClasses}
                      disabled={disabled}
                      aria-label={
                        isEnter
                          ? copy('Periksa kata', 'Submit word')
                          : isBack
                            ? copy('Hapus huruf', 'Delete letter')
                            : key
                      }
                      onClick={() => pressKey(key)}
                    >
                      {isEnter ? copy('CEK', 'GO') : isBack ? '⌫' : key}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legenda Warna */}
          <div className="wd-legend" aria-hidden="true">
            <span className="wd-legend-item">
              <i className="wd-legend-dot" style={{ background: COLORS.correct }} />
              {copy('Posisi tepat', 'Exact')}
            </span>
            <span className="wd-legend-item">
              <i className="wd-legend-dot" style={{ background: COLORS.present }} />
              {copy('Salah posisi', 'Misplaced')}
            </span>
            <span className="wd-legend-item">
              <i className="wd-legend-dot" style={{ background: COLORS.absent }} />
              {copy('Tidak ada', 'Absent')}
            </span>
          </div>
        </div>
      )}
    </ExtraFrame>
  );
}

export default GameWordle;
