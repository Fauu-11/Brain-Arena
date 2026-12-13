import React, { useEffect, useRef } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { gameTimeout } from '../utils/sessionClock.js';
import { currentUniversityVariant, shuffleValues } from '../utils/universityGameplay.js';
import { extendSequence, sequenceAnswer } from '../utils/newGameRules.js';

export function GameSequenceRecall(props) {
  const g = useExtra('sequence'), { config, data, setData, challenge, copy, random } = g;
  const inputRef = useRef(null);
  const start = () => {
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
  useEffect(() => {
    if (data.phase !== 'preview') return;
    const timer = gameTimeout(
      () =>
        setData(old => {
          if (old.previewStep + 1 < old.sequence.length) return { ...old, previewStep: old.previewStep + 1 };
          return {
            ...old,
            phase: 'playing',
            progress: 0,
            order: currentUniversityVariant('sequence') === 'shuffled-sequence' ? shuffleValues(old.order, random) : old.order,
          };
        }),
      config.beat,
    );
    return () => clearTimeout(timer);
  }, [data.phase, data.previewStep, config.beat, random, setData]);
  useEffect(() => {
    if (data.phase !== 'feedback') return;
    const timer = gameTimeout(
      () =>
        setData(old => ({
          ...old,
          phase: 'preview',
          previewStep: -1,
          progress: 0,
          message: '',
          round: old.correct ? old.round + 1 : old.round,
          sequence: old.correct ? extendSequence(old.sequence, config.symbols, random) : old.sequence,
        })),
      750,
    );
    return () => clearTimeout(timer);
  }, [data.phase, config.symbols, random, setData]);
  useEffect(() => {
    if (data.phase === 'playing') inputRef.current?.focus();
  }, [data.phase]);
  const press = number => {
    if (data.phase !== 'playing') return;
    const expected = sequenceAnswer(data.sequence, config.symbols, challenge.id);
    if (number !== expected[data.progress]) {
      const next = {
        ...data,
        lives: data.lives - 1,
        message: copy('Urutan belum tepat. Amati kembali.', 'Incorrect sequence. Watch again.'),
        correct: false,
      };
      setData(next.lives === 0 ? finish(next, 'loss', copy('Tiga nyawa terpakai.', 'All three lives used.')) : { ...next, phase: 'feedback' });
      return;
    }
    const next = { ...data, progress: data.progress + 1 };
    setData(
      next.progress === expected.length
        ? data.round === config.rounds
          ? finish(next, 'completed', copy('Semua urutan berhasil diingat.', 'Every sequence was recalled.'))
          : { ...next, phase: 'feedback', correct: true, message: copy('Ronde selesai!', 'Round complete!') }
        : next,
    );
  };

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.sequence ? [{ label: copy('Ronde', 'Round'), value: `${data.round}/${config.rounds}` }, { label: copy('Nyawa', 'Lives'), value: data.lives }] : []}
    >
      <p className="extra-instruction" role="status">
        {data.phase === 'preview'
          ? copy('Amati urutan tombol yang menyala.', 'Watch the sequence of highlighted buttons.')
          : data.phase === 'feedback'
            ? data.message
            : copy(`Ulangi urutan: ${data.progress || 0}/${data.sequence?.length || 0}.`, `Repeat the sequence: ${data.progress || 0}/${data.sequence?.length || 0}.`)}
      </p>
      <div
        ref={inputRef}
        tabIndex={0}
        className="sequence-board"
        style={{ '--keys': config.symbols > 6 ? 4 : 3 }}
        role="group"
        aria-label={copy('Tombol urutan', 'Sequence buttons')}
        onKeyDown={e => {
          const value = e.key === '0' ? 10 : Number(e.key);
          if (Number.isInteger(value) && value > 0 && value <= config.symbols) {
            e.preventDefault();
            press(value);
          }
        }}
      >
        {data.order?.map(number => (
          <button
            type="button"
            key={number}
            data-sequence-number={number}
            data-highlighted={data.phase === 'preview' && data.sequence[data.previewStep] === number}
            disabled={data.phase !== 'playing'}
            aria-label={String(number)}
            onClick={() => press(number)}
          >
            <span>{number}</span>
            {data.phase === 'preview' && data.sequence[data.previewStep] === number && <small>{copy('INGAT', 'REMEMBER')}</small>}
          </button>
        ))}
      </div>
    </ExtraFrame>
  );
}

export default GameSequenceRecall;
