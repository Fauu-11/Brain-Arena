# Brain Arena Belajar SD Lengkap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand Mode Belajar Matematika SD from 3 chapters per grade to 32 chapters (5–6 per grade, Fase A/B/C), each with a daily-life animation, Cara Cepat, complete material, and a 50-question bank, plus Ujian Bab (10–50 questions) and a fixed 50-question Ujian Kelas.

**Architecture:** Keep the existing LearnMode/learnContent shape. Add two new chapter fields (`quickTips`, `animation`) and one new exam kind (`ujianBab`) with its own progress helper. Content is written per grade-pair file, in phases Fase A → B → C, each phase verified before the next.

**Tech Stack:** React 19 + Vite, plain JS data files, node:test, oxlint. No new dependencies. Animations are HTML/CSS/JS + SVG rendered by one shared component, no video files.

**Spec:** `docs/superpowers/specs/2026-11-20-brain-arena-belajar-sd-lengkap-design.md`

## Global Constraints

- Animations are interactive HTML/CSS/JS + SVG inside the app; no MP4/video files, no new dependencies.
- Material is Indonesian, Kurikulum Merdeka, for children SD kelas 1–6.
- Progress stays in localStorage key `ba_learn_progress_v1`; helpers must not mutate input; best scores are kept, never lowered.
- Keep existing chapter ids where the topic matches (progress compatibility); new chapters get new ids listed in Tasks 3–5.
- Every question: 4 options, integer `answer` 0–3, non-empty `explain`, no duplicate question text inside one chapter (practice + bank combined).
- `npm run ci:verify` must pass after every task (check:release + test + lint + build).
- Version bump to 1.28.0 only in Task 6, after all content lands.

## Review Focus

- A Ujian Bab of 50 questions drawn from a 50-question bank must never repeat a question in one exam — `drawRandom` must be exercised with n = bank length.
- A child opening a new chapter must see its animation play and its Cara Cepat box; a chapter missing either must fail a test, not render silently without them.
- Old progress (3-chapter ids) must still load; a renamed chapter id would orphan a child's studied/quiz scores.
- Ujian Kelas must be exactly 50 questions; the old 20/30/40 selector must not survive anywhere in the UI.
- A wrong answer in Latihan/Kuis/Ujian must show the correct answer and explanation, never a blank review line.

## File Structure

- Modify: `src/data/learnContent.js` — constants, `withUjianBab`, validation rules for Math SD chapters.
- Modify: `src/pages/LearnMode.jsx` — animation + Cara Cepat on Study screen, Ujian Bab card + setup, Ujian Kelas fixed at 50.
- Create: `src/components/LearnAnimation.jsx` — one shared animation player (Play / Jeda / Ulangi, frame captions).
- Modify: `src/data/learnMathSD12.js` — Kelas 1–2, 5 chapters each (Task 3).
- Modify: `src/data/learnMathSD34.js` — Kelas 3–4, 5 + 6 chapters (Task 4).
- Modify: `src/data/learnMathSD56.js` — Kelas 5–6, 6 + 5 chapters (Task 5).
- Modify: `tests/learnContent.test.mjs`, `tests/learnMode.test.mjs` — new chapter counts, bank 50, Ujian Bab, animation/quickTips presence.
- Modify: `package.json`, `public/manifest.webmanifest`, `public/service-worker.js` — version 1.27.0 → 1.28.0, only in Task 6.

### Task 1: Foundation — data model, Ujian Bab, validation

**Files:**
- Modify: `src/data/learnContent.js`
- Modify: `tests/learnContent.test.mjs`

**Interfaces:**
- Consumes: existing `drawRandom(items, n)`, `withUjian(progress, track, correct, total)`, `UJIAN_KEY`.
- Produces: `UJIAN_BAB_OPTIONS = [10, 20, 30, 40, 50]`, `UJIAN_OPTIONS = [50]`, `withUjianBab(progress, track, chapterId, correct, total) -> progress`, `ujianBabEntry(progress, track, chapterId) -> entry`. Chapter shape gains `quickTips: string[3..5]` and `animation: { title: string, story: string, frames: { caption: string, visual: string, value?: string }[3..6] }` (Math SD only; other tracks keep their old shape).

- [ ] **Step 1: Write the failing test**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/learnContent.test.mjs`
Expected: FAIL — `withUjianBab` is not defined / chapters lack the new fields.

- [ ] **Step 3: Implement in `src/data/learnContent.js`**

Set `UJIAN_OPTIONS = [50]`, add `UJIAN_BAB_OPTIONS = [10, 20, 30, 40, 50]`, add `withUjianBab` mirroring `withUjian` but keyed by chapter id (best kept, no mutation), add `ujianBabEntry`. Update the file header comment: Ujian Kelas 50 soal tetap, Ujian Bab 10–50 soal.

- [ ] **Step 4: Update `tests/learnContent.test.mjs` to the new shape**

Replace the "3 chapters each" assertion with: Math SD tracks have 5 or 6 chapters (per Task 3–5 counts), Science SD and SMP/SMA keep 3. In the chapter-shape test, require for Math SD only: `material.length` 4–5 sections, `examples.length` 2–3, `practice.length` 5, `bank.length` 50, `quickTips.length` 3–5, `animation.frames.length` 3–6. In the grade-bank test, require Math SD grade banks ≥ 250 (5 chapters × 50) and every `UJIAN_OPTIONS` and `UJIAN_BAB_OPTIONS` value ≤ the relevant bank. Update `trackSummary` expectation in the progress test: `summary.total` for SD grade 1 is 5, not 3.

- [ ] **Step 5: Run tests and verify they fail on content, not on code**

Run: `node --test tests/learnContent.test.mjs`
Expected: FAIL only on chapter content (counts/bank), because Tasks 3–5 have not landed yet. Do not weaken the test to pass now.

- [ ] **Step 6: Commit**

```bash
git add src/data/learnContent.js tests/learnContent.test.mjs
git commit -m "feat: ujian bab 10-50, ujian kelas 50 tetap, validasi bab SD lengkap"
```

### Task 2: Animation player, Cara Cepat, Ujian Bab UI

**Files:**
- Create: `src/components/LearnAnimation.jsx`
- Modify: `src/pages/LearnMode.jsx`
- Modify: `tests/learnMode.test.mjs`

**Interfaces:**
- Consumes: `chapter.animation`, `chapter.quickTips`, `withUjianBab`, `UJIAN_BAB_OPTIONS` from Task 1; `Icon` from `../components/Icon.jsx`.
- Produces: `LearnAnimation({ animation })` rendering frame captions with Play/Jeda/Ulangi; LearnMode screens `chapter` (4 mode cards), `study` (animation + Cara Cepat), `ujian-bab-setup`, exam kind `'ujianBab'`.

- [ ] **Step 1: Write the failing test**

```js
test('LearnMode chapter has 4 modes including Ujian Bab, and study shows animation and Cara Cepat', async () => {
  // open Matematika SD -> Kelas 1 -> first chapter (same harness as the existing LearnMode test)
  assert.equal(renderer.root.findAllByProps({ className: 'learn-mode-card' }).length, 4);
  assert.match(text(), /Ujian Bab/);
  assert.match(text(), /Cara Cepat/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/learnMode.test.mjs`
Expected: FAIL — only 3 mode cards, no Ujian Bab / Cara Cepat text.

- [ ] **Step 3: Implement `LearnAnimation({ animation })` in `src/components/LearnAnimation.jsx`**

State: current frame index, playing flag. Render the current frame caption and a simple SVG scene driven by `frame.visual`/`frame.value` (countable objects, coins, shapes — one generic renderer, no per-chapter component). Buttons: Putar, Jeda, Ulangi. Frame dots to jump to a frame. No autoplay with sound; nothing external.

- [ ] **Step 4: Implement in `src/pages/LearnMode.jsx`**

Add `ujianBabCount` state (default 10) and `startUjianBab(count)` calling `startExam('ujianBab', drawRandom(chapter.bank, count))`. In `finishExam`, for `ujianBab` call `withUjianBab(progress, track, chapterId, correct, total)`. In the `chapter` screen add a fourth mode card "Ujian Bab" opening an `ujian-bab-setup` screen with `UJIAN_BAB_OPTIONS` buttons and "Mulai ujian bab". In the `study` screen render `<LearnAnimation animation={chapter.animation} />` above the material and a "Cara Cepat" box listing `chapter.quickTips` below the examples. In the `chapters` screen change the Ujian Kelas copy to "50 soal acak · 1 menit per soal". In `ujian-setup` set the initial `ujianCount` to 50 (only option left). In the `result` screen, `ujianBab` retries with `startUjianBab(result.total)` and returns to the chapter, not the chapter list.

- [ ] **Step 5: Update `tests/learnMode.test.mjs`**

Kelas 1 now has 5 chapter cards, not 3. Ujian Kelas setup now has 1 count option (50), enabled. Chapter screen has 4 mode cards. Study screen (open Belajar from the chapter) contains "Cara Cepat" and the animation player. Keep the existing regression assertions (no stability-error text, practice "Soal 1 dari 5").

- [ ] **Step 6: Run tests and verify they pass**

Run: `node --test tests/learnContent.test.mjs tests/learnMode.test.mjs`
Expected: PASS for the UI/model parts; content tests from Task 1 still fail until Tasks 3–5 land — that is expected, do not loosen them.

- [ ] **Step 7: Commit**

```bash
git add src/components/LearnAnimation.jsx src/pages/LearnMode.jsx tests/learnMode.test.mjs
git commit -m "feat: pemutar animasi belajar, Cara Cepat, Ujian Bab"
```

### Task 3: Fase A content — Matematika Kelas 1–2 (10 bab)

**Files:**
- Modify: `src/data/learnMathSD12.js`

**Interfaces:**
- Consumes: chapter shape from Task 1 (`material` 4–5 sections, `examples` 2–3, `practice` 5, `bank` 50, `quickTips` 3–5, `animation` 3–6 frames).
- Produces: `LEARN_TRACKS_MATH_SD12` with Kelas 1 (5 bab) and Kelas 2 (5 bab), ids below.

Chapter ids (keep existing where the topic matches):
- Kelas 1: `mat-sd1-bilangan` (Bilangan Cacah 1–20, was 1–10), `mat-sd1-tambah-kurang`, `mat-sd1-pecahan-waktu` (new), `mat-sd1-bangun-ukur`, `mat-sd1-pola-diagram` (new).
- Kelas 2: `mat-sd2-bilangan-100`, `mat-sd2-tambah-kurang-100`, `mat-sd2-kali-bagi`, `mat-sd2-ukur-uang` (new), `mat-sd2-bangun-ruang` (new).

- [ ] **Step 1: Write the failing test** — already written in Task 1 (chapter-shape test for Kelas 1–2). Run it and confirm it fails on these two tracks.
- [ ] **Step 2: Expand the 6 existing chapters** — material to 4–5 sections covering the Fase A topics in the spec, examples to 2–3, bank 17 → 50 unique questions (keep the existing 17, add 33 new, no duplicate text with practice), add `quickTips` and `animation` (one daily-life scene per chapter, e.g. warung/kelereng/jam dinding/uang jajan).
- [ ] **Step 3: Write the 4 new chapters** in the same shape (material 4–5 sections, examples 2–3, practice 5, bank 50, quickTips 3–5, animation 3–6 frames).
- [ ] **Step 4: Spot-check answers** — recompute every practice/bank answer in the 10 chapters (or a minimum 10% sample per chapter plus all worked examples) and fix any wrong `answer`/`explain` before running tests.
- [ ] **Step 5: Run tests**

Run: `node --test tests/learnContent.test.mjs`
Expected: PASS for Kelas 1–2 tracks; Kelas 3–6 still fail (expected until Tasks 4–5).

- [ ] **Step 6: Commit**

```bash
git add src/data/learnMathSD12.js
git commit -m "feat: belajar Matematika SD Fase A lengkap (Kelas 1-2, 10 bab)"
```

### Task 4: Fase B content — Matematika Kelas 3–4 (11 bab)

**Files:**
- Modify: `src/data/learnMathSD34.js`

**Interfaces:**
- Consumes: same chapter shape as Task 3.
- Produces: `LEARN_TRACKS_MATH_SD34` with Kelas 3 (5 bab) and Kelas 4 (6 bab).

Chapter ids:
- Kelas 3: `mat-sd3-bilangan-1000`, `mat-sd3-kali-bagi` (Operasi Hitung, expanded), `mat-sd3-pecahan-ukur` (Pecahan & Garis Bilangan), `mat-sd3-ukur-uang` (new), `mat-sd3-sudut-luas` (new).
- Kelas 4: `mat-sd4-bilangan-10000` (Bilangan Besar, keep id), `mat-sd4-operasi-sifat` (new), `mat-sd4-kpk-fpb` (new), `mat-sd4-pecahan-desimal`, `mat-sd4-ukur-luas-volume` (new), `mat-sd4-bangun-datar`.

- [ ] **Step 1: Expand the 6 existing chapters** as in Task 3 Step 2 (bank 17 → 50, material 4–5 sections, quickTips, animation).
- [ ] **Step 2: Write the 5 new chapters** in the same shape.
- [ ] **Step 3: Spot-check answers** as in Task 3 Step 4, for all 11 chapters.
- [ ] **Step 4: Run tests**

Run: `node --test tests/learnContent.test.mjs`
Expected: PASS for Kelas 1–4; Kelas 5–6 still fail (expected until Task 5).

- [ ] **Step 5: Commit**

```bash
git add src/data/learnMathSD34.js
git commit -m "feat: belajar Matematika SD Fase B lengkap (Kelas 3-4, 11 bab)"
```

### Task 5: Fase C content — Matematika Kelas 5–6 (11 bab)

**Files:**
- Modify: `src/data/learnMathSD56.js`

**Interfaces:**
- Consumes: same chapter shape as Task 3.
- Produces: `LEARN_TRACKS_MATH_SD56` with Kelas 5 (6 bab) and Kelas 6 (5 bab).

Chapter ids:
- Kelas 5: `mat-sd5-bilangan-campuran`, `mat-sd5-pecahan-persen`, `mat-sd5-kpk-perbandingan` (new), `mat-sd5-luas-bangun` (new), `mat-sd5-volume`, `mat-sd5-data-diagram` (new).
- Kelas 6: `mat-sd6-bulat-campuran`, `mat-sd6-rasio-skala` (new), `mat-sd6-lingkaran-ruang`, `mat-sd6-koordinat` (new), `mat-sd6-statistika` (Data & Peluang, expanded).

- [ ] **Step 1: Expand the 6 existing chapters** as in Task 3 Step 2.
- [ ] **Step 2: Write the 5 new chapters** in the same shape.
- [ ] **Step 3: Spot-check answers** as in Task 3 Step 4, for all 11 chapters.
- [ ] **Step 4: Run tests**

Run: `node --test tests/learnContent.test.mjs tests/learnMode.test.mjs`
Expected: PASS — all 32 Math SD chapters now satisfy the Task 1 validation.

- [ ] **Step 5: Commit**

```bash
git add src/data/learnMathSD56.js
git commit -m "feat: belajar Matematika SD Fase C lengkap (Kelas 5-6, 11 bab)"
```

### Task 6: Release v1.28.0 — verify, version, zip

**Files:**
- Modify: `package.json`, `public/manifest.webmanifest`, `public/service-worker.js` (version 1.27.0 → 1.28.0, description 32 bab Belajar SD)
- Create: `~/workspace/brain-arena-v1.28.0.zip` (build output + source, excluding `node_modules`/`.git`)

**Interfaces:**
- Consumes: all tasks above.
- Produces: verified v1.28.0 zip ready to send to Fauzi; Drive upload only after his approval.

- [ ] **Step 1: Run full verification**

Run: `npm run ci:verify`
Expected: PASS (check:release + test + lint 0 errors + build).

- [ ] **Step 2: Bump version to 1.28.0** in `package.json`, `public/manifest.webmanifest`, `public/service-worker.js`; re-run `npm run ci:verify` and confirm it still passes.
- [ ] **Step 3: Build the zip** from the verified build and confirm it contains the new `LearnAnimation.jsx`, the 32-chapter data files, and `dist/index.html`.
- [ ] **Step 4: Commit**

```bash
git add package.json public/manifest.webmanifest public/service-worker.js
git commit -m "release: Brain Arena v1.28.0 - Belajar SD lengkap"
```

## Self-Review

- Spec coverage: 32 bab (Tasks 3–5, ids listed), animation per bab (Task 2 player + per-chapter `animation` in Tasks 3–5), Cara Cepat (Task 2 UI + per-chapter `quickTips`), materi lengkap Fase A/B/C (Tasks 3–5), Ujian Bab 10–50 (Tasks 1–2), Ujian Kelas 50 tetap (Tasks 1–2), bank 50 (Tasks 1, 3–5). IPA/SMP/SMA untouched by design.
- Step scan: each step names one test, one function, or one command; content tasks delegate wording to the implementer but pin counts, ids, and the spot-check.
- Type consistency: `withUjianBab`/`ujianBabEntry` and `UJIAN_BAB_OPTIONS` are named identically in Tasks 1–2; exam kind string is `'ujianBab'` in both.
- Review Focus: each of the five lines has an owning test — uniqueness at n=50 in the grade-bank/Ujian Bab tests (Task 1), animation/quickTips presence in Task 2, old-id compatibility is pinned by the "keep existing ids" rule and the progress test, the 50-only Ujian Kelas selector in Task 2's test update, and review-line correctness in the existing result-screen test.
- Proportion: the plan is shorter than the content it describes (1,600 bank questions + 32 animations); it pins decisions and counts instead of transcribing questions.
