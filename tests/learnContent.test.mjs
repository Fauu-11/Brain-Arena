import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEARN_TRACKS, getTrack, getChapter, gradeBank, quizQuestions, drawRandom, drawFresh, shuffleOptions,
  withStudied, withPractice, withQuiz, withUjian, ujianEntry, trackSummary, UJIAN_OPTIONS,
  UJIAN_BAB_OPTIONS, withUjianBab, ujianBabEntry,
} from '../src/data/learn/learnContent.js';

const seenChapters = new Set();
// Matematika SD v1.28.0: 5-6 bab per kelas (Fase A/B/C).
const MATH_SD_CHAPTERS = { 1: 5, 2: 5, 3: 5, 4: 6, 5: 6, 6: 5 };
// Matematika SMP v1.29.0: 9 bab Kelas 7, 9 bab Kelas 8, 5 bab Kelas 9.
const MATH_SMP_CHAPTERS = { 7: 9, 8: 9, 9: 5 };
const ANIMATION_VISUALS = ['dots', 'coins', 'clock', 'shapes', 'bars', 'numberline', 'fraction', 'grid', 'venn', 'coordinate', 'triangle', 'parabola', 'angle', 'circuit', 'watercycle', 'solar', 'particles', 'organ'];

function checkQuestion(q, chapterId) {
  assert.ok(typeof q.q === 'string' && q.q.trim().length > 0, `${chapterId} question text`);
  assert.equal(q.options.length, 4, `${chapterId} options count: ${q.q}`);
  for (const opt of q.options) assert.ok(typeof opt === 'string' && opt.trim().length > 0, `${chapterId} option text`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `${chapterId} answer index: ${q.q}`);
  assert.ok(typeof q.explain === 'string' && q.explain.trim().length > 0, `${chapterId} explain: ${q.q}`);
}

test('learn curriculum has Math SD 5-6 chapters per grade, Math SMP per grade, other tracks 3', () => {
  // 2 subjects x 6 SD grades + Matematika SMP 3 grades + IPA SMP + 2 subjects x SMA = 18 tracks.
  assert.equal(LEARN_TRACKS.length, 18);
  const keys = new Set();
  for (const track of LEARN_TRACKS) {
    assert.ok(['matematika', 'ipa'].includes(track.subject), `subject ${track.subject}`);
    assert.ok(['sd', 'smp', 'sma'].includes(track.level), `level ${track.level}`);
    if (track.level === 'sd') assert.ok(Number.isInteger(track.grade) && track.grade >= 1 && track.grade <= 6, `grade ${track.grade}`);
    else if (track.subject === 'matematika' && track.level === 'smp') assert.ok(Number.isInteger(track.grade) && track.grade >= 7 && track.grade <= 9, `grade ${track.grade}`);
    else assert.equal(track.grade ?? null, null, `${track.subject}-${track.level} has no grade`);
    const expected = track.subject === 'matematika' && track.level === 'sd'
      ? MATH_SD_CHAPTERS[track.grade]
      : track.subject === 'matematika' && track.level === 'smp'
        ? MATH_SMP_CHAPTERS[track.grade]
        : 3;
    assert.equal(track.chapters.length, expected, `${track.subject}-${track.level}-${track.grade ?? ''} chapters`);
    const key = track.grade ? `${track.subject}-${track.level}-${track.grade}` : `${track.subject}-${track.level}`;
    assert.ok(!keys.has(key), `duplicate track ${key}`);
    keys.add(key);
    assert.equal(getTrack(track.subject, track.level, track.grade ?? null), track);
  }
  // Every SD grade exists for both subjects.
  for (const subject of ['matematika', 'ipa']) {
    for (let g = 1; g <= 6; g++) assert.ok(getTrack(subject, 'sd', g), `${subject} sd ${g} exists`);
  }
  // Every SMP Math grade exists.
  for (let g = 7; g <= 9; g++) assert.ok(getTrack('matematika', 'smp', g), `matematika smp ${g} exists`);
});

test('every chapter has full material, examples, practice and a question bank', () => {
  for (const track of LEARN_TRACKS) {
    for (const chapter of track.chapters) {
      assert.ok(!seenChapters.has(chapter.id), `duplicate chapter id ${chapter.id}`);
      seenChapters.add(chapter.id);
      assert.ok(chapter.title && chapter.summary, `${chapter.id} title/summary`);
      const isMathSD = track.subject === 'matematika' && track.level === 'sd';
      const isMathSMP = track.subject === 'matematika' && track.level === 'smp';
      if (isMathSD || isMathSMP) {
        // Matematika SD v1.28.0 dan SMP v1.29.0: materi lengkap 4-5 seksi,
        // 2-3 contoh, 5 latihan, bank 50 soal, 3-5 Cara Cepat, animasi 3-6 frame.
        assert.ok(Array.isArray(chapter.material) && chapter.material.length >= 4 && chapter.material.length <= 5, `${chapter.id} material sections`);
        for (const section of chapter.material) {
          assert.ok(section.heading && section.heading.trim().length > 0, `${chapter.id} section heading`);
          assert.ok(Array.isArray(section.points) && section.points.length >= 2 && section.points.length <= 5, `${chapter.id} section points`);
          for (const point of section.points) assert.ok(typeof point === 'string' && point.trim().length > 0, `${chapter.id} material point`);
        }
        assert.ok(Array.isArray(chapter.examples) && chapter.examples.length >= 2 && chapter.examples.length <= 3, `${chapter.id} examples`);
        assert.ok(chapter.practice.length === 5, `${chapter.id} practice count`);
        assert.equal(chapter.bank.length, 50, `${chapter.id} bank size`);
        assert.ok(Array.isArray(chapter.quickTips) && chapter.quickTips.length >= 3 && chapter.quickTips.length <= 5, `${chapter.id} quickTips`);
        for (const tip of chapter.quickTips) assert.ok(typeof tip === 'string' && tip.trim().length > 0, `${chapter.id} quickTip text`);
        assert.ok(chapter.animation && typeof chapter.animation.title === 'string' && chapter.animation.title.trim().length > 0, `${chapter.id} animation title`);
        assert.ok(typeof chapter.animation.story === 'string' && chapter.animation.story.trim().length > 0, `${chapter.id} animation story`);
        assert.ok(Array.isArray(chapter.animation.frames) && chapter.animation.frames.length >= 3 && chapter.animation.frames.length <= 6, `${chapter.id} animation frames`);
        for (const frame of chapter.animation.frames) {
          assert.ok(typeof frame.caption === 'string' && frame.caption.trim().length > 0, `${chapter.id} animation frame caption`);
          assert.ok(ANIMATION_VISUALS.includes(frame.visual), `${chapter.id} animation frame visual: ${frame.visual}`);
          if (frame.value !== undefined) assert.ok(typeof frame.value === 'string' && frame.value.trim().length > 0, `${chapter.id} animation frame value`);
        }
      } else {
        // SD lain dan SMP/SMA: bentuk lama dipertahankan.
        // SD chapters have 3 full sections; migrated SMP/SMA chapters keep
        // their old material as a single section.
        const minSections = track.level === 'sd' ? 3 : 1;
        const maxPoints = track.level === 'sd' ? 4 : 6;
        assert.ok(Array.isArray(chapter.material) && chapter.material.length >= minSections && chapter.material.length <= 4, `${chapter.id} material sections`);
        for (const section of chapter.material) {
          assert.ok(section.heading && section.heading.trim().length > 0, `${chapter.id} section heading`);
          assert.ok(Array.isArray(section.points) && section.points.length >= 2 && section.points.length <= maxPoints, `${chapter.id} section points`);
          for (const point of section.points) assert.ok(typeof point === 'string' && point.trim().length > 0, `${chapter.id} material point`);
        }
        assert.ok(Array.isArray(chapter.examples) && chapter.examples.length >= 1 && chapter.examples.length <= 2, `${chapter.id} examples`);
        assert.ok(chapter.practice.length >= 4 && chapter.practice.length <= 5, `${chapter.id} practice count`);
        assert.ok(chapter.bank.length >= 9, `${chapter.id} bank size`);
      }
      for (const ex of chapter.examples) {
        assert.ok(ex.q && ex.answer, `${chapter.id} example q/answer`);
        assert.ok(Array.isArray(ex.steps) && ex.steps.length >= 2, `${chapter.id} example steps`);
      }
      const texts = new Set();
      for (const q of [...chapter.practice, ...chapter.bank]) {
        checkQuestion(q, chapter.id);
        assert.ok(!texts.has(q.q), `${chapter.id} duplicate question: ${q.q}`);
        texts.add(q.q);
      }
      const positions = new Set(chapter.bank.map(q => q.answer));
      assert.ok(positions.size >= 2, `${chapter.id} bank answers never vary position`);
      assert.equal(getChapter(track, chapter.id), chapter);
    }
  }
});

test('math SD chapters have quickTips, animation, 50-question bank and ujianBab progress', () => {
  const track = getTrack('matematika', 'sd', 1);
  assert.equal(track.chapters.length, 5);
  for (const c of track.chapters) {
    assert.ok(c.quickTips.length >= 3 && c.quickTips.length <= 5);
    assert.ok(c.animation.frames.length >= 3 && c.animation.frames.length <= 6);
    assert.equal(c.bank.length, 50);
  }
  const next = withUjianBab({}, track, track.chapters[0].id, 40, 50);
  assert.equal(ujianBabEntry(next, track, track.chapters[0].id).ujianBabBest, 40);
});

test('SD and SMP Math grade banks support 50-question grade exams and 10-50 question chapter exams', () => {
  for (const track of LEARN_TRACKS) {
    const bank = gradeBank(track);
    assert.equal(bank.length, track.chapters.reduce((n, c) => n + c.bank.length, 0));
    const expectedTotal = track.chapters.length * 50;
    assert.ok(bank.length >= expectedTotal, `${track.subject}-${track.level}-${track.grade ?? ''} bank ${bank.length} < ${expectedTotal}`);
    for (const n of UJIAN_OPTIONS) assert.ok(n <= bank.length, `ujian ${n} > bank ${bank.length}`);
    const seenBankQ = new Set();
    for (const chapter of track.chapters) {
      assert.ok(chapter.bank.length >= 50, `${chapter.id} bank ${chapter.bank.length} < 50`);
      assert.ok(Array.isArray(chapter.quickTips) && chapter.quickTips.length >= 3, `${chapter.id} quickTips`);
      assert.ok(chapter.animation && Array.isArray(chapter.animation.frames) && chapter.animation.frames.length >= 3, `${chapter.id} animation`);
      for (const n of UJIAN_BAB_OPTIONS) assert.ok(n <= chapter.bank.length, `ujian bab ${n} > bank ${chapter.bank.length}`);
      for (const q of chapter.bank) {
        assert.ok(!seenBankQ.has(q.q), `${track.subject}-${track.level}-${track.grade ?? ''}: duplicate bank question "${q.q}"`);
        seenBankQ.add(q.q);
      }
    }
    assert.ok(quizQuestions(track.chapters[0]) >= 5 && quizQuestions(track.chapters[0]) <= 10, 'quiz size');
    for (const chapter of track.chapters) {
      for (const q of [...(chapter.practice || []), ...(chapter.bank || [])]) {
        assert.equal(new Set(q.options).size, q.options.length, `${chapter.id}: duplicate options in "${q.q}"`);
      }
    }
  }
});

test('drawRandom returns unique items from the source', () => {
  const source = [1, 2, 3, 4, 5];
  for (let run = 0; run < 20; run++) {
    const drawn = drawRandom(source, 3);
    assert.equal(drawn.length, 3);
    assert.equal(new Set(drawn).size, 3);
    for (const item of drawn) assert.ok(source.includes(item));
  }
  assert.equal(drawRandom(source, 99).length, 5);
  assert.deepEqual(drawRandom([], 5), []);
  // Ujian Bab 50 soal dari bank 50 soal tidak boleh ada yang berulang.
  const full = Array.from({ length: 50 }, (_, i) => i);
  for (let run = 0; run < 10; run++) {
    const drawn = drawRandom(full, 50);
    assert.equal(drawn.length, 50);
    assert.equal(new Set(drawn).size, 50);
  }
});

test('learn progress helpers keep best scores and do not mutate', () => {
  const track = LEARN_TRACKS.find(t => t.level === 'sd' && t.grade === 1);
  const chapterId = track.chapters[0].id;
  const empty = {};
  const studied = withStudied(empty, track, chapterId);
  assert.equal(empty['matematika-sd-1'], undefined, 'input not mutated');
  assert.equal(studied['matematika-sd-1'][chapterId].studied, true);
  const p1 = withPractice(studied, track, chapterId, 4, 5);
  const p2 = withPractice(p1, track, chapterId, 3, 5);
  assert.equal(p2['matematika-sd-1'][chapterId].practiceBest, 4, 'practice keeps best');
  const q1 = withQuiz(p2, track, chapterId, 8, 10);
  const q2 = withQuiz(q1, track, chapterId, 9, 10);
  assert.equal(q2['matematika-sd-1'][chapterId].quizBest, 9, 'quiz keeps best');
  const u1 = withUjian(q2, track, 35, 50);
  const u2 = withUjian(u1, track, 30, 50);
  assert.equal(ujianEntry(u2, track).ujianBest, 35, 'ujian keeps best');
  // Ujian Bab: skor terbaik per bab dipertahankan, input tidak dimutasi.
  const b0 = {};
  const b1 = withUjianBab(b0, track, chapterId, 40, 50);
  assert.equal(b0['matematika-sd-1'], undefined, 'ujianBab input not mutated');
  const b2 = withUjianBab(b1, track, chapterId, 30, 50);
  assert.equal(ujianBabEntry(b2, track, chapterId).ujianBabBest, 40, 'ujianBab keeps best');
  assert.equal(ujianBabEntry(b2, track, chapterId).ujianBabTotal, 50, 'ujianBab total');
  const summary = trackSummary(u2, track);
  assert.equal(summary.total, 5);
  assert.equal(summary.studied, 1);
  assert.equal(summary.practiced, 1);
  assert.equal(summary.quizzed, 1);
});

// Regresi 2026-11-23: kunci jawaban "(-15) + 20 - 8" sempat menunjuk "3"
// padahal penjelasan dan hitungannya -3 — jawaban benar dinilai salah.
test('(-15) + 20 - 8 key points at -3, not 3', () => {
  const track = getTrack('matematika', 'sd', 6);
  const chapter = getChapter(track, 'mat-sd6-bulat-campuran');
  const q = chapter.bank.find(x => x.q === 'Hasil dari (-15) + 20 - 8 adalah ...');
  assert.ok(q, 'question exists');
  assert.equal(q.options[q.answer], '-3');
});

// Audit semua soal hitung "Hasil dari <expr> adalah ...": kunci jawaban
// harus sama dengan hasil hitungan (pemisah ribuan Indonesia "1.000",
// koma desimal "2,5", pecahan "5/6" ikut ditangani).
test('every computable "Hasil dari ..." question key matches its arithmetic', () => {
  const parseNum = s => {
    const m = String(s).trim().match(/^(-?[\d.]+(?:[.,]\d+)?(?:\s+\d+\/\d+)?(?:\/\d+)?)/);
    if (!m) return null;
    let t = m[1];
    while (/(\d)\.(\d{3})(?!\d)/.test(t)) t = t.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');
    t = t.replace(',', '.');
    if (t.includes('/')) {
      if (t.includes(' ')) { const [w, f] = t.split(' '); const [a, b] = f.split('/').map(Number); return Number(w) + a / b; }
      const [a, b] = t.split('/').map(Number); return b === 0 ? null : a / b;
    }
    const v = Number(t);
    return Number.isFinite(v) ? v : null;
  };
  const evalExpr = expr => {
    // 'x' sebagai variabel aljabar (mis. 3x(2x - 1)) bukan tanda kali —
    // soal seperti itu tidak bisa diaudit numerik, jadi dilewati.
    // Tanda kali ditulis "3 x 4" (dengan spasi) dan tidak cocok pola ini.
    if (/(\d)x|x(\d)|x\(|\)x/.test(expr)) return null;
    let e = expr.replace(/x/g, '*').replace(/:/g, '/');
    while (/(\d)\.(\d{3})(?!\d)/.test(e)) e = e.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');
    e = e.replace(/,/g, '.').replace(/(\d)\s+(\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+)\/(\d+)/g, '($1/$2)');
    if (!/^[0-9.+\-*/() ]+$/.test(e)) return null;
    try { const v = Function(`"use strict"; return (${e})`)(); return Number.isFinite(v) ? v : null; } catch { return null; }
  };
  let checked = 0;
  for (const track of LEARN_TRACKS) for (const chapter of track.chapters) {
    for (const q of [...(chapter.bank || []), ...(chapter.practice || [])]) {
      const m = q.q.match(/^Hasil dari (.+) adalah/);
      if (!m) continue;
      const val = evalExpr(m[1]);
      const key = parseNum(q.options[q.answer]);
      if (val === null || key === null) continue;
      checked++;
      assert.ok(Math.abs(val - key) <= 1e-9, `${chapter.id}: "${q.q}" key is ${q.options[q.answer]} but computes to ${val}`);
    }
  }
  assert.ok(checked >= 90, `expected >=90 audited questions, got ${checked}`);
});

// Regresi 2026-11-23: percobaan Kuis/Ujian yang berurutan jangan
// menampilkan soal yang itu-itu saja.
test('drawFresh does not repeat the previous attempt when the bank allows it', () => {
  const pool = Array.from({ length: 50 }, (_, i) => ({ q: `soal ${i}`, options: ['a', 'b', 'c', 'd'], answer: 0 }));
  const first = drawFresh(pool, 10, 'test-scope-drawfresh');
  const second = drawFresh(pool, 10, 'test-scope-drawfresh');
  assert.equal(first.length, 10);
  assert.equal(second.length, 10);
  assert.equal(new Set([...first, ...second].map(q => q.q)).size, 20, 'two consecutive draws share no question');
  const full = drawFresh(pool, 50, 'test-scope-drawfresh-full');
  assert.equal(full.length, 50, 'drawing the whole bank falls back to the full pool');
  // When remaining fresh < n, all remaining fresh items are included first.
  const first30 = drawFresh(pool, 30, 'test-scope-drawfresh-topup');
  const second30 = drawFresh(pool, 30, 'test-scope-drawfresh-topup');
  const firstSet = new Set(first30.map(q => q.q));
  const freshInSecond = second30.filter(q => !firstSet.has(q.q));
  assert.equal(freshInSecond.length, 20, 'all 20 remaining fresh questions are drawn before repeating');
});

test('ujianOptions, ujianBabOptions, and withUjianBab handle small banks and ratio comparison', async () => {
  const { withUjianBab, ujianOptions, ujianBabOptions } = await import('../src/data/learn/learnContent.js');
  assert.deepEqual(ujianOptions(27), [27]);
  assert.deepEqual(ujianBabOptions(9), [9]);
  const track = { subject: 'matematika', level: 'sd', grade: 1 };
  let prog = withUjianBab({}, track, 'bab-1', 9, 10);
  prog = withUjianBab(prog, track, 'bab-1', 8, 50);
  assert.equal(prog['matematika-sd-1']['bab-1'].ujianBabBest, 9);
  assert.equal(prog['matematika-sd-1']['bab-1'].ujianBabTotal, 10);
});

test('shuffleOptions keeps the same correct option text and option set', () => {
  const q = { q: 'contoh', options: ['-3', '3', '43', '-43'], answer: 0, explain: 'x' };
  for (let i = 0; i < 20; i++) {
    const shuffled = shuffleOptions(q);
    assert.equal(shuffled.options[shuffled.answer], '-3');
    assert.deepEqual([...shuffled.options].sort(), [...q.options].sort());
    assert.equal(shuffled.q, q.q);
  }
  assert.deepEqual(q.options, ['-3', '3', '43', '-43'], 'original question is not mutated');
});
