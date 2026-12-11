# Brain Arena Matematika SMP (Kelas 7-9) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Matematika SMP lengkap per kelas (7, 8, 9 — 23 bab) dengan materi yang mudah dipahami siswa, Rumus Cepat, dan animasi bergerak seperti Matematika SD v1.28.4.

**Architecture:** Tiga file data baru (satu per kelas) mengikuti bentuk bab Matematika SD v1.28.0; mesin animasi `LearnAnimation.jsx` diperluas dengan 5 visual baru (venn, coordinate, triangle, parabola, angle) agar bab SMP punya adegan yang tepat; `LearnMode.jsx` digeneralisasi supaya SMP Matematika memakai layar pilih kelas 7/8/9 seperti SD.

**Tech Stack:** React + Vite (tanpa dependensi baru), data bab sebagai JS module, `node --test` + `npm run ci:verify`.

**Spec:** Pesan Fauzi 2026-11-23 17:46 WIB (daftar 9 + 9 + 5 topik di bawah) + bentuk bab Matematika SD v1.28.0 (`~/workspace/brain-arena-review/docs/superpowers/specs/2026-11-20-brain-arena-belajar-sd-lengkap-design.md`).

## Global Constraints

- Bahasa Indonesia, Kurikulum Merdeka, ramah untuk siswa SMP (penjelasan langkah demi langkah, contoh dekat kehidupan sehari-hari).
- Bentuk tiap bab (diperiksa test, jangan dilanggar): `material` 4-5 seksi, tiap seksi `heading` + 2-5 `points`; `examples` 2-3 (tiap contoh `q`, `steps` >= 2, `answer`); `practice` tepat 5; `bank` tepat 50 soal unik; `quickTips` (Rumus Cepat) 3-5; `animation` `{ title, story, frames }` dengan frames 3-6.
- Tiap soal: `q` string tak kosong, `options` tepat 4 string tak kosong, `answer` integer 0-3, `explain` tak kosong. `q` tidak boleh duplikat di dalam `practice` + `bank` satu bab. Posisi jawaban benar di `bank` harus bervariasi (minimal 2 posisi berbeda).
- Semua soal "Hasil dari ..." harus kuncinya sama dengan hasil hitungan (test audit yang sudah ada memeriksanya — pemisah ribuan "1.000", koma desimal "2,5", pecahan "5/6" ikut ditangani).
- Frame animasi hanya memakai visual dari daftar 13 di bawah, dengan format `value` yang persis seperti ditentukan. Jangan memakai emoji sebagai ikon.
- Repo `~/workspace/brain-arena-review` BUKAN git repo — tulis file langsung, lewati semua langkah git/commit/worktree.
- ID bab lama SMP (`mat-smp-bulat-pecahan` dkk.) dihapus; progres lama untuk bab-bab itu ikut hilang (diterima — konten lama tipis, 3 bab).

## Bab (23) dan ID

Kelas 7 (9) — file `src/data/learnMathSMP7.js`, export `LEARN_TRACKS_MATH_SMP7`, track `{ subject: 'matematika', level: 'smp', grade: 7, title: 'Matematika Kelas 7', tagline: 'Bilangan, himpunan, aljabar, dan bangun datar.' }`:
1. `mat-smp7-bilangan` — Bilangan (bulat, pecahan/rasional, KPK dan FPB, bilangan berpangkat)
2. `mat-smp7-himpunan` — Himpunan (konsep, operasi, diagram Venn)
3. `mat-smp7-aljabar` — Bentuk Aljabar (variabel, koefisien, konstanta, suku, operasi hitung aljabar)
4. `mat-smp7-plsv` — Persamaan & Pertidaksamaan Linear Satu Variabel (PLSV/PtLSV)
5. `mat-smp7-perbandingan` — Perbandingan (senilai dan berbalik nilai)
6. `mat-smp7-aritmetika-sosial` — Aritmetika Sosial (untung, rugi, diskon, bruto, neto, tara, bunga)
7. `mat-smp7-garis-sudut` — Garis & Sudut (hubungan antargaris, jenis sudut, sifat sudut)
8. `mat-smp7-bangun-datar` — Bangun Datar: Segitiga & Segiempat (sifat, keliling, luas)
9. `mat-smp7-data-statistika` — Penyajian Data & Statistika (tabel, diagram batang/garis/lingkaran, mean, median, modus)

Kelas 8 (9) — file `src/data/learnMathSMP8.js`, export `LEARN_TRACKS_MATH_SMP8`, track grade 8, title 'Matematika Kelas 8', tagline 'Pola, fungsi, garis lurus, dan bangun ruang.':
1. `mat-smp8-pola-bilangan` — Pola Bilangan & Barisan (aritmetika dan geometri)
2. `mat-smp8-koordinat` — Koordinat Kartesius (posisi titik, sumbu X/Y, kuadran)
3. `mat-smp8-relasi-fungsi` — Relasi & Fungsi (penyajian relasi, domain, kodomain, range, nilai fungsi)
4. `mat-smp8-pgl` — Persamaan Garis Lurus (gradien dan persamaan garis)
5. `mat-smp8-spldv` — Sistem Persamaan Linear Dua Variabel (grafik, substitusi, eliminasi, gabungan)
6. `mat-smp8-pythagoras` — Teorema Pythagoras (rumus dan penerapan pada segitiga siku-siku)
7. `mat-smp8-lingkaran` — Lingkaran (unsur, sudut pusat/keliling, panjang busur, luas juring, garis singgung)
8. `mat-smp8-brsd` — Bangun Ruang Sisi Datar (kubus, balok, prisma, limas: luas permukaan dan volume)
9. `mat-smp8-statistika-peluang` — Statistika & Peluang (pemusatan/penyebaran data, ruang sampel, peluang kejadian)

Kelas 9 (5) — file `src/data/learnMathSMP9.js`, export `LEARN_TRACKS_MATH_SMP9`, track grade 9, title 'Matematika Kelas 9', tagline 'Pangkat, kuadrat, transformasi, dan bangun ruang sisi lengkung.':
1. `mat-smp9-pangkat-akar` — Bilangan Berpangkat & Bentuk Akar (sifat eksponen, notasi ilmiah, operasi bentuk akar)
2. `mat-smp9-kuadrat` — Persamaan & Fungsi Kuadrat (akar persamaan, diskriminan, grafik fungsi kuadrat)
3. `mat-smp9-transformasi` — Transformasi Geometri (translasi, refleksi, rotasi, dilatasi)
4. `mat-smp9-kesebangunan` — Kesebangunan & Kekongruenan (syarat sebangun dan kongruen)
5. `mat-smp9-brsl` — Bangun Ruang Sisi Lengkung (tabung, kerucut, bola: luas permukaan dan volume)

## Visual animasi (13) dan format value

Delapan lama (sudah ada di `LearnAnimation.jsx`): `dots` (jumlah, contoh `'7'`), `coins` (jumlah, `'5'`), `clock` (`'7:30'`), `shapes` (nama bangun, `'segitiga'`/`'persegi panjang'`/`'lingkaran'`/`'jajar genjang'`/`'trapesium'`), `bars` (`'3,5,2'`), `numberline` (`'min-max:mark'`, contoh `'-10-10:-6'`), `fraction` (`'3/4'`), `grid` (`'3x4'`).

Lima baru (Task 1):
- `venn`: value `'a,b,ab'` = anggota hanya A, hanya B, irisan (contoh `'12,8,5'`); dua lingkaran beririsan berlabel A dan B, angka di tiap daerah.
- `coordinate`: value `'x,y'` satu titik atau `'x1,y1;x2,y2'` dua titik, rentang -6..6; sumbu X/Y, grid, titik merah berlabel koordinat.
- `triangle`: value `'a,b,c'` = sisi siku-siku a, b, sisi miring c (contoh `'3,4,5'`); segitiga siku-siku dengan label tiap sisi dan tanda siku-siku.
- `parabola`: value `'a,b,c'` = y = ax²+bx+c dengan bilangan bulat kecil; kurva parabola, titik puncak, sumbu simetri putus-putus.
- `angle`: value derajat `'90'` (0-180); dua sinar dengan busur sudut dan label derajat.

## Review Focus

- Kunci jawaban soal pecahan/desimal/akar yang ditulis dengan format Indonesia ("1,5", "2/3", "√2") salah petik karena penulis menghitung dengan format lain — tiap kunci harus dihitung ulang dari soalnya, bukan dari ingatan; test audit hanya menangkap soal "Hasil dari ...", jadi subagent konten WAJIB memeriksa ulang tiap kunci non-audit dengan hitungan tangan.
- Soal duplikat lintas `practice` dan `bank` dalam satu bab (test menolak duplikat `q` persis) — variasikan angka dan konteks, jangan hanya mengganti nama.
- Format `value` animasi yang salah ketik (mis. `'3,4'` untuk triangle, `'90°'` untuk angle) tidak ditangkap test daftar visual — Task 1 menambahkan test "setiap frame value bisa di-parse jadi angka berhingga"; penulis konten harus memakai format persis seperti di atas.
- Bank 50 soal per bab membuat Ujian Kelas 50 soal memakai seluruh bank bila kelas hanya punya 5 bab (Kelas 9: 250 soal, aman) — tetapi Ujian Bab 50 dari bank 50 menampilkan semua soal; pengacakan urutan dan posisi jawaban (sudah ada di `drawFresh`/`shuffleOptions`) yang membuatnya terasa baru.
- `LearnMode` layar pilih kelas saat ini hardcode SD [1..6] dan judul 'SD' — Task 5 harus menggeneralisasi; bila tidak, Kelas 7-9 tidak bisa dibuka dari UI meski datanya ada.

---

### Task 1: Perluas mesin animasi dengan 5 visual baru

**Files:**
- Modify: `src/components/LearnAnimation.jsx`
- Test: `tests/learnAnimation.test.mjs`

**Interfaces:**
- Consumes: daftar 8 visual lama dan pola `parseAnimParams` / `interpAnimParams` / `renderScene` yang sudah ada.
- Produces: 5 visual baru (`venn`, `coordinate`, `triangle`, `parabola`, `angle`) dengan format `value` seperti di atas, siap dipakai Task 2-4.

- [ ] **Step 1: Tambah test parse/interp/render untuk 5 visual baru di `tests/learnAnimation.test.mjs`**
  - `parseAnimParams('venn', '12,8,5')` deep-equal `{ a: 12, b: 8, ab: 5 }`; `parseAnimParams('coordinate', '3,-2')` deep-equal `{ points: [{ x: 3, y: -2 }] }`; `parseAnimParams('triangle', '3,4,5')` deep-equal `{ a: 3, b: 4, c: 5 }`; `parseAnimParams('angle', '90')` deep-equal `{ deg: 90 }`; `parseAnimParams('parabola', '1,0,-4')` deep-equal `{ a: 1, b: 0, c: -4 }`.
  - Interp: `venn` dari `'10,6,4'` ke `'12,8,5'` pada t=0.5 menghasilkan a=11, b=7, ab=4.5 (atau pembulatan yang setara); `coordinate` titik (0,0)->(4,2) pada t=0.5 menjadi (2,1).
  - Render: `LearnAnimation` dengan 1 frame `venn` menampilkan teks 'A', 'B', dan angka daerah; dengan 1 frame `coordinate` menampilkan titik berlabel.
- [ ] **Step 2: Jalankan test — HARUS GAGAL (visual belum ada)**
- [ ] **Step 3: Implementasikan 5 visual di `LearnAnimation.jsx`** — tambah cabang `parseAnimParams`, `interpAnimParams` (lerp angka-angka tiap visual; `parabola` interpolasi titik puncak), dan `renderScene` (SVG viewBox 0 0 320 160 yang sama; venn: dua lingkaran r=42 beririsan; coordinate: sumbu + grid + titik; triangle: segitiga siku-siku; parabola: kurva + titik puncak; angle: sinar + busur). Perbarui komentar header daftar visual.
- [ ] **Step 4: Jalankan `npm run ci:verify` — HARUS LOLOS**

### Task 2: Konten Matematika Kelas 7

**Files:**
- Create: `src/data/learnMathSMP7.js` (export `LEARN_TRACKS_MATH_SMP7`, 1 track, 9 bab sesuai daftar Kelas 7 di atas)

**Interfaces:**
- Consumes: bentuk bab dari Global Constraints; visual dari daftar 13 (Task 1).
- Produces: file data Kelas 7 yang lolos test bab (Task 5).

- [ ] **Step 1: Tulis `src/data/learnMathSMP7.js`** — 9 bab, tiap bab: `id`, `title`, `summary` (1 kalimat), `material` 4-5 seksi (heading + 2-5 points, bahasa siswa, sertakan rumus yang dipakai), `examples` 2-3, `practice` tepat 5, `bank` tepat 50, `quickTips` 3-5 (Rumus Cepat, contoh: "KPK = kelipatan persekutuan terkecil — cari dengan pohon faktor"), `animation` `{ title, story, frames 3-6 }` (caption tiap frame menjelaskan langkah; visual hanya dari daftar 13).
- [ ] **Step 2: Periksa sendiri sebelum selesai** — hitung: 9 bab × (practice 5 + bank 50); tiap `q` unik dalam bab; tiap kunci jawaban dihitung ulang dari soal (bukan dari ingatan); tiap frame `value` mengikuti format persis; tidak ada duplikat ID.
- [ ] **Step 3: Verifikasi file bisa diimpor** — `node --input-type=module -e "import('./src/data/learnMathSMP7.js').then(m => console.log(m.LEARN_TRACKS_MATH_SMP7[0].chapters.length))"` harus mencetak `9`.

### Task 3: Konten Matematika Kelas 8

**Files:**
- Create: `src/data/learnMathSMP8.js` (export `LEARN_TRACKS_MATH_SMP8`, 1 track, 9 bab sesuai daftar Kelas 8 di atas)

**Interfaces:** sama seperti Task 2, untuk Kelas 8.

- [ ] **Step 1: Tulis `src/data/learnMathSMP8.js`** — sama seperti Task 2 Step 1, untuk 9 bab Kelas 8.
- [ ] **Step 2: Periksa sendiri sebelum selesai** — sama seperti Task 2 Step 2.
- [ ] **Step 3: Verifikasi impor mencetak `9`**

### Task 4: Konten Matematika Kelas 9

**Files:**
- Create: `src/data/learnMathSMP9.js` (export `LEARN_TRACKS_MATH_SMP9`, 1 track, 5 bab sesuai daftar Kelas 9 di atas)

**Interfaces:** sama seperti Task 2, untuk Kelas 9.

- [ ] **Step 1: Tulis `src/data/learnMathSMP9.js`** — sama seperti Task 2 Step 1, untuk 5 bab Kelas 9.
- [ ] **Step 2: Periksa sendiri sebelum selesai** — sama seperti Task 2 Step 2.
- [ ] **Step 3: Verifikasi impor mencetak `5`**

### Task 5: Integrasi — track, navigasi kelas, dan test

**Files:**
- Modify: `src/data/learnContent.js`, `src/data/learnMath.js`, `src/pages/LearnMode.jsx`
- Test: `tests/learnContent.test.mjs`, `tests/learnAnimation.test.mjs`

**Interfaces:**
- Consumes: `LEARN_TRACKS_MATH_SMP7/8/9` dari Task 2-4; visual baru dari Task 1.
- Produces: 18 track total; layar pilih kelas 7/8/9 untuk Matematika SMP; semua test hijau.

- [ ] **Step 1: Perbarui test dulu — `tests/learnContent.test.mjs`**
  - Test track: `LEARN_TRACKS.length` 16 -> 18; `MATH_SMP_CHAPTERS = { 7: 9, 8: 9, 9: 5 }`; grade boleh ada bila `subject === 'matematika' && level === 'smp'` (7-9) atau SD (1-6), selain itu harus null; tambah assert tiap kelas Matematika SMP ada (`getTrack('matematika', 'smp', 7/8/9)`).
  - Bentuk bab ketat: perluas kondisi `isMathSD` menjadi `isMathSD || (track.subject === 'matematika' && track.level === 'smp')` sehingga bab SMP baru diperiksa sama ketatnya (material 4-5, examples 2-3, practice 5, bank 50, quickTips 3-5, frames 3-6).
  - `ANIMATION_VISUALS` tambah `'venn', 'coordinate', 'triangle', 'parabola', 'angle'`.
  - Tambah test di `tests/learnAnimation.test.mjs` (pakai `server.ssrLoadModule` seperti test lain di file itu): "setiap frame animasi value-nya bisa di-parse" — muat `LEARN_TRACKS` dari `learnContent.js` dan `parseAnimParams` dari `LearnAnimation.jsx` lewat vite, lalu untuk tiap frame di semua track assert `parseAnimParams(frame.visual, frame.value)` menghasilkan semua angka berhingga.
- [ ] **Step 2: Jalankan test — HARUS GAGAL (data dan integrasi belum ada)**
- [ ] **Step 3: `src/data/learnMath.js` — hapus objek track SMP lama, sisakan track SMA** (export `LEARN_TRACKS_MATH` tetap, kini hanya berisi SMA).
- [ ] **Step 4: `src/data/learnContent.js`** — impor `LEARN_TRACKS_MATH_SMP7/8/9` dari file baru, tambahkan ke `LEARN_TRACKS`; tambah helper `levelGrades(subject, level)` (SD -> `[1,2,3,4,5,6]`; matematika+smp -> `[7,8,9]`; selain itu `null`); perbarui komentar header ("SMP Matematika memakai satu track per kelas 7-9; IPA SMP/SMA tetap satu track per jenjang").
- [ ] **Step 5: `src/pages/LearnMode.jsx`** — pakai `levelGrades(subject, level)`: `openLevel` masuk layar grades bila ada grades; kartu level memakai `levelGrades` untuk menghitung tracks (bukan `l.grades`); layar grades memakai daftar grades dari helper dan judul `{subj.title} {levelTitle}` (bukan hardcode 'SD'); kartu kelas memakai `getTrack(subject, level, g)` dan warna/label yang sudah ada.
- [ ] **Step 6: Jalankan `npm run ci:verify` — HARUS LOLOS** (150 test lama + test baru; perbaiki yang gagal, termasuk fallout di `tests/learnMode.test.mjs` bila ada)

### Task 6: Verifikasi akhir dan rilis v1.29.0 (zip HANYA berisi source repo — file single-file HTML sudah tidak dipakai lagi per permintaan Fauzi 2026-11-23)

**Files:**
- Modify: `package.json`, `package-lock.json`, `public/manifest.webmanifest`, `public/service-worker.js` (versi 1.29.0)
- Create: `~/workspace/brain-arena-v1.29.0.zip` (repo tanpa node_modules/dist-single/.dist-next; TIDAK ADA lagi file `Brain-Arena-v1.29.0.html` dan TIDAK ADA `CARA-BUKA-DI-HP.txt` karena keduanya hanya untuk single-file)

- [ ] **Step 1: Jalankan `npm run ci:verify` — HARUS LOLOS**
- [ ] **Step 2: Zip repo (tanpa node_modules, dist-single, .dist-next) dan kirim ke Fauzi di chat** — sebut jumlah bab baru (23), bank baru (1.150 soal), dan cara membuka (Mode Belajar -> Matematika SMP -> Kelas 7/8/9).
