export const LEARN_TRACK_SCIENCE_SMA = {
  "subject": "ipa",
  "level": "sma",
  "title": "IPA SMA",
  "tagline": "Menguasai konsep sains dengan penalaran dan perhitungan yang terukur.",
  "chapters": [
    {
      "id": "ipa-sma-gerak-gaya",
      "title": "Gerak dan Gaya",
      "summary": "Menganalisis gerak lurus dan hukum-hukum Newton secara kuantitatif.",
      "animation": {
        "title": "Kinematika Gerak Lurus dan Resultan Gaya Newton",
        "story": "Membandingkan grafik posisi GLB dan GLBB, resultan dua gaya tegak lurus, serta Hukum II Newton.",
        "frames": [
          {
            "caption": "Pada GLB dengan kecepatan tetap v = 2 m/s, grafik posisi terhadap waktu membentuk garis lurus (0,0; 2,4; 4,8).",
            "visual": "coordinate",
            "value": "0,0;2,4;4,8"
          },
          {
            "caption": "Pada GLBB dengan percepatan tetap, grafik posisi terhadap waktu membentuk kurva parabola (s = ½ a t²).",
            "visual": "parabola",
            "value": "1,0,0"
          },
          {
            "caption": "Dua gaya saling tegak lurus sebesar 3 N dan 4 N menghasilkan resultan gaya sebesar 5 N sesuai teorema Pythagoras.",
            "visual": "triangle",
            "value": "3,4,5"
          },
          {
            "caption": "Sesuai Hukum II Newton (a = F/m), pada massa tetap 2 kg, gaya 10 N, 20 N, dan 30 N menghasilkan percepatan 5, 10, dan 15 m/s².",
            "visual": "bars",
            "value": "5,10,15"
          }
        ]
      },
      "material": [
        {
          "heading": "Kinematika Gerak Lurus (GLB dan GLBB)",
          "points": [
            "Jarak adalah panjang lintasan total yang ditempuh (besaran skalar), sedangkan perpindahan adalah perubahan posisi dari titik awal ke titik akhir (besaran vektor).",
            "Gerak Lurus Beraturan (GLB) memiliki kecepatan konstan (a = 0) dengan persamaan jarak tempuh s = v × t.",
            "Gerak Lurus Berubah Beraturan (GLBB) memiliki percepatan konstan (a ≠ 0) dengan tiga persamaan utama: v_t = v₀ + a·t, s = v₀·t + ½a·t², dan v_t² = v₀² + 2a·s.",
            "Gerak jatuh bebas adalah GLBB dengan v₀ = 0 dan percepatan sebesar percepatan gravitasi g (≈ 9,8 m/s² atau 10 m/s²), sehingga h = ½g·t² dan v_t = √(2gh).",
            "Pada grafik kecepatan terhadap waktu (v-t), kemiringan garis menunjukkan percepatan, sedangkan luas daerah di bawah grafik menunjukkan perpindahan."
          ]
        },
        {
          "heading": "Hukum-Hukum Newton dan Jenis Gaya",
          "points": [
            "Hukum I Newton (Inersia): Jika resultan gaya nol (ΣF = 0), benda diam tetap diam dan benda bergerak lurus beraturan tetap bergerak dengan kecepatan konstan.",
            "Hukum II Newton: Percepatan benda berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massanya (ΣF = m × a).",
            "Hukum III Newton: Setiap gaya aksi menimbulkan gaya reaksi yang sama besar dan berlawanan arah (F_aksi = -F_reaksi) pada dua benda berbeda.",
            "Gaya berat w = m × g selalu mengarah ke pusat Bumi; gaya normal N tegak lurus bidang sentuh; gaya gesek f = μ × N berlawanan arah dengan kecenderungan gerak.",
            "Pada bidang miring bersudut θ terhadap horizontal, komponen gaya berat sejajar bidang adalah m·g·sin θ dan gaya normal pada bidang datar tanpa gaya vertikal lain adalah m·g."
          ]
        },
        {
          "heading": "Usaha, Energi Mekanik, dan Momentum",
          "points": [
            "Usaha (W) oleh gaya konstan F yang membentuk sudut θ terhadap perpindahan s dirumuskan W = F × s × cos θ dengan satuan joule (J).",
            "Energi kinetik benda bermassa m yang bergerak dengan kecepatan v adalah EK = ½ m·v², sedangkan energi potensial gravitasi adalah EP = m·g·h.",
            "Jika hanya gaya konservatif (seperti gravitasi) yang bekerja, berlaku Hukum Kekekalan Energi Mekanik: EK₁ + EP₁ = EK₂ + EP₂.",
            "Momentum linear adalah p = m × v, dan impuls adalah perubahan momentum: I = F × Δt = m·(v_t - v₀).",
            "Pada tumbukan tanpa gaya luar, berlaku Hukum Kekekalan Momentum: m₁·v₁ + m₂·v₂ = m₁·v₁' + m₂·v₂'."
          ]
        }
      ],
      "examples": [
        {
          "q": "Contoh 1: Sebuah mobil bermassa 1.000 kg bergerak dari keadaan diam dan dipercepat konstan oleh gaya mesin total 3.000 N tanpa gesekan. Berapa kecepatan dan jarak tempuh mobil setelah 4 detik?",
          "steps": [
            "Hitung percepatan dengan Hukum II Newton: a = ΣF / m = 3.000 N / 1.000 kg = 3 m/s².",
            "Hitung kecepatan setelah t = 4 s (v₀ = 0): v_t = v₀ + a·t = 0 + 3 × 4 = 12 m/s.",
            "Hitung jarak tempuh: s = v₀·t + ½a·t² = 0 + ½ × 3 × 4² = 24 meter."
          ],
          "answer": "Kecepatan mobil setelah 4 detik adalah 12 m/s dan jarak tempuhnya 24 meter."
        },
        {
          "q": "Contoh 2: Sebuah balok bermassa 4 kg berada di lantai datar kasar dengan koefisien gesek kinetis μ_k = 0,25 (g = 10 m/s²). Jika balok ditarik gaya mendatar 22 N, tentukan percepatan balok!",
          "steps": [
            "Hitung gaya normal di lantai datar: N = m × g = 4 kg × 10 m/s² = 40 N.",
            "Hitung gaya gesek kinetis: f_k = μ_k × N = 0,25 × 40 N = 10 N.",
            "Terapkan Hukum II Newton: ΣF = F - f_k = 22 - 10 = 12 N, sehingga a = ΣF / m = 12 / 4 = 3 m/s²."
          ],
          "answer": "Percepatan balok adalah 3 m/s² searah gaya tarik."
        }
      ],
      "practice": [
        {
          "q": "Sebuah benda bermassa 4 kg ditarik dengan gaya total 20 N di lantai licin. Percepatan benda tersebut adalah ...",
          "options": [
            "0,2 m/s²",
            "5 m/s²",
            "16 m/s²",
            "80 m/s²"
          ],
          "answer": 1,
          "explain": "Berdasarkan Hukum II Newton, a = ΣF / m = 20 N / 4 kg = 5 m/s²."
        },
        {
          "q": "Mobil melaju dengan kecepatan tetap 15 m/s selama 8 detik. Jarak yang ditempuh mobil adalah ...",
          "options": [
            "23 m",
            "60 m",
            "120 m",
            "150 m"
          ],
          "answer": 2,
          "explain": "Pada GLB, s = v × t = 15 m/s × 8 s = 120 m."
        },
        {
          "q": "Ketika bus yang melaju kencang direm mendadak, penumpang terdorong ke depan. Peristiwa ini sesuai dengan ...",
          "options": [
            "Hukum I Newton (Kelembaman)",
            "Hukum II Newton",
            "Hukum III Newton",
            "Hukum Kekekalan Energi"
          ],
          "answer": 0,
          "explain": "Tubuh penumpang cenderung mempertahankan keadaan geraknya ke depan saat bus berhenti mendadak (Hukum I Newton)."
        },
        {
          "q": "Jika benda A bermassa 2 kg jatuh bebas dari ketinggian 20 m (g = 10 m/s²), kecepatan benda sesaat sebelum menyentuh tanah adalah ...",
          "options": [
            "10 m/s",
            "20 m/s",
            "40 m/s",
            "200 m/s"
          ],
          "answer": 1,
          "explain": "v = √(2·g·h) = √(2 × 10 × 20) = √400 = 20 m/s."
        },
        {
          "q": "Usaha yang dilakukan oleh gaya 25 N yang mendorong kotak sejauh 4 meter searah dengan perpindahan adalah ...",
          "options": [
            "6,25 J",
            "29 J",
            "100 J",
            "200 J"
          ],
          "answer": 2,
          "explain": "W = F × s = 25 N × 4 m = 100 J."
        }
      ],
      "bank": [
        {
          "q": "Satuan Internasional (SI) untuk gaya adalah ...",
          "options": [
            "Joule",
            "Watt",
            "Newton",
            "Pascal"
          ],
          "answer": 2,
          "explain": "Gaya diukur dalam newton (N), di mana 1 N = 1 kg·m/s²."
        },
        {
          "q": "Benda bermassa 5 kg berada di tempat dengan percepatan gravitasi 10 m/s². Berat benda tersebut adalah ...",
          "options": [
            "0,5 N",
            "5 N",
            "15 N",
            "50 N"
          ],
          "answer": 3,
          "explain": "Gaya berat w = m × g = 5 kg × 10 m/s² = 50 N."
        },
        {
          "q": "Sebuah benda bergerak lurus dengan kecepatan awal 4 m/s dan percepatan konstan 2 m/s². Kecepatan benda setelah 5 detik adalah ...",
          "options": [
            "10 m/s",
            "14 m/s",
            "20 m/s",
            "24 m/s"
          ],
          "answer": 1,
          "explain": "v_t = v₀ + a·t = 4 + (2 × 5) = 14 m/s."
        },
        {
          "q": "Dua gaya F₁ = 12 N ke kanan dan F₂ = 5 N ke kiri bekerja pada sebuah balok. Resultan gaya pada balok adalah ...",
          "options": [
            "17 N ke kanan",
            "7 N ke kanan",
            "7 N ke kiri",
            "60 N ke kanan"
          ],
          "answer": 1,
          "explain": "Gaya berlawanan arah dikurangkan: ΣF = 12 - 5 = 7 N ke arah gaya yang lebih besar (kanan)."
        },
        {
          "q": "Pasangan gaya aksi-reaksi menurut Hukum III Newton memiliki sifat ...",
          "options": [
            "Bekerja pada satu benda yang sama",
            "Sama besar, berlawanan arah, dan bekerja pada dua benda berbeda",
            "Berbeda besar dan searah",
            "Saling meniadakan pada benda yang sama"
          ],
          "answer": 1,
          "explain": "Hukum III Newton menyatakan gaya aksi dan reaksi sama besar, berlawanan arah, dan bekerja pada dua benda yang berinteraksi."
        },
        {
          "q": "Seseorang berjalan ke timur sejauh 30 meter lalu berbelok ke utara sejauh 40 meter. Besar perpindahan orang tersebut adalah ...",
          "options": [
            "10 m",
            "35 m",
            "50 m",
            "70 m"
          ],
          "answer": 2,
          "explain": "Perpindahan membentuk segitiga siku-siku: √(30² + 40²) = √(900 + 1600) = √2500 = 50 m (jarak tempuhnya 70 m)."
        },
        {
          "q": "Kecepatan 72 km/jam jika dinyatakan dalam satuan SI (m/s) adalah ...",
          "options": [
            "10 m/s",
            "20 m/s",
            "36 m/s",
            "72 m/s"
          ],
          "answer": 1,
          "explain": "72 km/jam = 72.000 m / 3.600 s = 20 m/s."
        },
        {
          "q": "Sebuah sepeda motor bergerak dengan kecepatan awal 10 m/s, lalu dipercepat 2 m/s² selama 6 detik. Jarak yang ditempuh adalah ...",
          "options": [
            "60 m",
            "72 m",
            "96 m",
            "132 m"
          ],
          "answer": 2,
          "explain": "s = v₀·t + ½a·t² = (10 × 6) + ½(2)(6²) = 60 + 36 = 96 m."
        },
        {
          "q": "Mobil melaju 20 m/s lalu direm hingga berhenti dalam waktu 4 detik. Besar perlambatan mobil adalah ...",
          "options": [
            "4 m/s²",
            "5 m/s²",
            "16 m/s²",
            "80 m/s²"
          ],
          "answer": 1,
          "explain": "a = (v_t - v₀) / t = (0 - 20) / 4 = -5 m/s² (perlambatan 5 m/s²)."
        },
        {
          "q": "Sebuah batu dilempar vertikal ke atas dengan kecepatan awal 30 m/s (g = 10 m/s²). Tinggi maksimum yang dicapai batu adalah ...",
          "options": [
            "15 m",
            "30 m",
            "45 m",
            "90 m"
          ],
          "answer": 2,
          "explain": "Di titik tertinggi v_t = 0. Gunakan v_t² = v₀² - 2gh → 0 = 30² - 2(10)h → h = 900 / 20 = 45 m."
        },
        {
          "q": "Waktu yang dibutuhkan batu pada soal sebelumnya (v₀ = 30 m/s, g = 10 m/s²) untuk mencapai titik tertinggi adalah ...",
          "options": [
            "1,5 s",
            "3 s",
            "6 s",
            "10 s"
          ],
          "answer": 1,
          "explain": "v_t = v₀ - g·t → 0 = 30 - 10t → t = 3 detik."
        },
        {
          "q": "Sebuah benda jatuh bebas dari atap gedung setinggi 45 m (g = 10 m/s²). Waktu yang diperlukan untuk mencapai tanah adalah ...",
          "options": [
            "2 s",
            "3 s",
            "4,5 s",
            "9 s"
          ],
          "answer": 1,
          "explain": "h = ½g·t² → 45 = ½(10)t² = 5t² → t² = 9 → t = 3 detik."
        },
        {
          "q": "Pada grafik kecepatan (v) terhadap waktu (t), sebuah garis lurus horizontal di atas sumbu t menunjukkan gerak ...",
          "options": [
            "Benda diam",
            "GLB (kecepatan konstan)",
            "GLBB dipercepat",
            "GLBB diperlambat"
          ],
          "answer": 1,
          "explain": "Garis horizontal pada grafik v-t berarti nilai v tidak berubah terhadap waktu (GLB)."
        },
        {
          "q": "Benda bermassa 10 kg ditarik dua gaya searah masing-masing 15 N dan 25 N di permukaan licin. Percepatan benda adalah ...",
          "options": [
            "1 m/s²",
            "2,5 m/s²",
            "4 m/s²",
            "40 m/s²"
          ],
          "answer": 2,
          "explain": "ΣF = 15 + 25 = 40 N. Percepatan a = ΣF / m = 40 / 10 = 4 m/s²."
        },
        {
          "q": "Sebuah benda bermassa 2 kg bergerak dengan percepatan 3 m/s². Jika gaya yang bekerja tetap, tetapi massanya menjadi 6 kg, percepatannya menjadi ...",
          "options": [
            "1 m/s²",
            "3 m/s²",
            "6 m/s²",
            "9 m/s²"
          ],
          "answer": 0,
          "explain": "F = m₁·a₁ = 2 × 3 = 6 N. Untuk m₂ = 6 kg, a₂ = F / m₂ = 6 / 6 = 1 m/s²."
        },
        {
          "q": "Gaya gesek statis maksimum selalu bekerja untuk ...",
          "options": [
            "Mempercepat benda yang sudah bergerak",
            "Menahan benda agar tepat akan mulai bergerak",
            "Mengurangi massa benda",
            "Mengubah arah gaya gravitasi"
          ],
          "answer": 1,
          "explain": "Gaya gesek statis maksimum adalah batas gaya yang harus dilampaui agar benda mulai bergerak."
        },
        {
          "q": "Sebuah kotak bermassa 5 kg berada di lantai datar dengan koefisien gesek statis μ_s = 0,4 (g = 10 m/s²). Gaya dorong mendatar sebesar 15 N diberikan pada kotak. Yang terjadi pada kotak adalah ...",
          "options": [
            "Kotak bergerak dengan percepatan 1 m/s²",
            "Kotak tetap diam karena gaya dorong lebih kecil dari gaya gesek statis maksimum",
            "Kotak terangkat ke atas",
            "Kotak bergerak dengan kecepatan tetap"
          ],
          "answer": 1,
          "explain": "N = 50 N, sehingga f_s(maks) = 0,4 × 50 = 20 N. Karena F = 15 N < 20 N, kotak tetap diam."
        },
        {
          "q": "Sebuah benda bermassa 3 kg diangkat vertikal ke atas dengan gaya 45 N (g = 10 m/s²). Percepatan benda ke atas adalah ...",
          "options": [
            "5 m/s²",
            "10 m/s²",
            "15 m/s²",
            "25 m/s²"
          ],
          "answer": 0,
          "explain": "Berat w = 3 × 10 = 30 N ke bawah. ΣF = 45 - 30 = 15 N ke atas, sehingga a = 15 / 3 = 5 m/s²."
        },
        {
          "q": "Seseorang bermassa 60 kg berdiri di dalam lift yang bergerak ke atas dengan percepatan 2 m/s² (g = 10 m/s²). Gaya tekan kaki orang pada lantai lift (gaya normal) adalah ...",
          "options": [
            "480 N",
            "600 N",
            "720 N",
            "120 N"
          ],
          "answer": 2,
          "explain": "Saat lift dipercepat ke atas: N - m·g = m·a → N = m(g + a) = 60(10 + 2) = 720 N."
        },
        {
          "q": "Jika lift pada soal di atas bergerak turun dengan percepatan 2 m/s², maka gaya normal pada lantai lift adalah ...",
          "options": [
            "480 N",
            "600 N",
            "720 N",
            "120 N"
          ],
          "answer": 0,
          "explain": "Saat lift dipercepat ke bawah: m·g - N = m·a → N = m(g - a) = 60(10 - 2) = 480 N."
        },
        {
          "q": "Dua balok bermassa m₁ = 2 kg dan m₂ = 3 kg dihubungkan tali di atas lantai licin dan ditarik gaya mendatar F = 20 N pada m₂. Besar tegangan tali penghubung kedua balok adalah ...",
          "options": [
            "4 N",
            "8 N",
            "12 N",
            "20 N"
          ],
          "answer": 1,
          "explain": "Percepatan sistem a = 20 / (2 + 3) = 4 m/s². Tegangan tali menarik m₁, sehingga T = m₁ × a = 2 × 4 = 8 N."
        },
        {
          "q": "Sebuah gaya 40 N membentuk sudut 60° terhadap lantai mendatar menarik benda sejauh 5 meter di lantai (cos 60° = 0,5). Usaha yang dilakukan gaya tersebut adalah ...",
          "options": [
            "100 J",
            "150 J",
            "200 J",
            "400 J"
          ],
          "answer": 0,
          "explain": "W = F × s × cos θ = 40 × 5 × 0,5 = 100 J."
        },
        {
          "q": "Seseorang menahan beban 50 kg di atas kepalanya sambil berdiri diam selama 10 menit. Menurut fisika, usaha yang dilakukan orang tersebut terhadap beban adalah ...",
          "options": [
            "500 J",
            "5.000 J",
            "0 J",
            "30.000 J"
          ],
          "answer": 2,
          "explain": "Karena tidak ada perpindahan (s = 0), usaha W = F × 0 = 0 J."
        },
        {
          "q": "Sebuah benda bermassa 4 kg bergerak dengan kecepatan 5 m/s. Energi kinetik benda tersebut adalah ...",
          "options": [
            "10 J",
            "20 J",
            "50 J",
            "100 J"
          ],
          "answer": 2,
          "explain": "EK = ½ m·v² = ½ × 4 × 5² = 2 × 25 = 50 J."
        },
        {
          "q": "Jika kecepatan sebuah mobil menjadi dua kali lipat dari semula, maka energi kinetiknya menjadi ... kali lipat.",
          "options": [
            "2",
            "4",
            "8",
            "Tetap sama"
          ],
          "answer": 1,
          "explain": "EK sebanding dengan kuadrat kecepatan (v²). Jika v menjadi 2v, maka EK menjadi 2² = 4 kali lipat."
        },
        {
          "q": "Sebuah kelapa bermassa 2 kg berada di pohon setinggi 8 meter (g = 10 m/s²). Energi potensial gravitasi kelapa tersebut adalah ...",
          "options": [
            "16 J",
            "80 J",
            "160 J",
            "320 J"
          ],
          "answer": 2,
          "explain": "EP = m·g·h = 2 × 10 × 8 = 160 J."
        },
        {
          "q": "Benda bermassa 1 kg jatuh bebas dari ketinggian 10 m (g = 10 m/s²). Saat berada pada ketinggian 4 m dari tanah, energi kinetiknya adalah ...",
          "options": [
            "40 J",
            "60 J",
            "100 J",
            "140 J"
          ],
          "answer": 1,
          "explain": "EM awal = m·g·h₁ = 1 × 10 × 10 = 100 J. Pada h₂ = 4 m, EP₂ = 1 × 10 × 4 = 40 J, maka EK₂ = 100 - 40 = 60 J."
        },
        {
          "q": "Sebuah mesin mengangkat beban 200 N setinggi 6 meter dalam waktu 4 detik. Daya keluaran mesin tersebut adalah ...",
          "options": [
            "150 W",
            "300 W",
            "1.200 W",
            "4.800 W"
          ],
          "answer": 1,
          "explain": "W = F × s = 200 × 6 = 1.200 J. Daya P = W / t = 1.200 / 4 = 300 W."
        },
        {
          "q": "Momentum sebuah bola bermassa 0,5 kg yang ditendang dengan kecepatan 12 m/s adalah ...",
          "options": [
            "6 kg·m/s",
            "12 kg·m/s",
            "24 kg·m/s",
            "36 kg·m/s"
          ],
          "answer": 0,
          "explain": "Momentum p = m × v = 0,5 kg × 12 m/s = 6 kg·m/s."
        },
        {
          "q": "Bola bermassa 0,4 kg menumbuk dinding tegak lurus dengan kecepatan 10 m/s dan memantul kembali dengan kecepatan 10 m/s. Besar impuls yang diberikan dinding pada bola adalah ...",
          "options": [
            "0 N·s",
            "4 N·s",
            "8 N·s",
            "16 N·s"
          ],
          "answer": 2,
          "explain": "Ambil arah pantul positif (+10 m/s) dan datang negatif (-10 m/s). I = m(v_t - v₀) = 0,4(10 - (-10)) = 0,4 × 20 = 8 N·s."
        },
        {
          "q": "Mengapa bagian depan mobil modern dirancang memiliki zona remuk (crumple zone) saat terjadi tabrakan?",
          "options": [
            "Untuk memperbesar momentum mobil",
            "Untuk memperlama waktu kontak tumbukan sehingga gaya benturan mengecil",
            "Agar kecepatan mobil bertambah saat tabrakan",
            "Untuk menghilangkan energi kinetik sebelum mobil bergerak"
          ],
          "answer": 1,
          "explain": "Karena I = F × Δt, memperbesar selang waktu tumbukan (Δt) akan memperkecil gaya rata-rata (F) yang diterima penumpang."
        },
        {
          "q": "Benda A bermassa 2 kg bergerak ke kanan 6 m/s menumbuk benda B bermassa 4 kg yang diam. Jika setelah tumbukan keduanya menempel dan bergerak bersama, kecepatan keduanya adalah ...",
          "options": [
            "1 m/s",
            "2 m/s",
            "3 m/s",
            "4 m/s"
          ],
          "answer": 1,
          "explain": "Kekekalan momentum: m₁v₁ + m₂v₂ = (m₁ + m₂)v' → (2×6) + 0 = (2+4)v' → 12 = 6v' → v' = 2 m/s."
        },
        {
          "q": "Balok bermassa 4 kg meluncur pada bidang miring licin dengan sudut kemiringan 30° (g = 10 m/s², sin 30° = 0,5). Percepatan balok menuruni bidang miring adalah ...",
          "options": [
            "2,5 m/s²",
            "5 m/s²",
            "8,6 m/s²",
            "10 m/s²"
          ],
          "answer": 1,
          "explain": "Gaya penggerak sejajar bidang miring = m·g·sin 30°, sehingga a = g·sin 30° = 10 × 0,5 = 5 m/s²."
        },
        {
          "q": "Sebuah benda bergerak melingkar beraturan dengan laju linear 6 m/s pada lintasan berjari-jari 3 m. Percepatan sentripetal benda adalah ...",
          "options": [
            "2 m/s²",
            "9 m/s²",
            "12 m/s²",
            "18 m/s²"
          ],
          "answer": 2,
          "explain": "Percepatan sentripetal a_s = v² / R = 6² / 3 = 36 / 3 = 12 m/s²."
        },
        {
          "q": "Arah gaya sentripetal pada benda yang bergerak melingkar beraturan selalu menuju ...",
          "options": [
            "Menjauhi pusat lingkaran",
            "Pusat lingkaran",
            "Searah garis singgung lintasan",
            "Tegak lurus bidang lingkaran"
          ],
          "answer": 1,
          "explain": "Gaya sentripetal selalu mengarah ke pusat lingkaran untuk membelokkan arah kecepatan benda secara terus-menerus."
        },
        {
          "q": "Jika massa sebuah benda di Bumi adalah 60 kg (g_Bumi = 10 m/s²), maka di Bulan yang gravitasinya 1/6 gravitasi Bumi, massa dan berat benda tersebut adalah ...",
          "options": [
            "Massa 10 kg, berat 100 N",
            "Massa 60 kg, berat 100 N",
            "Massa 60 kg, berat 600 N",
            "Massa 10 kg, berat 600 N"
          ],
          "answer": 1,
          "explain": "Massa benda selalu tetap (60 kg) di mana pun berada, sedangkan berat bergantung gravitasi: w = 60 × (10/6) = 100 N."
        },
        {
          "q": "Sebuah mobil bergerak dengan kelajuan awal 10 m/s mengalami perlambatan tetap hingga menempuh jarak 25 meter dan berhenti. Besar perlambatannya adalah ...",
          "options": [
            "1 m/s²",
            "2 m/s²",
            "4 m/s²",
            "5 m/s²"
          ],
          "answer": 1,
          "explain": "v_t² = v₀² + 2as → 0 = 10² + 2a(25) → -100 = 50a → a = -2 m/s² (perlambatan 2 m/s²)."
        },
        {
          "q": "Ketika seorang perenang mendorong air ke belakang dengan tangannya, tubuh perenang terdorong ke depan. Hal ini merupakan penerapan ...",
          "options": [
            "Hukum I Newton",
            "Hukum II Newton",
            "Hukum III Newton",
            "Gaya gesek statis"
          ],
          "answer": 2,
          "explain": "Tangan memberi gaya aksi pada air ke belakang, dan air memberi gaya reaksi sama besar pada perenang ke depan (Hukum III Newton)."
        },
        {
          "q": "Dua anak menarik tali tambang ke arah berlawanan dengan gaya masing-masing 150 N ke kanan dan 150 N ke kiri. Resultan gaya pada tali adalah ...",
          "options": [
            "300 N ke kanan",
            "150 N ke kiri",
            "0 N (seimbang)",
            "75 N ke kanan"
          ],
          "answer": 2,
          "explain": "Dua gaya sama besar dan berlawanan arah menghasilkan resultan nol (150 - 150 = 0 N), sehingga tali dalam keadaan seimbang."
        },
        {
          "q": "Sebuah gaya F menghasilkan percepatan a pada benda bermassa m. Jika gaya diperbesar menjadi 3F dan massa benda menjadi ½m, maka percepatannya menjadi ...",
          "options": [
            "1,5a",
            "3a",
            "6a",
            "9a"
          ],
          "answer": 2,
          "explain": "a' = (3F) / (½m) = 6 (F/m) = 6a."
        },
        {
          "q": "Sebuah benda bermassa 2 kg mula-mula diam, lalu diberi usaha total sebesar 36 J di bidang datar licin. Kecepatan benda setelah usaha diberikan adalah ...",
          "options": [
            "3 m/s",
            "6 m/s",
            "9 m/s",
            "18 m/s"
          ],
          "answer": 1,
          "explain": "Teorema usaha-energi: W = ΔEK = ½ m·v² → 36 = ½(2)v² → v² = 36 → v = 6 m/s."
        },
        {
          "q": "Pada ayunan bandul sederhana yang berayun tanpa gesekan udara, energi kinetik bernilai maksimum ketika bandul berada di ...",
          "options": [
            "Titik tertinggi kiri",
            "Titik tertinggi kanan",
            "Titik terendah (posisi setimbang)",
            "Setiap posisi selalu sama"
          ],
          "answer": 2,
          "explain": "Di titik terendah, energi potensial minimum dan seluruh energi mekanik berubah menjadi energi kinetik maksimum."
        },
        {
          "q": "Besaran berikut yang seluruhnya merupakan besaran vektor (memiliki nilai dan arah) adalah ...",
          "options": [
            "Jarak, kelajuan, dan massa",
            "Perpindahan, kecepatan, dan gaya",
            "Waktu, suhu, dan energi",
            "Usaha, daya, dan massa jenis"
          ],
          "answer": 1,
          "explain": "Perpindahan, kecepatan, percepatan, gaya, dan momentum adalah besaran vektor; jarak, kelajuan, massa, waktu, dan energi adalah skalar."
        },
        {
          "q": "Sebuah truk bermassa 2.000 kg melaju 10 m/s, dan sebuah sedan bermassa 1.000 kg melaju 20 m/s. Perbandingan momentum truk dan sedan adalah ...",
          "options": [
            "1 : 2",
            "2 : 1",
            "1 : 1",
            "4 : 1"
          ],
          "answer": 2,
          "explain": "p_truk = 2.000 × 10 = 20.000 kg·m/s; p_sedan = 1.000 × 20 = 20.000 kg·m/s, perbandingannya 1 : 1."
        },
        {
          "q": "Bola dijatuhkan dari ketinggian tertentu dan memantul kembali lebih rendah dari ketinggian semula. Hal ini disebabkan oleh ...",
          "options": [
            "Sebagian energi mekanik berubah menjadi energi panas dan bunyi saat tumbukan",
            "Percepatan gravitasi berubah saat bola memantul",
            "Massa bola berkurang saat menyentuh lantai",
            "Hukum kekekalan energi tidak berlaku di alam"
          ],
          "answer": 0,
          "explain": "Energi total tetap kekal, tetapi sebagian energi mekanik terkonversi menjadi energi panas dan bunyi pada tumbukan tidak lenting sempurna."
        },
        {
          "q": "Sebuah roket dapat meluncur ke angkasa hampa udara dengan menyemburkan gas panas ke bawah. Prinsip utama yang bekerja adalah ...",
          "options": [
            "Hukum I Newton tentang kelembaman",
            "Hukum III Newton dan kekekalan momentum",
            "Gaya gesek udara terhadap roket",
            "Gaya normal dari awan"
          ],
          "answer": 1,
          "explain": "Roket mendorong gas ke bawah (aksi) dan gas mendorong roket ke atas (reaksi), memenuhi Hukum III Newton dan kekekalan momentum."
        },
        {
          "q": "Dua gaya masing-masing 6 N dan 8 N bekerja tegak lurus satu sama lain pada sebuah titik. Resultan kedua gaya tersebut adalah ...",
          "options": [
            "2 N",
            "10 N",
            "14 N",
            "48 N"
          ],
          "answer": 1,
          "explain": "Untuk dua vektor tegak lurus: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N."
        },
        {
          "q": "Sebuah benda bergerak lurus beraturan menempuh jarak 180 meter dalam waktu 15 detik. Kelajuan benda tersebut adalah ...",
          "options": [
            "10 m/s",
            "12 m/s",
            "15 m/s",
            "20 m/s"
          ],
          "answer": 1,
          "explain": "v = s / t = 180 m / 15 s = 12 m/s."
        },
        {
          "q": "Gaya yang menyebabkan benda tetap berada di lintasan orbit mengelilingi Matahari adalah ...",
          "options": [
            "Gaya magnet",
            "Gaya gravitasi sebagai gaya sentripetal",
            "Gaya gesek antarplanet",
            "Gaya listrik statis"
          ],
          "answer": 1,
          "explain": "Gaya tarik gravitasi Matahari berperan sebagai gaya sentripetal yang menjaga planet tetap mengorbit."
        },
        {
          "q": "Jika resultan gaya yang bekerja pada sebuah benda yang sedang bergerak lurus adalah nol, maka benda tersebut akan ...",
          "options": [
            "Langsung berhenti seketika",
            "Bergerak dengan percepatan konstan",
            "Terus bergerak lurus dengan kecepatan konstan",
            "Berbelok membentuk lingkaran"
          ],
          "answer": 2,
          "explain": "Sesuai Hukum I Newton, jika ΣF = 0, benda yang sedang bergerak akan mempertahankan kecepatan dan arahnya (GLB)."
        }
      ],
      "quickTips": [
        "Tiga rumus sakti GLBB: v_t = v₀ + a·t, s = v₀·t + ½a·t², dan v_t² = v₀² + 2a·s.",
        "Selalu gambar diagram gaya sebelum menghitung ΣF = m × a, perhatikan arah gaya gesek yang selalu melawan gerak.",
        "Gunakan kekekalan energi mekanik (EP + EK = konstan) jika tidak ada gesekan, dan kekekalan momentum untuk soal tumbukan.",
        "Konversi cepat: untuk mengubah km/jam ke m/s, cukup bagi dengan 3,6 (misalnya 72 km/jam = 20 m/s)."
      ]
    },
    {
      "id": "ipa-sma-reaksi-kimia",
      "title": "Reaksi Kimia dan Stoikiometri",
      "summary": "Memahami persamaan reaksi, konsep mol, dan perhitungan stoikiometri.",
      "animation": {
        "title": "Kesetaraan Atom, Perbandingan Mol, dan Skala pH",
        "story": "Memahami hukum kekekalan massa, perbandingan koefisien mol reaksi pembentukan air, dan titik netral pH.",
        "frames": [
          {
            "caption": "Pada reaksi 2H₂ + O₂ → 2H₂O, terdapat 4 atom H di sisi pereaksi dan 4 atom H di sisi produk (setara).",
            "visual": "dots",
            "value": "4"
          },
          {
            "caption": "Perbandingan koefisien reaksi pembentukan air adalah 2 mol H₂ : 1 mol O₂ : 2 mol H₂O.",
            "visual": "bars",
            "value": "2,1,2"
          },
          {
            "caption": "Jika 2 mol H₂ dicampur dengan 1 mol O₂, fraksi mol gas H₂ dalam campuran pereaksi adalah 2/3.",
            "visual": "fraction",
            "value": "2/3"
          },
          {
            "caption": "Dalam larutan berair pada 25 °C, air murni hasil netralisasi berada pada titik netral pH = 7 dalam skala 0–14.",
            "visual": "numberline",
            "value": "0-14:7"
          }
        ]
      },
      "material": [
        {
          "heading": "Hukum Dasar Kimia dan Penyetaraan Reaksi",
          "points": [
            "Hukum Kekekalan Massa (Lavoisier): Dalam sistem tertutup, massa total zat sebelum dan sesudah reaksi kimia adalah sama.",
            "Hukum Perbandingan Tetap (Proust): Perbandingan massa unsur-unsur penyusun suatu senyawa selalu tetap.",
            "Hukum Perbandingan Volume (Gay-Lussac) dan Hipotesis Avogadro: Pada suhu dan tekanan sama, perbandingan volume gas yang bereaksi sama dengan perbandingan koefisien reaksi dan jumlah molekulnya.",
            "Persamaan reaksi setara harus memiliki jumlah atom setiap unsur yang sama di ruas kiri (pereaksi/reaktan) dan ruas kanan (produk).",
            "Penyetaraan reaksi dilakukan dengan mengubah angka koefisien di depan rumus kimia, bukan mengubah angka indeks di dalam rumus kimia."
          ]
        },
        {
          "heading": "Konsep Mol, Massa Molar, dan Molaritas",
          "points": [
            "Satu mol zat mengandung 6,02 × 10²³ partikel (bilangan Avogadro, L), sehingga n = N / L.",
            "Hubungan mol dengan massa adalah n = m / Mr (atau Ar untuk atom), dengan Mr adalah massa molekul relatif (g/mol).",
            "Pada keadaan standar STP (0 °C, 1 atm), 1 mol gas apa pun memiliki volume molar 22,4 liter (V = n × 22,4 L).",
            "Pada keadaan kamar RTP (25 °C, 1 atm), volume molar gas adalah 24 liter/mol; untuk kondisi umum berlaku hukum gas ideal PV = nRT.",
            "Molaritas (M) menyatakan jumlah mol zat terlarut dalam 1 liter larutan: M = n / V(liter)."
          ]
        },
        {
          "heading": "Stoikiometri Reaksi dan Pereaksi Pembatas",
          "points": [
            "Dalam persamaan reaksi setara, perbandingan koefisien reaksi sama dengan perbandingan jumlah mol zat yang bereaksi dan dihasilkan.",
            "Pereaksi pembatas adalah reaktan yang habis lebih dahulu dan menentukan jumlah maksimum produk yang terbentuk.",
            "Cara mencari pereaksi pembatas: bagi mol masing-masing reaktan dengan koefisiennya; hasil bagi terkecil adalah pereaksi pembatas.",
            "Rumus empiris menunjukkan perbandingan bilangan bulat terkecil atom penyusun senyawa, sedangkan rumus molekul adalah kelipatan bulatnya (RE)ₙ = RM.",
            "Persentase hasil (rendemen) = (massa hasil nyata / massa hasil teoretis) × 100%."
          ]
        }
      ],
      "examples": [
        {
          "q": "Contoh 1: Sebanyak 4 gram gas hidrogen (H₂, Mr = 2) direaksikan dengan 32 gram gas oksigen (O₂, Mr = 32) membentuk air (H₂O, Mr = 18). Berapa massa air yang terbentuk?",
          "steps": [
            "Tulis reaksi setara: 2H₂ + O₂ → 2H₂O.",
            "Hitung mol awal: n(H₂) = 4 / 2 = 2 mol; n(O₂) = 32 / 32 = 1 mol.",
            "Cek perbandingan koefisien (2 : 1): kedua reaktan tepat habis bereaksi dan menghasilkan 2 mol H₂O.",
            "Hitung massa air: m(H₂O) = 2 mol × 18 g/mol = 36 gram (sesuai hukum kekekalan massa: 4 + 32 = 36 g)."
          ],
          "answer": "Massa air (H₂O) yang terbentuk adalah 36 gram."
        },
        {
          "q": "Contoh 2: Pada reaksi N₂ + 3H₂ → 2NH₃, direaksikan 2 mol gas N₂ dan 3 mol gas H₂. Tentukan pereaksi pembatas dan jumlah mol NH₃ yang terbentuk!",
          "steps": [
            "Bagi mol awal dengan koefisien masing-masing: N₂ → 2 / 1 = 2; H₂ → 3 / 3 = 1.",
            "Nilai terkecil dimiliki H₂ (1 < 2), sehingga H₂ menjadi pereaksi pembatas dan habis bereaksi.",
            "Berdasarkan koefisien, mol NH₃ terbentuk = (2 / 3) × 3 mol = 2 mol, dan tersisa 1 mol N₂."
          ],
          "answer": "Pereaksi pembatasnya adalah H₂ dan gas NH₃ yang terbentuk sebanyak 2 mol."
        }
      ],
      "practice": [
        {
          "q": "Massa molekul relatif (Mr) dari senyawa H₂O jika Ar H = 1 dan Ar O = 16 adalah ...",
          "options": [
            "17",
            "18",
            "19",
            "34"
          ],
          "answer": 1,
          "explain": "Mr H₂O = (2 × Ar H) + (1 × Ar O) = (2 × 1) + 16 = 18."
        },
        {
          "q": "Jumlah mol dari 44 gram gas karbon dioksida (CO₂, Mr = 44) adalah ...",
          "options": [
            "0,5 mol",
            "1 mol",
            "2 mol",
            "44 mol"
          ],
          "answer": 1,
          "explain": "n = massa / Mr = 44 g / 44 g/mol = 1 mol."
        },
        {
          "q": "Pada persamaan reaksi setara: a C₃H₈ + b O₂ → c CO₂ + d H₂O, nilai koefisien a, b, c, d berturut-turut adalah ...",
          "options": [
            "1, 3, 3, 4",
            "1, 5, 3, 4",
            "1, 4, 3, 4",
            "2, 5, 6, 8"
          ],
          "answer": 1,
          "explain": "Dengan a = 1: atom C = 3 → c = 3; atom H = 8 → d = 4; total atom O di kanan = (3×2) + 4 = 10 → b = 5."
        },
        {
          "q": "Volume 0,5 mol gas oksigen pada keadaan standar STP (0 °C, 1 atm) adalah ...",
          "options": [
            "5,6 liter",
            "11,2 liter",
            "22,4 liter",
            "44,8 liter"
          ],
          "answer": 1,
          "explain": "Pada STP, V = n × 22,4 L = 0,5 × 22,4 = 11,2 liter."
        },
        {
          "q": "Dalam reaksi 2Mg + O₂ → 2MgO, jika 2 mol Mg direaksikan dengan 2 mol O₂, zat yang menjadi pereaksi pembatas adalah ...",
          "options": [
            "Mg",
            "O₂",
            "MgO",
            "Tidak ada pereaksi pembatas"
          ],
          "answer": 0,
          "explain": "Mol/koefisien Mg = 2/2 = 1; O₂ = 2/1 = 2. Karena 1 < 2, maka Mg habis lebih dulu sebagai pereaksi pembatas."
        }
      ],
      "bank": [
        {
          "q": "Hukum Kekekalan Massa dalam reaksi kimia dikemukakan oleh ...",
          "options": [
            "John Dalton",
            "Antoine Lavoisier",
            "Joseph Proust",
            "Amedeo Avogadro"
          ],
          "answer": 1,
          "explain": "Antoine Lavoisier merumuskan bahwa massa total zat sebelum dan sesudah reaksi dalam sistem tertutup adalah tetap."
        },
        {
          "q": "Nilai bilangan Avogadro yang menyatakan jumlah partikel dalam 1 mol zat adalah ...",
          "options": [
            "6,02 × 10²⁰",
            "6,02 × 10²²",
            "6,02 × 10²³",
            "6,02 × 10²⁴"
          ],
          "answer": 2,
          "explain": "1 mol zat apa pun mengandung 6,02 × 10²³ partikel (atom, molekul, atau ion)."
        },
        {
          "q": "Massa molekul relatif (Mr) dari CaCO₃ jika Ar Ca = 40, C = 12, dan O = 16 adalah ...",
          "options": [
            "68",
            "84",
            "100",
            "116"
          ],
          "answer": 2,
          "explain": "Mr CaCO₃ = 40 + 12 + (3 × 16) = 40 + 12 + 48 = 100."
        },
        {
          "q": "Massa dari 2 mol gas amonia (NH₃, Mr = 17) adalah ...",
          "options": [
            "8,5 gram",
            "17 gram",
            "34 gram",
            "51 gram"
          ],
          "answer": 2,
          "explain": "Massa = n × Mr = 2 mol × 17 g/mol = 34 gram."
        },
        {
          "q": "Dalam reaksi pembakaran karbon: C + O₂ → CO₂, jika 12 gram karbon (Ar C = 12) dibakar sempurna, massa gas CO₂ (Mr = 44) yang dihasilkan adalah ...",
          "options": [
            "22 gram",
            "32 gram",
            "44 gram",
            "56 gram"
          ],
          "answer": 2,
          "explain": "n(C) = 12/12 = 1 mol. Karena koefisien C dan CO₂ sama-sama 1, terbentuk 1 mol CO₂ = 44 gram."
        },
        {
          "q": "Hukum Perbandingan Tetap (Proust) menyatakan bahwa ...",
          "options": [
            "Volume gas berbanding lurus dengan suhu mutlak",
            "Perbandingan massa unsur-unsur dalam suatu senyawa selalu tetap",
            "Massa produk selalu lebih kecil dari massa reaktan",
            "Jumlah molekul gas bergantung pada jenis gasnya"
          ],
          "answer": 1,
          "explain": "Joseph Proust menemukan bahwa unsur-unsur pembentuk suatu senyawa selalu bergabung dengan perbandingan massa yang tetap."
        },
        {
          "q": "Diketahui perbandingan massa unsur hidrogen dan oksigen dalam air adalah 1 : 8. Jika 4 gram hidrogen direaksikan dengan 40 gram oksigen, maka massa air yang terbentuk adalah ...",
          "options": [
            "32 gram",
            "36 gram",
            "40 gram",
            "44 gram"
          ],
          "answer": 1,
          "explain": "4 gram H membutuhkan 4 × 8 = 32 gram O. Jadi terbentuk 4 + 32 = 36 gram air, dan tersisa 8 gram oksigen."
        },
        {
          "q": "Persamaan reaksi yang sudah setara berikut ini adalah ...",
          "options": [
            "Fe + O₂ → Fe₂O₃",
            "2Fe + 3O₂ → 2Fe₂O₃",
            "4Fe + 3O₂ → 2Fe₂O₃",
            "2Fe + O₂ → Fe₂O₃"
          ],
          "answer": 2,
          "explain": "Pada 4Fe + 3O₂ → 2Fe₂O₃, jumlah atom Fe di kiri dan kanan sama-sama 4, dan jumlah atom O sama-sama 6."
        },
        {
          "q": "Pada reaksi: a Al + b HCl → c AlCl₃ + d H₂, nilai koefisien setara berturut-turut untuk a, b, c, d adalah ...",
          "options": [
            "1, 3, 1, 3",
            "2, 6, 2, 3",
            "2, 3, 2, 3",
            "1, 6, 1, 3"
          ],
          "answer": 1,
          "explain": "2Al + 6HCl → 2AlCl₃ + 3H₂ memiliki 2 Al, 6 H, dan 6 Cl di kedua ruas."
        },
        {
          "q": "Volume dari 11,2 liter gas nitrogen (N₂) pada keadaan STP (0 °C, 1 atm) setara dengan ...",
          "options": [
            "0,25 mol",
            "0,5 mol",
            "1 mol",
            "2 mol"
          ],
          "answer": 1,
          "explain": "n = V / 22,4 = 11,2 / 22,4 = 0,5 mol."
        },
        {
          "q": "Jumlah molekul yang terdapat dalam 0,25 mol air (H₂O) adalah ...",
          "options": [
            "1,505 × 10²³ molekul",
            "3,01 × 10²³ molekul",
            "6,02 × 10²³ molekul",
            "1,204 × 10²⁴ molekul"
          ],
          "answer": 0,
          "explain": "N = n × L = 0,25 × 6,02 × 10²³ = 1,505 × 10²³ molekul."
        },
        {
          "q": "Jika diketahui Ar Na = 23, O = 16, dan H = 1, maka Mr dari NaOH adalah ...",
          "options": [
            "39",
            "40",
            "41",
            "56"
          ],
          "answer": 1,
          "explain": "Mr NaOH = 23 + 16 + 1 = 40 g/mol."
        },
        {
          "q": "Sebanyak 20 gram NaOH (Mr = 40) dilarutkan dalam air hingga volume larutan menjadi 500 mL. Molaritas larutan NaOH tersebut adalah ...",
          "options": [
            "0,5 M",
            "1,0 M",
            "1,5 M",
            "2,0 M"
          ],
          "answer": 1,
          "explain": "n = 20 / 40 = 0,5 mol; V = 500 mL = 0,5 L. Molaritas M = n / V = 0,5 / 0,5 = 1,0 M."
        },
        {
          "q": "Untuk membuat 250 mL larutan glukosa (Mr = 180) dengan konsentrasi 0,2 M, massa glukosa yang harus ditimbang adalah ...",
          "options": [
            "4,5 gram",
            "9 gram",
            "18 gram",
            "36 gram"
          ],
          "answer": 1,
          "explain": "n = M × V = 0,2 × 0,25 L = 0,05 mol. Massa = 0,05 × 180 = 9 gram."
        },
        {
          "q": "Sebanyak 50 mL larutan HCl 2 M diencerkan dengan menambahkan air hingga volumenya menjadi 200 mL. Konsentrasi larutan setelah diencerkan adalah ...",
          "options": [
            "0,25 M",
            "0,5 M",
            "1,0 M",
            "4,0 M"
          ],
          "answer": 1,
          "explain": "Rumus pengenceran M₁V₁ = M₂V₂ → 2 × 50 = M₂ × 200 → M₂ = 100 / 200 = 0,5 M."
        },
        {
          "q": "Pada suhu dan tekanan sama, 4 liter gas metana (CH₄) dibakar sempurna sesuai reaksi: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g). Volume gas O₂ yang dibutuhkan adalah ...",
          "options": [
            "2 liter",
            "4 liter",
            "6 liter",
            "8 liter"
          ],
          "answer": 3,
          "explain": "Menurut Gay-Lussac, perbandingan volume sama dengan perbandingan koefisien. Koefisien O₂ = 2 × koefisien CH₄, maka V(O₂) = 2 × 4 = 8 liter."
        },
        {
          "q": "Pada reaksi pembakaran sempurna 4 liter gas metana (CH₄) tersebut, volume gas CO₂ yang dihasilkan pada P dan T yang sama adalah ...",
          "options": [
            "2 liter",
            "4 liter",
            "8 liter",
            "12 liter"
          ],
          "answer": 1,
          "explain": "Koefisien CO₂ sama dengan koefisien CH₄ (1 : 1), sehingga volume CO₂ yang terbentuk adalah 4 liter."
        },
        {
          "q": "Sebanyak 5,6 gram besi (Ar Fe = 56) bereaksi dengan belerang (Ar S = 32) berlebih membentuk FeS. Massa FeS (Mr = 88) yang terbentuk adalah ...",
          "options": [
            "4,4 gram",
            "8,8 gram",
            "17,6 gram",
            "44 gram"
          ],
          "answer": 1,
          "explain": "n(Fe) = 5,6 / 56 = 0,1 mol. Reaksi Fe + S → FeS menghasilkan 0,1 mol FeS = 0,1 × 88 = 8,8 gram."
        },
        {
          "q": "Gas X sebanyak 0,2 mol memiliki massa 12,8 gram. Massa molekul relatif (Mr) gas X adalah ...",
          "options": [
            "32",
            "44",
            "64",
            "128"
          ],
          "answer": 2,
          "explain": "Mr = massa / n = 12,8 / 0,2 = 64 g/mol."
        },
        {
          "q": "Sebanyak 6,02 × 10²² molekul gas H₂ memiliki volume pada keadaan STP sebesar ...",
          "options": [
            "1,12 liter",
            "2,24 liter",
            "11,2 liter",
            "22,4 liter"
          ],
          "answer": 1,
          "explain": "n = (6,02 × 10²²) / (6,02 × 10²³) = 0,1 mol. Volume STP = 0,1 × 22,4 = 2,24 liter."
        },
        {
          "q": "Suatu senyawa hidrokarbon memiliki rumus empiris CH₂ dan Mr = 56 (Ar C = 12, H = 1). Rumus molekul senyawa tersebut adalah ...",
          "options": [
            "C₂H₄",
            "C₃H₆",
            "C₄H₈",
            "C₅H₁₀"
          ],
          "answer": 2,
          "explain": "Mr(CH₂) = 12 + 2 = 14. Nilai n = 56 / 14 = 4, sehingga rumus molekulnya (CH₂)₄ = C₄H₈."
        },
        {
          "q": "Rumus empiris dari senyawa glukosa yang memiliki rumus molekul C₆H₁₂O₆ adalah ...",
          "options": [
            "CHO",
            "CH₂O",
            "C₂H₄O₂",
            "C₃H₆O₃"
          ],
          "answer": 1,
          "explain": "Bagi seluruh indeks C₆H₁₂O₆ dengan FPB-nya (6), diperoleh perbandingan terkecil CH₂O."
        },
        {
          "q": "Kadar persentase massa unsur nitrogen (Ar N = 14) dalam senyawa urea CO(NH₂)₂ (Mr = 60) adalah ...",
          "options": [
            "23,3%",
            "46,7%",
            "53,3%",
            "70,0%"
          ],
          "answer": 1,
          "explain": "Dalam 1 mol urea terdapat 2 mol atom N (2 × 14 = 28 g). %N = (28 / 60) × 100% = 46,7%."
        },
        {
          "q": "Reaksi antara logam natrium dan air menghasilkan natrium hidroksida dan gas hidrogen. Persamaan reaksi yang setara adalah ...",
          "options": [
            "Na + H₂O → NaOH + H₂",
            "2Na + 2H₂O → 2NaOH + H₂",
            "2Na + H₂O → Na₂O + H₂",
            "Na + 2H₂O → NaOH + 2H₂"
          ],
          "answer": 1,
          "explain": "Pada 2Na + 2H₂O → 2NaOH + H₂, jumlah atom di kiri dan kanan adalah 2 Na, 4 H, dan 2 O."
        },
        {
          "q": "Sebanyak 2,7 gram logam aluminium (Ar Al = 27) dilarutkan dalam larutan HCl berlebih sesuai reaksi: 2Al + 6HCl → 2AlCl₃ + 3H₂. Volume gas H₂ yang terbentuk pada STP adalah ...",
          "options": [
            "1,12 liter",
            "2,24 liter",
            "3,36 liter",
            "4,48 liter"
          ],
          "answer": 2,
          "explain": "n(Al) = 2,7/27 = 0,1 mol. n(H₂) = (3/2) × 0,1 = 0,15 mol. V(STP) = 0,15 × 22,4 = 3,36 liter."
        },
        {
          "q": "Jika 1 mol gas oksigen (O₂) memiliki massa 32 gram, maka massa dari 3,01 × 10²³ molekul gas O₂ adalah ...",
          "options": [
            "8 gram",
            "16 gram",
            "32 gram",
            "64 gram"
          ],
          "answer": 1,
          "explain": "n = (3,01 × 10²³) / (6,02 × 10²³) = 0,5 mol. Massa = 0,5 × 32 = 16 gram."
        },
        {
          "q": "Pada reaksi: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g), direaksikan 0,5 mol CaCO₃ dengan 0,6 mol HCl. Pereaksi yang tersisa dan jumlah sisanya adalah ...",
          "options": [
            "CaCO₃ tersisa 0,2 mol",
            "HCl tersisa 0,1 mol",
            "CaCO₃ tersisa 0,3 mol",
            "Keduanya habis bereaksi"
          ],
          "answer": 0,
          "explain": "Mol/koefisien: CaCO₃ = 0,5/1 = 0,5; HCl = 0,6/2 = 0,3. HCl pembatas (habis). CaCO₃ bereaksi = 0,3 mol, sisa = 0,5 - 0,3 = 0,2 mol."
        },
        {
          "q": "Banyaknya mol ion Cl⁻ yang terdapat dalam 0,5 mol larutan CaCl₂ yang terionisasi sempurna (CaCl₂ → Ca²⁺ + 2Cl⁻) adalah ...",
          "options": [
            "0,25 mol",
            "0,5 mol",
            "1,0 mol",
            "1,5 mol"
          ],
          "answer": 2,
          "explain": "Setiap 1 mol CaCl₂ menghasilkan 2 mol ion Cl⁻, sehingga 0,5 mol CaCl₂ menghasilkan 0,5 × 2 = 1,0 mol Cl⁻."
        },
        {
          "q": "Dalam 100 gram batu kapur terdapat 80 gram CaCO₃ murni (Mr = 100) dan sisanya pengotor. Jika seluruh CaCO₃ dipanaskan (CaCO₃ → CaO + CO₂), mol gas CO₂ yang dihasilkan adalah ...",
          "options": [
            "0,4 mol",
            "0,8 mol",
            "1,0 mol",
            "1,2 mol"
          ],
          "answer": 1,
          "explain": "Hanya CaCO₃ murni yang bereaksi: n(CaCO₃) = 80 / 100 = 0,8 mol. Karena koefisien 1 : 1, dihasilkan 0,8 mol CO₂."
        },
        {
          "q": "Hukum Perbandingan Berganda yang dikemukakan oleh John Dalton berlaku ketika dua unsur dapat membentuk ...",
          "options": [
            "Hanya satu jenis senyawa tunggal",
            "Lebih dari satu macam senyawa yang berbeda",
            "Campuran heterogen",
            "Larutan elektrolit kuat"
          ],
          "answer": 1,
          "explain": "Dalton menjelaskan bahwa bila dua unsur membentuk lebih dari satu senyawa (misalnya CO dan CO₂), perbandingan massa unsur kedua untuk massa unsur pertama yang tetap merupakan bilangan bulat sederhana."
        },
        {
          "q": "Volume molar gas pada keadaan kamar RTP (25 °C, 1 atm) adalah 24 L/mol. Volume 0,25 mol gas CO₂ pada keadaan RTP adalah ...",
          "options": [
            "5,6 liter",
            "6,0 liter",
            "12,0 liter",
            "24,0 liter"
          ],
          "answer": 1,
          "explain": "V(RTP) = n × 24 L = 0,25 × 24 = 6,0 liter."
        },
        {
          "q": "Sebanyak 12 gram logam magnesium (Ar Mg = 24) dibakar sempurna dengan oksigen (Ar O = 16) menghasilkan MgO. Massa MgO (Mr = 40) yang terbentuk adalah ...",
          "options": [
            "16 gram",
            "20 gram",
            "24 gram",
            "40 gram"
          ],
          "answer": 1,
          "explain": "2Mg + O₂ → 2MgO. n(Mg) = 12/24 = 0,5 mol, sehingga terbentuk 0,5 mol MgO = 0,5 × 40 = 20 gram."
        },
        {
          "q": "Pada pembakaran sempurna 2 mol gas etana (C₂H₆) sesuai reaksi: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O, jumlah mol gas CO₂ yang terbentuk adalah ...",
          "options": [
            "2 mol",
            "4 mol",
            "6 mol",
            "7 mol"
          ],
          "answer": 1,
          "explain": "Perbandingan koefisien C₂H₆ : CO₂ = 2 : 4, sehingga 2 mol C₂H₆ menghasilkan 4 mol CO₂."
        },
        {
          "q": "Jika hasil teoretis suatu reaksi sintesis adalah 50 gram produk, tetapi hasil nyata yang diperoleh di laboratorium hanya 40 gram, maka persen hasil (rendemen) reaksi adalah ...",
          "options": [
            "20%",
            "75%",
            "80%",
            "90%"
          ],
          "answer": 2,
          "explain": "Rendemen = (40 / 50) × 100% = 80%."
        },
        {
          "q": "Berapakah massa atom relatif (Ar) unsur X jika 0,4 mol atom X memiliki massa 16 gram?",
          "options": [
            "20",
            "32",
            "40",
            "64"
          ],
          "answer": 2,
          "explain": "Ar = massa / mol = 16 / 0,4 = 40."
        },
        {
          "q": "Senyawa berikut yang memiliki jumlah atom oksigen paling banyak dalam 1 molekulnya adalah ...",
          "options": [
            "H₂O",
            "CO₂",
            "H₂SO₄",
            "Al(NO₃)₃"
          ],
          "answer": 3,
          "explain": "Al(NO₃)₃ memiliki 3 × 3 = 9 atom O; H₂SO₄ memiliki 4; CO₂ memiliki 2; H₂O memiliki 1."
        },
        {
          "q": "Dalam reaksi: 4NH₃ + 5O₂ → 4NO + 6H₂O, perbandingan mol NH₃ dan H₂O yang terlibat adalah ...",
          "options": [
            "1 : 1",
            "2 : 3",
            "3 : 2",
            "4 : 5"
          ],
          "answer": 1,
          "explain": "Perbandingan koefisien NH₃ : H₂O = 4 : 6, disederhanakan menjadi 2 : 3."
        },
        {
          "q": "Sebanyak 100 mL larutan H₂SO₄ 0,5 M dicampurkan dengan 100 mL larutan H₂SO₄ 1,5 M. Molaritas campuran larutan tersebut adalah ...",
          "options": [
            "0,75 M",
            "1,0 M",
            "1,25 M",
            "2,0 M"
          ],
          "answer": 1,
          "explain": "M_camp = (M₁V₁ + M₂V₂) / (V₁ + V₂) = (0,5×100 + 1,5×100) / 200 = 200 / 200 = 1,0 M."
        },
        {
          "q": "Pada suhu dan tekanan tertentu, 1 liter gas NO massanya 1,5 gram. Pada suhu dan tekanan yang sama, massa 2 liter gas O₂ (Mr NO = 30, Mr O₂ = 32) adalah ...",
          "options": [
            "1,6 gram",
            "3,0 gram",
            "3,2 gram",
            "6,4 gram"
          ],
          "answer": 2,
          "explain": "n(NO) = 1,5 / 30 = 0,05 mol (untuk 1 L). Pada P, T sama, 2 L gas O₂ = 2 × 0,05 = 0,1 mol. Massa O₂ = 0,1 × 32 = 3,2 gram."
        },
        {
          "q": "Manakah di antara zat berikut yang memiliki jumlah molekul paling banyak?",
          "options": [
            "4 gram H₂ (Mr = 2)",
            "16 gram O₂ (Mr = 32)",
            "22 gram CO₂ (Mr = 44)",
            "28 gram N₂ (Mr = 28)"
          ],
          "answer": 0,
          "explain": "n(H₂) = 4/2 = 2 mol; n(O₂) = 0,5 mol; n(CO₂) = 0,5 mol; n(N₂) = 1 mol. Jumlah mol terbanyak memiliki jumlah molekul terbanyak."
        },
        {
          "q": "Dalam senyawa besi(III) oksida (Fe₂O₃) dengan Ar Fe = 56 dan Ar O = 16, perbandingan massa Fe : O adalah ...",
          "options": [
            "2 : 3",
            "7 : 3",
            "3 : 7",
            "56 : 16"
          ],
          "answer": 1,
          "explain": "Massa Fe = 2 × 56 = 112; massa O = 3 × 16 = 48. Perbandingan 112 : 48 dibagi 16 menjadi 7 : 3."
        },
        {
          "q": "Senyawa hidrat CuSO₄·5H₂O (Mr CuSO₄ = 160, H₂O = 18) memiliki massa molekul relatif total sebesar ...",
          "options": [
            "178",
            "214",
            "250",
            "268"
          ],
          "answer": 2,
          "explain": "Mr CuSO₄·5H₂O = 160 + (5 × 18) = 160 + 90 = 250."
        },
        {
          "q": "Jika 25 gram CuSO₄·5H₂O (Mr = 250) dipanaskan hingga seluruh air kristalnya menguap, massa CuSO₄ anhidrat (Mr = 160) yang tersisa adalah ...",
          "options": [
            "9 gram",
            "16 gram",
            "18 gram",
            "20 gram"
          ],
          "answer": 1,
          "explain": "n = 25 / 250 = 0,1 mol. Massa CuSO₄ anhidrat = 0,1 × 160 = 16 gram (9 gram air menguap)."
        },
        {
          "q": "Simbol fase (aq) di belakang rumus kimia dalam suatu persamaan reaksi menunjukkan bahwa zat tersebut berwujud ...",
          "options": [
            "Padat (solid)",
            "Cair murni (liquid)",
            "Gas",
            "Larutan dalam air (aqueous)"
          ],
          "answer": 3,
          "explain": "(aq) adalah singkatan dari aqueous yang berarti zat terlarut di dalam pelarut air."
        },
        {
          "q": "Pada reaksi redoks sederhana: Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g), setiap 0,2 mol Zn yang bereaksi sempurna membutuhkan HCl sebanyak ...",
          "options": [
            "0,1 mol",
            "0,2 mol",
            "0,4 mol",
            "0,8 mol"
          ],
          "answer": 2,
          "explain": "Koefisien Zn : HCl = 1 : 2, sehingga 0,2 mol Zn membutuhkan 2 × 0,2 = 0,4 mol HCl."
        },
        {
          "q": "Sebanyak 0,5 mol gas ideal berada dalam wadah pada suhu 27 °C (300 K) dan tekanan 1 atm (R = 0,082 L·atm/mol·K). Volume gas tersebut mendekati ...",
          "options": [
            "6,15 liter",
            "12,3 liter",
            "22,4 liter",
            "24,6 liter"
          ],
          "answer": 1,
          "explain": "PV = nRT → V = (0,5 × 0,082 × 300) / 1 = 12,3 liter."
        },
        {
          "q": "Tujuan utama menyetarakan persamaan reaksi kimia sebelum melakukan perhitungan stoikiometri adalah ...",
          "options": [
            "Agar rumus kimia produk berubah sesuai keinginan",
            "Memastikan jumlah atom tiap unsur sama di kiri dan kanan sesuai Hukum Kekekalan Massa",
            "Mengubah reaksi endoterm menjadi eksoterm",
            "Memperbesar volume molar gas"
          ],
          "answer": 1,
          "explain": "Penyetaraan memastikan atom tidak diciptakan atau dimusnahkan dan memberikan rasio mol (koefisien) yang benar."
        },
        {
          "q": "Jika 3 gram karbon (Ar = 12) tepat habis bereaksi dengan 8 gram oksigen (Ar = 16) membentuk CO₂, maka jika direaksikan 6 gram karbon dengan 8 gram oksigen akan terbentuk CO₂ sebanyak ...",
          "options": [
            "11 gram",
            "14 gram",
            "22 gram",
            "28 gram"
          ],
          "answer": 0,
          "explain": "Perbandingan massa C : O dalam CO₂ adalah 3 : 8. Dengan 8 g O, hanya 3 g C yang bereaksi membentuk 3 + 8 = 11 g CO₂ (sisa 3 g C)."
        },
        {
          "q": "Dalam 2 liter larutan terdapat 0,4 mol glukosa. Jika ke dalam larutan ditambahkan 2 liter air murni, konsentrasi larutan menjadi ...",
          "options": [
            "0,05 M",
            "0,1 M",
            "0,2 M",
            "0,4 M"
          ],
          "answer": 1,
          "explain": "Volume total menjadi 2 + 2 = 4 liter, sedangkan mol tetap 0,4 mol. M = 0,4 / 4 = 0,1 M."
        },
        {
          "q": "Untuk menentukan rumus empiris suatu senyawa dari persentase massa unsur-unsurnya, langkah pertama yang harus dilakukan adalah ...",
          "options": [
            "Mengalikan persentase massa dengan bilangan Avogadro",
            "Membagi massa masing-masing unsur dengan Ar-nya untuk memperoleh perbandingan mol",
            "Menjumlahkan semua persentase menjadi 1000",
            "Mengubah wujud senyawa menjadi gas STP"
          ],
          "answer": 1,
          "explain": "Rumus empiris merupakan perbandingan mol (jumlah atom) paling sederhana, sehingga massa tiap unsur dibagi Ar-nya."
        }
      ],
      "quickTips": [
        "Jembatan stoikiometri adalah MOL (n): n = m/Mr = V_STP/22,4 = N/(6,02×10²³) = M × V(L).",
        "Dalam persamaan reaksi setara, hanya angka koefisien di depan rumus yang boleh diubah—indeks tidak boleh diubah.",
        "Cara cepat mencari pereaksi pembatas: bagi mol awal masing-masing reaktan dengan koefisiennya; nilai terkecil itulah yang habis duluan.",
        "Ingat volume molar gas: STP (0 °C, 1 atm) = 22,4 L/mol; RTP (25 °C, 1 atm) = 24 L/mol."
      ]
    },
    {
      "id": "ipa-sma-sel-genetika",
      "title": "Sel dan Genetika",
      "summary": "Memahami struktur sel, fungsi organel, dan pewarisan sifat menurut Mendel.",
      "animation": {
        "title": "Pembelahan Mitosis dan Persilangan Mendel",
        "story": "Mengamati penggandaan sel saat mitosis, kotak Punnett monohibrid, rasio fenotipe F2, dan irisan organel sel.",
        "frames": [
          {
            "caption": "Pembelahan mitosis menggandakan jumlah sel tiap siklus: dari 1 sel menjadi 2, 4, lalu 8 sel identik.",
            "visual": "bars",
            "value": "1,2,4,8"
          },
          {
            "caption": "Persilangan monohibrid F1 (Aa × Aa) dipetakan dalam kotak Punnett 2x2 yang menghasilkan 4 kombinasi genotipe (AA, Aa, Aa, aa).",
            "visual": "grid",
            "value": "2x2"
          },
          {
            "caption": "Pada dominansi penuh, 3/4 (75%) keturunan F2 menampilkan fenotipe dominan dan 1/4 menampilkan fenotipe resesif.",
            "visual": "fraction",
            "value": "3/4"
          },
          {
            "caption": "Diagram Venn organel sel tumbuhan dan hewan: keduanya berbagi membran, inti, dan mitokondria, sedangkan kloroplas khas sel tumbuhan.",
            "visual": "venn",
            "value": "3,3,2"
          }
        ]
      },
      "material": [
        {
          "heading": "Struktur Sel, Organel, dan Transpor Membran",
          "points": [
            "Sel adalah unit struktural dan fungsional terkecil makhluk hidup. Sel prokariotik (bakteri) tidak memiliki membran inti, sedangkan sel eukariotik (hewan, tumbuhan, jamur) memiliki membran inti.",
            "Organel utama sel eukariotik: nukleus (pengendali aktivitas & penyimpan DNA), mitokondria (respirasi sel penghasil ATP), ribosom (sintesis protein), retikulum endoplasma (RE kasar untuk protein, RE halus untuk lipid), dan badan Golgi (modifikasi & sekresi).",
            "Perbedaan sel tumbuhan dan sel hewan: sel tumbuhan memiliki dinding sel selulosa, plastida/kloroplas (fotosintesis), dan vakuola besar; sel hewan memiliki sentriol dan lisosom yang berperan dalam pencernaan intraseluler.",
            "Transpor pasif tidak memerlukan energi ATP, meliputi difusi (perpindahan zat dari konsentrasi tinggi ke rendah) dan osmosis (perpindahan air melalui membran selektif permeabel dari hipotonik ke hipertonik).",
            "Transpor aktif memerlukan energi ATP untuk memompa zat melawan gradien konsentrasi, misalnya pompa ion Na⁺-K⁺, endositosis, dan eksositosis."
          ]
        },
        {
          "heading": "Pembelahan Sel, DNA, dan Sintesis Protein",
          "points": [
            "Mitosis terjadi pada sel tubuh (somatis) untuk pertumbuhan dan perbaikan jaringan, menghasilkan 2 sel anakan identik dengan jumlah kromosom diploid (2n).",
            "Meiosis terjadi pada sel kelamin (gametogenesis), melalui dua kali pembelahan dan menghasilkan 4 sel anakan haploid (n) yang bervariasi secara genetik akibat pindah silang.",
            "DNA tersusun atas rantai ganda (double helix) nukleotida dengan basa nitrogen Adenin (A) berpasangan dengan Timin (T) dan Guanin (G) berpasangan dengan Sitosin (C).",
            "RNA berantai tunggal dengan gula ribosa dan basa Urasil (U) menggantikan Timin (T); jenisnya meliputi mRNA (duta), tRNA (transfer), dan rRNA (ribosom).",
            "Sintesis protein terdiri dari dua tahap: transkripsi (pencetakan mRNA dari DNA di dalam nukleus) dan translasi (penerjemahan kodon mRNA menjadi rantai asam amino di ribosom)."
          ]
        },
        {
          "heading": "Hukum Mendel dan Pewarisan Sifat",
          "points": [
            "Gen adalah segmen DNA penentu sifat, alel adalah variasi bentuk gen; genotipe adalah susunan gen (misal TT, Tt, tt), sedangkan fenotipe adalah sifat yang tampak.",
            "Hukum I Mendel (Segregasi Bebas): Pada pembentukan gamet, pasangan alel memisah secara bebas. Persilangan monohibrid dominan penuh F₁ × F₁ (Tt × Tt) menghasilkan rasio genotipe 1 : 2 : 1 dan rasio fenotipe 3 : 1.",
            "Hukum II Mendel (Asortasi Bebas): Alel dari gen yang berbeda mengelompok secara bebas saat pembentukan gamet. Persilangan dihibrid (BbKk × BbKk) menghasilkan rasio fenotipe F₂ = 9 : 3 : 3 : 1.",
            "Pada dominansi tidak penuh (intermediet), heterozigot memunculkan sifat antara kedua induknya (misal merah × putih → merah muda), dengan rasio fenotipe F₂ = 1 : 2 : 1.",
            "Pewarisan sifat pada manusia juga mencakup alel ganda (golongan darah ABO: Iᴬ, Iᴮ, i) serta gen terpaut kromosom seks X (seperti buta warna dan hemofilia)."
          ]
        }
      ],
      "examples": [
        {
          "q": "Contoh 1: Tanaman kacang ercis batang tinggi heterozigot (Tt) disilangkan sesamanya (Tt × Tt), dengan alel T (tinggi) dominan penuh terhadap t (pendek). Tentukan perbandingan genotipe dan fenotipe keturunannya!",
          "steps": [
            "Tentukan gamet masing-masing induk: Tt menghasilkan gamet T dan t.",
            "Buat papan Punnett: kombinasi menghasilkan TT (1), Tt (2), dan tt (1).",
            "Rasio genotipe = 1 TT : 2 Tt : 1 tt; karena T dominan penuh, TT dan Tt berfenotipe tinggi, sedangkan tt pendek."
          ],
          "answer": "Rasio genotipe adalah 1 TT : 2 Tt : 1 tt, dan rasio fenotipenya adalah 3 tinggi : 1 pendek."
        },
        {
          "q": "Contoh 2: Persilangan dihibrid antara tanaman berbiji bulat kuning heterozigot (BbKk × BbKk), di mana B (bulat) dominan atas b (kisut) dan K (kuning) dominan atas k (hijau). Berapa persen peluang munculnya tanaman berbiji kisut hijau?",
          "steps": [
            "Hitung peluang masing-masing sifat secara terpisah: dari Bb × Bb peluang bb (kisut) = 1/4; dari Kk × Kk peluang kk (hijau) = 1/4.",
            "Kalikan peluang kedua sifat independen (Hukum II Mendel): P(bbkk) = 1/4 × 1/4 = 1/16.",
            "Ubah ke persentase: (1/16) × 100% = 6,25%."
          ],
          "answer": "Peluang munculnya tanaman berbiji kisut hijau (bbkk) adalah 1/16 atau 6,25%."
        }
      ],
      "practice": [
        {
          "q": "Organel sel yang berfungsi sebagai tempat berlangsungnya respirasi seluler dan penghasil utama energi (ATP) adalah ...",
          "options": [
            "Ribosom",
            "Mitokondria",
            "Lisosom",
            "Badan Golgi"
          ],
          "answer": 1,
          "explain": "Mitokondria disebut powerhouse of the cell karena menghasilkan sebagian besar ATP melalui respirasi aerob."
        },
        {
          "q": "Pasangan bagian sel berikut yang hanya dimiliki oleh sel tumbuhan dan tidak dimiliki sel hewan adalah ...",
          "options": [
            "Nukleus dan ribosom",
            "Dinding sel dan kloroplas",
            "Membran sel dan sitoplasma",
            "Mitokondria dan badan Golgi"
          ],
          "answer": 1,
          "explain": "Dinding sel selulosa dan kloroplas untuk fotosintesis merupakan ciri khas sel tumbuhan."
        },
        {
          "q": "Pembelahan sel yang menghasilkan 4 sel anakan haploid (n) dan terjadi pada pembentukan sel kelamin adalah ...",
          "options": [
            "Mitosis",
            "Meiosis",
            "Amitosis",
            "Fragmentasi"
          ],
          "answer": 1,
          "explain": "Meiosis mereduksi jumlah kromosom dari diploid (2n) menjadi haploid (n) dan menghasilkan 4 sel gamet."
        },
        {
          "q": "Pada persilangan monohibrid dominan penuh antara dua individu heterozigot (Aa × Aa), perbandingan fenotipe keturunannya adalah ...",
          "options": [
            "1 : 1",
            "1 : 2 : 1",
            "3 : 1",
            "9 : 3 : 3 : 1"
          ],
          "answer": 2,
          "explain": "Persilangan Aa × Aa menghasilkan 1 AA, 2 Aa, dan 1 aa; dengan dominansi penuh fenotipenya 3 dominan : 1 resesif."
        },
        {
          "q": "Perpindahan molekul air melalui membran semipermeabel dari larutan berkonsentrasi zat terlarut rendah (hipotonik) ke tinggi (hipertonik) disebut ...",
          "options": [
            "Difusi",
            "Osmosis",
            "Endositosis",
            "Eksositosis"
          ],
          "answer": 1,
          "explain": "Osmosis adalah difusi air melintasi membran selektif permeabel menuju larutan dengan konsentrasi zat terlarut lebih tinggi."
        }
      ],
      "bank": [
        {
          "q": "Organel sel yang berfungsi sebagai tempat sintesis protein adalah ...",
          "options": [
            "Lisosom",
            "Ribosom",
            "Vakuola",
            "Sentriol"
          ],
          "answer": 1,
          "explain": "Ribosom menerjemahkan kode genetik pada mRNA menjadi rantai polipeptida (protein)."
        },
        {
          "q": "Perbedaan utama antara sel prokariotik dan sel eukariotik adalah ...",
          "options": [
            "Sel prokariotik tidak memiliki DNA",
            "Sel prokariotik tidak memiliki membran inti sel (nukleus)",
            "Sel eukariotik tidak memiliki membran plasma",
            "Sel prokariotik selalu berukuran lebih besar daripada eukariotik"
          ],
          "answer": 1,
          "explain": "Sel prokariotik (seperti bakteri) memiliki materi genetik di daerah nukleoid tanpa dibungkus membran inti."
        },
        {
          "q": "Organel pada sel hewan yang mengandung enzim hidrolitik untuk pencernaan intraseluler dan daur ulang organel rusak adalah ...",
          "options": [
            "Kloroplas",
            "Lisosom",
            "Peroksisom",
            "Vakuola kontraktil"
          ],
          "answer": 1,
          "explain": "Lisosom berisi enzim pencerna untuk menghancurkan patogen maupun organel sel yang sudah tua (autofagi)."
        },
        {
          "q": "Fungsi utama badan Golgi (aparatus Golgi) di dalam sel adalah ...",
          "options": [
            "Mengubah energi cahaya menjadi energi kimia",
            "Memodifikasi, memilah, dan mengemas protein/lipid untuk sekresi",
            "Membentuk benang spindel saat pembelahan sel",
            "Menghasilkan ATP secara anaerob"
          ],
          "answer": 1,
          "explain": "Badan Golgi menerima produk dari RE, memodifikasinya, lalu mengemasnya dalam vesikel untuk dikirim ke tujuan seluler."
        },
        {
          "q": "Jika sepotong kentang direndam dalam larutan garam pekat (hipertonik), sel kentang akan mengerut karena ...",
          "options": [
            "Air masuk ke dalam sel kentang secara osmosis",
            "Air keluar dari dalam sel kentang secara osmosis",
            "Garam masuk merusak inti sel secara aktif",
            "Dinding sel kentang larut dalam air"
          ],
          "answer": 1,
          "explain": "Air bergerak dari cairan sel yang lebih encer (hipotonik) keluar menuju larutan garam pekat (hipertonik), menyebabkan plasmolisis."
        },
        {
          "q": "Peristiwa mengembang hingga pecahnya sel darah merah (hemolisis) terjadi apabila sel darah merah dimasukkan ke dalam ...",
          "options": [
            "Larutan garam isotonik",
            "Air suling (larutan hipotonik)",
            "Larutan gula pekat (hipertonik)",
            "Plasma darah normal"
          ],
          "answer": 1,
          "explain": "Di dalam air suling (hipotonik), air terus masuk ke sel darah merah secara osmosis hingga membran sel pecah."
        },
        {
          "q": "Transpor aktif melintasi membran sel berbeda dari difusi karena transpor aktif ...",
          "options": [
            "Berlangsung dari konsentrasi tinggi ke rendah",
            "Tidak memerlukan protein membran",
            "Memerlukan energi ATP dan melawan gradien konsentrasi",
            "Hanya terjadi pada sel mati"
          ],
          "answer": 2,
          "explain": "Transpor aktif memompa zat dari konsentrasi rendah ke konsentrasi tinggi dengan menggunakan energi ATP."
        },
        {
          "q": "Proses pemasukan makromolekul atau partikel besar ke dalam sel dengan cara membentuk lekukan membran sel disebut ...",
          "options": [
            "Osmosis",
            "Endositosis",
            "Eksositosis",
            "Difusi terfasilitasi"
          ],
          "answer": 1,
          "explain": "Endositosis memasukkan partikel besar (fagositosis) atau cairan (pinositosis) ke dalam sel melalui vesikel membran."
        },
        {
          "q": "Organel yang berperan penting dalam pembentukan benang spindel saat pembelahan sel hewan adalah ...",
          "options": [
            "Sentriol (sentrosom)",
            "Plastida",
            "Vakuola",
            "Nukleolus"
          ],
          "answer": 0,
          "explain": "Sentrosom yang mengandung sepasang sentriol mengatur mikrotubulus pembentuk benang spindel pada sel hewan."
        },
        {
          "q": "Tahapan pembelahan mitosis secara berurutan yang benar adalah ...",
          "options": [
            "Profase → Anafase → Metafase → Telofase",
            "Profase → Metafase → Anafase → Telofase",
            "Metafase → Profase → Anafase → Telofase",
            "Anafase → Metafase → Profase → Telofase"
          ],
          "answer": 1,
          "explain": "Urutan fase mitosis adalah Profase, Metafase, Anafase, dan Telofase (PMAT)."
        },
        {
          "q": "Ciri khas fase metafase pada pembelahan mitosis adalah ...",
          "options": [
            "Kromatid saudara ditarik ke kutub berlawanan",
            "Kromosom berjajar rapi di bidang ekuator (tengah sel)",
            "Membran inti terbentuk kembali di kedua kutub",
            "Kromatin baru mulai memadat menjadi kromosom"
          ],
          "answer": 1,
          "explain": "Pada metafase, benang spindel menempel pada sentromer dan menjejerkan kromosom di bidang ekuator sel."
        },
        {
          "q": "Peristiwa pindah silang (crossing over) yang meningkatkan variasi genetik terjadi pada fase ...",
          "options": [
            "Profase mitosis",
            "Profase I meiosis",
            "Anafase II meiosis",
            "Interfase"
          ],
          "answer": 1,
          "explain": "Pada profase I meiosis, kromosom homolog berpasangan (sinapsis) dan bertukar segmen DNA melalui pindah silang."
        },
        {
          "q": "Jika jumlah kromosom sel tubuh (2n) manusia adalah 46, maka jumlah kromosom dalam sel sperma atau sel ovum (n) adalah ...",
          "options": [
            "23 kromosom",
            "46 kromosom",
            "69 kromosom",
            "92 kromosom"
          ],
          "answer": 0,
          "explain": "Sel kelamin (gamet) bersifat haploid (n), yaitu setengah dari jumlah kromosom sel somatis (46 / 2 = 23)."
        },
        {
          "q": "Basa nitrogen yang hanya terdapat pada molekul RNA dan tidak ditemukan pada DNA adalah ...",
          "options": [
            "Adenin (A)",
            "Guanin (G)",
            "Sitosin (C)",
            "Urasil (U)"
          ],
          "answer": 3,
          "explain": "RNA memiliki basa Urasil (U) sebagai pengganti Timin (T) yang ada pada DNA."
        },
        {
          "q": "Jika satu untai DNA cetakan memiliki urutan basa 3'-ATG-CCA-5', maka urutan basa mRNA hasil transkripsinya adalah ...",
          "options": [
            "5'-TAC-GGT-3'",
            "5'-UAC-GGU-3'",
            "5'-ATG-CCA-3'",
            "5'-UAG-GGU-3'"
          ],
          "answer": 1,
          "explain": "Pada transkripsi DNA → mRNA: A berpasangan dengan U, T dengan A, C dengan G, dan G dengan C; sehingga ATG-CCA menjadi UAC-GGU."
        },
        {
          "q": "Proses penerjemahan kodon pada mRNA menjadi urutan asam amino di ribosom disebut ...",
          "options": [
            "Replikasi",
            "Transkripsi",
            "Translasi",
            "Mutasi"
          ],
          "answer": 2,
          "explain": "Translasi berlangsung di ribosom dengan bantuan tRNA yang membawa asam amino sesuai kodon pada mRNA."
        },
        {
          "q": "Molekul RNA yang bertugas membawa asam amino menuju ribosom dan memiliki antikodon adalah ...",
          "options": [
            "mRNA",
            "tRNA",
            "rRNA",
            "snRNA"
          ],
          "answer": 1,
          "explain": "tRNA (transfer RNA) mengenali kodon mRNA melalui antikodonnya dan membawa asam amino yang sesuai."
        },
        {
          "q": "Di dalam sel eukariotik, proses transkripsi sintesis protein berlangsung di ...",
          "options": [
            "Sitoplasma",
            "Nukleus (inti sel)",
            "Lisosom",
            "Badan Golgi"
          ],
          "answer": 1,
          "explain": "Karena DNA berada di dalam nukleus, transkripsi pencetakan mRNA terjadi di nukleus sebelum mRNA keluar ke sitoplasma."
        },
        {
          "q": "Individu dengan genotipe MMbb dapat menghasilkan macam gamet sebanyak ...",
          "options": [
            "1 macam (Mb)",
            "2 macam (MB dan Mb)",
            "3 macam",
            "4 macam"
          ],
          "answer": 0,
          "explain": "Rumus jumlah macam gamet adalah 2ⁿ dengan n jumlah pasangan alel heterozigot. Pada MMbb, n = 0, jadi hanya 2⁰ = 1 macam gamet (Mb)."
        },
        {
          "q": "Individu dengan genotipe AaBbCc (semua heterozigot) akan membentuk macam gamet sebanyak ...",
          "options": [
            "3 macam",
            "6 macam",
            "8 macam",
            "16 macam"
          ],
          "answer": 2,
          "explain": "Terdapat 3 pasang alel heterozigot (n = 3), sehingga jumlah macam gamet = 2³ = 8 macam."
        },
        {
          "q": "Persilangan antara bunga pukul empat merah (MM) dan putih (mm) bersifat intermediet (dominansi tidak penuh). Jika F₁ (Mm) disilangkan sesamanya, rasio fenotipe F₂ adalah ...",
          "options": [
            "3 merah : 1 putih",
            "1 merah : 2 merah muda : 1 putih",
            "1 merah : 1 putih",
            "9 merah : 7 putih"
          ],
          "answer": 1,
          "explain": "Pada sifat intermediet, genotipe MM merah, Mm merah muda, dan mm putih sehingga rasio fenotipe F₂ adalah 1 : 2 : 1."
        },
        {
          "q": "Tanaman mangga berbuah besar manis heterozigot (BbMm) disilangkan dengan mangga berbuah kecil masam (bbmm). Persentase keturunan yang berbuah besar manis adalah ...",
          "options": [
            "12,5%",
            "25%",
            "50%",
            "75%"
          ],
          "answer": 1,
          "explain": "Testcross BbMm × bbmm menghasilkan 4 kombinasi sama banyak (BbMm, Bbmm, bbMm, bbmm). Peluang BbMm = 1/4 = 25%."
        },
        {
          "q": "Hukum I Mendel menyatakan bahwa pada pembentukan gamet, dua alel dari satu gen akan berpisah secara bebas. Hukum ini dikenal sebagai Hukum ...",
          "options": [
            "Asortasi bebas",
            "Segregasi",
            "Intermediet",
            "Pautan gen"
          ],
          "answer": 1,
          "explain": "Hukum I Mendel disebut Hukum Segregasi karena pasangan alel memisah (bersegregasi) saat meiosis membentuk gamet."
        },
        {
          "q": "Jika seorang ayah bergolongan darah A heterozigot (Iᴬi) menikah dengan ibu bergolongan darah B heterozigot (Iᴮi), golongan darah yang MUNGKIN dimiliki anak-anak mereka adalah ...",
          "options": [
            "Hanya A dan B",
            "Hanya AB dan O",
            "A, B, AB, dan O",
            "Hanya A, B, dan AB"
          ],
          "answer": 2,
          "explain": "Persilangan Iᴬi × Iᴮi menghasilkan 4 genotipe: IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), dan ii (O)."
        },
        {
          "q": "Seorang pria bergolongan darah O (ii) menikah dengan wanita bergolongan darah AB (IᴬIᴮ). Kemungkinan golongan darah anak mereka adalah ...",
          "options": [
            "AB atau O",
            "A atau B",
            "Hanya O",
            "A, B, AB, atau O"
          ],
          "answer": 1,
          "explain": "Gamet pria hanya i, gamet wanita Iᴬ dan Iᴮ. Kombinasi anaknya hanya Iᴬi (golongan A) atau Iᴮi (golongan B)."
        },
        {
          "q": "Buta warna merah-hijau adalah kelainan genetik resesif terpaut kromosom X. Jika wanita pembawa sifat (XᴮXᵇ) menikah dengan pria normal (XᴮY), peluang anak laki-laki mereka menderita buta warna adalah ...",
          "options": [
            "0%",
            "25% dari seluruh anak (50% dari anak laki-laki)",
            "75%",
            "100%"
          ],
          "answer": 1,
          "explain": "Keturunan: XᴮXᴮ (wanita normal), XᴮXᵇ (wanita carrier), XᴮY (pria normal), XᵇY (pria buta warna). Jadi 1/4 dari total anak atau 50% dari anak laki-laki."
        },
        {
          "q": "Hemofilia merupakan kelainan darah sukar membeku yang diturunkan melalui gen resesif terpaut kromosom X. Jika seorang pria penderita hemofilia (XʰY) menikah dengan wanita normal homozigot (XᴴXᴴ), maka ...",
          "options": [
            "Semua anak laki-lakinya menderita hemofilia",
            "Semua anak perempuannya menjadi pembawa sifat (carrier) namun tampak normal",
            "Semua anak perempuannya menderita hemofilia",
            "50% anak laki-lakinya menderita hemofilia"
          ],
          "answer": 1,
          "explain": "Anak laki-laki menerima Y dari ayah dan Xᴴ dari ibu (semua normal). Anak perempuan menerima Xʰ dari ayah dan Xᴴ dari ibu (semua carrier XᴴXʰ)."
        },
        {
          "q": "Pada persilangan dihibrid BbKk × BbKk, dari 320 tanaman keturunan yang dihasilkan, perkiraan jumlah tanaman yang memiliki kedua sifat dominan (B_K_) adalah ...",
          "options": [
            "20 tanaman",
            "60 tanaman",
            "180 tanaman",
            "240 tanaman"
          ],
          "answer": 2,
          "explain": "Proporsi fenotipe dominan ganda (B_K_) pada F₂ dihibrid adalah 9/16. Jumlahnya = (9/16) × 320 = 180 tanaman."
        },
        {
          "q": "Perubahan mendadak pada urutan basa nukleotida DNA yang dapat diwariskan kepada keturunannya disebut ...",
          "options": [
            "Modifikasi",
            "Mutasi",
            "Adaptasi",
            "Metabolisme"
          ],
          "answer": 1,
          "explain": "Mutasi adalah perubahan pada materi genetik (DNA/kromosom) yang dapat mengubah sifat dan diwariskan bila terjadi di sel kelamin."
        },
        {
          "q": "Sel tumbuhan tetap kaku dan tidak mudah pecah meskipun berada di lingkungan air tawar (hipotonik) karena dilindungi oleh ...",
          "options": [
            "Lisosom yang kuat",
            "Dinding sel yang tersusun dari selulosa",
            "Sentriol di kedua kutub sel",
            "Lapisan lemak ganda yang kaku"
          ],
          "answer": 1,
          "explain": "Dinding sel selulosa memberikan tekanan balik (tekanan turgor) yang mencegah sel tumbuhan pecah saat menyerap air."
        },
        {
          "q": "Bagian sel yang mengontrol keluar-masuknya zat secara selektif permeabel adalah ...",
          "options": [
            "Dinding sel",
            "Membran plasma (membran sel)",
            "Sitoplasma",
            "Nukleolus"
          ],
          "answer": 1,
          "explain": "Membran plasma tersusun atas fosfolipid bilayer dan protein yang bersifat selektif permeabel."
        },
        {
          "q": "Sifat suatu gen yang mampu menutupi ekspresi alel pasangannya pada individu heterozigot disebut sifat ...",
          "options": [
            "Resesif",
            "Dominan",
            "Homozigot",
            "Letal"
          ],
          "answer": 1,
          "explain": "Alel dominan akan mengekspresikan sifatnya baik dalam kondisi homozigot (AA) maupun heterozigot (Aa)."
        },
        {
          "q": "Istilah yang tepat untuk menyatakan susunan genotipe dengan pasangan alel yang sama, seperti AA atau aa, adalah ...",
          "options": [
            "Heterozigot",
            "Homozigot",
            "Fenotipe",
            "Hibrid"
          ],
          "answer": 1,
          "explain": "Homozigot memiliki dua alel identik pada lokus gen tertentu (AA = homozigot dominan, aa = homozigot resesif)."
        },
        {
          "q": "Tahap interfase dalam siklus sel sangat penting sebelum mitosis dimulai karena pada tahap ini terjadi ...",
          "options": [
            "Pembagian sitoplasma menjadi dua sel",
            "Replikasi DNA dan pertumbuhan sel",
            "Peleburan dua inti sel gamet",
            "Penghancuran membran plasma"
          ],
          "answer": 1,
          "explain": "Selama interfase (fase G₁, S, G₂), sel tumbuh dan menggandakan DNA (fase S) agar setiap sel anakan mendapat salinan lengkap."
        },
        {
          "q": "Proses pembagian sitoplasma yang terjadi setelah pembelahan inti pada akhir mitosis disebut ...",
          "options": [
            "Kariokinesis",
            "Sitokinesis",
            "Sinapsis",
            "Kiasma"
          ],
          "answer": 1,
          "explain": "Kariokinesis adalah pembagian inti sel, sedangkan sitokinesis adalah pembagian sitoplasma menjadi dua sel anak."
        },
        {
          "q": "Organel pada sel tumbuhan yang mengandung pigmen hijau untuk menangkap energi cahaya dalam fotosintesis adalah ...",
          "options": [
            "Kromoplas",
            "Leukoplas",
            "Kloroplas",
            "Mitokondria"
          ],
          "answer": 2,
          "explain": "Kloroplas mengandung klorofil yang menyerap energi cahaya matahari untuk reaksi fotosintesis."
        },
        {
          "q": "Dalam eksperimen Mendel, persilangan balik antara individu F₁ (Tt) dengan induk resesifnya (tt) untuk mengetahui apakah suatu individu dominan bersifat homozigot atau heterozigot disebut ...",
          "options": [
            "Backcross",
            "Testcross (uji silang)",
            "Resiprok",
            "Polihibrid"
          ],
          "answer": 1,
          "explain": "Testcross menyilangkan individu berfenotipe dominan dengan individu homozigot resesif; jika muncul keturunan resesif, induknya heterozigot."
        },
        {
          "q": "Sebuah kodon pada mRNA terdiri atas urutan ... basa nitrogen yang mengkode satu asam amino.",
          "options": [
            "Dua (duplet)",
            "Tiga (triplet)",
            "Empat (kuartet)",
            "Lima"
          ],
          "answer": 1,
          "explain": "Kode genetik dibaca dalam kelompok tiga basa berurutan (triplet) yang disebut kodon, misalnya AUG sebagai kodon start."
        },
        {
          "q": "Penyakit genetik yang ditandai bentuk sel darah merah menyerupai bulan sabit akibat mutasi pada gen hemoglobin disebut ...",
          "options": [
            "Hemofilia",
            "Anemia sel sabit (sickle cell anemia)",
            "Albino",
            "Talasemia alfa"
          ],
          "answer": 1,
          "explain": "Mutasi titik pada gen beta-globin mengubah satu asam amino sehingga eritrosit berbentuk sabit saat kadar oksigen rendah."
        },
        {
          "q": "Mengapa Gregor Mendel memilih tanaman kacang ercis (Pisum sativum) sebagai objek penelitian genetikanya?",
          "options": [
            "Siklus hidupnya sangat lama dan sulit disilangkan",
            "Memiliki banyak sifat kontras, daur hidup singkat, dan mudah melakukan penyerbukan sendiri maupun silang",
            "Hanya memiliki satu pasang kromosom",
            "Tidak menghasilkan biji"
          ],
          "answer": 1,
          "explain": "Kacang ercis cepat berbuah, menghasilkan banyak keturunan, punya ciri kontras (tinggi/pendek, bulat/kisut), dan mudah dikendalikan penyerbukannya."
        },
        {
          "q": "Pada proses spermatogenesis, satu sel induk sperma (spermatosit primer, 2n) yang mengalami meiosis lengkap akan menghasilkan ...",
          "options": [
            "1 sel sperma fungsional",
            "2 sel sperma diploid",
            "4 sel sperma fungsional haploid",
            "4 sel ovum haploid"
          ],
          "answer": 2,
          "explain": "Meiosis pada spermatogenesis menghasilkan 4 sel spermatid haploid yang berkembang menjadi 4 sel sperma fungsional."
        },
        {
          "q": "Pada oogenesis (pembentukan sel telur), satu oosit primer (2n) mengalami meiosis dan menghasilkan ...",
          "options": [
            "4 sel ovum fungsional",
            "1 sel ovum fungsional dan 3 badan kutub (polosit)",
            "2 sel ovum dan 2 sperma",
            "2 sel ovum diploid"
          ],
          "answer": 1,
          "explain": "Pembelahan sitoplasma tidak merata pada oogenesis menghasilkan 1 ovum besar fungsional dan 3 badan kutub kecil yang mengalami degenerasi."
        },
        {
          "q": "Retikulum endoplasma kasar (RE kasar) tampak berbintik-bintik di bawah mikroskop elektron karena permukaannya ditempeli oleh ...",
          "options": [
            "Mitokondria",
            "Ribosom",
            "Lisosom",
            "Kloroplas"
          ],
          "answer": 1,
          "explain": "RE kasar ditempeli ribosom untuk menyintesis protein yang akan disekresikan atau dikirim ke membran."
        },
        {
          "q": "Penyakit albino disebabkan oleh gen resesif autosomal (aa). Jika dua orang tua normal pembawa sifat albino (Aa × Aa) menikah, peluang anak mereka lahir albino adalah ...",
          "options": [
            "0%",
            "25%",
            "50%",
            "75%"
          ],
          "answer": 1,
          "explain": "Aa × Aa menghasilkan 1 AA (normal), 2 Aa (normal carrier), dan 1 aa (albino), sehingga peluang anak albino adalah 1/4 = 25%."
        },
        {
          "q": "Molekul pembawa energi utama yang dihasilkan dari respirasi sel di mitokondria dan digunakan langsung untuk kerja seluler adalah ...",
          "options": [
            "DNA",
            "ATP (Adenosin Trifosfat)",
            "Glikogen",
            "Selulosa"
          ],
          "answer": 1,
          "explain": "ATP menyimpan energi kimia pada ikatan fosfatnya untuk menggerakkan reaksi biokimia dan transpor aktif di dalam sel."
        },
        {
          "q": "Sel otot rangka manusia memiliki jumlah mitokondria yang sangat banyak dibandingkan sel kulit karena sel otot ...",
          "options": [
            "Tidak memiliki inti sel",
            "Membutuhkan energi ATP dalam jumlah besar untuk berkontraksi",
            "Melakukan fotosintesis terus-menerus",
            "Harus membelah setiap menit"
          ],
          "answer": 1,
          "explain": "Kontraksi otot memerlukan pasokan ATP yang tinggi sehingga sel otot kaya akan mitokondria."
        },
        {
          "q": "Kromosom yang menentukan jenis kelamin individu (XX pada wanita, XY pada pria) disebut ...",
          "options": [
            "Autosom",
            "Gonosom (kromosom seks)",
            "Sentromer",
            "Kromatid"
          ],
          "answer": 1,
          "explain": "Gonosom adalah kromosom kelamin, sedangkan 22 pasang kromosom tubuh lainnya pada manusia disebut autosom."
        },
        {
          "q": "Dalam pewarisan sifat, fenotipe suatu individu ditentukan oleh ...",
          "options": [
            "Genotipe saja tanpa pengaruh apa pun",
            "Interaksi antara genotipe dan faktor lingkungan",
            "Jenis makanan yang dimakan induknya saja",
            "Jumlah ribosom dalam sel"
          ],
          "answer": 1,
          "explain": "Fenotipe merupakan hasil ekspresi genotipe yang juga dapat dipengaruhi oleh kondisi lingkungan."
        },
        {
          "q": "Jika seorang wanita normal (XᴮXᴮ) menikah dengan pria buta warna (XᵇY), persentase anak laki-laki mereka yang menderita buta warna adalah ...",
          "options": [
            "0%",
            "25%",
            "50%",
            "100%"
          ],
          "answer": 0,
          "explain": "Anak laki-laki menerima kromosom Y dari ayah dan Xᴮ dari ibu (XᴮY), sehingga 0% anak laki-laki yang buta warna."
        },
        {
          "q": "Pada sel tumbuhan yang masih muda dan aktif membelah di ujung akar (meristem), tipe pembelahan yang berlangsung adalah ...",
          "options": [
            "Meiosis I",
            "Meiosis II",
            "Mitosis",
            "Amitosis"
          ],
          "answer": 2,
          "explain": "Pertumbuhan jaringan meristem ujung akar dan batang berlangsung melalui pembelahan mitosis."
        }
      ],
      "quickTips": [
        "Ingat perbedaan sel tumbuhan vs hewan: Tumbuhan punya Dinding Sel, Kloroplas, Vakuola besar (DKV); Hewan punya Sentriol dan Lisosom.",
        "Mitosis = 2 sel identik (2n) untuk pertumbuhan; Meiosis = 4 sel gamet bervariasi (n) untuk reproduksi.",
        "Aturan pasangan basa: DNA (A-T, G-C) → saat transkripsi ke mRNA, A menjadi U (A-U, T-A, G-C).",
        "Hafalkan rasio F₂ Mendel: Monohibrid dominan penuh 3 : 1, intermediet 1 : 2 : 1, dan Dihibrid 9 : 3 : 3 : 1."
      ]
    }
  ]
};
