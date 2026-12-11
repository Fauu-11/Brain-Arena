# Brain Arena — Mode Belajar Matematika SD Lengkap (v1.28.0)

Tanggal: 2026-11-20
Status: Disetujui Fauzi 2026-11-20 (struktur 5–6 bab/kelas, 1 animasi per bab, Ujian Kelas 50 soal, Ujian Bab 10–50 soal, bank 50 soal per bab)
Repo: `~/workspace/brain-arena-review/` (Brain Arena, saat ini v1.27.0)

## Intent dan Why

Mode Belajar Matematika SD di v1.27.0 masih ringkas: 3 bab per kelas,
tiap bab 3 seksi materi + 2 contoh + 5 latihan + bank 17 soal.
Fauzi mengirim daftar materi Kurikulum Merdeka Fase A/B/C dan minta
materinya dibuat lengkap seperti itu, dengan animasi penerapan
matematika dalam kehidupan sehari-hari supaya belajar terasa seru,
plus cara cepat sebagai referensi anak, dengan konsep e-learning
dan ujian untuk semua bab di setiap kelas.

Tujuannya: anak SD kelas 1–6 bisa belajar matematika dari nol
sampai tuntas di dalam Brain Arena, tanpa perlu buku lain —
baca materi, lihat animasi contoh nyata, hafal trik cepatnya,
latihan, kuis, lalu ujian per bab dan ujian per kelas.

## Goals

- Matematika SD lengkap per Fase A (Kelas 1–2), Fase B (Kelas 3–4),
  Fase C (Kelas 5–6), sesuai daftar yang Fauzi kirim 2026-11-20.
- 32 bab total (5 + 5 + 5 + 6 + 6 + 5), tiap bab punya identitas
  topik sendiri, bukan gabungan banyak topik dalam satu bab panjang.
- Tiap bab punya: animasi interaktif kehidupan sehari-hari,
  materi lengkap, kotak Cara Cepat, contoh soal, latihan,
  kuis, dan Ujian Bab.
- Ujian Kelas yang sudah ada di v1.27.0 tetap jalan, dengan
  jumlah soal ditetapkan 50 soal (di v1.27.0 bisa dipilih
  20/30/40/50; di v1.28.0 menjadi 50 soal tetap), acak dari
  bank semua bab di kelas itu, 1 menit/soal, skor + review,
  skor terbaik tersimpan. Perubahan dari Fauzi 2026-11-20.
- Semua tetap offline, tanpa login, progres tersimpan lokal.

## Non-goals

- IPA SD tidak diubah di versi ini (hanya Matematika SD).
- SMP/SMA tidak dipecah per kelas di versi ini (tetap satu
  track per jenjang seperti v1.27.0).
- Tidak ada file video (MP4). Animasi dibuat dengan HTML/CSS/JS
  + SVG di dalam aplikasi.
- Tidak ada akun, guru, atau sinkronisasi progres ke server.

## Anti-goals

- Bab yang hanya judul baru tapi isinya sama dengan bab lama.
- Animasi hiasan yang tidak menjelaskan konsep babnya.
- Cara Cepat yang salah atau menyesatkan (misalnya trik yang
  hanya benar untuk contoh tertentu tapi ditulis seolah umum).
- Ujian Bab yang soalnya sama persis dengan Kuis Bab setiap kali
  (harus acak dari bank).

## Constraints

- Video generation tidak tersedia untuk akun ini (403, batasan
  permanen). Animasi harus berupa animasi interaktif HTML/CSS/JS
  + SVG, dengan tombol Putar / Ulangi / Jeda, dan teks penjelasan
  di bawahnya. Tidak boleh mengandalkan file video eksternal.
- Struktur data bab yang ada: `material` (array seksi dengan
  heading + points), `examples`, `practice` (5 soal), `bank`
  (17 soal). Struktur baru harus memperluas ini, bukan
  menggantinya secara diam-diam — lihat "Apa yang diputuskan".
- Progres tersimpan di `localStorage` kunci `ba_learn_progress_v1`
  (helpers di `src/data/learnContent.js` / `src/utils/storage.js`).
  Progres bab lama tidak boleh hilang diam-diam: id bab yang
  topiknya sama dipertahankan; bab baru memakai id baru.
- `npm run ci:verify` harus tetap lolos (tests + lint 0 error).
  Setiap konten baru harus lolos spot-check jawaban seperti
  yang dilakukan di v1.26.0/v1.27.0.

## Approaches

### Struktur bab

1. **Tetap 3 bab per kelas, materi diperluas** — lebih cepat,
   tapi tiap bab jadi panjang dan mencampur banyak topik.
   Ditolak Fauzi.
2. **Pecah jadi 5–6 bab per kelas** — tiap topik Fase punya
   bab sendiri, rapi seperti e-learning, tiap bab bisa punya
   ujian sendiri. Kerja paling besar. **Dipilih Fauzi
   (2026-11-20).**
3. Tidak dipertimbangkan: memisah jadi aplikasi belajar
   terpisah — Fauzi mau tetap di dalam Brain Arena.

### Animasi

1. **1 animasi per kelas (6 animasi)** — paling cepat, tapi
   26 bab tanpa animasi. Ditolak.
2. **1 animasi per bab dari template yang dipakai ulang**
   (template hitung benda, belanja, ukur, bentuk) — lebih
   cepat dan konsisten. Diusulkan, tidak dipilih.
3. **1 animasi per bab, dibuat khusus per bab (32 animasi)**
   — paling seru dan paling sesuai permintaan. Paling lama.
   **Dipilih Fauzi (2026-11-20).** Animasi tetap memakai
   komponen SVG/CSS yang sama (pemain, benda, angka) supaya
   tidak 32 gaya visual yang berbeda-beda.

### Ujian

- Kuis Bab yang sudah ada tetap: soal acak dari bank bab itu.
- **Ujian Bab baru:** jumlah soal bisa diatur 10–50 soal
  (perubahan dari Fauzi 2026-11-20; sebelumnya diusulkan
  10 soal tetap), acak dari bank bab itu, 1 menit/soal,
  skor + review jawaban, skor terbaik per bab tersimpan.
  Ini yang dimaksud Fauzi "ujian semua bab materi setiap
  kelas".
  **Diputuskan Fauzi 2026-11-20:** bank soal per bab diperbesar
  menjadi 50 soal, supaya Ujian Bab 10–50 soal bisa diambil
  unik dari bank bab itu.
- Ujian Kelas tetap seperti v1.27.0.

## Apa yang diputuskan (oleh Fauzi)

Daftar bab — 32 bab, Matematika SD saja:

- **Kelas 1 (5):** Bilangan Cacah 1–20; Penjumlahan &
  Pengurangan (benda konkret); Pecahan Dasar & Waktu
  Sederhana; Bangun Datar, Bangun Ruang & Pengukuran
  Panjang; Pola, Urutan & Diagram Gambar.
- **Kelas 2 (5):** Bilangan sampai 100 (nilai tempat,
  komposisi/dekomposisi); Penjumlahan & Pengurangan
  Lanjutan; Perkalian & Pembagian Dasar; Pengukuran
  (Panjang, Berat, Waktu, Uang); Bangun Datar & Bangun Ruang.
- **Kelas 3 (5):** Bilangan sampai 1000 & Nilai Tempat;
  Operasi Hitung (tambah, kurang, kali, bagi bersisa);
  Pecahan Sederhana & Garis Bilangan; Pengukuran & Uang;
  Sudut, Keliling & Luas Persegi/Persegi Panjang.
- **Kelas 4 (6):** Bilangan Besar (sampai jutaan/miliaran);
  Operasi Hitung & Sifat Operasi; Kelipatan & Faktor
  (KPK/FPB); Pecahan, Desimal & Pola Bilangan; Pengukuran
  (Luas, Volume, Sudut); Bangun Datar (segitiga, segi
  empat, jajar genjang) & Simetri.
- **Kelas 5 (6):** Bilangan Bulat & Bilangan Cacah Besar,
  Operasi Campuran; Pecahan, Desimal, Persen & Konversi;
  KPK/FPB, Perbandingan, Skala & Kecepatan; Keliling &
  Luas Bangun Datar (segitiga, jajar genjang, trapesium,
  layang-layang); Volume Kubus & Balok; Data & Diagram.
- **Kelas 6 (5):** Operasi Pecahan & Desimal (kali/bagi
  pecahan dengan bilangan asli) & Bilangan Bulat; Rasio,
  Proporsi & Skala; Luas Lingkaran & Bangun Ruang
  (prisma, tabung, kerucut, bola); Koordinat Kartesius;
  Data & Peluang (mean, median, modus, peluang).

Isi tiap bab (keputusan desain, menunggu persetujuan):

- `material`: 4–5 seksi (naik dari 3), tiap seksi 3–5 poin,
  bahasa Indonesia sederhana untuk anak SD.
- `quickTips` (baru): 3–5 Cara Cepat per bab — trik,
  hafalan, atau langkah singkat, ditampilkan sebagai kotak
  tersendiri di halaman Belajar.
- `examples`: 2–3 contoh soal dengan langkah-langkah.
- `practice`: 5 soal dengan pembahasan langsung.
- `bank`: 50 soal unik (untuk Kuis Bab dan Ujian Bab acak; diputuskan Fauzi 2026-11-20, naik dari 17).
- `animation` (baru): 1 adegan kehidupan sehari-hari per
  bab — misalnya warung, kelereng, jam dinding, uang jajan,
  lapangan — animasi SVG/CSS/JS dengan tombol Putar/Ulangi/
  Jeda dan teks narasi singkat. Adegan harus menjelaskan
  konsep bab itu, bukan sekadar hiasan.
- Ujian Bab: jumlah soal bisa diatur 10–50, timer 1 menit/soal.
  Bank per bab: 50 soal (diputuskan Fauzi 2026-11-20).

## Yang diserahkan ke builder

- Adegan animasi persis per bab (pilih 1 adegan yang paling
  menjelaskan konsepnya) dan narasi singkatnya.
- Wording Cara Cepat per bab (harus benar dan teruji pada
  contoh di bab itu).
- Pembagian file data: apakah `learnMathSD12.js` /
  `learnMathSD34.js` / `learnMathSD56.js` diperluas di tempat,
  atau dipecah per kelas — builder yang memutuskan, selama
  `ci:verify` lolos dan id bab lama yang topiknya sama
  dipertahankan.
- UI di `LearnMode.jsx`: penempatan pemutar animasi,
  kotak Cara Cepat, dan tombol/mode Ujian Bab, plus
  penyimpanan skor terbaik Ujian Bab di progres lokal.
- Urutan pengerjaan: diusulkan per fase — Fase A dulu,
  lalu Fase B, lalu Fase C — supaya tiap fase bisa
  diverifikasi sebelum lanjut. Builder boleh mengusulkan
  urutan lain di rencana.

## Kriteria selesai

- 32 bab Matematika SD tampil di tab Belajar, sesuai daftar
  di atas.
- Tiap bab punya animasi yang bisa diputar, Cara Cepat,
  materi lengkap, contoh, latihan, kuis, dan Ujian Bab.
- Ujian Kelas tetap berfungsi dan bank soalnya mencakup
  semua bab baru.
- `npm run ci:verify` lolos (tests + lint 0 error),
  jawaban contoh soal di-spot-check.
- Zip v1.28.0 dibuat dari hasil build yang lolos verifikasi.
