// Mode Belajar: Matematika & IPA.
// SD: kelas 1-6 (satu track per kelas). Matematika SMP: kelas 7-9.
// IPA SMP/SMA: satu track per jenjang.
// Tiap bab: Belajar (materi lengkap + contoh soal + animasi + Cara Cepat),
// Latihan (soal tetap, pembahasan langsung), Kuis (soal acak dari bank bab),
// Ujian Bab (10-50 soal acak dari bank bab). Tiap kelas/jenjang juga punya
// Ujian: 50 soal acak dari bank semua bab, timer 1 menit/soal.
// Materi berbahasa Indonesia (Kurikulum Merdeka); progres tersimpan lokal.
import React, { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import {
  LEARN_SUBJECTS, LEARN_LEVELS, ujianOptions, ujianBabOptions, SECONDS_PER_QUESTION,
  getTrack, getChapter, loadProgress, saveProgress, gradeBank, quizQuestions, drawFresh, shuffleOptions, trackKey, levelGrades,
  withStudied, withPractice, withQuiz, withUjian, ujianEntry, trackSummary,
  withUjianBab,
} from '../data/learn/learnContent.js';
import Icon from '../components/Icon.jsx';
import LearnAnimation from '../components/LearnAnimation.jsx';
import { LearnArtwork } from '../components/Artwork.jsx';
import BulatPecahanSim from '../components/BulatPecahanSim.jsx';

const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
// Warna latar gambar kartu belajar, selaras dengan kartu game (simple-game-card).
const LEARN_ART_COLORS = ['blue', 'mint', 'yellow', 'pink', 'lavender', 'peach'];
const LEVEL_ART_COLOR = {
  matematika: { sd: 'blue', smp: 'lavender', sma: 'pink' },
  ipa: { sd: 'mint', smp: 'yellow', sma: 'peach' },
};

export default function LearnMode({ onBack }) {
  const { lang } = useLanguage();
  const copy = (id, en) => (lang === 'en' ? en : id);
  const [screen, setScreen] = useState('subjects');
  const [subject, setSubject] = useState(null);
  const [level, setLevel] = useState(null);
  const [grade, setGrade] = useState(null);
  const [chapterId, setChapterId] = useState(null);
  const [progress, setProgress] = useState(() => loadProgress());
  const [result, setResult] = useState(null);
  const [ujianCount, setUjianCount] = useState(50);
  const [ujianBabCount, setUjianBabCount] = useState(10);
  // Latihan
  const [pIndex, setPIndex] = useState(0);
  const [pPicked, setPPicked] = useState(null);
  const [pCorrect, setPCorrect] = useState(0);
  const [pStreak, setPStreak] = useState(0);
  // Kuis / Ujian (soal acak)
  const [examKind, setExamKind] = useState('quiz');
  const [examQuestions, setExamQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [qAnswers, setQAnswers] = useState([]);
  const [qPicked, setQPicked] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [qDone, setQDone] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);

  const track = subject && level ? getTrack(subject, level, grade) : null;
  const chapter = track && chapterId ? getChapter(track, chapterId) : null;

  const applyProgress = useCallback(next => { saveProgress(next); setProgress(next); }, []);
  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo?.(0, 0);
  }, [screen]);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined;
    const onPop = e => {
      const st = e.state;
      if (st && st.learnScreen) {
        setSubject(st.learnSubject ?? null);
        setLevel(st.learnLevel ?? null);
        setGrade(st.learnGrade ?? null);
        setChapterId(st.learnChapterId ?? null);
        setScreen(st.learnScreen);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navTo = useCallback((nextScreen, patch = {}) => {
    setScreen(nextScreen);
    if (typeof window !== 'undefined' && window.history?.pushState && !['quiz', 'practice'].includes(nextScreen)) {
      window.history.pushState({
        learnScreen: nextScreen,
        learnSubject: 'subject' in patch ? patch.subject : subject,
        learnLevel: 'level' in patch ? patch.level : level,
        learnGrade: 'grade' in patch ? patch.grade : grade,
        learnChapterId: 'chapterId' in patch ? patch.chapterId : chapterId,
      }, '');
    }
  }, [subject, level, grade, chapterId]);
  const goSubjects = () => { setGrade(null); navTo('subjects', { grade: null }); };
  const goGrades = () => navTo('grades');
  const goChapters = () => navTo('chapters');
  const goChapter = () => navTo('chapter');

  const openLevel = (subj, lvl) => {
    setSubject(subj); setLevel(lvl); setGrade(null);
    const nextScreen = levelGrades(subj, lvl) ? 'grades' : 'chapters';
    navTo(nextScreen, { subject: subj, level: lvl, grade: null });
  };
  const openGrade = g => { setGrade(g); navTo('chapters', { grade: g }); };
  const openChapter = id => { setChapterId(id); navTo('chapter', { chapterId: id }); };

  const startPractice = () => { setPIndex(0); setPPicked(null); setPCorrect(0); setPStreak(0); setScreen('practice'); };
  const startExam = (kind, questions) => {
    setExamKind(kind); setExamQuestions(questions);
    setQIndex(0); setQAnswers(Array(questions.length).fill(null)); setQPicked(null);
    setTimeLeft(questions.length * SECONDS_PER_QUESTION); setQDone(false); setScreen('quiz');
  };
  const startQuiz = () => startExam('quiz', drawFresh(chapter.bank, quizQuestions(chapter), `${trackKey(track)}|${chapterId}|quiz`).map(shuffleOptions));
  const startUjian = count => startExam('ujian', drawFresh(gradeBank(track), count, `${trackKey(track)}||ujian`).map(shuffleOptions));
  const startUjianBab = count => startExam('ujianBab', drawFresh(chapter.bank, count, `${trackKey(track)}|${chapterId}|ujianBab`).map(shuffleOptions));

  const finishExam = useCallback(() => {
    if (qDone) return;
    setQDone(true);
    const correct = examQuestions.reduce((n, q, i) => n + (qAnswers[i] === q.answer ? 1 : 0), 0);
    if (examKind === 'quiz') applyProgress(withQuiz(progress, track, chapterId, correct, examQuestions.length));
    else if (examKind === 'ujianBab') applyProgress(withUjianBab(progress, track, chapterId, correct, examQuestions.length));
    else applyProgress(withUjian(progress, track, correct, examQuestions.length));
    const review = examQuestions.map((q, i) => ({ ...q, picked: qAnswers[i] }));
    setResult({ kind: examKind, correct, total: examQuestions.length, review });
    setScreen('result');
  }, [qDone, examQuestions, qAnswers, examKind, applyProgress, progress, track, chapterId]);

  useEffect(() => {
    if (screen !== 'quiz' || qDone) return undefined;
    const id = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [screen, qDone]);

  useEffect(() => {
    if (screen === 'quiz' && !qDone && timeLeft === 0) finishExam();
  }, [screen, qDone, timeLeft, finishExam]);

  const pickPractice = i => {
    if (pPicked !== null) return;
    setPPicked(i);
    if (i === chapter.practice[pIndex].answer) {
      setPCorrect(c => c + 1);
      setPStreak(s => s + 1);
    } else {
      setPStreak(0);
    }
  };
  const nextPractice = () => {
    if (pIndex + 1 >= chapter.practice.length) {
      applyProgress(withPractice(progress, track, chapterId, pCorrect, chapter.practice.length));
      setResult({ kind: 'practice', correct: pCorrect, total: chapter.practice.length, review: null });
      setScreen('result');
      return;
    }
    setPIndex(pIndex + 1); setPPicked(null);
  };

  const pickQuiz = i => {
    if (qDone) return;
    setConfirmQuit(false);
    setQPicked(i);
    setQAnswers(prev => prev.map((a, j) => (j === qIndex ? i : a)));
  };
  const prevQuiz = () => {
    if (qIndex <= 0) return;
    const prevIdx = qIndex - 1;
    setConfirmQuit(false);
    setQIndex(prevIdx);
    setQPicked(qAnswers[prevIdx] ?? null);
  };
  const nextQuiz = () => {
    setConfirmQuit(false);
    if (qIndex + 1 >= examQuestions.length) { finishExam(); return; }
    const nextIdx = qIndex + 1;
    setQIndex(nextIdx);
    setQPicked(qAnswers[nextIdx] ?? null);
  };
  const jumpQuiz = idx => {
    if (idx < 0 || idx >= examQuestions.length) return;
    setConfirmQuit(false);
    setQIndex(idx);
    setQPicked(qAnswers[idx] ?? null);
  };

  const scoreMessage = (correct, total) => {
    const f = correct / total;
    if (f === 1) return copy('Sempurna! Semua benar.', 'Perfect! All correct.');
    if (f >= 0.8) return copy('Hebat! Sedikit lagi sempurna.', 'Great! Almost perfect.');
    if (f >= 0.6) return copy('Bagus! Terus berlatih ya.', 'Good! Keep practicing.');
    return copy('Belum lulus. Coba pelajari lagi materinya.', 'Not yet. Review the material and try again.');
  };

  const backLabel = copy('Kembali', 'Back');
  const backButton = onClick => (
    <button type="button" className="ba-button outline learn-back" onClick={onClick}><Icon name="back" size={16} />{backLabel}</button>
  );

  if (screen === 'subjects') {
    return <div className="learn-page">
      <div className="learn-head">
        <div>
          <h2>{copy('Mode Belajar', 'Learn Mode')}</h2>
          <p>{copy('Matematika & IPA untuk SD (kelas 1-6), SMP, dan SMA. Pilih mapel dan jenjang, lalu kerjakan per bab: Belajar, Latihan, Kuis, dan Ujian Bab — plus Ujian di tiap kelas. Progresmu tersimpan di perangkat ini.', 'Math & Science for elementary (grades 1-6), middle, and high school. Pick a subject and level, then work per chapter: Study, Practice, Quiz, and Chapter Exam — plus an Exam per grade. Your progress is saved on this device.')}</p>
        </div>
        {backButton(onBack)}
      </div>
      {LEARN_SUBJECTS.map(s => {
        const sTitle = lang === 'en' ? s.titleEn : s.title;
        const sBlurb = lang === 'en' ? s.blurbEn : s.blurb;
        return <section key={s.id} className="learn-subject" aria-label={sTitle}>
          <div className="learn-subject-head"><span className={`learn-subject-icon color-${s.color}`}><Icon name={s.id === 'matematika' ? 'hash' : 'activity'} size={26} /></span>
            <div><h3>{sTitle}</h3><p>{sBlurb}</p></div></div>
          <div className="learn-levels">{LEARN_LEVELS.map(l => {
            const grades = levelGrades(s.id, l.id);
            const tracks = grades ? grades.map(g => getTrack(s.id, l.id, g)) : [getTrack(s.id, l.id)];
            const studied = tracks.reduce((n, t) => n + trackSummary(progress, t).studied, 0);
            const total = tracks.reduce((n, t) => n + trackSummary(progress, t).total, 0);
            const quizzed = tracks.reduce((n, t) => n + (ujianEntry(progress, t).ujianBest !== undefined ? 1 : 0), 0);
            return <button type="button" key={l.id} className="learn-level-card" onClick={() => openLevel(s.id, l.id)}>
              <span className={`learn-card-art color-${LEVEL_ART_COLOR[s.id][l.id]}`}><LearnArtwork subject={s.id} label={l.title} /><span className="learn-card-pill">{sTitle}</span></span>
              <span className="learn-card-body">
                <strong>{sTitle} {l.title}</strong>
                <span>{sBlurb}</span>
                <small>{studied}/{total} {copy('bab dipelajari', 'chapters studied')} · {grades ? copy(`Kelas ${grades[0]}-${grades[grades.length - 1]}`, `Grades ${grades[0]}-${grades[grades.length - 1]}`) : `${quizzed} ${copy('ujian selesai', 'exams done')}`}</small>
                <em>{copy('Mulai', 'Start')} →</em>
              </span>
            </button>;
          })}</div>
        </section>;
      })}
      <p className="learn-note">{copy('Materi berbahasa Indonesia mengikuti Kurikulum Merdeka.', 'Material is in Indonesian, following Kurikulum Merdeka.')}</p>
    </div>;
  }

  if (screen === 'grades' && subject) {
    const subj = LEARN_SUBJECTS.find(s => s.id === subject);
    const levelTitle = LEARN_LEVELS.find(l => l.id === level)?.title ?? '';
    const grades = levelGrades(subject, level) ?? [];
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{subj.title} {levelTitle}</h2><p>{copy('Pilih kelas. Materi mengikuti Kurikulum Merdeka.', 'Pick a grade. Material follows Kurikulum Merdeka.')}</p></div>
        {backButton(goSubjects)}
      </div>
      <div className="learn-grades">{grades.map(g => {
        const t = getTrack(subject, level, g);
        const sum = trackSummary(progress, t);
        const ujian = ujianEntry(progress, t);
        return <button type="button" key={g} className="learn-grade-card" onClick={() => openGrade(g)}>
          <span className={`learn-card-art color-${LEARN_ART_COLORS[(g - 1) % LEARN_ART_COLORS.length]}`}><LearnArtwork subject={subject} label={String(g)} /><span className="learn-card-pill">{subj.title}</span></span>
          <span className="learn-card-body">
            <strong>{copy('Kelas', 'Grade')} {g}</strong>
            <span>{sum.studied}/{sum.total} {copy('bab dipelajari', 'chapters studied')}</span>
            {typeof ujian.ujianBest === 'number' && <small>{copy('Ujian terbaik', 'Best exam')} {ujian.ujianBest}/{ujian.ujianTotal}</small>}
            <em>{copy('Mulai', 'Start')} →</em>
          </span>
        </button>;
      })}</div>
    </div>;
  }

  if (screen === 'chapters' && track) {
    const sum = trackSummary(progress, track);
    const bank = gradeBank(track).length;
    const defaultUjianCount = ujianOptions(bank)[0] ?? 50;
    const ujian = ujianEntry(progress, track);
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{track.title}</h2><p>{sum.studied}/{sum.total} {copy('bab dipelajari', 'chapters studied')} · {sum.practiced} {copy('latihan selesai', 'practice sets done')} · {sum.quizzed} {copy('kuis selesai', 'quizzes done')}</p></div>
        {backButton(levelGrades(subject, level) ? goGrades : goSubjects)}
      </div>
      <button type="button" className="learn-ujian-card" onClick={() => { setUjianCount(defaultUjianCount); setScreen('ujian-setup'); }}>
        <span className="learn-ujian-icon"><Icon name="trophy" size={24} /></span>
        <span className="learn-ujian-body"><strong>{copy('Ujian', 'Exam')} {track.title}</strong>
          <small>{copy(`${bank} soal di bank soal · ${defaultUjianCount} soal acak · 1 menit per soal`, `${bank} questions in the bank · ${defaultUjianCount} random questions · 1 minute per question`)}</small>
          {typeof ujian.ujianBest === 'number' && <b className="learn-badge">{copy('Terbaik', 'Best')} {ujian.ujianBest}/{ujian.ujianTotal}</b>}
        </span>
        <Icon name="chevron" size={18} />
      </button>
      <div className="learn-chapters">{track.chapters.map((c, i) => {
        const entry = progress?.[trackKey(track)]?.[c.id] || {};
        return <button type="button" key={c.id} className="learn-chapter-card" onClick={() => openChapter(c.id)}>
          <span className={`learn-card-art color-${LEARN_ART_COLORS[i % LEARN_ART_COLORS.length]}`}><LearnArtwork subject={subject} label={String(i + 1)} /><span className="learn-card-pill">{subject === 'matematika' ? copy('Matematika', 'Math') : copy('IPA', 'Science')}</span></span>
          <span className="learn-card-body"><strong>{c.title}</strong><small>{c.summary}</small>
            <span className="learn-badges">
              {entry.studied && <b className="learn-badge done">✓ {copy('Dipelajari', 'Studied')}</b>}
              {typeof entry.practiceBest === 'number' && <b className="learn-badge">{copy('Latihan', 'Practice')} {entry.practiceBest}/{entry.practiceTotal}</b>}
              {typeof entry.quizBest === 'number' && <b className="learn-badge">{copy('Kuis', 'Quiz')} {entry.quizBest}/{entry.quizTotal}</b>}
              {typeof entry.ujianBabBest === 'number' && <b className="learn-badge">{copy('Ujian Bab', 'Chapter Exam')} {entry.ujianBabBest}/{entry.ujianBabTotal}</b>}
            </span>
            <em>{copy('Buka bab', 'Open chapter')} →</em>
          </span>
        </button>;
      })}</div>
    </div>;
  }

  if (screen === 'ujian-setup' && track) {
    const bank = gradeBank(track).length;
    const options = ujianOptions(bank);
    const activeCount = options.includes(ujianCount) ? ujianCount : (options[0] ?? 50);
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{copy('Ujian', 'Exam')} {track.title}</h2><p>{copy(`${bank} soal tersedia di bank soal kelas ini. Soal diambil acak, 1 menit per soal.`, `${bank} questions available in this grade's bank. Questions are drawn at random, 1 minute per question.`)}</p></div>
        {backButton(goChapters)}
      </div>
      <div className="learn-count-options" role="group" aria-label={copy('Jumlah soal', 'Question count')}>
        {options.map(n => (
          <button type="button" key={n} className={`learn-count-option ${activeCount === n ? 'selected' : ''}`} aria-pressed={activeCount === n} disabled={n > bank} onClick={() => setUjianCount(n)}>
            <strong>{n}</strong><span>{copy('soal', 'questions')}</span>
            {n > bank && <small>{copy('bank belum cukup', 'bank too small')}</small>}
          </button>
        ))}
      </div>
      <p className="learn-note">{copy(`Waktu: ${activeCount} menit · skor dan pembahasan tampil di akhir.`, `Time: ${activeCount} minutes · score and explanations at the end.`)}</p>
      <button type="button" className="ba-button primary learn-wide" disabled={activeCount > bank} onClick={() => startUjian(activeCount)}>{copy('Mulai ujian', 'Start exam')} →</button>
    </div>;
  }

  if (screen === 'ujian-bab-setup' && track && chapter) {
    const bank = chapter.bank.length;
    const options = ujianBabOptions(bank);
    const activeCount = options.includes(ujianBabCount) ? ujianBabCount : (options[0] ?? 10);
    const entry = progress?.[trackKey(track)]?.[chapter.id] || {};
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{copy('Ujian Bab', 'Chapter Exam')} · {chapter.title}</h2><p>{copy(`${bank} soal tersedia di bank soal bab ini. Soal diambil acak, 1 menit per soal.`, `${bank} questions available in this chapter's bank. Questions are drawn at random, 1 minute per question.`)}</p></div>
        {backButton(goChapter)}
      </div>
      <div className="learn-count-options" role="group" aria-label={copy('Jumlah soal', 'Question count')}>
        {options.map(n => (
          <button type="button" key={n} className={`learn-count-option ${activeCount === n ? 'selected' : ''}`} aria-pressed={activeCount === n} disabled={n > bank} onClick={() => setUjianBabCount(n)}>
            <strong>{n}</strong><span>{copy('soal', 'questions')}</span>
            {n > bank && <small>{copy('bank belum cukup', 'bank too small')}</small>}
          </button>
        ))}
      </div>
      <p className="learn-note">{copy(`Waktu: ${activeCount} menit · skor dan pembahasan tampil di akhir.`, `Time: ${activeCount} minutes · score and explanations at the end.`)}</p>
      {typeof entry.ujianBabBest === 'number' && <p className="learn-note">{copy('Terbaik', 'Best')}: {entry.ujianBabBest}/{entry.ujianBabTotal}</p>}
      <button type="button" className="ba-button primary learn-wide" disabled={activeCount > bank} onClick={() => startUjianBab(activeCount)}>{copy('Mulai ujian bab', 'Start chapter exam')} →</button>
    </div>;
  }

  if (screen === 'chapter' && chapter) {
    const entry = progress?.[trackKey(track)]?.[chapter.id] || {};
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{chapter.title}</h2><p>{chapter.summary}</p></div>
        {backButton(goChapters)}
      </div>
      <div className="learn-modes">
        <button type="button" className="learn-mode-card" onClick={() => setScreen('study')}>
          <Icon name="book" size={24} /><strong>{copy('Belajar', 'Study')}</strong>
          <span>{copy('Baca materi lengkap dan contoh soal.', 'Read the full material and worked examples.')}</span>
          {entry.studied && <b className="learn-badge done">✓ {copy('Sudah dipelajari', 'Studied')}</b>}
        </button>
        <button type="button" className="learn-mode-card" onClick={startPractice}>
          <Icon name="checklist" size={24} /><strong>{copy('Latihan', 'Practice')}</strong>
          <span>{copy(`${chapter.practice.length} soal, pembahasan langsung tiap soal.`, `${chapter.practice.length} questions with instant explanations.`)}</span>
          {typeof entry.practiceBest === 'number' && <b className="learn-badge">{copy('Terbaik', 'Best')} {entry.practiceBest}/{entry.practiceTotal}</b>}
        </button>
        <button type="button" className="learn-mode-card" onClick={startQuiz}>
          <Icon name="clock" size={24} /><strong>{copy('Kuis', 'Quiz')}</strong>
          <span>{copy(`${quizQuestions(chapter)} soal acak dari bank bab, ${quizQuestions(chapter)} menit, skor di akhir.`, `${quizQuestions(chapter)} random questions from the chapter bank, ${quizQuestions(chapter)} minutes, score at the end.`)}</span>
          {typeof entry.quizBest === 'number' && <b className="learn-badge">{copy('Terbaik', 'Best')} {entry.quizBest}/{entry.quizTotal}</b>}
        </button>
        <button type="button" className="learn-mode-card" onClick={() => setScreen('ujian-bab-setup')}>
          <Icon name="trophy" size={24} /><strong>{copy('Ujian Bab', 'Chapter Exam')}</strong>
          <span>{copy('Pilih 10-50 soal acak dari bank bab, 1 menit per soal, skor di akhir.', 'Pick 10-50 random questions from the chapter bank, 1 minute per question, score at the end.')}</span>
          {typeof entry.ujianBabBest === 'number' && <b className="learn-badge">{copy('Terbaik', 'Best')} {entry.ujianBabBest}/{entry.ujianBabTotal}</b>}
        </button>
      </div>
    </div>;
  }

  if (screen === 'study' && chapter) {
    const entry = progress?.[trackKey(track)]?.[chapter.id] || {};
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{chapter.title}</h2><p>{copy('Belajar', 'Study')}</p></div>
        {backButton(goChapter)}
      </div>
      {chapter.id === 'mat-sd6-bulat-campuran'
        ? <BulatPecahanSim key={chapter.id} />
        : chapter.animation && <LearnAnimation key={chapter.id} animation={chapter.animation} />}
      {chapter.material.map((section, i) => <section key={i} className="learn-material-section">
        <h3>{section.heading}</h3>
        <ul>{section.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
      </section>)}
      {Array.isArray(chapter.quickTips) && chapter.quickTips.length > 0 && <section className="learn-quick-tips">
        <h3>{copy('Cara Cepat', 'Quick Tricks')}</h3>
        <ul>{chapter.quickTips.map((tip, i) => <li key={i}>{tip}</li>)}</ul>
      </section>}
      {chapter.examples.map((ex, i) => <div key={i} className="learn-example">
        <h3>{copy('Contoh soal', 'Worked example')} {chapter.examples.length > 1 ? i + 1 : ''}</h3>
        <p><strong>{ex.q}</strong></p>
        <ol>{ex.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
        <p className="learn-answer">{copy('Jawaban', 'Answer')}: <strong>{ex.answer}</strong></p>
      </div>)}
      <button type="button" className="ba-button primary learn-wide" disabled={entry.studied} onClick={() => applyProgress(withStudied(progress, track, chapterId))}>
        {entry.studied ? `✓ ${copy('Sudah dipelajari', 'Studied')}` : copy('Tandai sudah dipelajari', 'Mark as studied')}
      </button>
      <button type="button" className="ba-button outline learn-wide" onClick={startPractice}>{copy('Lanjut ke Latihan', 'Continue to Practice')} →</button>
    </div>;
  }

  if (screen === 'practice' && chapter) {
    const q = chapter.practice[pIndex];
    const done = pIndex + 1 >= chapter.practice.length;
    const pct = Math.round(((pIndex + (pPicked !== null ? 1 : 0)) / chapter.practice.length) * 100);
    return <div className="learn-page">
      <div className="learn-head">
        <div>
          <h2>{copy('Latihan', 'Practice')} · {chapter.title}</h2>
          <p>{copy(`Soal ${pIndex + 1} dari ${chapter.practice.length}`, `Question ${pIndex + 1} of ${chapter.practice.length}`)}{pStreak >= 2 && <span className="learn-streak-pill">🔥 {pStreak} {copy('beruntun', 'streak')}</span>}</p>
        </div>
        {backButton(goChapter)}
      </div>
      <div className="learn-session-progress" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
      <div className="learn-question"><p><strong>{q.q}</strong></p>
        <div className="learn-options">{q.options.map((opt, i) => {
          let cls = 'learn-option';
          if (pPicked !== null) {
            if (i === q.answer) cls += ' correct';
            else if (i === pPicked) cls += ' wrong';
          } else if (i === pPicked) cls += ' selected';
          return <button type="button" key={i} className={cls} aria-pressed={pPicked === i} disabled={pPicked !== null} onClick={() => pickPractice(i)}><span>{String.fromCharCode(65 + i)}</span>{opt}</button>;
        })}</div>
      </div>
      {pPicked !== null && <div className={`learn-feedback ${pPicked === q.answer ? 'good' : 'bad'}`} role="status" aria-live="polite">
        <p><strong>{pPicked === q.answer ? copy('Benar!', 'Correct!') : copy('Belum tepat.', 'Not quite.')}</strong> {q.explain}</p>
        <button type="button" className="ba-button primary" onClick={nextPractice}>{done ? copy('Lihat hasil', 'See results') : copy('Soal berikutnya', 'Next question')} →</button>
      </div>}
    </div>;
  }

  if (screen === 'quiz' && examQuestions.length > 0) {
    const q = examQuestions[qIndex];
    const low = timeLeft <= 60;
    const context = examKind === 'ujian' ? track.title : chapter.title;
    const examTitle = examKind === 'quiz' ? copy('Kuis', 'Quiz') : examKind === 'ujianBab' ? copy('Ujian Bab', 'Chapter Exam') : copy('Ujian', 'Exam');
    const answeredCount = qAnswers.filter(a => a !== null).length;
    const examPct = Math.round((answeredCount / examQuestions.length) * 100);
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{examTitle} · {context}</h2><p>{copy(`Soal ${qIndex + 1} dari ${examQuestions.length} · ${answeredCount} terjawab`, `Question ${qIndex + 1} of ${examQuestions.length} · ${answeredCount} answered`)}</p></div>
        <span className={`learn-timer ${low ? 'low' : ''}`} role="timer" aria-label={copy('Sisa waktu', 'Time left')}><Icon name="clock" size={16} />{fmtTime(timeLeft)}</span>
      </div>
      <div className="learn-session-progress" aria-hidden="true"><div style={{ width: `${examPct}%` }} /></div>
      <div className="learn-question"><p><strong>{q.q}</strong></p>
        <div className="learn-options">{q.options.map((opt, i) => (
          <button type="button" key={i} className={`learn-option ${qPicked === i ? 'selected' : ''}`} aria-pressed={qPicked === i} onClick={() => pickQuiz(i)}><span>{String.fromCharCode(65 + i)}</span>{opt}</button>
        ))}</div>
      </div>
      {examQuestions.length > 1 && (
        <div className="learn-quiz-dots" role="navigation" aria-label={copy('Navigasi nomor soal', 'Question navigator')}>
          {examQuestions.map((_, i) => (
            <button
              type="button"
              key={i}
              aria-current={i === qIndex ? 'step' : undefined}
              className={`learn-quiz-dot ${i === qIndex ? 'current' : qAnswers[i] !== null ? 'answered' : ''}`}
              onClick={() => jumpQuiz(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
      <div className="learn-quiz-nav">
        {qIndex > 0 && (
          <button type="button" className="ba-button outline" onClick={prevQuiz}>
            ← {copy('Sebelumnya', 'Previous')}
          </button>
        )}
        <button type="button" className="ba-button primary learn-wide" disabled={qPicked === null} onClick={nextQuiz}>
          {qIndex + 1 >= examQuestions.length ? copy('Selesai & lihat hasil', 'Finish & see results') : copy('Soal berikutnya', 'Next question')} →
        </button>
      </div>
      {!confirmQuit ? (
        <button type="button" className="ba-button outline learn-wide" onClick={() => setConfirmQuit(true)}>
          {examKind === 'quiz' ? copy('Keluar dari kuis', 'Quit quiz') : copy('Keluar dari ujian', 'Quit exam')}
        </button>
      ) : (
        <div className="learn-feedback bad" role="alert">
          <p>{copy('Yakin ingin keluar? Progres sesi ini akan hilang.', 'Sure you want to quit? Current session progress will be lost.')}</p>
          <div className="learn-quiz-nav">
            <button type="button" className="ba-button outline" onClick={() => setConfirmQuit(false)}>{copy('Batal', 'Cancel')}</button>
            <button type="button" className="ba-button primary" onClick={() => { setConfirmQuit(false); (examKind === 'ujian' ? goChapters : goChapter)(); }}>{copy('Ya, keluar', 'Yes, quit')}</button>
          </div>
        </div>
      )}
    </div>;
  }

  if (screen === 'result' && result && track) {
    return <div className="learn-page">
      <div className="learn-head">
        <div><h2>{result.kind === 'ujian' ? copy('Hasil Ujian', 'Exam Results') : result.kind === 'ujianBab' ? copy('Hasil Ujian Bab', 'Chapter Exam Results') : result.kind === 'quiz' ? copy('Hasil Kuis', 'Quiz Results') : copy('Hasil Latihan', 'Practice Results')}</h2><p>{result.kind === 'ujian' ? track.title : chapter.title}</p></div>
        {backButton(result.kind === 'ujian' ? goChapters : goChapter)}
      </div>
      <div className="learn-score">
        <strong>{result.correct}/{result.total}</strong>
        <p>{scoreMessage(result.correct, result.total)}</p>
      </div>
      {result.review && <ol className="learn-review">{result.review.map((q, i) => (
        <li key={i} className={q.picked === q.answer ? 'good' : 'bad'}>
          <p><strong>{q.q}</strong></p>
          <p>{copy('Jawabanmu', 'Your answer')}: {q.picked === null ? copy('(tidak dijawab)', '(not answered)') : q.options[q.picked]}</p>
          <p>{copy('Jawaban benar', 'Correct answer')}: {q.options[q.answer]}</p>
          <p>{q.explain}</p>
        </li>
      ))}</ol>}
      <div className="learn-result-actions">
        <button type="button" className="ba-button primary" onClick={() => {
          if (result.kind === 'quiz') startQuiz();
          else if (result.kind === 'ujianBab') startUjianBab(result.total);
          else if (result.kind === 'ujian') startUjian(result.total);
          else startPractice();
        }}>{copy('Ulangi', 'Retry')}</button>
        <button type="button" className="ba-button outline" onClick={result.kind === 'ujian' ? goChapters : goChapter}>{result.kind === 'ujian' ? copy('Kembali ke daftar bab', 'Back to chapters') : copy('Kembali ke bab', 'Back to chapter')}</button>
      </div>
    </div>;
  }

  return null;
}
