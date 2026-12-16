// Mode Belajar: Matematika & IPA.
// SD memakai kelas 1-6 (satu track per kelas); Matematika SMP memakai kelas
// 7-9 (satu track per kelas); IPA SMP/SMA tetap memakai satu track per
// jenjang. Tiap bab Matematika SD/SMP: materi lengkap (4-5 bagian +
// contoh soal), Cara Cepat, animasi kehidupan sehari-hari, Latihan
// (soal tetap, pembahasan langsung), Kuis (soal acak dari bank bab),
// dan Ujian Bab (10-50 soal acak dari bank bab). Ujian per
// kelas/jenjang: 50 soal acak dari bank semua bab.
// Materi berbahasa Indonesia (Kurikulum Merdeka); progres tersimpan lokal.
import { LEARN_TRACK_MATH_SD1 } from './learnMathSD1.js';
import { LEARN_TRACK_MATH_SD2 } from './learnMathSD2.js';
import { LEARN_TRACK_MATH_SD3 } from './learnMathSD3.js';
import { LEARN_TRACK_MATH_SD4 } from './learnMathSD4.js';
import { LEARN_TRACK_MATH_SD5 } from './learnMathSD5.js';
import { LEARN_TRACK_MATH_SD6 } from './learnMathSD6.js';
import { LEARN_TRACKS_MATH_SMP7 } from './learnMathSMP7.js';
import { LEARN_TRACKS_MATH_SMP8 } from './learnMathSMP8.js';
import { LEARN_TRACKS_MATH_SMP9 } from './learnMathSMP9.js';
import { LEARN_TRACK_MATH_SMA } from './learnMathSMA.js';
import { LEARN_TRACK_SCIENCE_SD1 } from './learnScienceSD1.js';
import { LEARN_TRACK_SCIENCE_SD2 } from './learnScienceSD2.js';
import { LEARN_TRACK_SCIENCE_SD3 } from './learnScienceSD3.js';
import { LEARN_TRACK_SCIENCE_SD4 } from './learnScienceSD4.js';
import { LEARN_TRACK_SCIENCE_SD5 } from './learnScienceSD5.js';
import { LEARN_TRACK_SCIENCE_SD6 } from './learnScienceSD6.js';
import { LEARN_TRACK_SCIENCE_SMP } from './learnScienceSMP.js';
import { LEARN_TRACK_SCIENCE_SMA } from './learnScienceSMA.js';
import { readJSON, writeJSON } from '../../utils/storage.js';

export const LEARN_TRACKS = [
  LEARN_TRACK_MATH_SD1, LEARN_TRACK_MATH_SD2, LEARN_TRACK_MATH_SD3,
  LEARN_TRACK_MATH_SD4, LEARN_TRACK_MATH_SD5, LEARN_TRACK_MATH_SD6,
  ...LEARN_TRACKS_MATH_SMP7, ...LEARN_TRACKS_MATH_SMP8, ...LEARN_TRACKS_MATH_SMP9,
  LEARN_TRACK_MATH_SMA,
  LEARN_TRACK_SCIENCE_SD1, LEARN_TRACK_SCIENCE_SD2, LEARN_TRACK_SCIENCE_SD3,
  LEARN_TRACK_SCIENCE_SD4, LEARN_TRACK_SCIENCE_SD5, LEARN_TRACK_SCIENCE_SD6,
  LEARN_TRACK_SCIENCE_SMP, LEARN_TRACK_SCIENCE_SMA,
];

export const LEARN_SUBJECTS = [
  { id: 'matematika', title: 'Matematika', titleEn: 'Math', color: 'blue', blurb: 'Berhitung, aljabar, dan logika angka.', blurbEn: 'Arithmetic, algebra, and number logic.' },
  { id: 'ipa', title: 'IPA', titleEn: 'Science', color: 'green', blurb: 'Alam, tubuh, dan cara kerja dunia.', blurbEn: 'Nature, body, and how the world works.' },
];

export const LEARN_LEVELS = [
  { id: 'sd', title: 'SD', grades: [1, 2, 3, 4, 5, 6] },
  { id: 'smp', title: 'SMP', grades: null },
  { id: 'sma', title: 'SMA', grades: null },
];

export const LEARN_PROGRESS_KEY = 'ba_learn_progress_v1';
export const UJIAN_KEY = '__ujian__';
export const QUIZ_QUESTIONS = 10;
export const UJIAN_OPTIONS = [50];
export const UJIAN_BAB_OPTIONS = [10, 20, 30, 40, 50];
export const ujianOptions = bankLen => (bankLen >= 50 ? UJIAN_OPTIONS : bankLen > 0 ? [bankLen] : []);
export const ujianBabOptions = bankLen => (bankLen >= 10 ? UJIAN_BAB_OPTIONS : bankLen > 0 ? [bankLen] : []);
export const SECONDS_PER_QUESTION = 60;

export const trackKey = track => (track.grade ? `${track.subject}-${track.level}-${track.grade}` : `${track.subject}-${track.level}`);
// Daftar kelas yang memakai layar pilih kelas: SD [1..6] untuk semua mapel,
// Matematika SMP [7..9]; selain itu satu track per jenjang (null).
export const levelGrades = (subject, level) => {
  if (level === 'sd') return [1, 2, 3, 4, 5, 6];
  if (subject === 'matematika' && level === 'smp') return [7, 8, 9];
  return null;
};
export const getTrack = (subject, level, grade = null) => LEARN_TRACKS.find(t => t.subject === subject && t.level === level && (t.grade ?? null) === (grade ?? null));
export const getChapter = (track, chapterId) => track?.chapters.find(c => c.id === chapterId);
export const gradeBank = track => track.chapters.flatMap(c => c.bank);
export const quizQuestions = chapter => Math.min(QUIZ_QUESTIONS, chapter.bank.length);

// Acak tanpa pengulangan: kembalikan n item berbeda (atau semuanya bila kurang).
export function drawRandom(items, n) {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(n, pool.length));
}

// Acak tanpa mengulang soal percobaan sebelumnya pada scope yang sama
// (track|bab|jenis). Bila sisa bank tidak cukup, pakai seluruh bank lagi.
const LAST_DRAW_KEY = 'ba_learn_last_draw_v1';
const hashQ = text => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
};
export function drawFresh(items, n, scope) {
  const last = readJSON(LAST_DRAW_KEY, {}) || {};
  const excluded = new Set(last[scope] || []);
  const fresh = items.filter(q => !excluded.has(hashQ(q.q)) && !excluded.has(q.q));
  const drawn = fresh.length >= n
    ? drawRandom(fresh, n)
    : [...drawRandom(fresh, fresh.length), ...drawRandom(items.filter(q => !fresh.includes(q)), n - fresh.length)];
  writeJSON(LAST_DRAW_KEY, { ...last, [scope]: drawn.map(q => hashQ(q.q)) });
  return drawn;
}

// Acak urutan pilihan jawaban tiap percobaan (kunci jawaban ikut dipetakan
// ulang) supaya soal yang sama tidak selalu dijawab di posisi yang sama.
export function shuffleOptions(question) {
  const order = question.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...question, options: order.map(i => question.options[i]), answer: order.indexOf(question.answer) };
}

export function loadProgress() { return readJSON(LEARN_PROGRESS_KEY, {}); }
export function saveProgress(progress) { return writeJSON(LEARN_PROGRESS_KEY, progress); }

function chapterEntry(progress, track, chapterId) {
  return progress?.[trackKey(track)]?.[chapterId] || {};
}

function setChapterEntry(progress, track, chapterId, patch) {
  const key = trackKey(track);
  const prev = chapterEntry(progress, track, chapterId);
  return { ...progress, [key]: { ...(progress[key] || {}), [chapterId]: { ...prev, ...patch } } };
}

export function withStudied(progress, track, chapterId) {
  return setChapterEntry(progress, track, chapterId, { studied: true });
}

export function withPractice(progress, track, chapterId, correct, total) {
  const prev = chapterEntry(progress, track, chapterId);
  const best = Math.max(prev.practiceBest ?? -1, correct);
  return setChapterEntry(progress, track, chapterId, { practiceBest: best, practiceTotal: total });
}

export function withQuiz(progress, track, chapterId, correct, total) {
  const prev = chapterEntry(progress, track, chapterId);
  const best = Math.max(prev.quizBest ?? -1, correct);
  return setChapterEntry(progress, track, chapterId, { quizBest: best, quizTotal: total });
}

export function withUjian(progress, track, correct, total) {
  const prev = chapterEntry(progress, track, UJIAN_KEY);
  const best = Math.max(prev.ujianBest ?? -1, correct);
  return setChapterEntry(progress, track, UJIAN_KEY, { ujianBest: best, ujianTotal: total });
}

export function ujianEntry(progress, track) {
  return chapterEntry(progress, track, UJIAN_KEY);
}

export function withUjianBab(progress, track, chapterId, correct, total) {
  const prev = chapterEntry(progress, track, chapterId);
  const prevRatio = typeof prev.ujianBabBest === 'number' && prev.ujianBabTotal > 0 ? prev.ujianBabBest / prev.ujianBabTotal : -1;
  const nextRatio = total > 0 ? correct / total : 0;
  if (nextRatio < prevRatio) return progress;
  if (nextRatio === prevRatio && (prev.ujianBabTotal ?? 0) > total) return progress;
  return setChapterEntry(progress, track, chapterId, { ujianBabBest: correct, ujianBabTotal: total });
}

export function ujianBabEntry(progress, track, chapterId) {
  return chapterEntry(progress, track, chapterId);
}

export function trackSummary(progress, track) {
  const chapters = track.chapters;
  let studied = 0, practiced = 0, quizzed = 0;
  for (const chapter of chapters) {
    const entry = chapterEntry(progress, track, chapter.id);
    if (entry.studied) studied += 1;
    if (typeof entry.practiceBest === 'number') practiced += 1;
    if (typeof entry.quizBest === 'number') quizzed += 1;
  }
  return { total: chapters.length, studied, practiced, quizzed };
}
