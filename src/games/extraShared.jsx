import React, { useCallback, useEffect, useState } from 'react';
import GameScreen from '../components/GameScreen.jsx';
import RulesModal from '../components/RulesModal.jsx';
import { SetupCard, SoloEndCard, TipsButton } from '../components/GameShell.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useArena } from '../context/ArenaContext.jsx';
import { useGameCheckpoint } from '../hooks/useGameCheckpoint.js';
import { useUniversityGameplay } from '../hooks/useUniversityGameplay.js';
import { initialGameSetting } from '../utils/sessionRules.js';
import { sessionRandom } from '../utils/competitive.js';
import { gameInterval } from '../utils/sessionClock.js';
import { revealWindow } from '../utils/universityGameplay.js';
import { NEW_GAME_PRESETS } from '../utils/newGameRules.js';
import { EXTRA_CONTENT } from '../data/newGameContent.js';

export const initial = () => ({ phase: 'setup', elapsed: 0, message: '', outcome: null });

export function useExtra(id) {
  const { lang } = useLanguage();
  const arena = useArena();
  const [level, setLevel] = useState(() => initialGameSetting(id, 'schoolLevels', 'sd'));
  const [data, setData] = useState(initial);
  const [rules, setRules] = useState(false);
  const challenge = useUniversityGameplay(id, level, ['playing', 'preview'].includes(data.phase));
  const random = useCallback(() => sessionRandom(id), [id]);

  useEffect(() => {
    if (data.phase !== 'playing') return;
    const timer = gameInterval(() => setData(old => ({ ...old, elapsed: old.elapsed + 1 })), 1000);
    return () => clearInterval(timer);
  }, [data.phase]);

  useGameCheckpoint(
    id,
    { level, data },
    saved => {
      setLevel(saved.level);
      setData(saved.data);
    },
    ['playing', 'preview'].includes(data.phase),
    data.phase === 'playing',
  );

  return {
    id,
    lang,
    arena,
    level,
    setLevel,
    data,
    setData,
    rules,
    setRules,
    challenge,
    random,
    config: NEW_GAME_PRESETS[id][level],
    copy: (idText, enText) => (lang === 'en' ? enText : idText),
  };
}

export function ExtraFrame({ game, start, onBack, onNavigate, children, stats = [] }) {
  const { id, level, setLevel, data, setData, lang, rules, setRules, challenge, copy } = game;
  const content = EXTRA_CONTENT[id];
  const restart = () => {
    game.arena.prepareFreshSession(id);
    start();
  };

  return (
    <GameScreen
      gameId={id}
      lang={lang}
      state={data.phase === 'preview' ? 'start' : data.phase}
      level={level}
      onBack={onBack}
      onNavigate={onNavigate}
      onRules={() => setRules(true)}
      universityMode={challenge}
      stats={
        data.phase === 'playing' ? (
          <>
            <span>
              {copy('Waktu', 'Time')}: {data.elapsed}s
            </span>
            {stats.slice(0, 2).map((stat, i) => (
              <span key={i}>
                {stat.label}: {stat.value}
              </span>
            ))}
          </>
        ) : null
      }
    >
      {data.phase === 'setup' ? (
        <SetupCard heading={content.title[lang]} schoolLevel={level} onLevelChange={setLevel} lang={lang}>
          <button type="button" className="uw-btn uw-btn-primary" onClick={start}>
            {copy('Mulai permainan', 'Start game')}
          </button>
          <TipsButton lang={lang} onClick={() => onNavigate?.(`tips-${id}`)} />
        </SetupCard>
      ) : data.phase === 'ended' ? (
        <SoloEndCard
          heading={
            data.outcome === 'loss'
              ? copy('Tantangan berakhir.', 'Challenge ended.')
              : copy('Tantangan selesai!', 'Challenge complete!')
          }
          subtext={data.message}
          onBack={onBack}
          onPlayAgain={start}
          lang={lang}
          outcome={data.outcome || 'completed'}
          stats={[{ label: copy('Waktu', 'Time'), value: `${data.elapsed}s` }, ...stats]}
        >
          <button className="ms-change-level" onClick={() => setData(initial())}>
            {copy('Ganti tingkat', 'Change level')}
          </button>
        </SoloEndCard>
      ) : (
        <div className={`extra-game extra-${id}`}>
          <div className="extra-toolbar">
            <strong>{content.title[lang]}</strong>
            <button type="button" className="ba-button outline" onClick={restart}>
              {copy('Ulang dari awal', 'Restart')}
            </button>
          </div>
          {children}
        </div>
      )}
      <RulesModal isOpen={rules} onClose={() => setRules(false)} gameName={content.title[lang]} ruleList={content.rules[lang]} />
    </GameScreen>
  );
}

export const finish = (data, outcome, message) => ({ ...data, phase: 'ended', outcome, message });

export function NumberKeypad({ value, onChange, disabled, copy }) {
  return (
    <div className="extra-keypad" style={{ '--keys': 5 }}>
      {Array.from({ length: 9 }, (_, i) => (
        <button type="button" key={i} disabled={disabled} aria-pressed={Number(value) === i + 1} onClick={() => onChange(i + 1)}>
          {i + 1}
        </button>
      ))}
      <button type="button" disabled={disabled} onClick={() => onChange(0)} aria-label={copy('Hapus angka', 'Erase number')}>
        ⌫
      </button>
    </div>
  );
}

export const permanent = challenge => Boolean(challenge.id && challenge.id.startsWith('permanent'));
export const rotating = challenge => Boolean(challenge.id && challenge.id.startsWith('rotating') && Math.floor(challenge.seconds / 20) % 2 === 1);
export const fading = (challenge, initialSecs) => (challenge.id && challenge.id.startsWith('fading') ? revealWindow(challenge.seconds, initialSecs, 20, 4) : true);
export const rotStyle = challenge => (rotating(challenge) ? { transform: 'rotate(180deg)' } : undefined);
