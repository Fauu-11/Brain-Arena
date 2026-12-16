import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { create, act } from 'react-test-renderer';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

// Regression test: LearnMode must render without crashing.
// v1.26.0 shipped `const { copy } = useLanguage()`, but LanguageContext
// only provides { lang, setLang, toggleLang } — copy was undefined, so the
// first render threw and the ErrorBoundary showed the recovery screen.
function setupGlobals() {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const noop = () => {};
  const values = new Map();
  const memory = { get length() { return values.size; }, key: i => [...values.keys()][i], getItem: k => values.get(k) ?? null, setItem: (k, v) => values.set(k, String(v)), removeItem: k => values.delete(k) };
  globalThis.localStorage = memory;
  globalThis.document = { hidden: false, querySelector: () => null, addEventListener: noop, removeEventListener: noop, body: { style: {} }, documentElement: { lang: 'id', dataset: {}, style: { setProperty: noop, removeProperty: noop }, classList: { toggle: noop } } };
  globalThis.window = { localStorage: memory, innerWidth: 390, innerHeight: 844, navigator: { standalone: false }, location: { hash: '#/belajar', href: 'http://localhost/#/belajar' }, addEventListener: noop, removeEventListener: noop, dispatchEvent: noop, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }) };
  globalThis.location = window.location; globalThis.requestAnimationFrame = () => 0; globalThis.cancelAnimationFrame = noop; globalThis.MutationObserver = class { observe() {} disconnect() {} };
  return noop;
}

function startServer() {
  return createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, plugins: [{ name: 'modal-fixture', enforce: 'pre', load(id) { if (id.endsWith('/components/Dialog.jsx')) return 'export default function Dialog(){return null;}'; } }] });
}

function textOfNode(node) {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(textOfNode).join('');
  if (node && typeof node === 'object') return textOfNode(node.children);
  return '';
}

test('LearnMode renders subjects, grades, chapters, ujian setup and practice', { timeout: 30000 }, async () => {
  const noop = setupGlobals();
  const server = await startServer();
  let renderer;
  try {
    const { LanguageProvider } = await server.ssrLoadModule('/src/context/LanguageContext.jsx');
    const { ArenaProvider } = await server.ssrLoadModule('/src/context/ArenaContext.jsx');
    const { default: LearnMode } = await server.ssrLoadModule('/src/pages/LearnMode.jsx');
    const wrap = child => React.createElement(LanguageProvider, null, React.createElement(ArenaProvider, null, child));
    await act(async () => { renderer = create(wrap(React.createElement(LearnMode, { onBack: noop, onNavigate: noop }))); });
    const textOf = node => {
      if (typeof node === 'string') return node;
      if (Array.isArray(node)) return node.map(textOf).join('');
      if (node && typeof node === 'object') return textOf(node.children);
      return '';
    };
    const text = () => textOf(renderer.toJSON());
    assert.doesNotMatch(text(), /stability-error-state|Halaman ini mengalami masalah/);
    assert.match(text(), /Mode Belajar/);
    assert.match(text(), /Matematika/);
    assert.match(text(), /IPA/);
    // Kartu belajar bergambar ala game: tiap kartu level punya 1 gambar SVG + label mapel.
    const learnArt = () => renderer.root.findAll(n => n.type === 'svg' && typeof n.props.className === 'string' && n.props.className.includes('learn-artwork'));
    assert.equal(learnArt().length, 6, '6 level cards each show one LearnArtwork');
    assert.equal(renderer.root.findAllByProps({ className: 'learn-card-pill' }).length, 6);
    // Open Matematika SD -> grade picker with 6 grades.
    const sdCard = renderer.root.findAllByType('strong').find(n => (n.children || []).join('') === 'Matematika SD');
    assert.ok(sdCard, 'Matematika SD level card exists');
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-level-card' })[0].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-grade-card' }).length, 6);
    assert.equal(learnArt().length, 6, '6 grade cards each show one LearnArtwork');
    assert.match(text(), /Kelas 1/);
    // Open Kelas 1 -> chapters + ujian card (5 chapters in Math SD v1.28.0).
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-grade-card' })[0].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-chapter-card' }).length, 5);
    assert.equal(learnArt().length, 5, '5 chapter cards each show one LearnArtwork');
    assert.ok(renderer.root.findByProps({ className: 'learn-ujian-card' }), 'ujian card exists');
    // Open ujian setup: Ujian Kelas is fixed at 50 soal (1 option, enabled, bank >= 50).
    await act(async () => { renderer.root.findByProps({ className: 'learn-ujian-card' }).props.onClick(); });
    const options = renderer.root.findAll(n => n.type === 'button' && typeof n.props.className === 'string' && n.props.className.includes('learn-count-option'));
    assert.equal(options.length, 1);
    for (const opt of options) assert.equal(opt.props.disabled, false, 'ujian count option enabled');
    assert.match(text(), /Mulai ujian/);
    // Back to chapters, open the first chapter: four modes must appear.
    await act(async () => { renderer.root.findByProps({ className: 'ba-button outline learn-back' }).props.onClick(); });
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-chapter-card' })[0].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-mode-card' }).length, 4);
    assert.match(text(), /Latihan/);
    assert.match(text(), /Kuis/);
    assert.match(text(), /Ujian Bab/);
    // Open Ujian Bab setup: 5 count options (10-50), 10 soal enabled, "Mulai ujian bab" present.
    const ujianBabCard = renderer.root.findAllByProps({ className: 'learn-mode-card' })[3];
    await act(async () => { ujianBabCard.props.onClick(); });
    const babOptions = renderer.root.findAll(n => n.type === 'button' && typeof n.props.className === 'string' && n.props.className.includes('learn-count-option'));
    assert.equal(babOptions.length, 5);
    assert.equal(babOptions[0].props.disabled, false, 'ujian bab 10 soal enabled');
    assert.match(text(), /Mulai ujian bab/);
    // Back to the chapter, open Belajar: animation player and Cara Cepat must appear.
    await act(async () => { renderer.root.findByProps({ className: 'ba-button outline learn-back' }).props.onClick(); });
    const studyCard = renderer.root.findAllByProps({ className: 'learn-mode-card' })[0];
    await act(async () => { studyCard.props.onClick(); });
    assert.match(text(), /Cara Cepat/);
    assert.ok(renderer.root.findByProps({ className: 'learn-animation' }), 'animation player exists');
    // Back to the chapter, start Latihan: the first practice question renders (5 questions in SD).
    await act(async () => { renderer.root.findByProps({ className: 'ba-button outline learn-back' }).props.onClick(); });
    const practiceCard = renderer.root.findAllByProps({ className: 'learn-mode-card' })[1];
    await act(async () => { practiceCard.props.onClick(); });
    assert.match(text(), /Soal 1 dari 5/);
    assert.equal(renderer.root.findAllByProps({ className: 'learn-option' }).length, 4);
    await act(async () => { renderer.unmount(); });
  } finally {
    await server.close();
  }
});

// v1.29.0: Matematika SMP memakai layar pilih kelas 7/8/9 seperti SD.
test('LearnMode opens Matematika SMP grades 7-9 and a Kelas 7 chapter', { timeout: 30000 }, async () => {
  const noop = setupGlobals();
  const server = await startServer();
  let renderer;
  try {
    const { LanguageProvider } = await server.ssrLoadModule('/src/context/LanguageContext.jsx');
    const { ArenaProvider } = await server.ssrLoadModule('/src/context/ArenaContext.jsx');
    const { default: LearnMode } = await server.ssrLoadModule('/src/pages/LearnMode.jsx');
    const wrap = child => React.createElement(LanguageProvider, null, React.createElement(ArenaProvider, null, child));
    await act(async () => { renderer = create(wrap(React.createElement(LearnMode, { onBack: noop, onNavigate: noop }))); });
    const text = () => textOfNode(renderer.toJSON());
    assert.doesNotMatch(text(), /stability-error-state|Halaman ini mengalami masalah/);
    const smpCard = renderer.root.findAllByType('strong').find(n => (n.children || []).join('') === 'Matematika SMP');
    assert.ok(smpCard, 'Matematika SMP level card exists');
    // Kartu level berurutan: Matematika SD, Matematika SMP, Matematika SMA, ...
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-level-card' })[1].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-grade-card' }).length, 3, 'SMP grades 7-9');
    assert.match(text(), /Matematika SMP/);
    assert.match(text(), /Kelas 7/);
    assert.match(text(), /Kelas 9/);
    // Open Kelas 7 -> 9 chapters (Matematika SMP v1.29.0).
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-grade-card' })[0].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-chapter-card' }).length, 9);
    assert.ok(renderer.root.findByProps({ className: 'learn-ujian-card' }), 'ujian card exists');
    // Open the first chapter -> study screen with animation player and Cara Cepat.
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-chapter-card' })[0].props.onClick(); });
    assert.equal(renderer.root.findAllByProps({ className: 'learn-mode-card' }).length, 4);
    const studyCard = renderer.root.findAllByProps({ className: 'learn-mode-card' })[0];
    await act(async () => { studyCard.props.onClick(); });
    assert.match(text(), /Cara Cepat/);
    assert.ok(renderer.root.findByProps({ className: 'learn-animation' }), 'animation player exists');
    // Back from study -> chapter -> chapters -> grades (not subjects) for Matematika SMP.
    const clickBack = async () => act(async () => { renderer.root.findAll(n => n.type === 'button' && n.children?.some(c => String(c).includes('Kembali')))[0].props.onClick(); });
    await clickBack(); // chapter
    await clickBack(); // chapters
    await clickBack(); // grades
    assert.equal(renderer.root.findAllByProps({ className: 'learn-grade-card' }).length, 3, 'back from SMP chapters returns to grades');
    await clickBack(); // subjects
    // Matematika SMA Ujian setup is playable (not permanently disabled).
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-level-card' })[2].props.onClick(); });
    await act(async () => { renderer.root.findByProps({ className: 'learn-ujian-card' }).props.onClick(); });
    const startExamBtn = renderer.root.findAll(n => n.type === 'button' && String(n.props.className).includes('learn-wide'))[0];
    assert.equal(startExamBtn.props.disabled, false, 'Matematika SMA exam start button is enabled');
    // Go back to subjects -> open IPA SD 1 -> chapter 1 -> mark studied -> run quiz to result screen.
    await clickBack(); // chapters
    await clickBack(); // subjects
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-level-card' })[3].props.onClick(); }); // IPA SD
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-grade-card' })[0].props.onClick(); }); // Kelas 1
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-chapter-card' })[0].props.onClick(); }); // Bab 1
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-mode-card' })[0].props.onClick(); }); // Study
    const markBtn = renderer.root.findAll(n => n.type === 'button' && n.children?.some(c => String(c).includes('Tandai sudah dipelajari')))[0];
    await act(async () => { markBtn.props.onClick(); });
    await clickBack(); // chapter
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-mode-card' })[2].props.onClick(); }); // Kuis
    assert.ok(renderer.root.findByProps({ className: 'learn-quiz-dots' }), 'question navigator dots exist');
    for (let i = 0; i < 10; i++) {
      await act(async () => { renderer.root.findAll(n => n.type === 'button' && String(n.props.className).includes('learn-option'))[0].props.onClick(); });
      const nextBtn = renderer.root.findAll(n => n.type === 'button' && String(n.props.className).includes('ba-button primary'))[0];
      await act(async () => { nextBtn.props.onClick(); });
    }
    assert.match(text(), /Hasil Kuis/);
  } finally {
    if (renderer) await act(async () => { renderer.unmount(); });
    await server.close();
  }
});
