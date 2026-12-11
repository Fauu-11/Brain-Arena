// Second wave of extra games (v1.25.0): KenKen, Hitori, Nurikabe, Sokoban,
// Tebak Kata, Menara Hanoi, Takuzu, Numberlink, Kapal Perang, Anagram Kilat.
// Reuses useExtra/ExtraFrame from ExtraGames.jsx, so setup levels, timers,
// checkpoints and Universitas variants behave exactly like the first wave.
import React, { useState } from 'react';
import { useExtra, ExtraFrame, finish, initial, NumberKeypad } from './ExtraGames.jsx';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { currentUniversityVariant, revealWindow, shuffleValues } from '../utils/universityGameplay.js';
import {
  makeKenken, kenkenValid, makeHitori, hitoriValid, makeNurikabe, nurikabeValid,
  SOKOBAN_LEVELS, parseSokoban, sokobanSolved, sokobanMove,
  WORDLE_WORDS_ID, WORDLE_WORDS_EN, wordleFeedback,
  hanoiSolution, hanoiMove, makeTakuzu, takuzuValid,
  makeNumberlink, numberlinkValid, makeBattleship, battleshipValid,
  ANAGRAM_WORDS, scrambleWord,
} from '../utils/newGames2.js';

const permanent = challenge => Boolean(challenge.id && challenge.id.startsWith('permanent'));
const rotating = challenge => Boolean(challenge.id && challenge.id.startsWith('rotating') && Math.floor(challenge.seconds / 20) % 2 === 1);
const fading = (challenge, initialSecs) => challenge.id && challenge.id.startsWith('fading') ? revealWindow(challenge.seconds, initialSecs, 20, 4) : true;
const rotStyle = challenge => (rotating(challenge) ? { transform: 'rotate(180deg)' } : undefined);

// ---------- 1. KenKen ----------
export function GameKenken(props) {
  const g = useExtra('kenken'), { config, data, setData, challenge, copy, random } = g;
  const start = () => { const puzzle = makeKenken(config, random); setData({ ...initial(), phase: 'playing', puzzle, values: Array(puzzle.size * puzzle.size).fill(0), selected: null }); };
  const enter = value => {
    const index = data.selected;
    if (data.phase !== 'playing' || index === null) return;
    if (permanent(challenge) && data.values[index]) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? value : old)), message: '' });
  };
  const check = () => setData(kenkenValid(data.puzzle, data.values)
    ? finish(data, 'completed', copy('Semua baris, kolom, dan cage cocok.', 'Every row, column and cage matches.'))
    : { ...data, message: copy('Belum cocok. Isi semua petak dan periksa baris, kolom, serta target cage.', 'Not solved. Fill all cells and check rows, columns and cage targets.') });
  const targetsVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${data.values.filter(Boolean).length}/${size * size}` }] : []}>
    <p className="extra-instruction">{copy('Isi 1 sampai ukuran papan. Tiap baris dan kolom lengkap, tiap cage mencapai targetnya.', 'Fill 1 to the board size. Every row and column complete, every cage on target.')}</p>
    <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>{data.puzzle?.cages.flatMap(cage => cage.cells.map(cell => ({ cell, cage }))).sort((a, b) => a.cell - b.cell).map(({ cell, cage }) => <button type="button" key={cell} data-kenken-cell={cell} className={data.selected === cell ? 'selected' : ''} aria-label={copy(`Petak ${cell + 1}: ${data.values[cell] || 'kosong'}`, `Cell ${cell + 1}: ${data.values[cell] || 'empty'}`)} aria-pressed={data.selected === cell} onClick={() => setData({ ...data, selected: cell })}><small>{cage.cells[0] === cell ? (targetsVisible ? (cage.cells.length === 1 ? cage.target : `${cage.target}${cage.op === '+' ? '+' : cage.op === 'x' ? '×' : cage.op === '-' ? '−' : cage.op === '/' ? '÷' : ''}`) : '?') : ''}</small><b>{data.values[cell] || ''}</b></button>)}</div>
    <NumberKeypad value={data.values?.[data.selected]} onChange={enter} disabled={data.selected === null} copy={copy} />
    <button className="ba-button primary" onClick={check}>{copy('Periksa papan', 'Check board')}</button>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 2. Hitori ----------
export function GameHitori(props) {
  const g = useExtra('hitori'), { config, data, setData, challenge, copy, random } = g;
  const start = () => { const puzzle = makeHitori(config, random); setData({ ...initial(), phase: 'playing', puzzle, blacks: [] }); };
  const toggle = index => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && data.blacks.includes(index)) return;
    setData({ ...data, blacks: data.blacks.includes(index) ? data.blacks.filter(i => i !== index) : [...data.blacks, index], message: '' });
  };
  const check = () => setData(hitoriValid(data.puzzle, data.blacks)
    ? finish(data, 'completed', copy('Semua duplikat terhapus dan wilayah putih tetap terhubung.', 'All duplicates removed and the white region stays connected.'))
    : { ...data, message: copy('Belum cocok. Periksa angka yang sama, petak hitam yang bersebelahan, dan keterhubungan wilayah putih.', 'Not solved. Check duplicate numbers, adjacent black cells and white connectivity.') });
  const numbersVisible = fading(challenge, 8);
  const size = data.puzzle?.size || config.size;
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Hitam', 'Black'), value: data.blacks.length }] : []}>
    <p className="extra-instruction">{copy('Ketuk petak untuk menghitamkan angka duplikat. Petak hitam tidak boleh bersebelahan dan wilayah putih harus tetap terhubung.', 'Tap a cell to blacken a duplicate number. Black cells cannot touch and the white region must stay connected.')}</p>
    <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>{data.puzzle?.numbers.map((number, i) => <button type="button" key={i} data-hitori-cell={i} className={data.blacks.includes(i) ? 'black' : ''} aria-pressed={data.blacks.includes(i)} aria-label={copy(`Petak ${i + 1}: ${data.blacks.includes(i) ? 'hitam' : number}`, `Cell ${i + 1}: ${data.blacks.includes(i) ? 'black' : number}`)} onClick={() => toggle(i)}>{data.blacks.includes(i) ? '' : numbersVisible ? number : '?'}</button>)}</div>
    <button className="ba-button primary" onClick={check}>{copy('Periksa papan', 'Check board')}</button>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 3. Nurikabe ----------
export function GameNurikabe(props) {
  const g = useExtra('nurikabe'), { config, data, setData, challenge, copy, random } = g;
  const start = () => { const puzzle = makeNurikabe(config, random); setData({ ...initial(), phase: 'playing', puzzle, marks: Array(puzzle.size * puzzle.size).fill(0), mode: 'sea' }); };
  const mark = index => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && data.marks[index]) return;
    const value = data.mode === 'sea' ? 2 : 1;
    setData({ ...data, marks: data.marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)), message: '' });
  };
  const check = () => setData(nurikabeValid(data.puzzle, data.marks)
    ? finish(data, 'completed', copy('Semua pulau sesuai petunjuk dan laut terhubung sempurna.', 'Every island matches its clue and the sea is fully connected.'))
    : { ...data, message: copy('Belum cocok. Periksa ukuran pulau, laut yang terputus, dan blok laut 2x2.', 'Not solved. Check island sizes, disconnected sea and 2x2 sea blocks.') });
  const cluesVisible = fading(challenge, 12);
  const size = data.puzzle?.size || config.size;
  const clueAt = i => { const island = data.puzzle?.islands.find(x => x.cells[0] === i); return island ? island.clue : null; };
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Ditandai', 'Marked'), value: `${data.marks.filter(Boolean).length}/${size * size}` }] : []}>
    <p className="extra-instruction">{copy('Tandai laut atau darat. Tiap pulau berisi satu angka petunjuk dengan ukuran yang sama, laut terhubung tanpa blok 2x2.', 'Mark sea or land. Each island holds one clue number equal to its size; the sea stays connected with no 2x2 block.')}</p>
    <div className="loop-tools" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>{['sea', 'land'].map(mode => <button type="button" key={mode} className="ba-button outline" aria-pressed={data.mode === mode} onClick={() => setData({ ...data, mode })}>{mode === 'sea' ? copy('Laut', 'Sea') : copy('Darat', 'Land')}</button>)}<button type="button" className="ba-button primary" onClick={check}>{copy('Periksa', 'Check')}</button></div>
    <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>{data.marks?.map((markValue, i) => <button type="button" key={i} data-nurikabe-cell={i} className={`${markValue === 2 ? 'sea' : markValue === 1 ? 'land' : ''} ${clueAt(i) ? 'clue' : ''}`} aria-label={copy(`Petak ${i + 1}: ${clueAt(i) ? `petunjuk ${clueAt(i)}, ` : ''}${markValue === 2 ? 'laut' : markValue === 1 ? 'darat' : 'kosong'}`, `Cell ${i + 1}: ${clueAt(i) ? `clue ${clueAt(i)}, ` : ''}${markValue === 2 ? 'sea' : markValue === 1 ? 'land' : 'empty'}`)} onClick={() => mark(i)}>{clueAt(i) ? (cluesVisible ? clueAt(i) : '?') : markValue === 2 ? '≈' : ''}</button>)}</div>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 4. Sokoban ----------
const SokobanBox = ({ done }) => (
  <svg viewBox="0 0 40 40" className="sokoban-sprite" aria-hidden="true">
    <rect x="3" y="3" width="34" height="34" rx="5" fill={done ? '#4caf6d' : '#d29a4a'} stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="2.5" />
    <path d="M5 5 L35 35 M35 5 L5 35" stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="2" opacity="0.55" />
    <rect x="14" y="14" width="12" height="12" rx="2" fill={done ? '#8ed6a0' : '#f0c078'} stroke={done ? '#2c6e44' : '#8a5a1d'} strokeWidth="1.5" />
  </svg>
);
const SokobanPlayer = () => (
  <svg viewBox="0 0 40 40" className="sokoban-sprite" aria-hidden="true">
    <path d="M8 17 Q20 4 32 17 L32 20 Q20 13 8 20 Z" fill="#2f6fed" />
    <circle cx="20" cy="22" r="13" fill="#ffd166" stroke="#b98a1d" strokeWidth="2" />
    <circle cx="14.5" cy="21" r="2" fill="#26221f" />
    <circle cx="25.5" cy="21" r="2" fill="#26221f" />
    <path d="M14 27 Q20 31 26 27" stroke="#26221f" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);
export function GameSokoban(props) {
  const g = useExtra('sokoban'), { config, data, setData, challenge, copy, random } = g;
  void random;
  const start = () => { const state = parseSokoban(SOKOBAN_LEVELS[config.level]); setData({ ...initial(), phase: 'playing', state, moves: 0, history: [], budget: currentUniversityVariant('sokoban') === 'limited-sokoban' ? config.moves : null }); };
  const move = dir => {
    if (data.phase !== 'playing') return;
    const next = sokobanMove(data.state, dir);
    if (!next) return;
    const moves = data.moves + 1;
    const nextData = { ...data, state: next, moves, history: [...(data.history || []), data.state] };
    setData(sokobanSolved(next) ? finish(nextData, 'completed', copy('Semua kotak berada di atas target.', 'Every box sits on a target.'))
      : data.budget && moves >= data.budget ? finish(nextData, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.')) : nextData);
  };
  const undo = () => {
    if (data.phase !== 'playing' || !data.history?.length) return;
    const history = [...data.history];
    const prev = history.pop();
    setData({ ...data, state: prev, moves: Math.max(0, data.moves - 1), history });
  };
  const state = data.state;
  const targetsVisible = challenge.id !== 'hidden-targets' || revealWindow(challenge.seconds, 8, 20, 5);
  const onTarget = state ? state.boxes.filter(b => state.targets.has(b)).length : 0;
  const cellClass = i => {
    if (state.walls.has(i)) return 'is-wall';
    if (state.targets.has(i) && targetsVisible) return 'is-target';
    return '';
  };
  const rcOf = i => [Math.floor(i / state.width), i % state.width];
  const dirs = [['up', '↑'], ['left', '←'], ['down', '↓'], ['right', '→']];
  return <ExtraFrame game={g} start={start} {...props} stats={state ? [{ label: copy('Langkah', 'Moves'), value: data.budget ? `${data.moves}/${data.budget}` : data.moves }, { label: copy('Kotak', 'Boxes'), value: `${onTarget}/${state.targets.size}` }] : []}>
    <p className="extra-instruction">{copy('Dorong kotak ke target dengan tombol panah. Kotak tidak bisa ditarik. Urungkan (U) membatalkan satu langkah.', 'Push boxes onto targets with the arrow buttons. Boxes cannot be pulled. Undo (U) takes back one move.')}</p>
    {state && <div className="sokoban-board" style={{ '--cols': state.width, '--rows': state.height, ...rotStyle(challenge) }} role="group" aria-label={copy(`Gudang Sokoban. ${onTarget} dari ${state.targets.size} kotak di target.`, `Sokoban warehouse. ${onTarget} of ${state.targets.size} boxes on target.`)} tabIndex={0} onKeyDown={e => { const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }; if (map[e.key]) { e.preventDefault(); move(map[e.key]); } else if (e.key === 'u' || e.key === 'U') { e.preventDefault(); undo(); } }}>
      <div className="sokoban-grid" aria-hidden="true">{Array.from({ length: state.height }, (_, r) => <div key={r} className="sokoban-row">{Array.from({ length: state.width }, (_, c) => { const i = r * state.width + c; return <span key={c} className={`sokoban-cell ${cellClass(i)} ${(r + c) % 2 ? 'alt' : ''}`} />; })}</div>)}</div>
      <div className="sokoban-entities">
        {state.boxes.map(b => { const [r, c] = rcOf(b); const done = state.targets.has(b) && targetsVisible; return <span key={b} className={`sokoban-entity ${done ? 'done' : ''}`} style={{ '--c': c, '--r': r }}><SokobanBox done={done} /></span>; })}
        {(() => { const [r, c] = rcOf(state.player); const onT = state.targets.has(state.player) && targetsVisible; return <span className={`sokoban-entity player ${onT ? 'on-target' : ''}`} style={{ '--c': c, '--r': r }}><SokobanPlayer /></span>; })()}
      </div>
    </div>}
    {state && <div className="sokoban-pad" role="group" aria-label={copy('Tombol arah', 'Direction buttons')}>{dirs.map(([dir, label]) => <button type="button" key={dir} data-dir={dir} data-sokoban-dir={dir} onClick={() => move(dir)} aria-label={copy(`Gerak ${dir}`, `Move ${dir}`)}>{label}</button>)}</div>}
    {state && <div className="sokoban-tools" role="group" aria-label={copy('Aksi permainan', 'Game actions')}>
      <button type="button" className="ba-button outline" onClick={undo} disabled={data.phase !== 'playing' || !data.history?.length}>↩ {copy('Urungkan', 'Undo')}</button>
      <button type="button" className="ba-button outline" onClick={start}>↻ {copy('Ulangi level', 'Restart level')}</button>
    </div>}
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 5. Tebak Kata ----------
export function GameWordle(props) {
  const g = useExtra('wordle'), { config, data, setData, challenge, copy, random, lang } = g;
  const start = () => {
    const list = (lang === 'en' ? WORDLE_WORDS_EN : WORDLE_WORDS_ID).filter(w => currentUniversityVariant('wordle') === 'distinct-wordle' ? new Set(w).size === 5 : true);
    const secret = list[Math.floor(random() * list.length)];
    setData({ ...initial(), phase: 'playing', secret, guess: '', history: [], attempts: currentUniversityVariant('wordle') === 'limited-wordle' ? 4 : config.attempts });
  };
  const submit = event => {
    event.preventDefault();
    if (data.phase !== 'playing' || data.guess.length !== 5) return;
    const feedback = wordleFeedback(data.secret, data.guess);
    const history = [...data.history, { guess: data.guess, feedback, time: challenge.seconds }];
    const next = { ...data, history, guess: '', message: '' };
    setData(data.guess === data.secret ? finish(next, 'completed', copy(`Kata ditemukan: ${data.secret}.`, `Word found: ${data.secret}.`))
      : history.length >= data.attempts ? finish(next, 'loss', copy(`Kesempatan habis. Kata: ${data.secret}`, `No attempts left. Word: ${data.secret}`)) : next);
  };
  const input = value => setData({ ...data, guess: value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5), message: '' });
  const colors = { correct: '#3d9b5f', present: '#d9a441', absent: '#8a8a96' };
  return <ExtraFrame game={g} start={start} {...props} stats={data.history ? [{ label: copy('Percobaan', 'Attempts'), value: `${data.history.length}/${data.attempts}` }] : []}>
    <p className="extra-instruction">{copy('Tebak kata lima huruf. Hijau berarti tepat, kuning berarti ada tapi salah posisi, abu-abu berarti tidak ada.', 'Guess the five-letter word. Green is exact, yellow is in the word but misplaced, gray is absent.')}</p>
    <form className="code-form" onSubmit={submit}><label htmlFor="wordle-guess">{copy('Tebakan kata', 'Word guess')}</label>
      <input id="wordle-guess" autoComplete="off" maxLength={5} value={data.guess || ''} onChange={e => input(e.target.value)} placeholder="·····" />
      <button className="ba-button primary" disabled={data.guess?.length !== 5}>{copy('Periksa kata', 'Check word')}</button></form>
    {data.message && <p role="alert">{data.message}</p>}
    <ol className="wordle-history" aria-label={copy('Riwayat tebakan sesi ini', 'Guesses this session')}>{data.history?.map((row, i) => <li key={i}><span>#{i + 1}</span><span className="wordle-row">{row.guess.split('').map((letter, j) => <b key={j} style={{ background: challenge.id === 'fading-wordle' && challenge.seconds - row.time >= 5 ? '#8a8a96' : colors[row.feedback[j]] }}>{letter}</b>)}</span></li>)}</ol>
  </ExtraFrame>;
}

// ---------- 6. Menara Hanoi ----------
const HANOI_DISK_COLORS = ['#e4572e', '#f4842c', '#d9a441', '#3d9b5f', '#3d7ec2', '#8d69c7', '#c65d7b'];
export function GameHanoi(props) {
  const g = useExtra('hanoi'), { config, data, setData, challenge, copy } = g;
  const start = () => {
    const disks = config.disks;
    setData({ ...initial(), phase: 'playing', pegs: [Array.from({ length: disks }, (_, i) => disks - i), [], []], moves: 0, selectedPeg: null, budget: currentUniversityVariant('hanoi') === 'limited-hanoi' ? hanoiSolution(disks).length + 5 : null });
  };
  const tap = peg => {
    if (data.phase !== 'playing') return;
    if (data.selectedPeg === null) {
      if (data.pegs[peg].length) setData({ ...data, selectedPeg: peg });
      return;
    }
    const from = data.selectedPeg;
    if (from === peg) { setData({ ...data, selectedPeg: null }); return; }
    const next = hanoiMove(data.pegs, from, peg);
    if (!next) {
      if (currentUniversityVariant('hanoi') === 'perfect-hanoi') setData(finish({ ...data, selectedPeg: null }, 'loss', copy('Cakram besar tidak boleh di atas yang kecil.', 'A larger disk cannot rest on a smaller one.')));
      else setData({ ...data, selectedPeg: null, message: copy('Langkah tidak sah: cakram besar tidak boleh di atas yang kecil.', 'Illegal move: a larger disk cannot rest on a smaller one.') });
      return;
    }
    const moves = data.moves + 1;
    const nextData = { ...data, pegs: next, moves, selectedPeg: null, message: '' };
    setData(next[2].length === config.disks ? finish(nextData, 'completed', copy(`Menara selesai dalam ${moves} langkah.`, `Tower finished in ${moves} moves.`))
      : data.budget && moves >= data.budget ? finish(nextData, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.')) : nextData);
  };
  const sizesVisible = challenge.id !== 'hidden-hanoi' || revealWindow(challenge.seconds, 6, 20, 3);
  return <ExtraFrame game={g} start={start} {...props} stats={data.pegs ? [{ label: copy('Langkah', 'Moves'), value: data.budget ? `${data.moves}/${data.budget}` : data.moves }] : []}>
    <p className="extra-instruction">{copy('Ketuk tiang asal lalu tiang tujuan. Cakram besar tidak boleh di atas yang kecil. Pindahkan semua ke tiang ketiga.', 'Tap a source peg, then a destination peg. A larger disk cannot rest on a smaller one. Move everything to the third peg.')}</p>
    <div className="hanoi-board" style={rotStyle(challenge)}>{data.pegs?.map((pegDisks, p) => <button type="button" key={p} data-hanoi-peg={p} className={data.selectedPeg === p ? 'selected' : ''} aria-label={copy(`Tiang ${p + 1}: ${pegDisks.length} cakram`, `Peg ${p + 1}: ${pegDisks.length} disks`)} onClick={() => tap(p)}><span className="hanoi-peg">{[...pegDisks].reverse().map(disk => <i key={disk} style={{ width: `${Math.round(14 + (disk / config.disks) * 78)}%`, background: HANOI_DISK_COLORS[disk - 1] }}>{sizesVisible ? disk : '?'}</i>)}</span><small>{copy('Tiang', 'Peg')} {p + 1}</small></button>)}</div>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 7. Takuzu ----------
export function GameTakuzu(props) {
  const g = useExtra('takuzu'), { config, data, setData, challenge, copy, random } = g;
  const start = () => { const puzzle = makeTakuzu(config, random); setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens], selected: null }); };
  const enter = value => {
    const index = data.selected;
    if (data.phase !== 'playing' || index === null || data.puzzle.givens[index] !== null) return;
    if (permanent(challenge) && data.values[index] !== null) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? value : old)), message: '' });
  };
  const check = () => setData(takuzuValid(data.puzzle, data.values)
    ? finish(data, 'completed', copy('Semua baris dan kolom seimbang dan unik.', 'Every row and column is balanced and unique.'))
    : { ...data, message: copy('Belum cocok. Periksa keseimbangan 0 dan 1, tiga angka berurutan, dan baris atau kolom kembar.', 'Not solved. Check 0/1 balance, three in a row, and duplicate rows or columns.') });
  const givensVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terisi', 'Filled'), value: `${data.values.filter(v => v !== null).length}/${size * size}` }] : []}>
    <p className="extra-instruction">{copy('Isi 0 dan 1 sama banyak di tiap baris dan kolom, tanpa tiga angka sama berurutan dan tanpa baris kembar.', 'Fill equal 0s and 1s in every row and column, with no three equal in a row and no duplicate rows.')}</p>
    <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>{data.values?.map((value, i) => <button type="button" key={i} data-takuzu-cell={i} className={`${data.puzzle.givens[i] !== null ? 'given' : ''} ${data.selected === i ? 'selected' : ''}`} aria-label={copy(`Petak ${i + 1}: ${value === null ? 'kosong' : value}`, `Cell ${i + 1}: ${value === null ? 'empty' : value}`)} aria-pressed={data.selected === i} onClick={() => setData({ ...data, selected: i })}>{data.puzzle.givens[i] !== null ? (givensVisible ? value : '?') : value === null ? '' : value}</button>)}</div>
    <div className="extra-keypad" style={{ '--keys': 3 }}>{[0, 1].map(v => <button type="button" key={v} disabled={data.selected === null} aria-pressed={data.values?.[data.selected] === v} onClick={() => enter(v)}>{v}</button>)}<button type="button" disabled={data.selected === null} onClick={() => enter(null)} aria-label={copy('Hapus angka', 'Erase number')}>⌫</button></div>
    <button className="ba-button primary" onClick={check}>{copy('Periksa papan', 'Check board')}</button>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 8. Numberlink ----------
const FLOW_COLORS = ['#d95f4b', '#3d7ec2', '#3d9b5f', '#d9a441', '#8d69c7'];
export function GameNumberlink(props) {
  const g = useExtra('numberlink'), { config, data, setData, challenge, copy, random } = g;
  const [color, setColor] = useState(1);
  const start = () => { const puzzle = makeNumberlink(config, random); setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens] }); };
  const paint = index => {
    if (data.phase !== 'playing' || data.puzzle.givens[index]) return;
    if (permanent(challenge) && data.values[index]) return;
    setData({ ...data, values: data.values.map((old, i) => (i === index ? (old === color ? 0 : color) : old)), message: '' });
  };
  const check = () => setData(numberlinkValid(data.puzzle, data.values)
    ? finish(data, 'completed', copy('Semua aliran terhubung dan seluruh papan terwarnai.', 'Every flow is connected and the whole board is coloured.'))
    : { ...data, message: copy('Belum cocok. Periksa aliran yang terputus, ujung yang salah, dan petak yang masih kosong.', 'Not solved. Check disconnected flows, wrong endpoints and empty cells.') });
  const endpointsVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Terwarnai', 'Coloured'), value: `${data.values.filter(Boolean).length}/${size * size}` }] : []}>
    <p className="extra-instruction">{copy('Pilih warna aliran lalu ketuk petak. Tiap aliran harus terhubung dari ujung ke ujung dan seluruh papan terwarnai.', 'Pick a flow colour, then tap cells. Each flow must connect its two endpoints and the whole board must be coloured.')}</p>
    <div className="loop-tools" role="group" aria-label={copy('Warna aliran', 'Flow colour')}>{Array.from({ length: data.puzzle?.flows || config.flows }, (_, i) => <button type="button" key={i + 1} className="ba-button outline flow-pick" aria-pressed={color === i + 1} style={{ background: color === i + 1 ? FLOW_COLORS[i] : undefined }} onClick={() => setColor(i + 1)}>{i + 1}</button>)}<button type="button" className="ba-button primary" onClick={check}>{copy('Periksa', 'Check')}</button></div>
    <div className="grid-board" style={{ '--size': size, ...rotStyle(challenge) }}>{data.values?.map((value, i) => <button type="button" key={i} data-numberlink-cell={i} style={value ? { background: FLOW_COLORS[value - 1], color: '#fff' } : undefined} aria-label={copy(`Petak ${i + 1}: ${value ? `aliran ${value}` : 'kosong'}`, `Cell ${i + 1}: ${value ? `flow ${value}` : 'empty'}`)} onClick={() => paint(i)}>{data.puzzle.givens[i] ? (endpointsVisible ? value : '?') : ''}</button>)}</div>
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 9. Kapal Perang ----------
const BattleshipWave = () => (
  <svg viewBox="0 0 24 24" className="battleship-wave" aria-hidden="true">
    <path d="M3 9 Q6 6 9 9 T15 9 T21 9" fill="none" stroke="#5b8fb8" strokeWidth="2" strokeLinecap="round" />
    <path d="M3 15 Q6 12 9 15 T15 15 T21 15" fill="none" stroke="#5b8fb8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
export function GameBattleship(props) {
  const g = useExtra('battleship'), { config, data, setData, challenge, copy, random } = g;
  const start = () => { const puzzle = makeBattleship(config, random); setData({ ...initial(), phase: 'playing', puzzle, marks: Array(puzzle.size * puzzle.size).fill(0), mode: 'ship' }); };
  const mark = index => {
    if (data.phase !== 'playing') return;
    if (permanent(challenge) && data.marks[index]) return;
    const value = data.mode === 'ship' ? 1 : 2;
    setData({ ...data, marks: data.marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)), message: '' });
  };
  const check = () => setData(battleshipValid(data.puzzle, data.marks)
    ? finish(data, 'completed', copy('Semua kapal ditemukan pada posisi yang benar.', 'All ships found in their correct positions.'))
    : { ...data, message: copy('Belum cocok. Periksa jumlah kapal per baris dan kolom, bentuk kapal, dan kapal yang bersentuhan.', 'Not solved. Check ship counts per row and column, ship shapes and touching ships.') });
  const countsVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  const shipShape = i => {
    if (data.marks?.[i] !== 1) return '';
    const r = Math.floor(i / size), c = i % size;
    const isShip = j => data.marks?.[j] === 1;
    const up = r > 0 && isShip(i - size), down = r < size - 1 && isShip(i + size);
    const left = c > 0 && isShip(i - 1), right = c < size - 1 && isShip(i + 1);
    if (up || down) return `ship-v${up ? '' : ' ship-start'}${down ? '' : ' ship-end'}`;
    if (left || right) return `ship-h${left ? '' : ' ship-start'}${right ? '' : ' ship-end'}`;
    return 'ship-single';
  };
  return <ExtraFrame game={g} start={start} {...props} stats={data.puzzle ? [{ label: copy('Kapal', 'Ships'), value: config.ships.join('+') }] : []}>
    <p className="extra-instruction">{copy('Tandai kapal atau air sesuai jumlah di tepi. Kapal lurus dan tidak boleh bersentuhan, termasuk diagonal.', 'Mark ship or water using the edge counts. Ships are straight and never touch, including diagonally.')}</p>
    <div className="loop-tools" role="group" aria-label={copy('Mode tanda', 'Mark mode')}>{['ship', 'water'].map(mode => <button type="button" key={mode} className="ba-button outline" aria-pressed={data.mode === mode} onClick={() => setData({ ...data, mode })}>{mode === 'ship' ? copy('Kapal', 'Ship') : copy('Air', 'Water')}</button>)}<button type="button" className="ba-button primary" onClick={check}>{copy('Periksa', 'Check')}</button></div>
    {data.puzzle && <div className="battleship-wrap" style={{ ...rotStyle(challenge), '--size': size }}><div className="battleship-corner" /><div className="battleship-counts col">{data.puzzle.colCounts.map((n, c) => <span key={c}>{countsVisible ? n : '?'}</span>)}</div><div className="battleship-counts row">{data.puzzle.rowCounts.map((n, r) => <span key={r}>{countsVisible ? n : '?'}</span>)}</div><div className="grid-board battleship-board" style={{ '--size': size }}>{data.marks?.map((markValue, i) => <button type="button" key={i} data-battleship-cell={i} className={markValue === 1 ? shipShape(i) : markValue === 2 ? 'water' : ''} aria-label={copy(`Petak ${i + 1}: ${markValue === 1 ? 'kapal' : markValue === 2 ? 'air' : 'kosong'}`, `Cell ${i + 1}: ${markValue === 1 ? 'ship' : markValue === 2 ? 'water' : 'empty'}`)} onClick={() => mark(i)}>{markValue === 2 ? <BattleshipWave /> : ''}</button>)}</div></div>}
    {data.message && <p role="alert">{data.message}</p>}
  </ExtraFrame>;
}

// ---------- 10. Anagram Kilat ----------
export function GameAnagram(props) {
  const g = useExtra('anagram'), { config, data, setData, challenge, copy, random, lang } = g;
  const start = () => {
    const list = shuffleValues([...(ANAGRAM_WORDS[config.length][lang] || ANAGRAM_WORDS[config.length].en)], random).slice(0, config.rounds);
    const words = list.map(word => ({ word, scrambled: scrambleWord(word, random) }));
    setData({ ...initial(), phase: 'playing', words, round: 0, guess: '', attemptsLeft: currentUniversityVariant('anagram') === 'limited-anagram' ? 2 : 3, score: 0, history: [] });
  };
  useUniversityEvent(challenge, 'shuffled-anagram', 20, data.phase === 'playing', () => setData(old => ({ ...old, words: old.words.map((w, i) => (i === old.round ? { ...w, scrambled: scrambleWord(w.word, random) } : w)) })));
  const current = data.words?.[data.round];
  const submit = event => {
    event.preventDefault();
    if (data.phase !== 'playing' || !current || !data.guess) return;
    const correct = data.guess.toUpperCase() === current.word;
    const last = data.round + 1 >= config.rounds;
    const attempts = currentUniversityVariant('anagram') === 'limited-anagram' ? 2 : 3;
    if (correct) {
      const score = data.score + 1;
      const history = [...data.history, { word: current.word, guess: data.guess.toUpperCase(), correct: true }];
      const next = { ...data, history, guess: '', score, round: data.round + 1, attemptsLeft: attempts, message: '' };
      setData(last ? finish(next, score === config.rounds ? 'completed' : 'loss', copy(`Skor ${score} dari ${config.rounds} kata.`, `Score ${score} of ${config.rounds} words.`)) : next);
      return;
    }
    if (data.attemptsLeft > 1) { setData({ ...data, guess: '', attemptsLeft: data.attemptsLeft - 1, message: copy('Belum tepat, coba lagi.', 'Not correct, try again.') }); return; }
    const history = [...data.history, { word: current.word, guess: data.guess.toUpperCase(), correct: false }];
    const next = { ...data, history, guess: '', round: data.round + 1, attemptsLeft: attempts, message: copy(`Kesempatan habis. Kata: ${current.word}.`, `Attempts used. Word: ${current.word}.`) };
    setData(last ? finish(next, data.score === config.rounds ? 'completed' : 'loss', copy(`Skor ${data.score} dari ${config.rounds} kata.`, `Score ${data.score} of ${config.rounds} words.`)) : next);
  };
  const lettersVisible = fading(challenge, 8);
  return <ExtraFrame game={g} start={start} {...props} stats={data.words ? [{ label: copy('Ronde', 'Round'), value: `${Math.min(data.round + 1, config.rounds)}/${config.rounds}` }, { label: copy('Skor', 'Score'), value: data.score }] : []}>
    <p className="extra-instruction">{copy('Susun huruf acak menjadi kata yang benar. Ketik jawabanmu lalu tekan Periksa.', 'Unscramble the letters into the correct word. Type your answer, then press Check.')}</p>
    {current && <><div className="anagram-letters" aria-label={copy('Huruf acak', 'Scrambled letters')}>{(lettersVisible ? current.scrambled : '?' .repeat(current.scrambled.length)).split('').map((letter, i) => <b key={i}>{letter}</b>)}</div>
      <p>{copy(`Kesempatan: ${data.attemptsLeft}`, `Attempts left: ${data.attemptsLeft}`)}</p>
      <form className="code-form" onSubmit={submit}><label htmlFor="anagram-guess">{copy('Jawaban kata', 'Word answer')}</label>
        <input id="anagram-guess" autoComplete="off" maxLength={current.word.length} value={data.guess || ''} onChange={e => setData({ ...data, guess: e.target.value.toUpperCase().replace(/[^A-Z]/g, ''), message: '' })} placeholder={'·'.repeat(current.word.length)} />
        <button className="ba-button primary" disabled={!data.guess}>{copy('Periksa kata', 'Check word')}</button></form></>}
    {data.message && <p role="alert">{data.message}</p>}
    <ol className="code-history" aria-label={copy('Riwayat ronde', 'Round history')}>{data.history?.map((row, i) => <li key={i}><span>#{i + 1}</span><b>{row.guess}</b><p>{row.correct ? copy('Benar!', 'Correct!') : copy(`Kata: ${row.word}`, `Word: ${row.word}`)}</p></li>)}</ol>
  </ExtraFrame>;
}

