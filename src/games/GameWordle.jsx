import React from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { currentUniversityVariant } from '../utils/universityGameplay.js';
import { WORDLE_WORDS_EN, WORDLE_WORDS_ID, wordleFeedback } from '../utils/newGames2.js';

export function GameWordle(props) {
  const g = useExtra('wordle'), { config, data, setData, challenge, copy, random, lang } = g;
  const start = () => {
    const list = (lang === 'en' ? WORDLE_WORDS_EN : WORDLE_WORDS_ID).filter(w =>
      currentUniversityVariant('wordle') === 'distinct-wordle' ? new Set(w).size === 5 : true,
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
  const submit = event => {
    event.preventDefault();
    if (data.phase !== 'playing' || data.guess.length !== 5) return;
    const feedback = wordleFeedback(data.secret, data.guess);
    const history = [...data.history, { guess: data.guess, feedback, time: challenge.seconds }];
    const next = { ...data, history, guess: '', message: '' };
    setData(
      data.guess === data.secret
        ? finish(next, 'completed', copy(`Kata ditemukan: ${data.secret}.`, `Word found: ${data.secret}.`))
        : history.length >= data.attempts
          ? finish(next, 'loss', copy(`Kesempatan habis. Kata: ${data.secret}`, `No attempts left. Word: ${data.secret}`))
          : next,
    );
  };
  const input = value => setData({ ...data, guess: value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5), message: '' });
  const colors = { correct: '#3d9b5f', present: '#d9a441', absent: '#8a8a96' };

  return (
    <ExtraFrame game={g} start={start} {...props} stats={data.history ? [{ label: copy('Percobaan', 'Attempts'), value: `${data.history.length}/${data.attempts}` }] : []}>
      <p className="extra-instruction">
        {copy(
          'Tebak kata lima huruf. Hijau berarti tepat, kuning berarti ada tapi salah posisi, abu-abu berarti tidak ada.',
          'Guess the five-letter word. Green is exact, yellow is in the word but misplaced, gray is absent.',
        )}
      </p>
      <form className="code-form" onSubmit={submit}>
        <label htmlFor="wordle-guess">{copy('Tebakan kata', 'Word guess')}</label>
        <input id="wordle-guess" autoComplete="off" maxLength={5} value={data.guess || ''} onChange={e => input(e.target.value)} placeholder="·····" />
        <button className="ba-button primary" disabled={data.guess?.length !== 5}>
          {copy('Periksa kata', 'Check word')}
        </button>
      </form>
      {data.message && <p role="alert">{data.message}</p>}
      <ol className="wordle-history" aria-label={copy('Riwayat tebakan sesi ini', 'Guesses this session')}>
        {data.history?.map((row, i) => (
          <li key={i}>
            <span>#{i + 1}</span>
            <span className="wordle-row">
              {row.guess.split('').map((letter, j) => (
                <b key={j} style={{ background: challenge.id === 'fading-wordle' && challenge.seconds - row.time >= 5 ? '#8a8a96' : colors[row.feedback[j]] }}>
                  {letter}
                </b>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </ExtraFrame>
  );
}

export default GameWordle;
