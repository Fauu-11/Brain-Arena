import React, { useEffect, useRef, useState } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { currentUniversityVariant } from '../utils/universityGameplay.js';
import { codeFeedback, makeCode } from '../utils/newGameRules.js';

const CODEBREAKER_STYLES = `
.cb-sr-only {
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

.cb-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 520px;
  margin: 14px auto;
}

.cb-unique-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.8rem;
  font-weight: 600;
  margin-left: 4px;
}

/* Indikator Sisa Percobaan */
.cb-attempts-bar {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
}

.cb-attempt-dots {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 5px;
}

.cb-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.cb-dot.is-available {
  background: #10b981;
}

.cb-dot.is-used {
  background: #cbd5e1;
  transform: scale(0.85);
}

/* Form & Slot Digit */
.cb-form {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
}

.cb-hidden-input {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  pointer-events: none;
  width: 1px;
  height: 1px;
}

.cb-digit-slots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: 16px;
  background: #0f172a;
  border: 2px solid #334155;
  box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.45);
}

.cb-slot {
  width: 48px;
  height: 56px;
  border-radius: 10px;
  background: #1e293b;
  border: 1.5px solid #475569;
  color: #38bdf8;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.65rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
}

.cb-slot.is-active {
  border-color: #38bdf8;
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.25);
}

.cb-slot.is-filled {
  background: #0f2942;
  border-color: #0284c7;
  color: #f8fafc;
}

.cb-slot-placeholder {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #475569;
}

/* Keypad */
.cb-keypad {
  display: grid;
  grid-template-columns: repeat(var(--keys, 5), minmax(44px, 56px));
  gap: 8px;
  justify-content: center;
  max-width: 100%;
}

.cb-key {
  height: 46px;
  padding: 0;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid #cbd5e1;
  border-bottom-width: 3px;
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, opacity 0.15s ease;
}

.cb-key:hover:not(:disabled) {
  background: #f1f5f9;
  transform: translateY(-1px);
}

.cb-key:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.cb-key:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.cb-key.is-eliminated {
  text-decoration: line-through;
  color: #94a3b8;
  background: #f8fafc;
}

.cb-key-action {
  background: #f1f5f9;
  color: #475569;
  font-size: 1rem;
}

.cb-submit-btn {
  min-width: 210px;
  padding: 11px 24px;
  border-radius: 12px;
  font-weight: 700;
}

.cb-alert {
  margin: 0;
  padding: 8px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

/* Panel Riwayat & Pin Mastermind */
.cb-history-panel {
  width: 100%;
  margin-top: 6px;
  padding: 14px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  box-sizing: border-box;
}

.cb-history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #475569;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.cb-legend {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
}

.cb-history-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cb-history-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}

.cb-row-num {
  font-size: 0.8rem;
  font-weight: 700;
  color: #64748b;
  min-width: 26px;
}

.cb-row-digits {
  display: inline-flex;
  gap: 4px;
}

.cb-mini-digit {
  width: 28px;
  height: 32px;
  border-radius: 6px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 800;
  font-size: 0.95rem;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.cb-row-feedback {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.cb-pegs {
  display: inline-flex;
  gap: 4px;
}

.peg {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.peg.exact {
  background: #10b981;
  box-shadow: 0 0 0 1px #059669;
}

.peg.misplaced {
  background: #f59e0b;
  box-shadow: 0 0 0 1px #d97706;
}

.peg.none {
  background: #e2e8f0;
}

.cb-feedback-text {
  font-size: 0.78rem;
  color: #475569;
  font-weight: 500;
  text-align: right;
}

.cb-feedback-hidden {
  font-size: 0.78rem;
  color: #94a3b8;
  font-style: italic;
}

@media (max-width: 480px) {
  .cb-digit-slots {
    gap: 6px;
    padding: 10px 12px;
  }

  .cb-slot {
    width: 40px;
    height: 48px;
    font-size: 1.4rem;
  }

  .cb-keypad {
    grid-template-columns: repeat(var(--keys, 5), minmax(38px, 48px));
    gap: 6px;
  }

  .cb-key {
    height: 42px;
    font-size: 1rem;
  }

  .cb-history-row {
    padding: 8px;
    gap: 6px;
  }

  .cb-mini-digit {
    width: 24px;
    height: 28px;
    font-size: 0.85rem;
  }
}
`;

export function GameCodeBreaker(props) {
  const g = useExtra('codebreaker');
  const { config, data, setData, challenge, copy, random } = g;
  const hiddenInputRef = useRef(null);
  const [eliminated, setEliminated] = useState([]);

  const start = () => {
    const unique = config.unique || currentUniversityVariant('codebreaker') === 'unique-code';
    setEliminated([]);
    setData({
      ...initial(),
      phase: 'playing',
      secret: makeCode(config, random, unique),
      guess: '',
      history: [],
      unique,
      attempts: currentUniversityVariant('codebreaker') === 'limited-guesses' ? 7 : config.attempts,
    });
  };

  useEffect(() => {
    if (data.phase === 'playing' && hiddenInputRef.current) {
      hiddenInputRef.current.focus({ preventScroll: true });
    }
  }, [data.phase, data.history?.length]);

  const input = (value) =>
    setData((old) => {
      let digits = value
        .replace(/\D/g, '')
        .split('')
        .filter((c) => Number(c) < config.symbols);

      if (old.unique) {
        digits = Array.from(new Set(digits));
      }

      return {
        ...old,
        guess: digits.join('').slice(0, config.length),
        message: '',
      };
    });

  const toggleEliminate = (e, digitStr) => {
    e.preventDefault();
    setEliminated((prev) =>
      prev.includes(digitStr) ? prev.filter((d) => d !== digitStr) : [...prev, digitStr]
    );
  };

  const submit = (event) => {
    event.preventDefault();
    if (data.phase !== 'playing' || (data.guess || '').length !== config.length) return;
    if (data.unique && new Set(data.guess).size !== config.length) {
      setData({
        ...data,
        message: copy('Gunakan angka berbeda pada setiap posisi.', 'Use different digits in every position.'),
      });
      return;
    }

    const feedback = codeFeedback(data.secret, data.guess);
    const history = [...data.history, { guess: data.guess, ...feedback, time: challenge.seconds }];
    const next = { ...data, history, guess: '', message: '' };

    setData(
      feedback.exact === config.length
        ? finish(next, 'completed', copy('Sandi berhasil dipecahkan.', 'The code was cracked.'))
        : history.length >= data.attempts
          ? finish(
              next,
              'loss',
              copy(`Kesempatan habis. Sandi: ${data.secret}`, `No attempts left. Code: ${data.secret}`)
            )
          : next
    );
  };

  const guessStr = data.guess || '';
  const attemptsLeft = data.attempts ? Math.max(0, data.attempts - (data.history?.length || 0)) : 0;

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.history
          ? [{ label: copy('Percobaan', 'Attempts'), value: `${data.history.length}/${data.attempts}` }]
          : []
      }
    >
      <style>{CODEBREAKER_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          `Pecahkan ${config.length} digit menggunakan angka 0–${config.symbols - 1}.`,
          `Crack ${config.length} digits using 0–${config.symbols - 1}.`
        )}{' '}
        {data.unique && (
          <span className="cb-unique-badge">
            {copy('Semua digit berbeda', 'Every digit is different')}
          </span>
        )}
      </p>

      {data.phase && (
        <div className="cb-stage" onClick={() => hiddenInputRef.current?.focus({ preventScroll: true })}>
          {/* Bar Status Percobaan */}
          {data.attempts && (
            <div className="cb-attempts-bar" aria-label={copy('Sisa percobaan', 'Attempts remaining')}>
              <div className="cb-attempt-dots" aria-hidden="true">
                {Array.from({ length: data.attempts }).map((_, idx) => {
                  const used = idx < (data.history?.length || 0);
                  return <span key={idx} className={`cb-dot ${used ? 'is-used' : 'is-available'}`} />;
                })}
              </div>
              <span className="cb-attempt-text">
                {copy(`Sisa ${attemptsLeft} percobaan`, `${attemptsLeft} attempts left`)}
              </span>
            </div>
          )}

          {/* Form Slot Digit & Keypad */}
          <form className="cb-form" onSubmit={submit}>
            <label htmlFor="code-guess" className="cb-sr-only">
              {copy('Tebakan sandi', 'Code guess')}
            </label>
            <input
              ref={hiddenInputRef}
              id="code-guess"
              className="cb-hidden-input"
              inputMode="numeric"
              autoComplete="off"
              maxLength={config.length}
              value={guessStr}
              onChange={(e) => input(e.target.value)}
            />

            {/* Slot Digit Tebakan */}
            <div className="cb-digit-slots" role="group" aria-label={copy('Slot digit sandi', 'Code digit slots')}>
              {Array.from({ length: config.length }).map((_, idx) => {
                const digit = guessStr[idx] || '';
                const isActive = idx === guessStr.length && data.phase === 'playing';
                return (
                  <div
                    key={idx}
                    className={`cb-slot ${digit ? 'is-filled' : ''} ${isActive ? 'is-active' : ''}`}
                    aria-label={
                      digit
                        ? copy(`Posisi ${idx + 1}: ${digit}`, `Position ${idx + 1}: ${digit}`)
                        : copy(`Posisi ${idx + 1}: kosong`, `Position ${idx + 1}: empty`)
                    }
                  >
                    {digit || <span className="cb-slot-placeholder" aria-hidden="true" />}
                  </div>
                );
              })}
            </div>

            {/* Keypad Angka */}
            <div
              className="cb-keypad"
              style={{ '--keys': Math.min(config.symbols + 2, 6) }}
              role="group"
              aria-label={copy('Papan tombol angka', 'Numeric keypad')}
            >
              {Array.from({ length: config.symbols }, (_, i) => {
                const str = String(i);
                const isUsedInGuess = data.unique && guessStr.includes(str);
                const isEliminated = eliminated.includes(str);
                return (
                  <button
                    type="button"
                    key={i}
                    className={`cb-key ${isUsedInGuess ? 'is-used' : ''} ${isEliminated ? 'is-eliminated' : ''}`}
                    disabled={data.phase !== 'playing' || isUsedInGuess || guessStr.length >= config.length}
                    onClick={(e) => {
                      e.stopPropagation();
                      input(guessStr + str);
                    }}
                    onContextMenu={(e) => toggleEliminate(e, str)}
                    title={copy('Klik kiri: isi · Klik kanan: tandai coret', 'Left click: enter · Right click: cross out')}
                  >
                    {i}
                  </button>
                );
              })}

              <button
                type="button"
                className="cb-key cb-key-action"
                disabled={data.phase !== 'playing' || !guessStr.length}
                onClick={(e) => {
                  e.stopPropagation();
                  input(guessStr.slice(0, -1));
                }}
                aria-label={copy('Hapus digit terakhir', 'Erase last digit')}
                title={copy('Hapus 1 digit', 'Backspace')}
              >
                ⌫
              </button>

              <button
                type="button"
                className="cb-key cb-key-action"
                disabled={data.phase !== 'playing' || !guessStr.length}
                onClick={(e) => {
                  e.stopPropagation();
                  input('');
                }}
                aria-label={copy('Kosongkan tebakan', 'Clear guess')}
                title={copy('Kosongkan semua', 'Clear all')}
              >
                C
              </button>
            </div>

            <button
              type="submit"
              className="ba-button primary cb-submit-btn"
              disabled={data.phase !== 'playing' || guessStr.length !== config.length}
            >
              {copy('Periksa sandi', 'Check code')}
            </button>
          </form>

          {data.message && <p className="cb-alert" role="alert">{data.message}</p>}

          {/* Riwayat Tebakan dengan Pin Visual */}
          {data.history?.length > 0 && (
            <div className="cb-history-panel">
              <div className="cb-history-header">
                <span>{copy('Riwayat Tebakan', 'Guess History')}</span>
                <span className="cb-legend">
                  <i className="peg exact" /> {copy('Tepat', 'Exact')}
                  <i className="peg misplaced" /> {copy('Geser', 'Misplaced')}
                </span>
              </div>

              <ol className="cb-history-list" aria-label={copy('Riwayat tebakan sesi ini', 'Guesses this session')}>
                {[...data.history].reverse().map((row, revIdx) => {
                  const originalIdx = data.history.length - 1 - revIdx;
                  const isHidden = challenge.id === 'fading-feedback' && challenge.seconds - row.time >= 5;
                  const missCount = Math.max(0, config.length - row.exact - row.misplaced);

                  return (
                    <li key={originalIdx} className="cb-history-row">
                      <span className="cb-row-num">#{originalIdx + 1}</span>

                      <div className="cb-row-digits" aria-label={row.guess}>
                        {row.guess.split('').map((d, dIdx) => (
                          <span key={dIdx} className="cb-mini-digit">
                            {d}
                          </span>
                        ))}
                      </div>

                      <div className="cb-row-feedback">
                        {isHidden ? (
                          <span className="cb-feedback-hidden">
                            {copy('Petunjuk disembunyikan', 'Feedback hidden')}
                          </span>
                        ) : (
                          <>
                            <div className="cb-pegs" aria-hidden="true">
                              {Array.from({ length: row.exact }).map((_, p) => (
                                <span key={`e-${p}`} className="peg exact" />
                              ))}
                              {Array.from({ length: row.misplaced }).map((_, p) => (
                                <span key={`m-${p}`} className="peg misplaced" />
                              ))}
                              {Array.from({ length: missCount }).map((_, p) => (
                                <span key={`x-${p}`} className="peg none" />
                              ))}
                            </div>
                            <span className="cb-feedback-text">
                              {copy(
                                `${row.exact} tepat · ${row.misplaced} salah posisi`,
                                `${row.exact} exact · ${row.misplaced} misplaced`
                              )}
                            </span>
                          </>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      )}
    </ExtraFrame>
  );
}

export default GameCodeBreaker;
