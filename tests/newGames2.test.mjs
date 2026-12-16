import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import { act, create } from 'react-test-renderer';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import { mulberry32 } from '../src/utils/competitive.js';
import {
  makeKenken, kenkenValid, makeHitori, hitoriValid, makeNurikabe, nurikabeValid,
  SOKOBAN_LEVELS, parseSokoban, sokobanSolve,
  wordleFeedback, hanoiSolution, hanoiMove, makeTakuzu, takuzuValid,
  makeNumberlink, numberlinkValid, makeBattleship, battleshipValid,
  ANAGRAM_WORDS, scrambleWord, WORDLE_WORDS_ID, WORDLE_WORDS_EN,
} from '../src/utils/newGames2.js';
import { NEW_GAME_PRESETS } from '../src/utils/newGameRules.js';

test('new game generators always produce a solvable puzzle', () => {
  for (let seed = 0; seed < 10; seed++) {
    const rng = seed => mulberry32(seed);
    for (const size of [3, 4, 5, 6]) {
      const p = makeKenken({ size }, rng(seed * 100 + size));
      assert.equal(kenkenValid(p, p.solution), true, `kenken ${size} seed ${seed}`);
    }
    for (const size of [4, 5, 6, 7]) {
      const p = makeHitori({ size }, rng(seed * 100 + size));
      assert.equal(hitoriValid(p, p.blacks), true, `hitori ${size} seed ${seed}`);
    }
    for (const [size, islands] of [[5, 3], [6, 4], [7, 5], [8, 5], [9, 6]]) {
      const p = makeNurikabe({ size, islands }, rng(seed * 100 + size));
      assert.equal(nurikabeValid(p, p.solution.map(v => (v === 0 ? 2 : 1))), true, `nurikabe ${size} seed ${seed}`);
    }
    for (const size of [4, 6, 8]) {
      const p = makeTakuzu({ size, givenRatio: 0.4 }, rng(seed * 100 + size));
      assert.equal(takuzuValid(p, p.solution), true, `takuzu ${size} seed ${seed}`);
    }
    for (const [size, flows] of [[5, 3], [6, 3], [7, 4], [8, 4], [9, 5]]) {
      const p = makeNumberlink({ size, flows }, rng(seed * 100 + size));
      assert.equal(numberlinkValid(p, p.solution), true, `numberlink ${size} seed ${seed}`);
    }
    for (const [size, ships] of [[5, [3, 2]], [6, [3, 2, 2]], [7, [4, 3, 2]], [8, [4, 3, 2, 2]], [10, [5, 4, 3, 2, 2]]]) {
      const p = makeBattleship({ size, ships }, rng(seed * 100 + size));
      const marks = Array(size * size).fill(2);
      p.solution.forEach(i => { marks[i] = 1; });
      assert.equal(battleshipValid(p, marks), true, `battleship ${size} seed ${seed}`);
    }
  }
  for (const rows of SOKOBAN_LEVELS) {
    const solution = sokobanSolve(parseSokoban(rows));
    assert.ok(Array.isArray(solution) && solution.length > 0, 'sokoban level solvable');
  }
  assert.deepEqual(wordleFeedback('RUMAH', 'RAMAI'), ['correct', 'absent', 'correct', 'correct', 'absent']); // only one A in RUMAH, already used by the exact match at position 3
  assert.deepEqual(wordleFeedback('APPLE', 'ALLEY'), ['correct', 'present', 'absent', 'present', 'absent']); // second L is absent: only one L left after the present one; E is present at position 3
  assert.equal(hanoiSolution(3).length, 7);
  assert.equal(hanoiSolution(7).length, 127);
  assert.equal(hanoiMove([[3, 2, 1], [], []], 0, 1)?.[1].join(','), '1');
  assert.equal(hanoiMove([[3, 2, 1], [], []], 0, 2)?.[2].join(','), '1');
  assert.equal(hanoiMove([[3], [2], [1]], 0, 1), null); // larger on smaller
  for (const words of [...Object.values(ANAGRAM_WORDS).flatMap(o => [o.id, o.en]), WORDLE_WORDS_ID, WORDLE_WORDS_EN]) {
    for (const word of words) assert.equal(word.length >= 4, true);
  }
  assert.notEqual(scrambleWord('RUMAH', mulberry32(3)), 'RUMAH');
  assert.deepEqual([...scrambleWord('RUMAH', mulberry32(3))].sort().join(''), 'AHMRU');
});

test('ten new games support every level, all 30 Universitas rules and complete playable win paths', { timeout: 300000 }, async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const root = fileURLToPath(new URL('../', import.meta.url)), noop = () => {}, storage = new Map(), queue = new Map();
  let timerId = -10000, renderer, serial = 0;
  const clear = globalThis.clearTimeout;
  globalThis.clearTimeout = id => (queue.has(id) ? queue.delete(id) : clear(id));
  globalThis.__extraTimers = { schedule: cb => { const id = --timerId; queue.set(id, cb); return id; } };
  globalThis.localStorage = { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, String(v)), removeItem: k => storage.delete(k) };
  globalThis.document = { hidden: false, querySelector: () => null, addEventListener: noop, removeEventListener: noop, body: {} };
  globalThis.window = { innerWidth: 360, innerHeight: 800, location: { hash: '' }, addEventListener: noop, removeEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }) };
  globalThis.MutationObserver = class { observe() {} disconnect() {} };
  const hooks = fs.readFileSync(`${root}src/hooks/useUniversityGameplay.js`, 'utf8'), clockSource = fs.readFileSync(`${root}src/utils/sessionClock.js`, 'utf8');
  const server = await createServer({ root, configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, plugins: [{ name: 'extra2-game-fixtures', enforce: 'pre', load(id) {
    if (id.endsWith('/context/ArenaContext.jsx')) return 'export const useArena=()=>globalThis.__extraArena;';
    if (id.endsWith('/context/LanguageContext.jsx')) return "export const useLanguage=()=>({lang:'id'});";
    if (id.endsWith('/hooks/useUniversityGameplay.js')) return "import {useEffect,useRef} from 'react';export const useUniversityGameplay=()=>globalThis.__extraMode;\n" + hooks.slice(hooks.indexOf('// Delay'));
    if (id.endsWith('/utils/sessionClock.js')) return clockSource.slice(0, clockSource.indexOf('export function gameTimeout')) + 'export function gameTimeout(callback){return globalThis.__extraTimers.schedule(callback);}';
  } }] });
  try {
    const names = { kenken: 'GameKenken', hitori: 'GameHitori', nurikabe: 'GameNurikabe', sokoban: 'GameSokoban', wordle: 'GameWordle', hanoi: 'GameHanoi', takuzu: 'GameTakuzu', numberlink: 'GameNumberlink', battleship: 'GameBattleship', anagram: 'GameAnagram' };
    const games = Object.fromEntries(await Promise.all(Object.values(names).map(async name => [name, (await server.ssrLoadModule(`/src/games/${name}.jsx`))[name]])));
    const engine = await server.ssrLoadModule('/src/utils/universityGameplay.js');
    const cp = await server.ssrLoadModule('/src/utils/gameCheckpoint.js');
    const rng = await server.ssrLoadModule('/src/utils/competitive.js');
    const logic = await server.ssrLoadModule('/src/utils/newGames2.js');
    const click = async node => act(async () => node.props.onClick());
    const keypadDigit = async digit => {
      const pad = renderer.root.find(n => typeof n.props?.className === 'string' && n.props.className.split(' ').includes('extra-keypad'));
      await act(async () => pad.findAllByType('button').find(n => n.children.some(value => String(value) === String(digit))).props.onClick());
    };
    const checkButton = async label => {
      await act(async () => renderer.root.findAll(n => n.type === 'button' && n.children.some(c => String(c).includes(label)))[0].props.onClick());
    };
    for (const [id, name] of Object.entries(names)) for (const option of [...['sd', 'smp', 'sma', 'sma-plus'].map(level => ({ level, variant: null })), ...engine.UNIVERSITY_GAMEPLAY[id].map(variant => ({ level: 'universitas', variant }))]) {
      const { level, variant } = option;
      storage.set('ba_game_settings_v2', JSON.stringify({ [id]: level }));
      window.location.hash = `#/${id}`; queue.clear(); cp.clearGameCheckpoint(id);
      globalThis.__extraMode = { id: variant?.id, variant, sessionId: `test-${++serial}`, seconds: 0, active: !!variant, failed: false, fail: noop };
      globalThis.__extraArena = { currentSession: null, setNotice: noop, setSessionSchoolLevel: noop, recordGameCompletion: noop, beginGameSession: () => { const code = rng.configuredChallengeCode(rng.createChallengeCode(id, `${level}-${variant?.id}`), level, 'impossible'); rng.activateSeededRandom(code); engine.setUniversityVariant(id, variant?.id); globalThis.__extraArena.currentSession = { gameId: id, schoolLevel: level, active: true, challengeCode: code }; } };
      globalThis.__extraArena.prepareFreshSession = () => globalThis.__extraArena.beginGameSession();
      const Game = games[name];
      const data = () => cp.decodeState(cp.readGameCheckpoint(id).state).data;
      await act(async () => { renderer = create(React.createElement(Game, { onBack: noop, onNavigate: noop })); });
      assert.equal(renderer.root.findByProps({ className: 'play-levels simple-levels' }).findAllByType('button').length, 5);
      await act(async () => { renderer.root.findByProps({ className: 'play-setup-actions' }).props.onClickCapture({ target: { closest: () => true } }); renderer.root.findAll(n => n.type === 'button' && n.props.className === 'uw-btn uw-btn-primary')[0].props.onClick(); });
      assert.ok(cp.validCheckpoint(cp.readGameCheckpoint(id), id), `${id} ${level}: valid board`);
      if (variant) assert.ok(renderer.root.findAllByProps({ 'data-university-variant': variant.id }).length);
      if (id === 'kenken') {
        const puzzle = data().puzzle;
        for (let i = 0; i < puzzle.size * puzzle.size; i++) {
          await click(renderer.root.findByProps({ 'data-kenken-cell': i }));
          await keypadDigit(puzzle.solution[i]);
        }
        await checkButton('Periksa papan');
      }
      if (id === 'hitori') {
        for (const i of data().puzzle.blacks) await click(renderer.root.findByProps({ 'data-hitori-cell': i }));
        await checkButton('Periksa papan');
      }
      if (id === 'nurikabe') {
        const puzzle = data().puzzle;
        for (let i = 0; i < puzzle.size * puzzle.size; i++) {
          const wantSea = puzzle.solution[i] === 0;
          const modeButton = renderer.root.findAll(n => n.type === 'button' && n.findAll(c => c.children?.some(t => typeof t === 'string' && t.includes(wantSea ? 'Laut' : 'Darat'))).length > 0)[0];
          await click(modeButton);
          await click(renderer.root.findByProps({ 'data-nurikabe-cell': i }));
        }
        await checkButton('Periksa papan');
      }
      if (id === 'sokoban') {
        const solution = logic.sokobanSolve(data().state);
        assert.ok(solution && solution.length > 0, 'sokoban solution exists');
        for (const dir of solution) await click(renderer.root.findByProps({ 'data-sokoban-dir': dir }));
        // Note: the checkpoint is stale once the phase turns to 'ended',
        // so the win is verified by the play-result assertion below.
      }
      if (id === 'wordle') {
        await act(async () => renderer.root.findByProps({ id: 'wordle-guess' }).props.onChange({ target: { value: data().secret } }));
        await act(async () => renderer.root.findByType('form').props.onSubmit({ preventDefault: noop }));
      }
      if (id === 'hanoi') {
        for (const [from, to] of logic.hanoiSolution(NEW_GAME_PRESETS.hanoi[level].disks)) {
          await click(renderer.root.findByProps({ 'data-hanoi-peg': from }));
          await click(renderer.root.findByProps({ 'data-hanoi-peg': to }));
        }
      }
      if (id === 'takuzu') {
        const puzzle = data().puzzle;
        for (let i = 0; i < puzzle.size * puzzle.size; i++) {
          if (puzzle.givens[i] !== null) continue;
          await click(renderer.root.findByProps({ 'data-takuzu-cell': i }));
          await keypadDigit(puzzle.solution[i]);
        }
        await checkButton('Periksa papan');
      }
      if (id === 'numberlink') {
        const puzzle = data().puzzle;
        const picks = renderer.root.findAll(n => n.type === 'button' && String(n.props.className || '').includes('flow-pick'));
        for (let i = 0; i < puzzle.size * puzzle.size; i++) {
          if (puzzle.givens[i]) continue;
          await click(picks[puzzle.solution[i] - 1]);
          await click(renderer.root.findByProps({ 'data-numberlink-cell': i }));
        }
        await checkButton('Periksa');
      }
      if (id === 'battleship') {
        const puzzle = data().puzzle;
        for (let i = 0; i < puzzle.size * puzzle.size; i++) {
          const wantShip = puzzle.solution.includes(i);
          await click(renderer.root.findAll(n => n.type === 'button' && n.children.includes(wantShip ? 'Kapal' : 'Air'))[0]);
          await click(renderer.root.findByProps({ 'data-battleship-cell': i }));
        }
        await checkButton('Periksa');
      }
      if (id === 'anagram') {
        for (let round = 0; round < NEW_GAME_PRESETS.anagram[level].rounds; round++) {
          const word = data().words[data().round].word;
          await act(async () => renderer.root.findByProps({ id: 'anagram-guess' }).props.onChange({ target: { value: word } }));
          await act(async () => renderer.root.findByType('form').props.onSubmit({ preventDefault: noop }));
        }
      }
      assert.ok(renderer.root.findAllByProps({ className: 'play-result' }).length, `${id}/${level}/${variant?.id}: solved through controls`);
      assert.ok(JSON.stringify(renderer.toJSON()).includes('Tantangan selesai!'));
      await act(async () => renderer.unmount()); renderer = null;
    }
  } finally {
    if (renderer) await act(async () => renderer.unmount());
    globalThis.clearTimeout = clear;
    await server.close();
    delete globalThis.IS_REACT_ACT_ENVIRONMENT;
  }
});
