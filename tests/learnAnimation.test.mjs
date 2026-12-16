import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { create, act } from 'react-test-renderer';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

function setupGlobals() {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const noop = () => {};
  globalThis.requestAnimationFrame = () => 0;
  globalThis.cancelAnimationFrame = noop;
}

const textOf = node => {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object') return textOf(node.children);
  return '';
};

const SAMPLE = {
  title: 'Garis Bilangan',
  story: 'Ikan berenang di garis bilangan.',
  frames: [
    { caption: 'Permukaan laut adalah 0 meter.', visual: 'numberline', value: '0-10:0' },
    { caption: 'Ikan berada 5 meter di bawah permukaan.', visual: 'numberline', value: '0-10:5' },
    { caption: 'Ikan naik sampai 10 meter.', visual: 'numberline', value: '0-10:10' },
  ],
};

test('parseAnimParams and interpAnimParams interpolate between frames', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  try {
    const anim = await server.ssrLoadModule('/src/components/LearnAnimation.jsx');
    assert.deepEqual(anim.parseAnimParams('numberline', '-10-10:-6'), { min: -10, max: 10, mark: -6 });
    assert.deepEqual(anim.parseAnimParams('fraction', '1/2'), { numer: 1, denom: 2 });
    assert.deepEqual(anim.parseAnimParams('dots', '7'), { n: 7 });
    const mid = anim.interpAnimParams('numberline', { visual: 'numberline', value: '-10-10:-6' }, { visual: 'numberline', value: '-10-10:-2' }, 0.5);
    assert.equal(mid.mark, -4);
    const dots = anim.interpAnimParams('dots', { visual: 'dots', value: '5' }, { visual: 'dots', value: '10' }, 0.5);
    assert.equal(dots.n, 8);
    const frac = anim.interpAnimParams('fraction', { visual: 'fraction', value: '1/4' }, { visual: 'fraction', value: '3/4' }, 0.5);
    assert.equal(frac.numer, 2);
    const clock = anim.interpAnimParams('clock', { visual: 'clock', value: '7:00' }, { visual: 'clock', value: '8:30' }, 0.5);
    assert.equal(clock.hour, 7.5);
    assert.equal(clock.minute, 15);
    // Ganti visual: tanpa interpolasi, langsung frame baru.
    const switched = anim.interpAnimParams('fraction', { visual: 'dots', value: '5' }, { visual: 'fraction', value: '3/4' }, 0.5);
    assert.deepEqual(switched, { numer: 3, denom: 4 });
  } finally { await server.close(); }
});

test('new SMP visuals parse and interpolate', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  try {
    const anim = await server.ssrLoadModule('/src/components/LearnAnimation.jsx');
    assert.deepEqual(anim.parseAnimParams('venn', '12,8,5'), { a: 12, b: 8, ab: 5 });
    assert.deepEqual(anim.parseAnimParams('coordinate', '3,-2'), { points: [{ x: 3, y: -2 }] });
    assert.deepEqual(anim.parseAnimParams('coordinate', '1,1;-2,3'), { points: [{ x: 1, y: 1 }, { x: -2, y: 3 }] });
    assert.deepEqual(anim.parseAnimParams('triangle', '3,4,5'), { a: 3, b: 4, c: 5 });
    assert.deepEqual(anim.parseAnimParams('angle', '90'), { deg: 90 });
    assert.deepEqual(anim.parseAnimParams('parabola', '1,0,-4'), { a: 1, b: 0, c: -4 });
    const venn = anim.interpAnimParams('venn', { visual: 'venn', value: '10,6,4' }, { visual: 'venn', value: '12,8,5' }, 0.5);
    assert.equal(venn.a, 11);
    assert.equal(venn.b, 7);
    assert.equal(venn.ab, 4.5);
    const coord = anim.interpAnimParams('coordinate', { visual: 'coordinate', value: '0,0' }, { visual: 'coordinate', value: '4,2' }, 0.5);
    assert.deepEqual(coord.points, [{ x: 2, y: 1 }]);
    const angle = anim.interpAnimParams('angle', { visual: 'angle', value: '30' }, { visual: 'angle', value: '90' }, 0.5);
    assert.equal(angle.deg, 60);
  } finally { await server.close(); }
});

test('every animation frame value parses to finite numbers', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  try {
    const { LEARN_TRACKS } = await server.ssrLoadModule('/src/data/learn/learnContent.js');
    const anim = await server.ssrLoadModule('/src/components/LearnAnimation.jsx');
    const allFinite = v => v === null || (typeof v === 'number' ? Number.isFinite(v) : typeof v === 'string' || (Array.isArray(v) ? v.every(p => Object.values(p).every(allFinite)) : false));
    let checked = 0;
    for (const track of LEARN_TRACKS) for (const ch of track.chapters) {
      if (!ch.animation) continue;
      for (const f of ch.animation.frames) {
        checked++;
        if (f.visual === 'numberline') assert.match(f.value, /^-?\d+--?\d+:-?\d+$/, `${ch.id} numberline value must be min-max:mark, got ${f.value}`);
        const p = anim.parseAnimParams(f.visual, f.value);
        assert.ok(Object.values(p).every(allFinite), `${ch.id} frame ${JSON.stringify(f)} parses to non-finite ${JSON.stringify(p)}`);
      }
    }
    assert.ok(checked > 100, `expected many frames, got ${checked}`);
  } finally { await server.close(); }
});

test('LearnAnimation renders venn and coordinate frames', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  let renderer;
  try {
    const { default: LearnAnimation } = await server.ssrLoadModule('/src/components/LearnAnimation.jsx');
    await act(async () => { renderer = create(React.createElement(LearnAnimation, { animation: { title: 'Himpunan', story: 'Diagram Venn.', frames: [{ caption: 'Anggota A saja 12, B saja 8, irisan 5.', visual: 'venn', value: '12,8,5' }] } })); });
    const text = () => textOf(renderer.toJSON());
    assert.match(text(), /Anggota A saja/);
    assert.match(text(), /12/);
    await act(async () => { renderer = create(React.createElement(LearnAnimation, { animation: { title: 'Koordinat', story: 'Titik.', frames: [{ caption: 'Titik (3, -2) di kuadran IV.', visual: 'coordinate', value: '3,-2' }] } })); });
    assert.match(textOf(renderer.toJSON()), /Titik \(3, -2\)/);
    for (const [visual, value] of [['circuit', '1,2,1'], ['watercycle', '1,1,1'], ['solar', '4,2,3'], ['particles', '2,2,12'], ['organ', '1,2,1']]) {
      await act(async () => { renderer = create(React.createElement(LearnAnimation, { animation: { title: visual, story: visual, frames: [{ caption: `Frame ${visual}`, visual, value }] } })); });
      assert.match(textOf(renderer.toJSON()), new RegExp(`Frame ${visual}`));
    }
  } finally { if (renderer) renderer.unmount(); await server.close(); }
});

test('LearnAnimation plays, steps and changes speed', { timeout: 30000 }, async () => {
  setupGlobals();
  const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  let renderer;
  try {
    const { default: LearnAnimation } = await server.ssrLoadModule('/src/components/LearnAnimation.jsx');
    await act(async () => { renderer = create(React.createElement(LearnAnimation, { animation: SAMPLE })); });
    const text = () => textOf(renderer.toJSON());
    assert.match(text(), /Permukaan laut adalah 0 meter/);
    assert.match(text(), /Langkah 1 dari 3/);
    assert.ok(renderer.root.findByProps({ className: 'learn-animation-progress' }), 'progress bar exists');
    assert.ok(renderer.root.findAll(n => n.type === 'button' && typeof n.props.className === 'string' && n.props.className.startsWith('learn-animation-dot')).length >= 3, 'frame dots');
    // Lanjut ke frame 2: penanda garis bilangan ikut pindah ke 5.
    const next = renderer.root.findAllByType('button').find(b => textOf(b.children) === 'Lanjut');
    await act(async () => { next.props.onClick(); });
    assert.match(text(), /Ikan berada 5 meter/);
    assert.match(text(), /Langkah 2 dari 3/);
    // Dot ke-3 langsung ke frame terakhir.
    const dots = renderer.root.findAll(n => n.type === 'button' && typeof n.props.className === 'string' && n.props.className.startsWith('learn-animation-dot'));
    await act(async () => { dots[2].props.onClick(); });
    assert.match(text(), /Ikan naik sampai 10 meter/);
    assert.match(text(), /Putar lagi/);
    // Putar -> Jeda, lalu Jeda -> Putar lagi.
    const play = renderer.root.findAllByType('button').find(b => textOf(b.children).includes('Putar'));
    await act(async () => { play.props.onClick(); });
    assert.match(text(), /Jeda/);
    const pause = renderer.root.findAllByType('button').find(b => textOf(b.children).trim() === 'Jeda');
    await act(async () => { pause.props.onClick(); });
    assert.match(text(), /Langkah 1 dari 3/);
    assert.match(text(), /Putar/);
    // Kecepatan 1.5x bisa dipilih.
    const speed = renderer.root.findAllByType('button').find(b => textOf(b.children) === '1.5x');
    await act(async () => { speed.props.onClick(); });
    assert.ok(speed.props.className.includes('selected') || renderer.root.findAllByType('button').some(b => textOf(b.children) === '1.5x' && b.props.className.includes('selected')), '1.5x selected');
  } finally { if (renderer) renderer.unmount(); await server.close(); }
});
