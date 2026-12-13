import React, { useEffect, useRef } from 'react';
import { ExtraFrame, fading, finish, initial, useExtra } from './extraShared.jsx';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { currentUniversityVariant, shuffleValues } from '../utils/universityGameplay.js';
import { ANAGRAM_WORDS, scrambleWord } from '../utils/newGames2.js';

const ANAGRAM_STYLES = `
.anagram-sr-only {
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

.anagram-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin: 16px auto;
  max-width: 640px;
}

/* Baris huruf acak & tombol acak */
.anagram-pool-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.anagram-stage .anagram-letters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 0;
}

/* Gaya kartu huruf taktil (Scrabble tile) */
.anagram-tile,
.anagram-slot.is-filled {
  width: 48px;
  height: 52px;
  padding: 0;
  border-radius: 12px;
  background: linear-gradient(180deg, #fef08a 0%, #fde047 100%);
  border: 1.5px solid #eab308;
  border-bottom-width: 4px;
  color: #1e293b;
  font-family: inherit;
  font-size: 1.35rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.12s ease, opacity 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 3px 6px rgba(161, 98, 7, 0.15);
}

.anagram-tile:hover:not(:disabled):not(.is-used) {
  transform: translateY(-2px);
}

.anagram-tile:active:not(:disabled) {
  transform: translateY(1px);
  border-bottom-width: 2px;
}

.anagram-tile:disabled {
  cursor: default;
  background: #f1f5f9;
  border-color: #cbd5e1;
  color: #64748b;
}

.anagram-tile.is-used {
  opacity: 0.35;
  transform: scale(0.94);
  background: #f1f5f9;
  border-color: #cbd5e1;
  box-shadow: none;
}

/* Tombol Acak Ulang */
.anagram-shuffle-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 50px;
  padding: 0;
  border-radius: 12px;
  background: #facc15;
  border: 1.5px solid #ca8a04;
  border-bottom-width: 3px;
  color: #1e293b;
  font-family: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.12s ease;
}

.anagram-shuffle-btn:hover {
  transform: translateY(-1px);
}

.anagram-shuffle-btn:active {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.anagram-shuffle-btn small,
.anagram-backspace-btn small {
  font-size: 0.65rem;
  line-height: 1;
  margin-top: 2px;
}

/* Kapsul indikator kesempatan / nyawa */
.anagram-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
  font-size: 0.9rem;
  font-weight: 600;
  color: #334155;
}

.anagram-hearts {
  display: inline-flex;
  gap: 3px;
  font-size: 1.05rem;
  line-height: 1;
}

.heart-dot.is-active {
  color: #ef4444;
}

.heart-dot.is-lost {
  color: #cbd5e1;
}

/* Area Tray Jawaban */
.anagram-form {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 100%;
}

.anagram-hidden-input {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  pointer-events: none;
  width: 1px;
  height: 1px;
}

.anagram-answer-tray {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 18px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.03);
}

.anagram-slots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.anagram-slot {
  width: 48px;
  height: 52px;
  padding: 0;
  border-radius: 12px;
  background: #ffffff;
  border: 2px dashed #cbd5e1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.12s ease, background-color 0.15s ease;
}

.anagram-slot.is-cursor {
  border-color: #eab308;
  background: #fefce8;
}

.slot-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid #cbd5e1;
}

.anagram-backspace-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 50px;
  padding: 0;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #475569;
  font-family: inherit;
  cursor: pointer;
  margin-left: 4px;
  transition: background-color 0.15s ease;
}

.anagram-backspace-btn:hover:not(:disabled) {
  background: #f1f5f9;
}

.anagram-backspace-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.anagram-submit-btn {
  min-width: 200px;
  padding: 12px 24px;
  font-weight: 700;
  border-radius: 12px;
}

/* Responsif untuk layar HP */
@media (max-width: 480px) {
  .anagram-tile,
  .anagram-slot,
  .anagram-slot.is-filled {
    width: 38px;
    height: 44px;
    font-size: 1.15rem;
    border-radius: 10px;
  }

  .anagram-shuffle-btn,
  .anagram-backspace-btn {
    width: 40px;
    height: 44px;
  }
}
`;

export function GameAnagram(props) {
  const g = useExtra('anagram');
  const { config, data, setData, challenge, copy, random, lang } = g;
  const hiddenInputRef = useRef(null);

  const getMaxAttempts = () => (currentUniversityVariant('anagram') === 'limited-anagram' ? 2 : 3);

  const start = () => {
    const list = shuffleValues(
      [...(ANAGRAM_WORDS[config.length][lang] || ANAGRAM_WORDS[config.length].en)],
      random
    ).slice(0, config.rounds);
    const words = list.map((word) => ({ word, scrambled: scrambleWord(word, random) }));
    setData({
      ...initial(),
      phase: 'playing',
      words,
      round: 0,
      guess: '',
      attemptsLeft: getMaxAttempts(),
      score: 0,
      history: [],
    });
  };

  useUniversityEvent(challenge, 'shuffled-anagram', 20, data.phase === 'playing', () =>
    setData((old) => ({
      ...old,
      words: old.words.map((w, i) => (i === old.round ? { ...w, scrambled: scrambleWord(w.word, random) } : w)),
    }))
  );

  const current = data.words?.[data.round];
  const lettersVisible = fading(challenge, 8);
  const maxAttempts = getMaxAttempts();

  // Fokus otomatis ke input tersembunyi saat ronde aktif agar keyboard fisik langsung merespons
  useEffect(() => {
    if (data.phase === 'playing' && current && hiddenInputRef.current) {
      hiddenInputRef.current.focus({ preventScroll: true });
    }
  }, [data.phase, data.round, current]);

  // Melacak indeks kartu huruf acak mana saja yang sedang dipakai di slot jawaban
  const getUsedScrambledIndices = () => {
    if (!current || !data.guess) return new Set();
    const used = new Set();
    const pool = current.scrambled.split('');
    for (const ch of data.guess) {
      const idx = pool.findIndex((letter, i) => letter === ch && !used.has(i));
      if (idx !== -1) used.add(idx);
    }
    return used;
  };

  const usedIndices = getUsedScrambledIndices();

  const handleTileClick = (index, letter) => {
    if (data.phase !== 'playing' || !current || !lettersVisible) return;
    if (usedIndices.has(index)) {
      const pos = data.guess.lastIndexOf(letter);
      if (pos !== -1) {
        const nextGuess = data.guess.slice(0, pos) + data.guess.slice(pos + 1);
        setData({ ...data, guess: nextGuess, message: '' });
      }
      return;
    }
    if ((data.guess || '').length >= current.word.length) return;
    setData({ ...data, guess: (data.guess || '') + letter, message: '' });
  };

  const handleSlotClick = (slotIndex) => {
    if (data.phase !== 'playing' || !data.guess?.[slotIndex]) return;
    const nextGuess = data.guess.slice(0, slotIndex) + data.guess.slice(slotIndex + 1);
    setData({ ...data, guess: nextGuess, message: '' });
  };

  const handleBackspace = () => {
    if (data.phase !== 'playing' || !data.guess) return;
    setData({ ...data, guess: data.guess.slice(0, -1), message: '' });
  };

  const handleShuffleTiles = () => {
    if (data.phase !== 'playing' || !current) return;
    setData((old) => ({
      ...old,
      words: old.words.map((w, i) =>
        i === old.round ? { ...w, scrambled: scrambleWord(w.word, random) } : w
      ),
    }));
  };

  const submit = (event) => {
    if (event) event.preventDefault();
    if (data.phase !== 'playing' || !current || (data.guess || '').length < current.word.length) return;

    const guessWord = data.guess.toUpperCase();
    const correct = guessWord === current.word;
    const last = data.round + 1 >= config.rounds;
    const attempts = getMaxAttempts();

    if (correct) {
      const score = data.score + 1;
      const history = [...data.history, { word: current.word, guess: guessWord, correct: true }];
      const next = { ...data, history, guess: '', score, round: data.round + 1, attemptsLeft: attempts, message: '' };
      setData(
        last
          ? finish(
              next,
              score === config.rounds ? 'completed' : 'loss',
              copy(`Skor ${score} dari ${config.rounds} kata.`, `Score ${score} of ${config.rounds} words.`)
            )
          : next
      );
      return;
    }

    if (data.attemptsLeft > 1) {
      setData({
        ...data,
        guess: '',
        attemptsLeft: data.attemptsLeft - 1,
        message: copy('Belum tepat, coba lagi.', 'Not correct, try again.'),
      });
      return;
    }

    const history = [...data.history, { word: current.word, guess: guessWord, correct: false }];
    const next = {
      ...data,
      history,
      guess: '',
      round: data.round + 1,
      attemptsLeft: attempts,
      message: copy(`Kesempatan habis. Kata: ${current.word}.`, `Attempts used. Word: ${current.word}.`),
    };
    setData(
      last
        ? finish(
            next,
            data.score === config.rounds ? 'completed' : 'loss',
            copy(`Skor ${data.score} dari ${config.rounds} kata.`, `Score ${data.score} of ${config.rounds} words.`)
          )
        : next
    );
  };

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.words
          ? [
              { label: copy('Ronde', 'Round'), value: `${Math.min(data.round + 1, config.rounds)}/${config.rounds}` },
              { label: copy('Skor', 'Score'), value: data.score },
            ]
          : []
      }
    >
      <style>{ANAGRAM_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Susun huruf acak menjadi kata yang benar. Klik huruf atau ketik jawabanmu lalu tekan Periksa.',
          'Unscramble the letters into the correct word. Click letters or type your answer, then press Check.'
        )}
      </p>

      {current && (
        <div className="anagram-stage" onClick={() => hiddenInputRef.current?.focus({ preventScroll: true })}>
          {/* Baris Kartu Huruf Acak + Tombol Acak Ulang */}
          <div className="anagram-pool-row">
            <div className="anagram-letters" role="group" aria-label={copy('Huruf acak', 'Scrambled letters')}>
              {(lettersVisible ? current.scrambled : '?'.repeat(current.scrambled.length))
                .split('')
                .map((letter, i) => {
                  const isUsed = lettersVisible && usedIndices.has(i);
                  return (
                    <button
                      type="button"
                      key={i}
                      className={`anagram-tile ${isUsed ? 'is-used' : ''}`}
                      disabled={!lettersVisible}
                      aria-pressed={isUsed}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTileClick(i, letter);
                      }}
                    >
                      {letter}
                    </button>
                  );
                })}
            </div>

            {lettersVisible && (
              <button
                type="button"
                className="anagram-shuffle-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShuffleTiles();
                }}
                title={copy('Acak ulang tampilan huruf', 'Shuffle letters')}
                aria-label={copy('Acak ulang huruf', 'Shuffle letters')}
              >
                <span aria-hidden="true">⇄</span>
                <small>{copy('Acak', 'Shuffle')}</small>
              </button>
            )}
          </div>

          {/* Indikator Kesempatan (Hati) */}
          <div
            className="anagram-status-pill"
            aria-label={copy(`Kesempatan: ${data.attemptsLeft}`, `Attempts left: ${data.attemptsLeft}`)}
          >
            <span className="anagram-hearts" aria-hidden="true">
              {Array.from({ length: maxAttempts }).map((_, idx) => (
                <span key={idx} className={`heart-dot ${idx < data.attemptsLeft ? 'is-active' : 'is-lost'}`}>
                  ♥
                </span>
              ))}
            </span>
            <span>{copy(`Kesempatan: ${data.attemptsLeft}`, `Attempts left: ${data.attemptsLeft}`)}</span>
          </div>

          {/* Form Slot Jawaban */}
          <form className="anagram-form" onSubmit={submit}>
            <label htmlFor="anagram-guess" className="anagram-sr-only">
              {copy('Jawaban kata', 'Word answer')}
            </label>
            <input
              ref={hiddenInputRef}
              id="anagram-guess"
              className="anagram-hidden-input"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={current.word.length}
              value={data.guess || ''}
              onChange={(e) =>
                setData({
                  ...data,
                  guess: e.target.value.toUpperCase().replace(/[^A-Z]/g, ''),
                  message: '',
                })
              }
            />

            <div className="anagram-answer-tray">
              <div className="anagram-slots" role="group" aria-label={copy('Slot jawaban', 'Answer slots')}>
                {Array.from({ length: current.word.length }).map((_, idx) => {
                  const char = data.guess?.[idx] || '';
                  const isNext = idx === (data.guess || '').length;
                  return (
                    <button
                      type="button"
                      key={idx}
                      className={`anagram-slot ${char ? 'is-filled' : ''} ${isNext ? 'is-cursor' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSlotClick(idx);
                      }}
                      aria-label={
                        char
                          ? copy(`Slot ${idx + 1}: ${char}, klik untuk hapus`, `Slot ${idx + 1}: ${char}, click to remove`)
                          : copy(`Slot ${idx + 1}: kosong`, `Slot ${idx + 1}: empty`)
                      }
                    >
                      {char || <span className="slot-dot" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="anagram-backspace-btn"
                disabled={!data.guess}
                onClick={(e) => {
                  e.stopPropagation();
                  handleBackspace();
                }}
                title={copy('Hapus 1 huruf', 'Backspace')}
                aria-label={copy('Hapus 1 huruf', 'Backspace')}
              >
                <span aria-hidden="true">⌫</span>
                <small>{copy('Hapus', 'Clear')}</small>
              </button>
            </div>

            <button
              type="submit"
              className="ba-button primary anagram-submit-btn"
              disabled={(data.guess || '').length < current.word.length}
            >
              {copy('Periksa kata', 'Check word')}
            </button>
          </form>
        </div>
      )}

      {data.message && <p role="alert">{data.message}</p>}

      <ol className="code-history" aria-label={copy('Riwayat ronde', 'Round history')}>
        {data.history?.map((row, i) => (
          <li key={i}>
            <span>#{i + 1}</span>
            <b>{row.guess}</b>
            <p>{row.correct ? copy('Benar!', 'Correct!') : copy(`Kata: ${row.word}`, `Word: ${row.word}`)}</p>
          </li>
        ))}
      </ol>
    </ExtraFrame>
  );
}

export default GameAnagram;
