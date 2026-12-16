import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { create, act } from 'react-test-renderer';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

function setupGlobals() {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const noop = () => {};
  const values = new Map();
  const memory = { get length() { return values.size; }, key: i => [...values.keys()][i], getItem: k => values.get(k) ?? null, setItem: (k, v) => values.set(k, String(v)), removeItem: k => values.delete(k) };
  globalThis.localStorage = memory;
  globalThis.document = { hidden: false, querySelector: () => null, addEventListener: noop, removeEventListener: noop, body: { style: {} }, documentElement: { lang: 'id', dataset: {}, style: { setProperty: noop, removeProperty: noop }, classList: { toggle: noop } } };
  globalThis.window = { localStorage: memory, innerWidth: 390, innerHeight: 844, navigator: { standalone: false }, location: { hash: '#/belajar', href: 'http://localhost/#/belajar' }, addEventListener: noop, removeEventListener: noop, dispatchEvent: noop, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }) };
  globalThis.location = window.location;
  globalThis.requestAnimationFrame = () => 0;
  globalThis.cancelAnimationFrame = noop;
  globalThis.MutationObserver = class { observe() {} disconnect() {} };
}

const textOf = node => {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object') return textOf(node.children);
  return '';
};

test('simStepInfo equations match the reference media', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  try {
    const sim = await server.ssrLoadModule('/src/components/BulatPecahanSim.jsx');
    assert.equal(sim.simStepInfo('integer', { scene: 'ocean', start: -6, delta: 4 }, 3).equation, '-6 + 4 = -2');
    assert.equal(sim.simStepInfo('integer', { scene: 'thermometer', start: -4, delta: 7 }, 3).equation, '-4 + 7 = 3');
    assert.equal(sim.simStepInfo('fraction', { n1: 1, d1: 2, n2: 1, d2: 3, op: '+' }, 3).equation, '1/2 + 1/3 = 5/6');
    assert.equal(sim.simStepInfo('fraction', { n1: 3, d1: 4, n2: 1, d2: 2, op: '-' }, 3).equation, '3/4 - 1/2 = 1/4');
    assert.equal(sim.simStepInfo('decimal', { val1: 0.45, val2: 0.38, op: '+' }, 3).equation, '0,45 + 0,38 = 0,83');
    assert.equal(sim.simStepInfo('decimal', { val1: 1.25, val2: 0.70, op: '-' }, 3).equation, '1,25 - 0,7 = 0,55');
    assert.equal(sim.fractionMath({ n1: 2, d1: 5, n2: 1, d2: 2, op: '+' }).resN, 9);
    assert.equal(sim.decimalMath({ val1: 0.45, val2: 0.38, op: '+' }).hasCarry, true);
    assert.equal(sim.SIM_CURRICULUM.integer.presets.length, 3);
    assert.equal(sim.SIM_CURRICULUM.fraction.quiz.length, 3);
    assert.equal(sim.SIM_CURRICULUM.decimal.quiz.length, 3);
  } finally { await server.close(); }
});

test('BulatPecahanSim renders tabs, presets, explore and mini quiz', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  let renderer;
  try {
    const { default: BulatPecahanSim } = await server.ssrLoadModule('/src/components/BulatPecahanSim.jsx');
    await act(async () => { renderer = create(React.createElement(BulatPecahanSim)); });
    const text = () => textOf(renderer.toJSON());
    assert.match(text(), /Ikan di Bawah Laut/);
    assert.match(text(), /Bilangan Bulat/);
    assert.match(text(), /Operasi Pecahan/);
    assert.match(text(), /Operasi Desimal/);
    assert.equal(renderer.root.findAllByType('canvas').length, 1, 'one simulation canvas');
    assert.match(text(), /Persamaan:/);
    assert.match(text(), /-6 \+ 4 = -2/);
    // Switch to the fraction module.
    const fracTab = renderer.root.findAllByType('button').find(b => textOf(b.children).includes('Operasi Pecahan'));
    await act(async () => { fracTab.props.onClick(); });
    assert.match(text(), /Membelah & Menyatukan Pecahan \(1\/2 \+ 1\/3\)/);
    assert.match(text(), /1\/2 \+ 1\/3 = 5\/6/);
    // Switch to decimal, then back to integer for the quiz.
    const decTab = renderer.root.findAllByType('button').find(b => textOf(b.children).includes('Operasi Desimal'));
    await act(async () => { decTab.props.onClick(); });
    assert.match(text(), /Penjumlahan Desimal & Simpanan/);
    const intTab = renderer.root.findAllByType('button').find(b => textOf(b.children).includes('Bilangan Bulat'));
    await act(async () => { intTab.props.onClick(); });
    // Explore panel.
    const exploreBtn = renderer.root.findAllByType('button').find(b => textOf(b.children) === 'Coba Sendiri');
    await act(async () => { exploreBtn.props.onClick(); });
    assert.match(text(), /Eksplorasi Angka Sendiri/);
    // Mini quiz: answer the first question correctly.
    const quizBtn = renderer.root.findAllByType('button').find(b => textOf(b.children) === 'Kuis Mini');
    await act(async () => { quizBtn.props.onClick(); });
    assert.match(text(), /Seekor ikan berada 5 meter/);
    const options = renderer.root.findAll(n => n.type === 'button' && typeof n.props.className === 'string' && n.props.className.includes('learn-option'));
    assert.equal(options.length, 4);
    await act(async () => { options[2].props.onClick(); });
    assert.match(text(), /Benar!/);
    assert.match(text(), /-5 \+ 8 = 3 meter/);
  } finally { if (renderer) renderer.unmount(); await server.close(); }
});

test('LearnMode study screen for mat-sd6-bulat-campuran shows the interactive simulation', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, plugins: [{ name: 'modal-fixture', enforce: 'pre', load(id) { if (id.endsWith('/components/Dialog.jsx')) return 'export default function Dialog(){return null;}'; } }] });
  let renderer;
  try {
    const noop = () => {};
    const { LanguageProvider } = await server.ssrLoadModule('/src/context/LanguageContext.jsx');
    const { ArenaProvider } = await server.ssrLoadModule('/src/context/ArenaContext.jsx');
    const { default: LearnMode } = await server.ssrLoadModule('/src/pages/LearnMode.jsx');
    const wrap = child => React.createElement(LanguageProvider, null, React.createElement(ArenaProvider, null, child));
    await act(async () => { renderer = create(wrap(React.createElement(LearnMode, { onBack: noop, onNavigate: noop }))); });
    const text = () => textOf(renderer.toJSON());
    // Matematika SD -> Kelas 6 -> bab pertama -> Belajar.
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-level-card' })[0].props.onClick(); });
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-grade-card' })[5].props.onClick(); });
    assert.match(text(), /Operasi Pecahan & Desimal & Bilangan Bulat/);
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-chapter-card' })[0].props.onClick(); });
    await act(async () => { renderer.root.findAllByProps({ className: 'learn-mode-card' })[0].props.onClick(); });
    assert.match(text(), /Simulasi Interaktif/);
    assert.match(text(), /Ikan di Bawah Laut/);
    assert.equal(renderer.root.findAllByType('canvas').length, 1, 'simulation canvas replaces the frame player for this chapter');
    const { fractionMath, simStepInfo } = await server.ssrLoadModule('/src/components/BulatPecahanSim.jsx');
    assert.equal(fractionMath({ n1: 1, d1: 2, n2: 1, d2: 2, op: '-' }).simp, '', 'zero fraction result does not simplify to 0/1');
    assert.equal(fractionMath({ n1: 3, d1: 4, n2: 2, d2: 3, op: '×' }).simp, ' = 1/2');
    assert.equal(fractionMath({ n1: 3, d1: 4, n2: 3, d2: 2, op: '÷' }).simp, ' = 1/2');
    assert.match(simStepInfo('fraction', { n1: 3, d1: 4, n2: 2, d2: 3, op: '×' }, 3).equation, /6\/12 = 1\/2/);
  } finally { if (renderer) renderer.unmount(); await server.close(); }
});
