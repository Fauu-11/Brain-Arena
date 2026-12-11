// Matematika SMP Kelas 9 — Kurikulum Merdeka.
// Tiap bab: materi lengkap (4-5 bagian), 2-3 contoh soal, 5 soal latihan,
// bank 50 soal untuk kuis/ujian acak, Rumus Cepat, dan animasi bergerak.
export const LEARN_TRACKS_MATH_SMP9 = [
  {
    subject: 'matematika',
    level: 'smp',
    grade: 9,
    title: 'Matematika Kelas 9',
    tagline: 'Pangkat, kuadrat, transformasi, dan bangun ruang sisi lengkung.',
    chapters: [
  {
    id: "mat-smp9-pangkat-akar",
    title: "Bilangan Berpangkat & Bentuk Akar",
    summary: "Menguasai sifat eksponen, menyederhanakan bentuk akar, dan menulis bilangan besar atau kecil dengan notasi ilmiah.",
    material: [
      {
        heading: "Bilangan Berpangkat",
        points: [
          "Bilangan berpangkat ditulis a^n, dibaca \"a pangkat n\". a disebut basis (bilangan pokok), n disebut pangkat.",
          "a^n artinya a dikalikan dengan dirinya sendiri sebanyak n kali. Contoh: 2^5 = 2 × 2 × 2 × 2 × 2 = 32.",
          "Pangkat nol: a^0 = 1 untuk a ≠ 0. Contoh: 7^0 = 1.",
          "Pangkat negatif: a^-n = 1/a^n. Contoh: 2^-3 = 1/8."
        ]
      },
      {
        heading: "Sifat-Sifat Eksponen",
        points: [
          "Perkalian basis sama: a^m × a^n = a^(m+n). Contoh: 2^3 × 2^4 = 2^7 = 128.",
          "Pembagian basis sama: a^m : a^n = a^(m-n). Contoh: 3^5 : 3^2 = 3^3 = 27.",
          "Pangkat dari pangkat: (a^m)^n = a^(m×n). Contoh: (2^3)^2 = 2^6 = 64.",
          "Pangkat dari perkalian dan pembagian: (a × b)^n = a^n × b^n dan (a/b)^n = a^n/b^n."
        ]
      },
      {
        heading: "Bentuk Akar",
        points: [
          "Akar kuadrat √a adalah bilangan yang jika dikuadratkan hasilnya a. Contoh: √144 = 12 karena 12² = 144.",
          "Menyederhanakan akar: keluarkan kuadrat sempurna dari dalam akar. Contoh: √72 = √(36 × 2) = 6√2.",
          "Perkalian akar: √a × √b = √(a × b). Contoh: √3 × √12 = √36 = 6.",
          "Penjumlahan akar hanya bisa dilakukan bila bentuk akarnya sama: 2√3 + 5√3 = 7√3."
        ]
      },
      {
        heading: "Notasi Ilmiah",
        points: [
          "Notasi ilmiah menulis bilangan sebagai a × 10^n dengan 1 ≤ a < 10.",
          "Bilangan besar: 450.000 = 4,5 × 10^5 (koma digeser 5 tempat ke kiri).",
          "Bilangan kecil: 0,00032 = 3,2 × 10^-4 (koma digeser 4 tempat ke kanan, pangkat negatif).",
          "Notasi ilmiah dipakai untuk jarak antarbintang, ukuran virus, dan massa atom."
        ]
      },
      {
        heading: "Pangkat Pecahan dan Akar Pangkat",
        points: [
          "Pangkat setengah sama dengan akar kuadrat: a^(1/2) = √a. Contoh: 25^(1/2) = 5.",
          "Akar pangkat tiga: ³√27 = 3 karena 3³ = 27.",
          "Merasionalkan penyebut: 1/√2 = √2/2 (kalikan pembilang dan penyebut dengan √2).",
          "Akar pangkat n dari a ditulis ⁿ√a; bila n = 2 biasanya ditulis √a saja."
        ]
      }
    ],
    examples: [
      {
        q: "Contoh: Hitung 2^3 × 2^4.",
        steps: [
          "Basis sama, pangkat dijumlah: 2^3 × 2^4 = 2^(3+4) = 2^7.",
          "2^7 = 2 × 2 × 2 × 2 × 2 × 2 × 2 = 128."
        ],
        answer: "128"
      },
      {
        q: "Contoh: Sederhanakan √72.",
        steps: [
          "Cari kuadrat sempurna yang membagi 72: 72 = 36 × 2.",
          "√72 = √36 × √2 = 6√2."
        ],
        answer: "6√2"
      },
      {
        q: "Contoh: Tulis 0,00032 dalam notasi ilmiah.",
        steps: [
          "Geser koma 4 tempat ke kanan sampai tersisa satu angka di depan koma: 3,2.",
          "Karena koma digeser ke kanan, pangkatnya negatif: 3,2 × 10^-4."
        ],
        answer: "3,2 × 10^-4"
      }
    ],
    practice: [
      {
        q: "Hasil dari 3^4 adalah ...",
        options: [
          "12",
          "27",
          "81",
          "64"
        ],
        answer: 2,
        explain: "3^4 = 3 × 3 × 3 × 3 = 81."
      },
      {
        q: "Hasil dari 2^5 : 2^2 adalah ...",
        options: [
          "8",
          "32",
          "1.024",
          "4"
        ],
        answer: 0,
        explain: "2^5 : 2^2 = 2^(5-2) = 2^3 = 8."
      },
      {
        q: "Bentuk sederhana dari √48 adalah ...",
        options: [
          "4√3",
          "3√4",
          "2√12",
          "8√3"
        ],
        answer: 0,
        explain: "48 = 16 × 3, jadi √48 = √16 × √3 = 4√3."
      },
      {
        q: "Nilai dari 5^0 + 2^-2 adalah ...",
        options: [
          "1,25",
          "1",
          "5,25",
          "0,25"
        ],
        answer: 0,
        explain: "5^0 = 1 dan 2^-2 = 1/4 = 0,25, jadi 1 + 0,25 = 1,25."
      },
      {
        q: "Notasi ilmiah dari 450.000 adalah ...",
        options: [
          "4,5 × 10^5",
          "45 × 10^4",
          "4,5 × 10^4",
          "0,45 × 10^6"
        ],
        answer: 0,
        explain: "450.000 = 4,5 × 100.000 = 4,5 × 10^5."
      }
    ],
    quickTips: [
      "a^m × a^n = a^(m+n) — pangkat dijumlah saat basis sama dikali.",
      "a^-n = 1/a^n — pangkat negatif dibalik jadi pecahan.",
      "√(a²b) = a√b — keluarkan kuadrat sempurna dari dalam akar.",
      "Notasi ilmiah: geser koma sampai tersisa 1 angka di depan koma, lalu hitung geserannya."
    ],
    animation: {
      title: "Pangkat Tumbuh Berlipat",
      story: "Satu bakteri membelah diri setiap 20 menit. Jumlahnya tumbuh berlipat seperti bilangan berpangkat: 2, 4, 8, 16, dan seterusnya.",
      frames: [
        {
          caption: "Satu bakteri membelah menjadi 2 bakteri: 2^1 = 2.",
          visual: "dots",
          value: "2"
        },
        {
          caption: "Setelah membelah lagi: 2^2 = 4 bakteri.",
          visual: "dots",
          value: "4"
        },
        {
          caption: "Pembelahan ketiga: 2^3 = 8 bakteri.",
          visual: "dots",
          value: "8"
        },
        {
          caption: "Jumlah bakteri tumbuh berlipat: 2, 4, 8, 16, ...",
          visual: "bars",
          value: "2,4,8,16"
        }
      ]
    },
    bank: [
      {
        q: "Hasil dari √25 × √16 adalah ...",
        options: [
          "21",
          "41",
          "19",
          "20"
        ],
        answer: 3,
        explain: "√25 × √16 = √400 = 20."
      },
      {
        q: "Hasil dari ³√64 adalah ...",
        options: [
          "5",
          "3",
          "6",
          "4"
        ],
        answer: 3,
        explain: "³√64 = 4 karena 4³ = 64."
      },
      {
        q: "Bentuk sederhana dari √27 adalah ...",
        options: [
          "3√4",
          "3√3",
          "2√3",
          "4√3"
        ],
        answer: 1,
        explain: "√27 = √(9 × 3) = 3√3."
      },
      {
        q: "Bentuk biasa dari 2,4 × 10^5 adalah ...",
        options: [
          "340.000",
          "2.400.000",
          "240.000",
          "24.000"
        ],
        answer: 2,
        explain: "2,4 × 10^5 = 240.000."
      },
      {
        q: "Hasil dari √100 : √25 adalah ...",
        options: [
          "3",
          "1",
          "2",
          "4"
        ],
        answer: 2,
        explain: "√100 : √25 = √4 = 2."
      },
      {
        q: "Hasil dari 3^4 × 3^2 adalah ...",
        options: [
          "2.187",
          "729",
          "6.561",
          "726"
        ],
        answer: 1,
        explain: "3^4 × 3^2 = 3^6 = 729."
      },
      {
        q: "Notasi ilmiah dari 960.000 adalah ...",
        options: [
          "9,6 × 10^6",
          "9,6 × 10^5",
          "1,6 × 10^5",
          "9,6 × 10^4"
        ],
        answer: 1,
        explain: "960.000 = 9,6 × 10^5."
      },
      {
        q: "Hasil dari 2^4 adalah ...",
        options: [
          "32",
          "81",
          "16",
          "8"
        ],
        answer: 2,
        explain: "2^4 = 2 × 2 × 2 × 2 = 16."
      },
      {
        q: "Nilai dari 36^(1/2) adalah ...",
        options: [
          "72",
          "18",
          "6",
          "7"
        ],
        answer: 2,
        explain: "36^(1/2) = √36 = 6."
      },
      {
        q: "Hasil dari (2^2)^3 adalah ...",
        options: [
          "64",
          "128",
          "32",
          "62"
        ],
        answer: 0,
        explain: "(2^2)^3 = 2^6 = 64."
      },
      {
        q: "Nilai dari 5^-2 adalah ...",
        options: [
          "25",
          "1/25",
          "1/5",
          "-25"
        ],
        answer: 1,
        explain: "5^-2 = 1/5^2 = 1/25."
      },
      {
        q: "Hasil dari √36 adalah ...",
        options: [
          "8",
          "7",
          "5",
          "6"
        ],
        answer: 3,
        explain: "√36 = 6 karena 6² = 36."
      },
      {
        q: "Hasil dari 7√5 + 4√5 adalah ...",
        options: [
          "28√5",
          "10√5",
          "11√6",
          "11√5"
        ],
        answer: 3,
        explain: "7√5 + 4√5 = 11√5."
      },
      {
        q: "Bentuk rasional dari 1/√5 adalah ...",
        options: [
          "√5",
          "5/√5",
          "√5/5",
          "1/5"
        ],
        answer: 2,
        explain: "1/√5 = √5/5 (kalikan pembilang dan penyebut dengan √5)."
      },
      {
        q: "Hasil dari √25 × √4 adalah ...",
        options: [
          "29",
          "9",
          "11",
          "10"
        ],
        answer: 3,
        explain: "√25 × √4 = √100 = 10."
      },
      {
        q: "Hasil dari ³√27 adalah ...",
        options: [
          "3",
          "5",
          "2",
          "4"
        ],
        answer: 0,
        explain: "³√27 = 3 karena 3³ = 27."
      },
      {
        q: "Bentuk sederhana dari √20 adalah ...",
        options: [
          "2√5",
          "3√5",
          "5√2",
          "2√6"
        ],
        answer: 0,
        explain: "√20 = √(4 × 5) = 2√5."
      },
      {
        q: "Bentuk biasa dari 7,3 × 10^5 adalah ...",
        options: [
          "830.000.0.000.000.001",
          "7.300.000",
          "730.000",
          "73.000"
        ],
        answer: 2,
        explain: "7,3 × 10^5 = 730.000."
      },
      {
        q: "Hasil dari √256 : √64 adalah ...",
        options: [
          "2",
          "1",
          "3",
          "4"
        ],
        answer: 0,
        explain: "√256 : √64 = √4 = 2."
      },
      {
        q: "Hasil dari 2^2 × 2^4 adalah ...",
        options: [
          "62",
          "64",
          "128",
          "256"
        ],
        answer: 1,
        explain: "2^2 × 2^4 = 2^6 = 64."
      },
      {
        q: "Notasi ilmiah dari 25.000 adalah ...",
        options: [
          "2,5 × 10^5",
          "2,5 × 10^4",
          "1,5 × 10^4",
          "2,5 × 10^3"
        ],
        answer: 1,
        explain: "25.000 = 2,5 × 10^4."
      },
      {
        q: "Hasil dari 5^4 adalah ...",
        options: [
          "20",
          "625",
          "1.296",
          "3.125"
        ],
        answer: 1,
        explain: "5^4 = 5 × 5 × 5 × 5 = 625."
      },
      {
        q: "Nilai dari 4^(1/2) adalah ...",
        options: [
          "8",
          "1",
          "3",
          "2"
        ],
        answer: 3,
        explain: "4^(1/2) = √4 = 2."
      },
      {
        q: "Nilai dari 2^-3 adalah ...",
        options: [
          "1/8",
          "-8",
          "8",
          "1/2"
        ],
        answer: 0,
        explain: "2^-3 = 1/2^3 = 1/8."
      },
      {
        q: "Hasil dari √169 adalah ...",
        options: [
          "15",
          "13",
          "14",
          "12"
        ],
        answer: 1,
        explain: "√169 = 13 karena 13² = 169."
      },
      {
        q: "Hasil dari 5√2 + 5√2 adalah ...",
        options: [
          "25√2",
          "9√2",
          "10√3",
          "10√2"
        ],
        answer: 3,
        explain: "5√2 + 5√2 = 10√2."
      },
      {
        q: "Bentuk rasional dari 1/√2 adalah ...",
        options: [
          "√2",
          "2/√2",
          "√2/2",
          "1/2"
        ],
        answer: 2,
        explain: "1/√2 = √2/2 (kalikan pembilang dan penyebut dengan √2)."
      },
      {
        q: "Hasil dari √16 × √4 adalah ...",
        options: [
          "8",
          "9",
          "20",
          "7"
        ],
        answer: 0,
        explain: "√16 × √4 = √64 = 8."
      },
      {
        q: "Hasil dari ³√8 adalah ...",
        options: [
          "3",
          "2",
          "1",
          "4"
        ],
        answer: 1,
        explain: "³√8 = 2 karena 2³ = 8."
      },
      {
        q: "Bentuk sederhana dari √80 adalah ...",
        options: [
          "5√4",
          "4√6",
          "4√5",
          "5√5"
        ],
        answer: 2,
        explain: "√80 = √(16 × 5) = 4√5."
      },
      {
        q: "Bentuk biasa dari 4,2 × 10^4 adalah ...",
        options: [
          "420.000",
          "52.000",
          "42.000",
          "4.200"
        ],
        answer: 2,
        explain: "4,2 × 10^4 = 42.000."
      },
      {
        q: "Hasil dari √36 : √4 adalah ...",
        options: [
          "2",
          "9",
          "3",
          "4"
        ],
        answer: 2,
        explain: "√36 : √4 = √9 = 3."
      },
      {
        q: "Hasil dari 5^2 × 5^4 adalah ...",
        options: [
          "15.620",
          "390.625",
          "78.125",
          "15.625"
        ],
        answer: 3,
        explain: "5^2 × 5^4 = 5^6 = 15.625."
      },
      {
        q: "Notasi ilmiah dari 125.000 adalah ...",
        options: [
          "1,25 × 10^5",
          "1,25 × 10^6",
          "2,25 × 10^5",
          "1,25 × 10^4"
        ],
        answer: 0,
        explain: "125.000 = 1,25 × 10^5."
      },
      {
        q: "Hasil dari 6^3 adalah ...",
        options: [
          "343",
          "216",
          "18",
          "1.296"
        ],
        answer: 1,
        explain: "6^3 = 6 × 6 × 6 = 216."
      },
      {
        q: "Hasil dari √400 adalah ...",
        options: [
          "22",
          "20",
          "19",
          "21"
        ],
        answer: 1,
        explain: "√400 = 20 karena 20² = 400."
      },
      {
        q: "Hasil dari 5√3 + 2√3 adalah ...",
        options: [
          "7√4",
          "6√3",
          "10√3",
          "7√3"
        ],
        answer: 3,
        explain: "5√3 + 2√3 = 7√3."
      },
      {
        q: "Hasil dari √4 × √4 adalah ...",
        options: [
          "4",
          "5",
          "3",
          "8"
        ],
        answer: 0,
        explain: "√4 × √4 = √16 = 4."
      },
      {
        q: "Hasil dari ³√216 adalah ...",
        options: [
          "6",
          "8",
          "5",
          "7"
        ],
        answer: 0,
        explain: "³√216 = 6 karena 6³ = 216."
      },
      {
        q: "Bentuk sederhana dari √32 adalah ...",
        options: [
          "4√3",
          "2√4",
          "5√2",
          "4√2"
        ],
        answer: 3,
        explain: "√32 = √(16 × 2) = 4√2."
      },
      {
        q: "Bentuk biasa dari 1,5 × 10^4 adalah ...",
        options: [
          "15.000",
          "1.500",
          "25.000",
          "150.000"
        ],
        answer: 0,
        explain: "1,5 × 10^4 = 15.000."
      },
      {
        q: "Hasil dari √16 : √4 adalah ...",
        options: [
          "3",
          "4",
          "1",
          "2"
        ],
        answer: 3,
        explain: "√16 : √4 = √4 = 2."
      },
      {
        q: "Hasil dari 3^3 adalah ...",
        options: [
          "9",
          "27",
          "64",
          "81"
        ],
        answer: 1,
        explain: "3^3 = 3 × 3 × 3 = 27."
      },
      {
        q: "Nilai dari 25^(1/2) adalah ...",
        options: [
          "50",
          "12.5",
          "5",
          "6"
        ],
        answer: 2,
        explain: "25^(1/2) = √25 = 5."
      },
      {
        q: "Hasil dari (2^3)^3 adalah ...",
        options: [
          "512",
          "1.024",
          "510",
          "64"
        ],
        answer: 0,
        explain: "(2^3)^3 = 2^9 = 512."
      },
      {
        q: "Nilai dari 3^-2 adalah ...",
        options: [
          "1/3",
          "-9",
          "9",
          "1/9"
        ],
        answer: 3,
        explain: "3^-2 = 1/3^2 = 1/9."
      },
      {
        q: "Hasil dari √289 adalah ...",
        options: [
          "16",
          "19",
          "18",
          "17"
        ],
        answer: 3,
        explain: "√289 = 17 karena 17² = 289."
      },
      {
        q: "Hasil dari 2√3 + 6√3 adalah ...",
        options: [
          "12√3",
          "7√3",
          "8√4",
          "8√3"
        ],
        answer: 3,
        explain: "2√3 + 6√3 = 8√3."
      },
      {
        q: "Bentuk rasional dari 1/√3 adalah ...",
        options: [
          "3/√3",
          "√3/3",
          "1/3",
          "√3"
        ],
        answer: 1,
        explain: "1/√3 = √3/3 (kalikan pembilang dan penyebut dengan √3)."
      },
      {
        q: "Hasil dari √9 × √16 adalah ...",
        options: [
          "11",
          "25",
          "12",
          "13"
        ],
        answer: 2,
        explain: "√9 × √16 = √144 = 12."
      }
    ]
  },
  {
    id: "mat-smp9-kuadrat",
    title: "Persamaan & Fungsi Kuadrat",
    summary: "Menyelesaikan persamaan kuadrat, memakai diskriminan, dan membaca grafik parabola beserta titik puncaknya.",
    material: [
      {
        heading: "Bentuk Umum Persamaan Kuadrat",
        points: [
          "Persamaan kuadrat berbentuk ax² + bx + c = 0 dengan a ≠ 0.",
          "a adalah koefisien x², b koefisien x, dan c konstanta. Contoh: pada 2x² - 5x + 3 = 0, a = 2, b = -5, c = 3.",
          "Akar persamaan kuadrat adalah nilai x yang membuat persamaan bernilai nol.",
          "Persamaan kuadrat paling banyak mempunyai dua akar."
        ]
      },
      {
        heading: "Menyelesaikan dengan Faktorisasi",
        points: [
          "x² + bx + c = (x + p)(x + q) bila p + q = b dan p × q = c.",
          "Akar-akarnya x = -p atau x = -q. Contoh: x² + 5x + 6 = 0 menjadi (x + 2)(x + 3) = 0, jadi x = -2 atau x = -3.",
          "Bila bentuknya x² - bx + c, cari dua bilangan positif yang jumlahnya b dan kalinya c.",
          "Bila c negatif, kedua faktor berbeda tanda."
        ]
      },
      {
        heading: "Diskriminan",
        points: [
          "Diskriminan D = b² - 4ac menentukan jenis akar persamaan kuadrat.",
          "D > 0: dua akar real berbeda. Contoh: x² - 5x + 6 = 0 mempunyai D = 1.",
          "D = 0: satu akar real kembar. Contoh: x² - 6x + 9 = 0 mempunyai D = 0.",
          "D < 0: tidak ada akar real. Contoh: x² + x + 1 = 0 mempunyai D = -3."
        ]
      },
      {
        heading: "Jumlah dan Hasil Kali Akar",
        points: [
          "Bila x1 dan x2 akar-akar ax² + bx + c = 0, maka x1 + x2 = -b/a.",
          "Hasil kalinya x1 · x2 = c/a.",
          "Contoh: pada 3x² - 12x + 5 = 0, jumlah akarnya 12/3 = 4 dan hasil kalinya 5/3.",
          "Rumus ini cepat dipakai tanpa harus memfaktorkan dulu."
        ]
      },
      {
        heading: "Fungsi Kuadrat dan Grafiknya",
        points: [
          "Fungsi kuadrat f(x) = ax² + bx + c grafiknya berbentuk parabola.",
          "Bila a > 0 parabola membuka ke atas (punya nilai minimum); bila a < 0 membuka ke bawah (punya nilai maksimum).",
          "Titik puncak ada pada x_p = -b/(2a), dan y_p = f(x_p).",
          "Garis x = -b/(2a) adalah sumbu simetri parabola."
        ]
      }
    ],
    examples: [
      {
        q: "Contoh: Tentukan akar-akar x² - 5x + 6 = 0.",
        steps: [
          "Cari dua bilangan yang jumlahnya 5 dan hasil kalinya 6: 2 dan 3.",
          "x² - 5x + 6 = (x - 2)(x - 3) = 0.",
          "Jadi x = 2 atau x = 3."
        ],
        answer: "2 atau 3"
      },
      {
        q: "Contoh: Hitung diskriminan 2x² - 4x - 6 = 0.",
        steps: [
          "a = 2, b = -4, c = -6.",
          "D = b² - 4ac = (-4)² - 4 × 2 × (-6) = 16 + 48 = 64.",
          "D > 0, jadi ada dua akar real berbeda."
        ],
        answer: "64"
      },
      {
        q: "Contoh: Tentukan titik puncak f(x) = x² - 4x + 3.",
        steps: [
          "x_p = -b/(2a) = -(-4)/(2 × 1) = 2.",
          "y_p = f(2) = 2² - 4 × 2 + 3 = 4 - 8 + 3 = -1.",
          "Titik puncaknya (2, -1)."
        ],
        answer: "(2, -1)"
      }
    ],
    practice: [
      {
        q: "Akar-akar persamaan x² + 7x + 12 = 0 adalah ...",
        options: [
          "-3 dan -4",
          "3 dan 4",
          "-2 dan -6",
          "2 dan 6"
        ],
        answer: 0,
        explain: "x² + 7x + 12 = (x + 3)(x + 4) = 0, jadi x = -3 atau x = -4."
      },
      {
        q: "Diskriminan dari x² - 6x + 9 = 0 adalah ...",
        options: [
          "0",
          "36",
          "-36",
          "12"
        ],
        answer: 0,
        explain: "D = (-6)² - 4 × 1 × 9 = 36 - 36 = 0."
      },
      {
        q: "Jumlah akar-akar persamaan 3x² - 12x + 5 = 0 adalah ...",
        options: [
          "4",
          "-4",
          "12",
          "5/3"
        ],
        answer: 0,
        explain: "Jumlah akar = -b/a = -(-12)/3 = 4."
      },
      {
        q: "Grafik fungsi f(x) = -x² + 2x + 3 membuka ke ...",
        options: [
          "Atas",
          "Bawah",
          "Kanan",
          "Kiri"
        ],
        answer: 1,
        explain: "a = -1 < 0, jadi parabola membuka ke bawah."
      },
      {
        q: "Nilai f(2) untuk f(x) = x² - 3x + 2 adalah ...",
        options: [
          "0",
          "2",
          "4",
          "-2"
        ],
        answer: 0,
        explain: "f(2) = 2² - 3 × 2 + 2 = 4 - 6 + 2 = 0."
      }
    ],
    quickTips: [
      "D = b² - 4ac — D > 0 dua akar, D = 0 kembar, D < 0 tak ada akar real.",
      "x1 + x2 = -b/a dan x1 · x2 = c/a — cepat tanpa memfaktorkan.",
      "Titik puncak: x_p = -b/(2a), lalu hitung y_p = f(x_p).",
      "Faktorkan: cari dua bilangan yang jumlahnya b dan kalinya c."
    ],
    animation: {
      title: "Parabola Melengkung",
      story: "Sebuah bola dilempar ke udara. Lintasan bola membentuk parabola: naik, mencapai titik tertinggi, lalu turun kembali.",
      frames: [
        {
          caption: "Lintasan y = x² - 4 memotong sumbu X di x = -2 dan x = 2.",
          visual: "parabola",
          value: "1,0,-4"
        },
        {
          caption: "Parabola y = x² - 4x + 3 mempunyai titik puncak (2, -1).",
          visual: "parabola",
          value: "1,-4,3"
        },
        {
          caption: "Titik puncak parabola itu ada di (2, -1).",
          visual: "coordinate",
          value: "2,-1"
        },
        {
          caption: "Parabola memotong sumbu Y di (0, 3) dan titik puncaknya (2, -1).",
          visual: "coordinate",
          value: "0,3;2,-1"
        }
      ]
    },
    bank: [
      {
        q: "Bentuk kuadrat sempurna dari x² + 6x - 1 adalah ...",
        options: [
          "(x + 3)² + 10",
          "(x + 3)² - 10",
          "(x + 3)² - 8",
          "(x - 3)² - 10"
        ],
        answer: 1,
        explain: "x² + 6x - 1 = (x + 3)² - 10."
      },
      {
        q: "Sumbu simetri grafik f(x) = x² - 4x + 5 adalah x = ...",
        options: [
          "4",
          "-4",
          "2",
          "-2"
        ],
        answer: 2,
        explain: "Sumbu simetri x = -b/(2a) = 2."
      },
      {
        q: "Akar-akar persamaan x² + 8x + 12 = 0 adalah ...",
        options: [
          "-2 dan 6",
          "2 dan 6",
          "-2 dan -6",
          "-6 dan -3"
        ],
        answer: 2,
        explain: "x² + 8x + 12 = 0 difaktorkan menjadi (x + 2)(x + 6) = 0, jadi x = -2 atau -6."
      },
      {
        q: "Titik puncak fungsi f(x) = x² - 6x - 2 berada pada x = ...",
        options: [
          "-6",
          "6",
          "-3",
          "3"
        ],
        answer: 3,
        explain: "x_p = -b/(2a) = 3."
      },
      {
        q: "Persamaan kuadrat yang akar-akarnya 2 dan -4 adalah ...",
        options: [
          "x² - 2x - 8 = 0",
          "x² + 2x - 8 = 0",
          "x² + 2x + 8 = 0",
          "x² - 2x + 8 = 0"
        ],
        answer: 1,
        explain: "Dari (x - 2)(x - -4) = 0 diperoleh x² + 2x - 8 = 0."
      },
      {
        q: "Jumlah akar-akar persamaan x² - 9x + 4 = 0 adalah ...",
        options: [
          "-4",
          "4",
          "-9",
          "9"
        ],
        answer: 3,
        explain: "Jumlah akar = -b/a = 9."
      },
      {
        q: "Akar-akar persamaan x² = 225 adalah ...",
        options: [
          "-15 saja",
          "15 saja",
          "15 atau 16",
          "15 atau -15"
        ],
        answer: 3,
        explain: "x² = 225 berarti x = 15 atau x = -15."
      },
      {
        q: "Grafik fungsi f(x) = -2x² - 4x + 1 membuka ke ...",
        options: [
          "Atas",
          "Kiri",
          "Bawah",
          "Kanan"
        ],
        answer: 2,
        explain: "a = -2 < 0, jadi parabola membuka ke bawah."
      },
      {
        q: "Nilai f(-2) untuk f(x) = x² - 5x adalah ...",
        options: [
          "15",
          "14",
          "16",
          "13"
        ],
        answer: 1,
        explain: "f(-2) = 1 × (-2)² + 10 + 0 = 14."
      },
      {
        q: "Diskriminan dari 3x² + 5x - 2 = 0 adalah ...",
        options: [
          "1",
          "37",
          "61",
          "49"
        ],
        answer: 3,
        explain: "D = b² - 4ac = (5)² - 4 × 3 × (-2) = 49."
      },
      {
        q: "Banyaknya akar real dari 2x² - 9x + 7 = 0 adalah ...",
        options: [
          "Satu akar real kembar",
          "Tak berhingga banyak akar",
          "Tidak ada akar real",
          "Dua akar real berbeda"
        ],
        answer: 3,
        explain: "D = (-9)² - 4 × 2 × (7) = 25, jadi dua akar real berbeda."
      },
      {
        q: "Titik puncak fungsi f(x) = x² - 2x - 4 adalah ...",
        options: [
          "(1, 5)",
          "(-1, 5)",
          "(-1, -5)",
          "(1, -5)"
        ],
        answer: 3,
        explain: "x_p = -b/(2a) = 1, y_p = f(1) = -5, jadi titik puncaknya (1, -5)."
      },
      {
        q: "Hasil kali akar-akar persamaan 3x² - 5x + 3 = 0 adalah ...",
        options: [
          "-1,67",
          "-1",
          "1,67",
          "1"
        ],
        answer: 3,
        explain: "Hasil kali akar = c/a = 1."
      },
      {
        q: "Bentuk kuadrat sempurna dari x² + 8x - 5 adalah ...",
        options: [
          "(x + 4)² - 21",
          "(x + 4)² - 19",
          "(x - 4)² - 21",
          "(x + 4)² + 21"
        ],
        answer: 0,
        explain: "x² + 8x - 5 = (x + 4)² - 21."
      },
      {
        q: "Sumbu simetri grafik f(x) = 2x² - 4x + 3 adalah x = ...",
        options: [
          "1",
          "-1",
          "2",
          "-2"
        ],
        answer: 0,
        explain: "Sumbu simetri x = -b/(2a) = 1."
      },
      {
        q: "Akar-akar persamaan x² + x - 72 = 0 adalah ...",
        options: [
          "8 dan -9",
          "8 dan -10",
          "-8 dan 9",
          "8 dan 9"
        ],
        answer: 0,
        explain: "x² + x - 72 = 0 difaktorkan menjadi (x - 8)(x + 9) = 0, jadi x = 8 atau -9."
      },
      {
        q: "Titik puncak fungsi f(x) = x² - 4x - 4 berada pada x = ...",
        options: [
          "4",
          "-2",
          "-4",
          "2"
        ],
        answer: 3,
        explain: "x_p = -b/(2a) = 2."
      },
      {
        q: "Persamaan kuadrat yang akar-akarnya 3 dan 4 adalah ...",
        options: [
          "x² + 7x + 12 = 0",
          "x² - 7x + 12 = 0",
          "x² + 7x - 12 = 0",
          "x² - 7x - 12 = 0"
        ],
        answer: 1,
        explain: "Dari (x - 3)(x - 4) = 0 diperoleh x² - 7x + 12 = 0."
      },
      {
        q: "Jika x1 dan x2 akar-akar persamaan x² - 7x - 1 = 0, nilai x1² + x2² adalah ...",
        options: [
          "50",
          "53",
          "51",
          "47"
        ],
        answer: 2,
        explain: "x1² + x2² = (x1 + x2)² - 2x1x2 = 7² - 2 × (-1) = 51."
      },
      {
        q: "Jumlah akar-akar persamaan 2x² - 4x + 5 = 0 adalah ...",
        options: [
          "2",
          "2,5",
          "-2",
          "-2,5"
        ],
        answer: 0,
        explain: "Jumlah akar = -b/a = 2."
      },
      {
        q: "Akar-akar persamaan x² = 100 adalah ...",
        options: [
          "10 saja",
          "-10 saja",
          "10 atau -10",
          "10 atau 11"
        ],
        answer: 2,
        explain: "x² = 100 berarti x = 10 atau x = -10."
      },
      {
        q: "Grafik fungsi f(x) = 3x² - 2x - 4 membuka ke ...",
        options: [
          "Atas",
          "Kanan",
          "Kiri",
          "Bawah"
        ],
        answer: 0,
        explain: "a = 3 > 0, jadi parabola membuka ke atas."
      },
      {
        q: "Nilai f(-2) untuk f(x) = 2x² - 2x + 1 adalah ...",
        options: [
          "12",
          "14",
          "15",
          "13"
        ],
        answer: 3,
        explain: "f(-2) = 2 × (-2)² + 4 + 1 = 13."
      },
      {
        q: "Diskriminan dari 2x² + 5x + 4 = 0 adalah ...",
        options: [
          "57",
          "-7",
          "-15",
          "1"
        ],
        answer: 1,
        explain: "D = b² - 4ac = (5)² - 4 × 2 × (4) = -7."
      },
      {
        q: "Banyaknya akar real dari x² - 2x - 2 = 0 adalah ...",
        options: [
          "Tak berhingga banyak akar",
          "Tidak ada akar real",
          "Satu akar real kembar",
          "Dua akar real berbeda"
        ],
        answer: 3,
        explain: "D = (-2)² - 4 × 1 × (-2) = 12, jadi dua akar real berbeda."
      },
      {
        q: "Titik puncak fungsi f(x) = x² + 6x + 3 adalah ...",
        options: [
          "(3, 6)",
          "(-3, -6)",
          "(3, -6)",
          "(-3, 6)"
        ],
        answer: 1,
        explain: "x_p = -b/(2a) = -3, y_p = f(-3) = -6, jadi titik puncaknya (-3, -6)."
      },
      {
        q: "Hasil kali akar-akar persamaan 2x² - 4x - 2 = 0 adalah ...",
        options: [
          "2",
          "1",
          "-1",
          "-2"
        ],
        answer: 2,
        explain: "Hasil kali akar = c/a = -1."
      },
      {
        q: "Bentuk kuadrat sempurna dari x² + 4x + 6 adalah ...",
        options: [
          "(x + 2)² + 2",
          "(x + 2)² + 4",
          "(x + 2)² - 2",
          "(x - 2)² + 2"
        ],
        answer: 0,
        explain: "x² + 4x + 6 = (x + 2)² + 2."
      },
      {
        q: "Sumbu simetri grafik f(x) = 2x² - 4x adalah x = ...",
        options: [
          "2",
          "-2",
          "-1",
          "1"
        ],
        answer: 3,
        explain: "Sumbu simetri x = -b/(2a) = 1."
      },
      {
        q: "Akar-akar persamaan x² - 2x - 35 = 0 adalah ...",
        options: [
          "-5 dan -7",
          "-5 dan 7",
          "-5 dan 8",
          "5 dan -7"
        ],
        answer: 1,
        explain: "x² - 2x - 35 = 0 difaktorkan menjadi (x + 5)(x - 7) = 0, jadi x = -5 atau 7."
      },
      {
        q: "Titik puncak fungsi f(x) = x² + 6x berada pada x = ...",
        options: [
          "-3",
          "6",
          "-6",
          "3"
        ],
        answer: 0,
        explain: "x_p = -b/(2a) = -3."
      },
      {
        q: "Persamaan kuadrat yang akar-akarnya -2 dan -4 adalah ...",
        options: [
          "x² + 6x - 8 = 0",
          "x² - 6x + 8 = 0",
          "x² + 6x + 8 = 0",
          "x² - 6x - 8 = 0"
        ],
        answer: 2,
        explain: "Dari (x - -2)(x - -4) = 0 diperoleh x² + 6x + 8 = 0."
      },
      {
        q: "Jika x1 dan x2 akar-akar persamaan x² - 6x + 4 = 0, nilai x1² + x2² adalah ...",
        options: [
          "32",
          "44",
          "28",
          "30"
        ],
        answer: 2,
        explain: "x1² + x2² = (x1 + x2)² - 2x1x2 = 6² - 2 × (4) = 28."
      },
      {
        q: "Jumlah akar-akar persamaan x² + 4x - 6 = 0 adalah ...",
        options: [
          "4",
          "-4",
          "-6",
          "6"
        ],
        answer: 1,
        explain: "Jumlah akar = -b/a = -4."
      },
      {
        q: "Akar-akar persamaan x² = 16 adalah ...",
        options: [
          "4 atau 5",
          "-4 saja",
          "4 saja",
          "4 atau -4"
        ],
        answer: 3,
        explain: "x² = 16 berarti x = 4 atau x = -4."
      },
      {
        q: "Grafik fungsi f(x) = -3x² + 3x - 3 membuka ke ...",
        options: [
          "Kiri",
          "Atas",
          "Bawah",
          "Kanan"
        ],
        answer: 2,
        explain: "a = -3 < 0, jadi parabola membuka ke bawah."
      },
      {
        q: "Nilai f(2) untuk f(x) = 2x² - 3x + 4 adalah ...",
        options: [
          "8",
          "5",
          "6",
          "7"
        ],
        answer: 2,
        explain: "f(2) = 2 × (2)² - 6 + 4 = 6."
      },
      {
        q: "Diskriminan dari x² + x - 3 = 0 adalah ...",
        options: [
          "13",
          "17",
          "9",
          "-11"
        ],
        answer: 0,
        explain: "D = b² - 4ac = (1)² - 4 × 1 × (-3) = 13."
      },
      {
        q: "Banyaknya akar real dari 2x² - 8x + 4 = 0 adalah ...",
        options: [
          "Dua akar real berbeda",
          "Tak berhingga banyak akar",
          "Tidak ada akar real",
          "Satu akar real kembar"
        ],
        answer: 0,
        explain: "D = (-8)² - 4 × 2 × (4) = 32, jadi dua akar real berbeda."
      },
      {
        q: "Titik puncak fungsi f(x) = x² + 6x adalah ...",
        options: [
          "(-3, -9)",
          "(3, 9)",
          "(3, -9)",
          "(-3, 9)"
        ],
        answer: 0,
        explain: "x_p = -b/(2a) = -3, y_p = f(-3) = -9, jadi titik puncaknya (-3, -9)."
      },
      {
        q: "Bentuk kuadrat sempurna dari x² - 6x + 6 adalah ...",
        options: [
          "(x + 3)² - 3",
          "(x - 3)² - 1",
          "(x - 3)² + 3",
          "(x - 3)² - 3"
        ],
        answer: 3,
        explain: "x² - 6x + 6 = (x - 3)² - 3."
      },
      {
        q: "Sumbu simetri grafik f(x) = 2x² - 4x + 4 adalah x = ...",
        options: [
          "-2",
          "2",
          "1",
          "-1"
        ],
        answer: 2,
        explain: "Sumbu simetri x = -b/(2a) = 1."
      },
      {
        q: "Akar-akar persamaan x² - 15x + 56 = 0 adalah ...",
        options: [
          "7 dan -8",
          "-7 dan -8",
          "8 dan 8",
          "7 dan 8"
        ],
        answer: 3,
        explain: "x² - 15x + 56 = 0 difaktorkan menjadi (x - 7)(x - 8) = 0, jadi x = 7 atau 8."
      },
      {
        q: "Titik puncak fungsi f(x) = 2x² + 4x - 5 berada pada x = ...",
        options: [
          "-2",
          "2",
          "1",
          "-1"
        ],
        answer: 3,
        explain: "x_p = -b/(2a) = -1."
      },
      {
        q: "Persamaan kuadrat yang akar-akarnya -4 dan 2 adalah ...",
        options: [
          "x² + 2x - 8 = 0",
          "x² - 2x - 8 = 0",
          "x² + 2x + 8 = 0",
          "x² - 2x + 8 = 0"
        ],
        answer: 0,
        explain: "Dari (x - -4)(x - 2) = 0 diperoleh x² + 2x - 8 = 0."
      },
      {
        q: "Jika x1 dan x2 akar-akar persamaan x² - 5x + 4 = 0, nilai x1² + x2² adalah ...",
        options: [
          "17",
          "33",
          "21",
          "19"
        ],
        answer: 0,
        explain: "x1² + x2² = (x1 + x2)² - 2x1x2 = 5² - 2 × (4) = 17."
      },
      {
        q: "Jumlah akar-akar persamaan x² + 9x - 1 = 0 adalah ...",
        options: [
          "-9",
          "-1",
          "9",
          "1"
        ],
        answer: 0,
        explain: "Jumlah akar = -b/a = -9."
      },
      {
        q: "Grafik fungsi f(x) = x² - 3 membuka ke ...",
        options: [
          "Kiri",
          "Atas",
          "Kanan",
          "Bawah"
        ],
        answer: 1,
        explain: "a = 1 > 0, jadi parabola membuka ke atas."
      },
      {
        q: "Nilai f(3) untuk f(x) = x² - x + 3 adalah ...",
        options: [
          "9",
          "8",
          "11",
          "10"
        ],
        answer: 0,
        explain: "f(3) = 1 × (3)² - 3 + 3 = 9."
      },
      {
        q: "Diskriminan dari x² + x + 3 = 0 adalah ...",
        options: [
          "-15",
          "-7",
          "-11",
          "13"
        ],
        answer: 2,
        explain: "D = b² - 4ac = (1)² - 4 × 1 × (3) = -11."
      }
    ]
  },
  {
    id: "mat-smp9-transformasi",
    title: "Transformasi Geometri",
    summary: "Memindahkan titik dan bangun dengan translasi, refleksi, rotasi, dan dilatasi pada bidang koordinat.",
    material: [
      {
        heading: "Translasi (Pergeseran)",
        points: [
          "Translasi menggeser titik (x, y) sejauh (a, b) menjadi (x + a, y + b).",
          "a > 0 berarti geser ke kanan, a < 0 ke kiri; b > 0 ke atas, b < 0 ke bawah.",
          "Contoh: titik (3, 5) digeser (2, -3) menjadi (5, 2).",
          "Translasi tidak mengubah bentuk dan ukuran bangun."
        ]
      },
      {
        heading: "Refleksi (Pencerminan)",
        points: [
          "Terhadap sumbu X: (x, y) → (x, -y). Terhadap sumbu Y: (x, y) → (-x, y).",
          "Terhadap garis y = x: (x, y) → (y, x). Terhadap garis y = -x: (x, y) → (-y, -x).",
          "Terhadap titik asal O: (x, y) → (-x, -y).",
          "Terhadap garis x = h: (x, y) → (2h - x, y). Terhadap garis y = k: (x, y) → (x, 2k - y)."
        ]
      },
      {
        heading: "Rotasi (Perputaran)",
        points: [
          "Rotasi memutar titik terhadap pusat O(0, 0) sebesar sudut tertentu.",
          "90° berlawanan arah jarum jam: (x, y) → (-y, x).",
          "90° searah jarum jam: (x, y) → (y, -x). 180°: (x, y) → (-x, -y).",
          "270° berlawanan arah jarum jam sama dengan 90° searah jarum jam: (x, y) → (y, -x)."
        ]
      },
      {
        heading: "Dilatasi (Perkalian)",
        points: [
          "Dilatasi dengan pusat O dan faktor skala k memetakan (x, y) menjadi (kx, ky).",
          "k > 1: bangun diperbesar. 0 < k < 1: bangun diperkecil.",
          "k negatif: bangun berbalik arah terhadap pusat.",
          "Dilatasi mengubah ukuran, tetapi bentuknya tetap sama (sebangun)."
        ]
      },
      {
        heading: "Komposisi Transformasi",
        points: [
          "Komposisi berarti melakukan dua transformasi berurutan: bayangan dari bayangan.",
          "Urutan penting: translasi lalu refleksi hasilnya bisa berbeda dengan refleksi lalu translasi.",
          "Contoh: titik (2, 3) digeser (1, 0) menjadi (3, 3), lalu dicerminkan terhadap sumbu X menjadi (3, -3).",
          "Untuk bangun, transformasikan setiap titik sudutnya satu per satu."
        ]
      }
    ],
    examples: [
      {
        q: "Contoh: Titik A(3, 5) digeser 2 satuan ke kanan dan 3 satuan ke bawah. Tentukan bayangannya.",
        steps: [
          "Geser ke kanan 2: x' = 3 + 2 = 5.",
          "Geser ke bawah 3: y' = 5 - 3 = 2.",
          "Bayangannya A'(5, 2)."
        ],
        answer: "(5, 2)"
      },
      {
        q: "Contoh: Tentukan bayangan titik B(-2, 4) jika dicerminkan terhadap sumbu Y.",
        steps: [
          "Rumus cermin sumbu Y: (x, y) → (-x, y).",
          "B(-2, 4) menjadi B'(2, 4)."
        ],
        answer: "(2, 4)"
      },
      {
        q: "Contoh: Titik C(2, 1) dirotasi 90° berlawanan arah jarum jam terhadap titik O. Tentukan bayangannya.",
        steps: [
          "Rumus rotasi 90° berlawanan jarum jam: (x, y) → (-y, x).",
          "C(2, 1) menjadi C'(-1, 2)."
        ],
        answer: "(-1, 2)"
      }
    ],
    practice: [
      {
        q: "Titik (4, -3) digeser oleh (2, 5) menjadi ...",
        options: [
          "(6, 2)",
          "(2, -8)",
          "(6, -8)",
          "(2, 2)"
        ],
        answer: 0,
        explain: "(4 + 2, -3 + 5) = (6, 2)."
      },
      {
        q: "Bayangan titik (3, -2) jika dicerminkan terhadap sumbu X adalah ...",
        options: [
          "(3, 2)",
          "(-3, -2)",
          "(-3, 2)",
          "(3, -2)"
        ],
        answer: 0,
        explain: "Cermin sumbu X: (x, y) → (x, -y), jadi (3, -2) menjadi (3, 2)."
      },
      {
        q: "Titik (-1, 5) dirotasi 180° terhadap titik O menjadi ...",
        options: [
          "(1, -5)",
          "(-1, -5)",
          "(5, 1)",
          "(1, 5)"
        ],
        answer: 0,
        explain: "Rotasi 180°: (x, y) → (-x, -y), jadi (-1, 5) menjadi (1, -5)."
      },
      {
        q: "Titik (2, 3) didilatasi dengan faktor skala 3 terhadap titik O menjadi ...",
        options: [
          "(6, 9)",
          "(5, 6)",
          "(6, 3)",
          "(2, 9)"
        ],
        answer: 0,
        explain: "Dilatasi k = 3: (2 × 3, 3 × 3) = (6, 9)."
      },
      {
        q: "Bayangan titik (5, 1) jika dicerminkan terhadap garis y = x adalah ...",
        options: [
          "(1, 5)",
          "(-5, -1)",
          "(5, -1)",
          "(-1, 5)"
        ],
        answer: 0,
        explain: "Cermin garis y = x: (x, y) → (y, x), jadi (5, 1) menjadi (1, 5)."
      }
    ],
    quickTips: [
      "Translasi: (x + a, y + b) — tambah langsung.",
      "Cermin sumbu X: y berubah tanda; sumbu Y: x berubah tanda.",
      "Rotasi 90° berlawanan jarum jam: (x, y) → (-y, x).",
      "Dilatasi pusat O: kalikan kedua koordinat dengan k."
    ],
    animation: {
      title: "Titik Berpindah",
      story: "Sebuah robot bergerak di peta koordinat: bergeser, bercermin, lalu berputar. Setiap langkahnya bisa dihitung dengan rumus transformasi.",
      frames: [
        {
          caption: "Robot mula-mula di titik (2, 3).",
          visual: "coordinate",
          value: "2,3"
        },
        {
          caption: "Robot bergeser 3 satuan ke kanan menjadi (5, 3).",
          visual: "coordinate",
          value: "2,3;5,3"
        },
        {
          caption: "Robot bercermin terhadap sumbu Y menjadi (-5, 3).",
          visual: "coordinate",
          value: "5,3;-5,3"
        },
        {
          caption: "Robot dirotasi 180° terhadap titik O menjadi (5, -3).",
          visual: "coordinate",
          value: "-5,3;5,-3"
        }
      ]
    },
    bank: [
      {
        q: "Bayangan titik (-4, 2) jika dicerminkan terhadap titik asal O adalah ...",
        options: [
          "(4, 2)",
          "(-4, 2)",
          "(-4, -2)",
          "(4, -2)"
        ],
        answer: 3,
        explain: "Cermin titik asal: (x, y) → (-x, -y), jadi (-4, 2) menjadi (4, -2)."
      },
      {
        q: "Titik (1, 3) didilatasi dengan faktor skala 3 terhadap titik O menjadi ...",
        options: [
          "(4, 6)",
          "(3, 9)",
          "(-2, 0)",
          "(3, 3)"
        ],
        answer: 1,
        explain: "Dilatasi k = 3: (3 × 1, 3 × 3) = (3, 9)."
      },
      {
        q: "Bayangan titik (3, 0) jika dicerminkan terhadap garis y = -x adalah ...",
        options: [
          "(3, 0)",
          "(-3, 0)",
          "(0, -3)",
          "(0, 3)"
        ],
        answer: 2,
        explain: "Cermin garis y = -x: (x, y) → (-y, -x), jadi (3, 0) menjadi (0, -3)."
      },
      {
        q: "Titik (3, -2) dirotasi 90° searah jarum jam terhadap titik O menjadi ...",
        options: [
          "(3, -2)",
          "(-3, 2)",
          "(2, 3)",
          "(-2, -3)"
        ],
        answer: 3,
        explain: "Rotasi 90° searah jarum jam: (x, y) → (y, -x), jadi (3, -2) menjadi (-2, -3)."
      },
      {
        q: "Titik (-2, 2) didilatasi dengan faktor skala 1/2 terhadap titik O menjadi ...",
        options: [
          "(-1, 1)",
          "(-2, 1)",
          "(-1, 3)",
          "(-4, 4)"
        ],
        answer: 0,
        explain: "Dilatasi k = 1/2: (-2/2, 2/2) = (-1, 1)."
      },
      {
        q: "Titik (-4, -5) digeser 2 satuan ke kiri dan 4 satuan ke atas menjadi ...",
        options: [
          "(-2, -9)",
          "(-6, -1)",
          "(-2, -1)",
          "(-6, -9)"
        ],
        answer: 1,
        explain: "(-4 - 2, -5 + 4) = (-6, -1)."
      },
      {
        q: "Bayangan titik (2, 4) jika dicerminkan terhadap garis x = 1 adalah ...",
        options: [
          "(4, 4)",
          "(2, 4)",
          "(0, 4)",
          "(0, -4)"
        ],
        answer: 2,
        explain: "Cermin garis x = 1: (x, y) → (2 - x, y), jadi (2, 4) menjadi (0, 4)."
      },
      {
        q: "Titik (4, -1) dirotasi 180° terhadap titik O menjadi ...",
        options: [
          "(-1, 4)",
          "(-4, 1)",
          "(-4, -1)",
          "(4, 1)"
        ],
        answer: 1,
        explain: "Rotasi 180°: (x, y) → (-x, -y), jadi (4, -1) menjadi (-4, 1)."
      },
      {
        q: "Titik (2, 2) didilatasi dengan faktor skala 2 terhadap titik O, lalu digeser 1 satuan ke kiri menjadi ...",
        options: [
          "(4, 3)",
          "(1, 2)",
          "(5, 4)",
          "(3, 4)"
        ],
        answer: 3,
        explain: "Setelah dilatasi: (4, 4). Setelah digeser 1 satuan ke kiri: (3, 4)."
      },
      {
        q: "Bayangan titik (-5, 2) jika dicerminkan terhadap sumbu Y adalah ...",
        options: [
          "(-5, -2)",
          "(-5, 2)",
          "(5, 2)",
          "(5, -2)"
        ],
        answer: 2,
        explain: "Cermin sumbu Y: (x, y) → (-x, y), jadi (-5, 2) menjadi (5, 2)."
      },
      {
        q: "Bayangan titik (3, 0) jika dicerminkan terhadap garis y = x adalah ...",
        options: [
          "(0, -3)",
          "(3, 0)",
          "(0, 3)",
          "(-3, 0)"
        ],
        answer: 2,
        explain: "Cermin garis y = x: (x, y) → (y, x), jadi (3, 0) menjadi (0, 3)."
      },
      {
        q: "Bayangan titik (4, 2) jika dicerminkan terhadap sumbu X adalah ...",
        options: [
          "(-4, -2)",
          "(4, -2)",
          "(-4, 2)",
          "(4, 2)"
        ],
        answer: 1,
        explain: "Cermin sumbu X: (x, y) → (x, -y), jadi (4, 2) menjadi (4, -2)."
      },
      {
        q: "Titik (1, -4) dirotasi 270° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(-4, -1)",
          "(-1, 4)",
          "(4, 1)",
          "(1, -4)"
        ],
        answer: 0,
        explain: "Rotasi 270° berlawanan jarum jam sama dengan 90° searah jarum jam: (x, y) → (y, -x), jadi (1, -4) menjadi (-4, -1)."
      },
      {
        q: "Titik (0, -3) dirotasi 90° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(-3, 0)",
          "(0, 3)",
          "(3, 0)",
          "(0, -3)"
        ],
        answer: 2,
        explain: "Rotasi 90° berlawanan jarum jam: (x, y) → (-y, x), jadi (0, -3) menjadi (3, 0)."
      },
      {
        q: "Transformasi yang mengubah ukuran bangun adalah ...",
        options: [
          "Translasi",
          "Rotasi",
          "Refleksi",
          "Dilatasi"
        ],
        answer: 3,
        explain: "Dilatasi mengalikan koordinat dengan faktor skala, sehingga ukuran bangun berubah."
      },
      {
        q: "Bayangan titik (-2, -3) jika dicerminkan terhadap titik asal O adalah ...",
        options: [
          "(-2, 3)",
          "(2, -3)",
          "(-2, -3)",
          "(2, 3)"
        ],
        answer: 3,
        explain: "Cermin titik asal: (x, y) → (-x, -y), jadi (-2, -3) menjadi (2, 3)."
      },
      {
        q: "Titik (2, 3) didilatasi dengan faktor skala -1 terhadap titik O menjadi ...",
        options: [
          "(1, 2)",
          "(-2, -3)",
          "(3, 4)",
          "(-2, 3)"
        ],
        answer: 1,
        explain: "Dilatasi k = -1: (-1 × 2, -1 × 3) = (-2, -3)."
      },
      {
        q: "Bayangan titik (0, 3) jika dicerminkan terhadap garis y = -x adalah ...",
        options: [
          "(-3, 0)",
          "(0, 3)",
          "(0, -3)",
          "(3, 0)"
        ],
        answer: 0,
        explain: "Cermin garis y = -x: (x, y) → (-y, -x), jadi (0, 3) menjadi (-3, 0)."
      },
      {
        q: "Titik (-2, 0) digeser (-1, -1) lalu dicerminkan terhadap sumbu X menjadi ...",
        options: [
          "(-3, 1)",
          "(-3, -1)",
          "(-2, 0)",
          "(3, 1)"
        ],
        answer: 0,
        explain: "Setelah digeser: (-3, -1). Setelah dicerminkan terhadap sumbu X: (-3, 1)."
      },
      {
        q: "Bayangan titik (-5, 5) jika dicerminkan terhadap garis y = -2 adalah ...",
        options: [
          "(5, -9)",
          "(-5, -9)",
          "(-5, 1)",
          "(-5, 5)"
        ],
        answer: 1,
        explain: "Cermin garis y = -2: (x, y) → (x, -4 - y), jadi (-5, 5) menjadi (-5, -9)."
      },
      {
        q: "Titik (0, 3) dirotasi 90° searah jarum jam terhadap titik O menjadi ...",
        options: [
          "(0, -3)",
          "(-3, 0)",
          "(0, 3)",
          "(3, 0)"
        ],
        answer: 3,
        explain: "Rotasi 90° searah jarum jam: (x, y) → (y, -x), jadi (0, 3) menjadi (3, 0)."
      },
      {
        q: "Titik (4, 2) didilatasi dengan faktor skala 1/2 terhadap titik O menjadi ...",
        options: [
          "(5, 3)",
          "(8, 4)",
          "(4, 1)",
          "(2, 1)"
        ],
        answer: 3,
        explain: "Dilatasi k = 1/2: (4/2, 2/2) = (2, 1)."
      },
      {
        q: "Titik (2, 3) digeser 2 satuan ke kiri dan 4 satuan ke atas menjadi ...",
        options: [
          "(4, -1)",
          "(0, 7)",
          "(0, -1)",
          "(4, 7)"
        ],
        answer: 1,
        explain: "(2 - 2, 3 + 4) = (0, 7)."
      },
      {
        q: "Bayangan titik (4, 2) jika dicerminkan terhadap garis x = 3 adalah ...",
        options: [
          "(4, 2)",
          "(10, 2)",
          "(2, 2)",
          "(2, -2)"
        ],
        answer: 2,
        explain: "Cermin garis x = 3: (x, y) → (6 - x, y), jadi (4, 2) menjadi (2, 2)."
      },
      {
        q: "Titik (-1, 3) dirotasi 180° terhadap titik O menjadi ...",
        options: [
          "(-1, -3)",
          "(3, -1)",
          "(1, 3)",
          "(1, -3)"
        ],
        answer: 3,
        explain: "Rotasi 180°: (x, y) → (-x, -y), jadi (-1, 3) menjadi (1, -3)."
      },
      {
        q: "Titik (-3, -2) didilatasi dengan faktor skala 2 terhadap titik O, lalu digeser 1 satuan ke kiri menjadi ...",
        options: [
          "(-5, -4)",
          "(-6, -5)",
          "(-7, -4)",
          "(-4, -2)"
        ],
        answer: 2,
        explain: "Setelah dilatasi: (-6, -4). Setelah digeser 1 satuan ke kiri: (-7, -4)."
      },
      {
        q: "Bayangan titik (3, -2) jika dicerminkan terhadap garis y = x adalah ...",
        options: [
          "(-3, -2)",
          "(2, -3)",
          "(3, 2)",
          "(-2, 3)"
        ],
        answer: 3,
        explain: "Cermin garis y = x: (x, y) → (y, x), jadi (3, -2) menjadi (-2, 3)."
      },
      {
        q: "Bayangan titik (4, -1) jika dicerminkan terhadap sumbu X adalah ...",
        options: [
          "(-4, 1)",
          "(-4, -1)",
          "(4, 1)",
          "(4, -1)"
        ],
        answer: 2,
        explain: "Cermin sumbu X: (x, y) → (x, -y), jadi (4, -1) menjadi (4, 1)."
      },
      {
        q: "Titik (1, 3) dirotasi 270° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(1, 3)",
          "(-3, 1)",
          "(3, -1)",
          "(-1, -3)"
        ],
        answer: 2,
        explain: "Rotasi 270° berlawanan jarum jam sama dengan 90° searah jarum jam: (x, y) → (y, -x), jadi (1, 3) menjadi (3, -1)."
      },
      {
        q: "Titik (-4, 1) dirotasi 90° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(4, -1)",
          "(1, 4)",
          "(-4, 1)",
          "(-1, -4)"
        ],
        answer: 3,
        explain: "Rotasi 90° berlawanan jarum jam: (x, y) → (-y, x), jadi (-4, 1) menjadi (-1, -4)."
      },
      {
        q: "Bayangan titik (5, -5) jika dicerminkan terhadap titik asal O adalah ...",
        options: [
          "(-5, -5)",
          "(-5, 5)",
          "(5, -5)",
          "(5, 5)"
        ],
        answer: 1,
        explain: "Cermin titik asal: (x, y) → (-x, -y), jadi (5, -5) menjadi (-5, 5)."
      },
      {
        q: "Bayangan titik (4, 3) jika dicerminkan terhadap garis y = -x adalah ...",
        options: [
          "(-4, 3)",
          "(-3, -4)",
          "(3, 4)",
          "(4, -3)"
        ],
        answer: 1,
        explain: "Cermin garis y = -x: (x, y) → (-y, -x), jadi (4, 3) menjadi (-3, -4)."
      },
      {
        q: "Titik (-1, 3) dirotasi 90° searah jarum jam terhadap titik O menjadi ...",
        options: [
          "(-3, -1)",
          "(-1, 3)",
          "(1, -3)",
          "(3, 1)"
        ],
        answer: 3,
        explain: "Rotasi 90° searah jarum jam: (x, y) → (y, -x), jadi (-1, 3) menjadi (3, 1)."
      },
      {
        q: "Titik (2, 2) didilatasi dengan faktor skala 1/2 terhadap titik O menjadi ...",
        options: [
          "(3, 3)",
          "(4, 4)",
          "(2, 1)",
          "(1, 1)"
        ],
        answer: 3,
        explain: "Dilatasi k = 1/2: (2/2, 2/2) = (1, 1)."
      },
      {
        q: "Titik (-4, 2) digeser 4 satuan ke kanan dan 4 satuan ke bawah menjadi ...",
        options: [
          "(-8, 6)",
          "(0, -2)",
          "(0, 6)",
          "(-8, -2)"
        ],
        answer: 1,
        explain: "(-4 + 4, 2 - 4) = (0, -2)."
      },
      {
        q: "Titik (4, -5) dirotasi 180° terhadap titik O menjadi ...",
        options: [
          "(-4, -5)",
          "(-4, 5)",
          "(4, 5)",
          "(-5, 4)"
        ],
        answer: 1,
        explain: "Rotasi 180°: (x, y) → (-x, -y), jadi (4, -5) menjadi (-4, 5)."
      },
      {
        q: "Titik (2, 1) didilatasi dengan faktor skala 2 terhadap titik O, lalu digeser 1 satuan ke kiri menjadi ...",
        options: [
          "(3, 2)",
          "(1, 1)",
          "(5, 2)",
          "(4, 1)"
        ],
        answer: 0,
        explain: "Setelah dilatasi: (4, 2). Setelah digeser 1 satuan ke kiri: (3, 2)."
      },
      {
        q: "Bayangan titik (1, 2) jika dicerminkan terhadap sumbu Y adalah ...",
        options: [
          "(-1, 2)",
          "(1, 2)",
          "(-1, -2)",
          "(1, -2)"
        ],
        answer: 0,
        explain: "Cermin sumbu Y: (x, y) → (-x, y), jadi (1, 2) menjadi (-1, 2)."
      },
      {
        q: "Bayangan titik (0, -5) jika dicerminkan terhadap garis y = x adalah ...",
        options: [
          "(0, 5)",
          "(5, 0)",
          "(0, -5)",
          "(-5, 0)"
        ],
        answer: 3,
        explain: "Cermin garis y = x: (x, y) → (y, x), jadi (0, -5) menjadi (-5, 0)."
      },
      {
        q: "Bayangan titik (-1, -1) jika dicerminkan terhadap sumbu X adalah ...",
        options: [
          "(-1, -1)",
          "(1, 1)",
          "(1, -1)",
          "(-1, 1)"
        ],
        answer: 3,
        explain: "Cermin sumbu X: (x, y) → (x, -y), jadi (-1, -1) menjadi (-1, 1)."
      },
      {
        q: "Titik (3, -4) dirotasi 270° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(-3, 4)",
          "(-4, -3)",
          "(3, -4)",
          "(4, 3)"
        ],
        answer: 1,
        explain: "Rotasi 270° berlawanan jarum jam sama dengan 90° searah jarum jam: (x, y) → (y, -x), jadi (3, -4) menjadi (-4, -3)."
      },
      {
        q: "Titik (-5, -1) dirotasi 90° berlawanan arah jarum jam terhadap titik O menjadi ...",
        options: [
          "(-5, -1)",
          "(5, 1)",
          "(-1, 5)",
          "(1, -5)"
        ],
        answer: 3,
        explain: "Rotasi 90° berlawanan jarum jam: (x, y) → (-y, x), jadi (-5, -1) menjadi (1, -5)."
      },
      {
        q: "Bayangan titik (-2, -1) jika dicerminkan terhadap titik asal O adalah ...",
        options: [
          "(2, -1)",
          "(2, 1)",
          "(-2, 1)",
          "(-2, -1)"
        ],
        answer: 1,
        explain: "Cermin titik asal: (x, y) → (-x, -y), jadi (-2, -1) menjadi (2, 1)."
      },
      {
        q: "Titik (3, 1) didilatasi dengan faktor skala -2 terhadap titik O menjadi ...",
        options: [
          "(-6, -2)",
          "(1, -1)",
          "(-6, 1)",
          "(5, 3)"
        ],
        answer: 0,
        explain: "Dilatasi k = -2: (-2 × 3, -2 × 1) = (-6, -2)."
      },
      {
        q: "Bayangan titik (-2, 1) jika dicerminkan terhadap garis y = -x adalah ...",
        options: [
          "(-2, -1)",
          "(2, 1)",
          "(-1, 2)",
          "(1, -2)"
        ],
        answer: 2,
        explain: "Cermin garis y = -x: (x, y) → (-y, -x), jadi (-2, 1) menjadi (-1, 2)."
      },
      {
        q: "Titik (2, 2) digeser (1, 2) lalu dicerminkan terhadap sumbu X menjadi ...",
        options: [
          "(2, -2)",
          "(3, -4)",
          "(3, 4)",
          "(-3, -4)"
        ],
        answer: 1,
        explain: "Setelah digeser: (3, 4). Setelah dicerminkan terhadap sumbu X: (3, -4)."
      },
      {
        q: "Bayangan titik (5, 4) jika dicerminkan terhadap garis y = 3 adalah ...",
        options: [
          "(5, 10)",
          "(-5, 2)",
          "(5, 4)",
          "(5, 2)"
        ],
        answer: 3,
        explain: "Cermin garis y = 3: (x, y) → (x, 6 - y), jadi (5, 4) menjadi (5, 2)."
      },
      {
        q: "Titik (-3, -2) dirotasi 90° searah jarum jam terhadap titik O menjadi ...",
        options: [
          "(2, -3)",
          "(-2, 3)",
          "(3, 2)",
          "(-3, -2)"
        ],
        answer: 1,
        explain: "Rotasi 90° searah jarum jam: (x, y) → (y, -x), jadi (-3, -2) menjadi (-2, 3)."
      },
      {
        q: "Titik (-2, 4) didilatasi dengan faktor skala 1/2 terhadap titik O menjadi ...",
        options: [
          "(-1, 2)",
          "(-4, 8)",
          "(-2, 2)",
          "(-1, 5)"
        ],
        answer: 0,
        explain: "Dilatasi k = 1/2: (-2/2, 4/2) = (-1, 2)."
      },
      {
        q: "Titik (-2, 4) digeser 2 satuan ke kanan dan 3 satuan ke atas menjadi ...",
        options: [
          "(0, 7)",
          "(-4, 7)",
          "(-4, 1)",
          "(0, 1)"
        ],
        answer: 0,
        explain: "(-2 + 2, 4 + 3) = (0, 7)."
      }
    ]
  },
  {
    id: "mat-smp9-kesebangunan",
    title: "Kesebangunan & Kekongruenan",
    summary: "Mengenali bangun yang sebangun dan kongruen, lalu memakai perbandingan sisi dan skala untuk mencari ukuran yang belum diketahui.",
    material: [
      {
        heading: "Bangun Sebangun",
        points: [
          "Dua bangun sebangun bila bentuknya sama, walau ukurannya berbeda.",
          "Syaratnya: sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding.",
          "Contoh: semua persegi sebangun; semua lingkaran sebangun.",
          "Perbandingan sisi bersesuaian disebut skala (faktor skala)."
        ]
      },
      {
        heading: "Syarat Dua Segitiga Sebangun",
        points: [
          "Sudut-sudut yang bersesuaian sama besar (sudut-sudut).",
          "Sisi-sisi yang bersesuaian sebanding (sisi-sisi).",
          "Cukup dua sudut yang sama untuk menyimpulkan dua segitiga sebangun.",
          "Bila sudah sebangun, sisi yang belum diketahui bisa dicari dengan perbandingan."
        ]
      },
      {
        heading: "Mencari Panjang Sisi",
        points: [
          "Tulis perbandingan sisi yang bersesuaian: sisi pertama / sisi kedua = sisi pertama' / sisi kedua'.",
          "Lalu kali silang untuk mencari sisi yang belum diketahui.",
          "Contoh: AB/PQ = BC/QR. Bila AB = 6, PQ = 9, BC = 8, maka QR = 8 × 9/6 = 12.",
          "Pastikan sisi yang dibandingkan memang bersesuaian (berhadapan dengan sudut yang sama)."
        ]
      },
      {
        heading: "Bangun Kongruen",
        points: [
          "Dua bangun kongruen bila bentuk DAN ukurannya sama persis.",
          "Syarat segitiga kongruen: SSS (tiga sisi sama), SAS (dua sisi dan sudut apitnya sama), ASA (dua sudut dan sisi apitnya sama).",
          "Segitiga yang kongruen mempunyai keliling dan luas yang sama.",
          "Semua bangun kongruen pasti sebangun, tetapi tidak sebaliknya."
        ]
      },
      {
        heading: "Kesebangunan dalam Kehidupan",
        points: [
          "Skala peta dan model: ukuran sebenarnya = ukuran pada peta × skala.",
          "Tinggi pohon dari bayangan: tinggi pohon / bayangan pohon = tinggi tiang / bayangan tiang.",
          "Foto diperbesar: lebar dan tinggi dikali faktor yang sama agar tetap sebangun.",
          "Perbandingan luas dua bangun sebangun = kuadrat perbandingan sisinya (k²)."
        ]
      }
    ],
    examples: [
      {
        q: "Contoh: Segitiga ABC sebangun dengan PQR. AB = 6 cm bersesuaian dengan PQ = 9 cm. Jika BC = 8 cm, tentukan QR.",
        steps: [
          "Perbandingan sisi: AB/PQ = 6/9 = 2/3.",
          "Maka BC/QR = 2/3, jadi QR = 8 × 3/2 = 12 cm."
        ],
        answer: "12 cm"
      },
      {
        q: "Contoh: Foto berukuran 4 cm × 6 cm diperbesar sehingga lebarnya menjadi 10 cm. Berapa tinggi foto setelah diperbesar?",
        steps: [
          "Faktor perbesaran: 10/4 = 2,5.",
          "Tinggi baru = 6 × 2,5 = 15 cm."
        ],
        answer: "15 cm"
      },
      {
        q: "Contoh: Dua segitiga kongruen mempunyai sisi-sisi 5 cm, 7 cm, dan 9 cm. Tuliskan sisi-sisi segitiga pasangannya.",
        steps: [
          "Kongruen berarti bentuk dan ukuran sama persis.",
          "Jadi sisi-sisi segitiga pasangannya juga 5 cm, 7 cm, dan 9 cm."
        ],
        answer: "5 cm, 7 cm, dan 9 cm"
      }
    ],
    practice: [
      {
        q: "Segitiga sebangun dengan perbandingan sisi 2 : 3. Jika sisi pendeknya 10 cm, panjang sisi yang bersesuaian adalah ...",
        options: [
          "15 cm",
          "6 cm",
          "20 cm",
          "5 cm"
        ],
        answer: 0,
        explain: "10 × 3/2 = 15 cm."
      },
      {
        q: "Jarak pada peta 5 cm dengan skala 1 : 200. Jarak sebenarnya adalah ...",
        options: [
          "10 m",
          "100 m",
          "1 m",
          "1.000 m"
        ],
        answer: 0,
        explain: "5 × 200 = 1.000 cm = 10 m."
      },
      {
        q: "Syarat dua segitiga sebangun adalah ...",
        options: [
          "Sudut-sudut yang bersesuaian sama besar",
          "Semua sisinya sama panjang",
          "Kelilingnya sama",
          "Luasnya sama"
        ],
        answer: 0,
        explain: "Sebangun cukup sudut bersesuaian sama besar dan sisi bersesuaian sebanding."
      },
      {
        q: "Dua segitiga kongruen memenuhi syarat ...",
        options: [
          "SSS",
          "Sudut saja",
          "Sisi saja",
          "Luas sama"
        ],
        answer: 0,
        explain: "SSS (tiga sisi sama panjang) adalah salah satu syarat kongruen."
      },
      {
        q: "Dua bangun sebangun dengan skala 3. Jika luas bangun awal 12 cm², luas bayangannya adalah ...",
        options: [
          "108 cm²",
          "36 cm²",
          "48 cm²",
          "24 cm²"
        ],
        answer: 0,
        explain: "Perbandingan luas = k² = 9, jadi 12 × 9 = 108 cm²."
      }
    ],
    quickTips: [
      "Sebangun: sudut sama, sisi sebanding — tulis perbandingannya lalu kali silang.",
      "Skala 1 : n → ukuran sebenarnya = ukuran peta × n.",
      "Kongruen: SSS, SAS, ASA — bentuk dan ukuran sama persis.",
      "Luas bangun sebangun: kalikan dengan k² (kuadrat skala)."
    ],
    animation: {
      title: "Foto Diperbesar",
      story: "Sebuah foto segitiga diperbesar dua kali. Bentuknya tetap sama, sudutnya tetap, hanya ukurannya yang berubah — itulah kesebangunan.",
      frames: [
        {
          caption: "Segitiga awal dengan sisi 3, 4, dan 5.",
          visual: "triangle",
          value: "3,4,5"
        },
        {
          caption: "Diperbesar 2 kali: sisinya menjadi 6, 8, dan 10 — tetap sebangun.",
          visual: "triangle",
          value: "6,8,10"
        },
        {
          caption: "Sudut siku-sikunya tetap 90° walaupun diperbesar.",
          visual: "angle",
          value: "90"
        },
        {
          caption: "Perbandingan sisi pendeknya: 3 berbanding 6.",
          visual: "bars",
          value: "3,6"
        }
      ]
    },
    bank: [
      {
        q: "Dua bangun sebangun dengan skala 3. Jika keliling bangun pertama 24 cm, keliling bangun kedua adalah ...",
        options: [
          "48 cm",
          "72 cm",
          "27 cm",
          "216 cm"
        ],
        answer: 1,
        explain: "Perbandingan keliling = k = 3, jadi 24 × 3 = 72 cm."
      },
      {
        q: "Segitiga ABC sebangun dengan PQR dengan perbandingan sisi AB : PQ = 2 : 6. Jika AB = 11 cm, panjang PQ adalah ...",
        options: [
          "33 cm",
          "66 cm",
          "17 cm",
          "3.6.666.666.666.666.665 cm"
        ],
        answer: 0,
        explain: "PQ = 11 × 6/2 = 33 cm."
      },
      {
        q: "Sebuah model mobil berskala 1 : 18. Jika panjang model 20 cm, panjang mobil sebenarnya adalah ...",
        options: [
          "0,36 m",
          "360 m",
          "36 m",
          "3,6 m"
        ],
        answer: 3,
        explain: "20 × 18 = 360 cm = 3,6 m."
      },
      {
        q: "Perbandingan sisi dua bangun sebangun adalah 4 : 5. Perbandingan luasnya adalah ...",
        options: [
          "25 : 16",
          "8 : 10",
          "4 : 5",
          "16 : 25"
        ],
        answer: 3,
        explain: "Perbandingan luas = kuadrat perbandingan sisi = 4² : 5² = 16 : 25."
      },
      {
        q: "Foto berukuran 6 cm × 10 cm diperbesar sehingga lebarnya menjadi 12 cm. Tinggi foto setelah diperbesar adalah ...",
        options: [
          "25 cm",
          "16 cm",
          "20 cm",
          "15 cm"
        ],
        answer: 2,
        explain: "Faktor perbesaran 12/6 = 2, jadi tinggi baru 10 × 2 = 20 cm."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 4 : 5. Perbandingan kelilingnya adalah ...",
        options: [
          "4 : 5",
          "9 : 5",
          "5 : 4",
          "16 : 25"
        ],
        answer: 0,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 4 : 5."
      },
      {
        q: "Garis yang menghubungkan titik tengah dua sisi segitiga sejajar dengan sisi ketiga dan panjangnya ...",
        options: [
          "Sama dengan sisi ketiga",
          "Dua kali sisi ketiga",
          "Setengah sisi ketiga",
          "Sepertiga sisi ketiga"
        ],
        answer: 2,
        explain: "Garis tengah segitiga panjangnya setengah sisi ketiga yang sejajar dengannya."
      },
      {
        q: "Dua segitiga dikatakan kongruen bila ...",
        options: [
          "Bentuknya sama, ukurannya berbeda",
          "Luasnya sama",
          "Bentuk dan ukurannya sama",
          "Sudutnya sama, sisinya berbeda"
        ],
        answer: 2,
        explain: "Kongruen berarti bentuk dan ukuran sama persis."
      },
      {
        q: "Jarak pada peta 2 cm dengan skala 1 : 1.000. Jarak sebenarnya adalah ...",
        options: [
          "40 m",
          "200 m",
          "20 m",
          "2 m"
        ],
        answer: 2,
        explain: "2 × 1.000 = 2.000 cm = 20 m."
      },
      {
        q: "Dua segitiga kongruen jika ...",
        options: [
          "Dua sisinya sama panjang",
          "Kelilingnya sama",
          "Ketiga sisinya sama panjang",
          "Ketiga sudutnya sama besar"
        ],
        answer: 2,
        explain: "Syarat SSS: ketiga sisi yang bersesuaian sama panjang."
      },
      {
        q: "Dua bangun sebangun dengan skala 5. Jika luas bangun pertama 20 cm², luas bangun kedua adalah ...",
        options: [
          "100 cm²",
          "500 cm²",
          "480 cm²",
          "520 cm²"
        ],
        answer: 1,
        explain: "Perbandingan luas = k² = 25, jadi 20 × 25 = 500 cm²."
      },
      {
        q: "Sebuah tiang setinggi 3 m mempunyai bayangan 3 m. Pada saat yang sama, sebuah pohon mempunyai bayangan 8 m. Tinggi pohon itu adalah ...",
        options: [
          "1,13 m",
          "21 m",
          "11 m",
          "8 m"
        ],
        answer: 3,
        explain: "Tinggi pohon = 3 × 8/3 = 8 m."
      },
      {
        q: "Syarat kongruen 'sisi, sudut, sisi' disebut ...",
        options: [
          "ASA",
          "SAS",
          "SSS",
          "AAA"
        ],
        answer: 1,
        explain: "SAS = Side-Angle-Side: dua sisi dan sudut apitnya sama."
      },
      {
        q: "Dua bangun sebangun dengan skala 3. Jika keliling bangun pertama 12 cm, keliling bangun kedua adalah ...",
        options: [
          "15 cm",
          "36 cm",
          "24 cm",
          "108 cm"
        ],
        answer: 1,
        explain: "Perbandingan keliling = k = 3, jadi 12 × 3 = 36 cm."
      },
      {
        q: "Sebuah model mobil berskala 1 : 25. Jika panjang model 12 cm, panjang mobil sebenarnya adalah ...",
        options: [
          "0,3 m",
          "3 m",
          "300 m",
          "30 m"
        ],
        answer: 1,
        explain: "12 × 25 = 300 cm = 3 m."
      },
      {
        q: "Perbandingan sisi dua bangun sebangun adalah 2 : 5. Perbandingan luasnya adalah ...",
        options: [
          "4 : 25",
          "25 : 4",
          "2 : 5",
          "4 : 10"
        ],
        answer: 0,
        explain: "Perbandingan luas = kuadrat perbandingan sisi = 2² : 5² = 4 : 25."
      },
      {
        q: "Jarak pada peta 2 cm dengan skala 1 : 2.500. Jarak sebenarnya adalah ...",
        options: [
          "100 m",
          "5 m",
          "500 m",
          "50 m"
        ],
        answer: 3,
        explain: "2 × 2.500 = 5.000 cm = 50 m."
      },
      {
        q: "Pada dua segitiga sebangun, sisi yang bersesuaian adalah 14 cm dan 42 cm. Jika sisi lainnya 8 cm, sisi bersesuaiannya adalah ...",
        options: [
          "14 cm",
          "20 cm",
          "4.666.666.666.666.667 cm",
          "42 cm"
        ],
        answer: 3,
        explain: "Perbandingan sisi 2 : 6, jadi sisi bersesuaiannya 42 cm."
      },
      {
        q: "Dua bangun sebangun dengan skala 3. Jika luas bangun pertama 20 cm², luas bangun kedua adalah ...",
        options: [
          "160 cm²",
          "200 cm²",
          "180 cm²",
          "60 cm²"
        ],
        answer: 2,
        explain: "Perbandingan luas = k² = 9, jadi 20 × 9 = 180 cm²."
      },
      {
        q: "Sebuah tiang setinggi 4 m mempunyai bayangan 3 m. Pada saat yang sama, sebuah pohon mempunyai bayangan 6 m. Tinggi pohon itu adalah ...",
        options: [
          "2 m",
          "21 m",
          "10 m",
          "8 m"
        ],
        answer: 3,
        explain: "Tinggi pohon = 4 × 6/3 = 8 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 4. Jika keliling bangun pertama 18 cm, keliling bangun kedua adalah ...",
        options: [
          "54 cm",
          "288 cm",
          "22 cm",
          "72 cm"
        ],
        answer: 3,
        explain: "Perbandingan keliling = k = 4, jadi 18 × 4 = 72 cm."
      },
      {
        q: "Segitiga ABC sebangun dengan PQR dengan perbandingan sisi AB : PQ = 2 : 5. Jika AB = 12 cm, panjang PQ adalah ...",
        options: [
          "60 cm",
          "17 cm",
          "4.8 cm",
          "30 cm"
        ],
        answer: 3,
        explain: "PQ = 12 × 5/2 = 30 cm."
      },
      {
        q: "Perbandingan sisi dua bangun sebangun adalah 4 : 3. Perbandingan luasnya adalah ...",
        options: [
          "8 : 6",
          "4 : 3",
          "9 : 16",
          "16 : 9"
        ],
        answer: 3,
        explain: "Perbandingan luas = kuadrat perbandingan sisi = 4² : 3² = 16 : 9."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 3 : 5. Perbandingan kelilingnya adalah ...",
        options: [
          "9 : 25",
          "5 : 3",
          "3 : 5",
          "8 : 5"
        ],
        answer: 2,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 3 : 5."
      },
      {
        q: "Jarak pada peta 8 cm dengan skala 1 : 200. Jarak sebenarnya adalah ...",
        options: [
          "160 cm",
          "160 m",
          "16 m",
          "32 m"
        ],
        answer: 2,
        explain: "8 × 200 = 1.600 cm = 16 m."
      },
      {
        q: "Sebuah tiang setinggi 4 m mempunyai bayangan 2 m. Pada saat yang sama, sebuah pohon mempunyai bayangan 6 m. Tinggi pohon itu adalah ...",
        options: [
          "1,33 m",
          "22 m",
          "10 m",
          "12 m"
        ],
        answer: 3,
        explain: "Tinggi pohon = 4 × 6/2 = 12 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 2. Jika keliling bangun pertama 20 cm, keliling bangun kedua adalah ...",
        options: [
          "80 cm",
          "40 cm",
          "20 cm",
          "22 cm"
        ],
        answer: 1,
        explain: "Perbandingan keliling = k = 2, jadi 20 × 2 = 40 cm."
      },
      {
        q: "Sebuah model mobil berskala 1 : 30. Jika panjang model 10 cm, panjang mobil sebenarnya adalah ...",
        options: [
          "0,3 m",
          "3 m",
          "30 m",
          "300 m"
        ],
        answer: 1,
        explain: "10 × 30 = 300 cm = 3 m."
      },
      {
        q: "Foto berukuran 5 cm × 8 cm diperbesar sehingga lebarnya menjadi 10 cm. Tinggi foto setelah diperbesar adalah ...",
        options: [
          "12 cm",
          "16 cm",
          "20 cm",
          "13 cm"
        ],
        answer: 1,
        explain: "Faktor perbesaran 10/5 = 2, jadi tinggi baru 8 × 2 = 16 cm."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 2 : 5. Perbandingan kelilingnya adalah ...",
        options: [
          "2 : 5",
          "7 : 5",
          "5 : 2",
          "4 : 25"
        ],
        answer: 0,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 2 : 5."
      },
      {
        q: "Jarak pada peta 9 cm dengan skala 1 : 2.500. Jarak sebenarnya adalah ...",
        options: [
          "2.250 cm",
          "2.250 m",
          "225 m",
          "450 m"
        ],
        answer: 2,
        explain: "9 × 2.500 = 22.500 cm = 225 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 4. Jika luas bangun pertama 10 cm², luas bangun kedua adalah ...",
        options: [
          "170 cm²",
          "40 cm²",
          "160 cm²",
          "150 cm²"
        ],
        answer: 2,
        explain: "Perbandingan luas = k² = 16, jadi 10 × 16 = 160 cm²."
      },
      {
        q: "Sebuah model mobil berskala 1 : 20. Jika panjang model 18 cm, panjang mobil sebenarnya adalah ...",
        options: [
          "360 m",
          "36 m",
          "0,36 m",
          "3,6 m"
        ],
        answer: 3,
        explain: "18 × 20 = 360 cm = 3,6 m."
      },
      {
        q: "Perbandingan sisi dua bangun sebangun adalah 3 : 6. Perbandingan luasnya adalah ...",
        options: [
          "3 : 6",
          "36 : 9",
          "6 : 12",
          "9 : 36"
        ],
        answer: 3,
        explain: "Perbandingan luas = kuadrat perbandingan sisi = 3² : 6² = 9 : 36."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 3 : 6. Perbandingan kelilingnya adalah ...",
        options: [
          "9 : 36",
          "9 : 6",
          "6 : 3",
          "3 : 6"
        ],
        answer: 3,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 3 : 6."
      },
      {
        q: "Jarak pada peta 2 cm dengan skala 1 : 200. Jarak sebenarnya adalah ...",
        options: [
          "4 m",
          "40 m",
          "40 cm",
          "8 m"
        ],
        answer: 0,
        explain: "2 × 200 = 400 cm = 4 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 2. Jika luas bangun pertama 6 cm², luas bangun kedua adalah ...",
        options: [
          "24 cm²",
          "30 cm²",
          "18 cm²",
          "12 cm²"
        ],
        answer: 0,
        explain: "Perbandingan luas = k² = 4, jadi 6 × 4 = 24 cm²."
      },
      {
        q: "Dua bangun sebangun dengan skala 4. Jika keliling bangun pertama 30 cm, keliling bangun kedua adalah ...",
        options: [
          "120 cm",
          "34 cm",
          "480 cm",
          "90 cm"
        ],
        answer: 0,
        explain: "Perbandingan keliling = k = 4, jadi 30 × 4 = 120 cm."
      },
      {
        q: "Segitiga ABC sebangun dengan PQR dengan perbandingan sisi AB : PQ = 2 : 6. Jika AB = 12 cm, panjang PQ adalah ...",
        options: [
          "36 cm",
          "18 cm",
          "4 cm",
          "72 cm"
        ],
        answer: 0,
        explain: "PQ = 12 × 6/2 = 36 cm."
      },
      {
        q: "Perbandingan sisi dua bangun sebangun adalah 2 : 6. Perbandingan luasnya adalah ...",
        options: [
          "4 : 36",
          "2 : 6",
          "4 : 12",
          "36 : 4"
        ],
        answer: 0,
        explain: "Perbandingan luas = kuadrat perbandingan sisi = 2² : 6² = 4 : 36."
      },
      {
        q: "Foto berukuran 4 cm × 9 cm diperbesar sehingga lebarnya menjadi 12 cm. Tinggi foto setelah diperbesar adalah ...",
        options: [
          "17 cm",
          "31,5 cm",
          "27 cm",
          "22,5 cm"
        ],
        answer: 2,
        explain: "Faktor perbesaran 12/4 = 3, jadi tinggi baru 9 × 3 = 27 cm."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 2 : 6. Perbandingan kelilingnya adalah ...",
        options: [
          "2 : 6",
          "8 : 6",
          "6 : 2",
          "4 : 36"
        ],
        answer: 0,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 2 : 6."
      },
      {
        q: "Jarak pada peta 2 cm dengan skala 1 : 500. Jarak sebenarnya adalah ...",
        options: [
          "10 m",
          "20 m",
          "100 m",
          "1 m"
        ],
        answer: 0,
        explain: "2 × 500 = 1.000 cm = 10 m."
      },
      {
        q: "Sebuah tiang setinggi 4 m mempunyai bayangan 4 m. Pada saat yang sama, sebuah pohon mempunyai bayangan 12 m. Tinggi pohon itu adalah ...",
        options: [
          "16 m",
          "12 m",
          "1,33 m",
          "44 m"
        ],
        answer: 1,
        explain: "Tinggi pohon = 4 × 12/4 = 12 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 3. Jika keliling bangun pertama 18 cm, keliling bangun kedua adalah ...",
        options: [
          "36 cm",
          "54 cm",
          "21 cm",
          "162 cm"
        ],
        answer: 1,
        explain: "Perbandingan keliling = k = 3, jadi 18 × 3 = 54 cm."
      },
      {
        q: "Segitiga ABC sebangun dengan PQR dengan perbandingan sisi AB : PQ = 4 : 6. Jika AB = 6 cm, panjang PQ adalah ...",
        options: [
          "12 cm",
          "4 cm",
          "36 cm",
          "9 cm"
        ],
        answer: 3,
        explain: "PQ = 6 × 6/4 = 9 cm."
      },
      {
        q: "Perbandingan sisi-sisi bersesuaian dua segitiga sebangun adalah 4 : 3. Perbandingan kelilingnya adalah ...",
        options: [
          "16 : 9",
          "7 : 3",
          "3 : 4",
          "4 : 3"
        ],
        answer: 3,
        explain: "Perbandingan keliling sama dengan perbandingan sisi, yaitu 4 : 3."
      },
      {
        q: "Jarak pada peta 8 cm dengan skala 1 : 2.500. Jarak sebenarnya adalah ...",
        options: [
          "2.000 m",
          "400 m",
          "200 m",
          "20 m"
        ],
        answer: 2,
        explain: "8 × 2.500 = 20.000 cm = 200 m."
      },
      {
        q: "Dua bangun sebangun dengan skala 2. Jika luas bangun pertama 20 cm², luas bangun kedua adalah ...",
        options: [
          "80 cm²",
          "100 cm²",
          "60 cm²",
          "40 cm²"
        ],
        answer: 0,
        explain: "Perbandingan luas = k² = 4, jadi 20 × 4 = 80 cm²."
      },
      {
        q: "Sebuah tiang setinggi 4 m mempunyai bayangan 2 m. Pada saat yang sama, sebuah pohon mempunyai bayangan 8 m. Tinggi pohon itu adalah ...",
        options: [
          "12 m",
          "1 m",
          "30 m",
          "16 m"
        ],
        answer: 3,
        explain: "Tinggi pohon = 4 × 8/2 = 16 m."
      }
    ]
  },
  {
    id: "mat-smp9-brsl",
    title: "Bangun Ruang Sisi Lengkung (BRSL)",
    summary: "Menghitung luas permukaan dan volume tabung, kerucut, dan bola, termasuk memilih nilai π yang tepat.",
    material: [
      {
        heading: "Tabung",
        points: [
          "Tabung mempunyai dua alas lingkaran dan satu selimut persegi panjang.",
          "Volume tabung: V = πr²t.",
          "Luas permukaan tabung: L = 2πr(r + t) — dua lingkaran ditambah selimut.",
          "Luas selimut tabung: 2πrt."
        ]
      },
      {
        heading: "Kerucut",
        points: [
          "Kerucut mempunyai satu alas lingkaran dan satu titik puncak.",
          "Volume kerucut: V = ⅓πr²t — sepertiga volume tabung dengan alas dan tinggi yang sama.",
          "Garis pelukis s dihitung dengan Pythagoras: s² = r² + t².",
          "Luas selimut kerucut: πrs. Luas permukaan kerucut: πr(r + s)."
        ]
      },
      {
        heading: "Bola",
        points: [
          "Bola adalah bangun yang semua titik di permukaannya berjarak sama (jari-jari) dari pusat.",
          "Volume bola: V = ⁴⁄₃πr³.",
          "Luas permukaan bola: L = 4πr².",
          "Setengah bola (hemisfer) volumenya setengah volume bola penuh."
        ]
      },
      {
        heading: "Memilih Nilai π",
        points: [
          "Pakai π = 22/7 bila jari-jari (r) kelipatan 7, misalnya 7, 14, atau 21.",
          "Pakai π = 3,14 bila jari-jari bukan kelipatan 7, misalnya 5, 6, atau 10.",
          "Pilih satu nilai π dari awal dan pakai sampai akhir hitungan agar hasilnya konsisten.",
          "Contoh: r = 7 cm → π = 22/7; r = 6 cm → π = 3,14."
        ]
      },
      {
        heading: "Gabungan Bangun Ruang",
        points: [
          "Volume gabungan = jumlah volume tiap bagiannya.",
          "Contoh: tabung dengan kerucut di atasnya — hitung volume tabung, hitung volume kerucut, lalu jumlahkan.",
          "Luas permukaan gabungan tidak selalu dijumlah begitu saja: bidang yang menempel di dalam tidak dihitung.",
          "Perhatikan satuan: volume dalam cm³, luas dalam cm²."
        ]
      }
    ],
    examples: [
      {
        q: "Contoh: Hitung volume tabung dengan jari-jari 7 cm dan tinggi 10 cm.",
        steps: [
          "r = 7 kelipatan 7, jadi pakai π = 22/7.",
          "V = πr²t = 22/7 × 7² × 10 = 22/7 × 49 × 10 = 22 × 7 × 10 = 1.540 cm³."
        ],
        answer: "1.540 cm³"
      },
      {
        q: "Contoh: Hitung luas permukaan bola dengan jari-jari 7 cm.",
        steps: [
          "r = 7 kelipatan 7, jadi pakai π = 22/7.",
          "L = 4πr² = 4 × 22/7 × 49 = 4 × 22 × 7 = 616 cm²."
        ],
        answer: "616 cm²"
      },
      {
        q: "Contoh: Hitung volume kerucut dengan jari-jari 6 cm dan tinggi 8 cm.",
        steps: [
          "r = 6 bukan kelipatan 7, jadi pakai π = 3,14.",
          "V = ⅓πr²t = ⅓ × 3,14 × 36 × 8 = 3,14 × 12 × 8 = 301,44 cm³."
        ],
        answer: "301,44 cm³"
      }
    ],
    practice: [
      {
        q: "Volume tabung dengan jari-jari 7 cm dan tinggi 5 cm adalah ...",
        options: [
          "770 cm³",
          "1.540 cm³",
          "385 cm³",
          "1.100 cm³"
        ],
        answer: 0,
        explain: "V = 22/7 × 49 × 5 = 22 × 7 × 5 = 770 cm³."
      },
      {
        q: "Luas selimut tabung dengan jari-jari 7 cm dan tinggi 10 cm adalah ...",
        options: [
          "440 cm²",
          "220 cm²",
          "880 cm²",
          "1.540 cm²"
        ],
        answer: 0,
        explain: "Luas selimut = 2πrt = 2 × 22/7 × 7 × 10 = 440 cm²."
      },
      {
        q: "Volume bola dengan jari-jari 21 cm adalah ...",
        options: [
          "38.808 cm³",
          "29.106 cm³",
          "77.616 cm³",
          "19.404 cm³"
        ],
        answer: 0,
        explain: "V = ⁴⁄₃ × 22/7 × 21³ = ⁴⁄₃ × 22 × 1.323 = 38.808 cm³."
      },
      {
        q: "Volume kerucut dengan jari-jari 7 cm dan tinggi 12 cm adalah ...",
        options: [
          "616 cm³",
          "1.848 cm³",
          "308 cm³",
          "924 cm³"
        ],
        answer: 0,
        explain: "V = ⅓ × 22/7 × 49 × 12 = ⅓ × 22 × 7 × 12 = 616 cm³."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 7 cm dan tinggi 10 cm adalah ...",
        options: [
          "748 cm²",
          "1.540 cm²",
          "440 cm²",
          "616 cm²"
        ],
        answer: 0,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 7 × 17 = 44 × 17 = 748 cm²."
      }
    ],
    quickTips: [
      "π = 22/7 kalau r kelipatan 7, kalau tidak pakai 3,14.",
      "V tabung = πr²t; V kerucut = ⅓-nya tabung; V bola = ⁴⁄₃πr³.",
      "Luas permukaan tabung = 2πr(r + t) — tutup + alas + selimut.",
      "Kerucut: cari dulu garis pelukis s = √(r² + t²) sebelum luas selimut πrs."
    ],
    animation: {
      title: "Kaleng dan Bola",
      story: "Sebuah kaleng berbentuk tabung, sebuah corong berbentuk kerucut, dan sebuah bola kasti — ketiganya bangun ruang sisi lengkung.",
      frames: [
        {
          caption: "Alas tabung berbentuk lingkaran berjari-jari 7 cm.",
          visual: "shapes",
          value: "lingkaran"
        },
        {
          caption: "Jari-jari 7 cm dan tinggi 10 cm menentukan volume tabung.",
          visual: "bars",
          value: "7,10"
        },
        {
          caption: "Kerucut: jari-jari 6, tinggi 8, garis pelukis 10 — tripel Pythagoras.",
          visual: "triangle",
          value: "6,8,10"
        },
        {
          caption: "Bola: semua titik di permukaannya berjarak sama dari pusat.",
          visual: "shapes",
          value: "lingkaran"
        }
      ]
    },
    bank: [
      {
        q: "Luas permukaan kerucut dengan jari-jari 7 cm dan garis pelukis 25 cm adalah ...",
        options: [
          "704 cm²",
          "550 cm²",
          "1.408 cm²",
          "352 cm²"
        ],
        answer: 0,
        explain: "Luas permukaan = πr(r + s) = 22/7 × 7 × (7 + 25) = 704 cm²."
      },
      {
        q: "Luas permukaan bola dengan jari-jari 7 cm adalah ...",
        options: [
          "616 cm²",
          "308 cm²",
          "1.232 cm²",
          "154 cm²"
        ],
        answer: 0,
        explain: "L = 4πr² = 4 × 22/7 × 7² = 616 cm²."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 14 cm dan tinggi 20 cm adalah ...",
        options: [
          "4.752 cm²",
          "2.992 cm²",
          "1.760 cm²",
          "1.496 cm²"
        ],
        answer: 1,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 14 × 34 = 2.992 cm²."
      },
      {
        q: "Volume gabungan tabung dan kerucut dengan jari-jari 7 cm, tinggi tabung 20 cm, dan tinggi kerucut 9 cm adalah ...",
        options: [
          "3.696 cm³",
          "462 cm³",
          "3.080 cm³",
          "3.542 cm³"
        ],
        answer: 3,
        explain: "Volume tabung = 3.080 cm³, volume kerucut = 462 cm³, jumlahnya 3.542 cm³."
      },
      {
        q: "Diameter bola 20 cm. Luas permukaan bola adalah ...",
        options: [
          "628 cm²",
          "1.256 cm²",
          "2.512 cm²",
          "314 cm²"
        ],
        answer: 1,
        explain: "r = 20/2 = 10 cm, L = 4π × 10² = 1.256 cm²."
      },
      {
        q: "Volume tabung 770 cm³ dengan jari-jari 7 cm (π = 22/7). Tinggi tabung adalah ...",
        options: [
          "4 cm",
          "6 cm",
          "5 cm",
          "10 cm"
        ],
        answer: 2,
        explain: "V = 22/7 × 7² × t = 770 → t = 5 cm."
      },
      {
        q: "Garis pelukis kerucut dengan jari-jari 8 cm dan tinggi 15 cm adalah ...",
        options: [
          "18 cm",
          "12,69 cm",
          "17 cm",
          "23 cm"
        ],
        answer: 2,
        explain: "s = √(r² + t²) = √(8² + 15²) = √289 = 17 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 6 cm dan tinggi 9 cm adalah ...",
        options: [
          "1.017,36 cm³",
          "678,24 cm³",
          "169,56 cm³",
          "339,12 cm³"
        ],
        answer: 3,
        explain: "V = ⅓πr²t = ⅓ × 3,14 × 6² × 9 = 339,12 cm³."
      },
      {
        q: "Diameter alas tabung 20 cm dan tinggi 7 cm. Volume tabung adalah ...",
        options: [
          "4.396 cm³",
          "8.792 cm³",
          "2.198 cm³",
          "1.099 cm³"
        ],
        answer: 2,
        explain: "r = 20/2 = 10 cm, V = π × 10² × 7 = 2.198 cm³."
      },
      {
        q: "Volume kerucut dengan jari-jari 6 cm dan garis pelukis 10 cm adalah ...",
        options: [
          "376,8 cm³",
          "904,32 cm³",
          "150,72 cm³",
          "301,44 cm³"
        ],
        answer: 3,
        explain: "t = √(s² - r²) = √(10² - 6²) = 8 cm, lalu V = ⅓ × 3,14 × 6² × 8 = 301,44 cm³."
      },
      {
        q: "Volume tabung dengan jari-jari 7 cm dan tinggi 10 cm adalah ...",
        options: [
          "220 cm³",
          "1.540 cm³",
          "3.080 cm³",
          "770 cm³"
        ],
        answer: 1,
        explain: "V = πr²t = 22/7 × 7² × 10 = 1.540 cm³."
      },
      {
        q: "Luas selimut kerucut dengan jari-jari 7 cm dan garis pelukis 25 cm adalah ...",
        options: [
          "1.100 cm²",
          "275 cm²",
          "704 cm²",
          "550 cm²"
        ],
        answer: 3,
        explain: "Luas selimut = πrs = 22/7 × 7 × 25 = 550 cm²."
      },
      {
        q: "Luas selimut tabung dengan jari-jari 14 cm dan tinggi 10 cm adalah ...",
        options: [
          "440 cm²",
          "1.760 cm²",
          "880 cm²",
          "2.112 cm²"
        ],
        answer: 2,
        explain: "Luas selimut = 2πrt = 2 × 22/7 × 14 × 10 = 880 cm²."
      },
      {
        q: "Luas permukaan bola dengan jari-jari 6 cm adalah ...",
        options: [
          "452,16 cm²",
          "226,08 cm²",
          "113,04 cm²",
          "904,32 cm²"
        ],
        answer: 0,
        explain: "L = 4πr² = 4 × 3,14 × 6² = 452,16 cm²."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 7 cm dan tinggi 12 cm adalah ...",
        options: [
          "836 cm²",
          "418 cm²",
          "1.364 cm²",
          "528 cm²"
        ],
        answer: 0,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 7 × 19 = 836 cm²."
      },
      {
        q: "Volume gabungan tabung dan kerucut dengan jari-jari 7 cm, tinggi tabung 10 cm, dan tinggi kerucut 12 cm adalah ...",
        options: [
          "616 cm³",
          "2.156 cm³",
          "2.310 cm³",
          "1.540 cm³"
        ],
        answer: 1,
        explain: "Volume tabung = 1.540 cm³, volume kerucut = 616 cm³, jumlahnya 2.156 cm³."
      },
      {
        q: "Diameter bola 28 cm. Luas permukaan bola adalah ...",
        options: [
          "2.464 cm²",
          "616 cm²",
          "1.232 cm²",
          "4.928 cm²"
        ],
        answer: 0,
        explain: "r = 28/2 = 14 cm, L = 4π × 14² = 2.464 cm²."
      },
      {
        q: "Volume tabung 616 cm³ dengan jari-jari 7 cm (π = 22/7). Tinggi tabung adalah ...",
        options: [
          "5 cm",
          "3 cm",
          "4 cm",
          "8 cm"
        ],
        answer: 2,
        explain: "V = 22/7 × 7² × t = 616 → t = 4 cm."
      },
      {
        q: "Garis pelukis kerucut dengan jari-jari 6 cm dan tinggi 8 cm adalah ...",
        options: [
          "10 cm",
          "5,29 cm",
          "14 cm",
          "11 cm"
        ],
        answer: 0,
        explain: "s = √(r² + t²) = √(6² + 8²) = √100 = 10 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 6 cm dan tinggi 8 cm adalah ...",
        options: [
          "301,44 cm³",
          "602,88 cm³",
          "904,32 cm³",
          "150,72 cm³"
        ],
        answer: 0,
        explain: "V = ⅓πr²t = ⅓ × 3,14 × 6² × 8 = 301,44 cm³."
      },
      {
        q: "Diameter alas tabung 14 cm dan tinggi 20 cm. Volume tabung adalah ...",
        options: [
          "6.160 cm³",
          "1.540 cm³",
          "3.080 cm³",
          "12.320 cm³"
        ],
        answer: 2,
        explain: "r = 14/2 = 7 cm, V = π × 7² × 20 = 3.080 cm³."
      },
      {
        q: "Volume kerucut dengan jari-jari 5 cm dan garis pelukis 13 cm adalah ...",
        options: [
          "314 cm³",
          "157 cm³",
          "942 cm³",
          "340,17 cm³"
        ],
        answer: 0,
        explain: "t = √(s² - r²) = √(13² - 5²) = 12 cm, lalu V = ⅓ × 3,14 × 5² × 12 = 314 cm³."
      },
      {
        q: "Volume tabung dengan jari-jari 14 cm dan tinggi 10 cm adalah ...",
        options: [
          "3.080 cm³",
          "12.320 cm³",
          "440 cm³",
          "6.160 cm³"
        ],
        answer: 3,
        explain: "V = πr²t = 22/7 × 14² × 10 = 6.160 cm³."
      },
      {
        q: "Luas permukaan kerucut dengan jari-jari 6 cm dan garis pelukis 10 cm adalah ...",
        options: [
          "188,4 cm²",
          "301,44 cm²",
          "602,88 cm²",
          "150,72 cm²"
        ],
        answer: 1,
        explain: "Luas permukaan = πr(r + s) = 3,14 × 6 × (6 + 10) = 301,44 cm²."
      },
      {
        q: "Luas permukaan bola dengan jari-jari 14 cm adalah ...",
        options: [
          "4.928 cm²",
          "1.232 cm²",
          "616 cm²",
          "2.464 cm²"
        ],
        answer: 3,
        explain: "L = 4πr² = 4 × 22/7 × 14² = 2.464 cm²."
      },
      {
        q: "Volume tabung 2.464 cm³ dengan jari-jari 14 cm (π = 22/7). Tinggi tabung adalah ...",
        options: [
          "5 cm",
          "3 cm",
          "4 cm",
          "8 cm"
        ],
        answer: 2,
        explain: "V = 22/7 × 14² × t = 2.464 → t = 4 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 21 cm dan tinggi 10 cm adalah ...",
        options: [
          "9.240 cm³",
          "2.310 cm³",
          "4.620 cm³",
          "13.860 cm³"
        ],
        answer: 2,
        explain: "V = ⅓πr²t = ⅓ × 22/7 × 21² × 10 = 4.620 cm³."
      },
      {
        q: "Diameter alas tabung 14 cm dan tinggi 10 cm. Volume tabung adalah ...",
        options: [
          "1.540 cm³",
          "6.160 cm³",
          "770 cm³",
          "3.080 cm³"
        ],
        answer: 0,
        explain: "r = 14/2 = 7 cm, V = π × 7² × 10 = 1.540 cm³."
      },
      {
        q: "Volume bola 38.808 cm³ (π = 22/7). Jari-jari bola adalah ...",
        options: [
          "42 cm",
          "7 cm",
          "10 cm",
          "21 cm"
        ],
        answer: 3,
        explain: "V = ⁴⁄₃ × 22/7 × r³ = 38.808 → r³ = 9.261 → r = 21 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 8 cm dan garis pelukis 17 cm adalah ...",
        options: [
          "1.138,77 cm³",
          "3.014,4 cm³",
          "1.004,8 cm³",
          "502,4 cm³"
        ],
        answer: 2,
        explain: "t = √(s² - r²) = √(17² - 8²) = 15 cm, lalu V = ⅓ × 3,14 × 8² × 15 = 1.004,8 cm³."
      },
      {
        q: "Volume tabung dengan jari-jari 5 cm dan tinggi 10 cm adalah ...",
        options: [
          "392,5 cm³",
          "1.570 cm³",
          "157 cm³",
          "785 cm³"
        ],
        answer: 3,
        explain: "V = πr²t = 3,14 × 5² × 10 = 785 cm³."
      },
      {
        q: "Luas selimut tabung dengan jari-jari 14 cm dan tinggi 5 cm adalah ...",
        options: [
          "1.672 cm²",
          "220 cm²",
          "440 cm²",
          "880 cm²"
        ],
        answer: 2,
        explain: "Luas selimut = 2πrt = 2 × 22/7 × 14 × 5 = 440 cm²."
      },
      {
        q: "Luas permukaan bola dengan jari-jari 10 cm adalah ...",
        options: [
          "628 cm²",
          "1.256 cm²",
          "2.512 cm²",
          "314 cm²"
        ],
        answer: 1,
        explain: "L = 4πr² = 4 × 3,14 × 10² = 1.256 cm²."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 14 cm dan tinggi 10 cm adalah ...",
        options: [
          "2.112 cm²",
          "1.056 cm²",
          "2.992 cm²",
          "880 cm²"
        ],
        answer: 0,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 14 × 24 = 2.112 cm²."
      },
      {
        q: "Volume gabungan tabung dan kerucut dengan jari-jari 7 cm, tinggi tabung 5 cm, dan tinggi kerucut 6 cm adalah ...",
        options: [
          "770 cm³",
          "308 cm³",
          "1.232 cm³",
          "1.078 cm³"
        ],
        answer: 3,
        explain: "Volume tabung = 770 cm³, volume kerucut = 308 cm³, jumlahnya 1.078 cm³."
      },
      {
        q: "Volume tabung 1.540 cm³ dengan jari-jari 7 cm (π = 22/7). Tinggi tabung adalah ...",
        options: [
          "9 cm",
          "10 cm",
          "11 cm",
          "20 cm"
        ],
        answer: 1,
        explain: "V = 22/7 × 7² × t = 1.540 → t = 10 cm."
      },
      {
        q: "Diameter alas tabung 28 cm dan tinggi 10 cm. Volume tabung adalah ...",
        options: [
          "12.320 cm³",
          "6.160 cm³",
          "3.080 cm³",
          "24.640 cm³"
        ],
        answer: 1,
        explain: "r = 28/2 = 14 cm, V = π × 14² × 10 = 6.160 cm³."
      },
      {
        q: "Volume tabung dengan jari-jari 5 cm dan tinggi 8 cm adalah ...",
        options: [
          "628 cm³",
          "1.256 cm³",
          "314 cm³",
          "125,6 cm³"
        ],
        answer: 0,
        explain: "V = πr²t = 3,14 × 5² × 8 = 628 cm³."
      },
      {
        q: "Luas selimut kerucut dengan jari-jari 7 cm dan garis pelukis 10 cm adalah ...",
        options: [
          "440 cm²",
          "220 cm²",
          "110 cm²",
          "374 cm²"
        ],
        answer: 1,
        explain: "Luas selimut = πrs = 22/7 × 7 × 10 = 220 cm²."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 7 cm dan tinggi 5 cm adalah ...",
        options: [
          "220 cm²",
          "748 cm²",
          "264 cm²",
          "528 cm²"
        ],
        answer: 3,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 7 × 12 = 528 cm²."
      },
      {
        q: "Garis pelukis kerucut dengan jari-jari 5 cm dan tinggi 12 cm adalah ...",
        options: [
          "17 cm",
          "10,91 cm",
          "13 cm",
          "14 cm"
        ],
        answer: 2,
        explain: "s = √(r² + t²) = √(5² + 12²) = √169 = 13 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 7 cm dan tinggi 6 cm adalah ...",
        options: [
          "308 cm³",
          "924 cm³",
          "616 cm³",
          "154 cm³"
        ],
        answer: 0,
        explain: "V = ⅓πr²t = ⅓ × 22/7 × 7² × 6 = 308 cm³."
      },
      {
        q: "Luas selimut kerucut dengan jari-jari 14 cm dan garis pelukis 25 cm adalah ...",
        options: [
          "550 cm²",
          "2.200 cm²",
          "1.716 cm²",
          "1.100 cm²"
        ],
        answer: 3,
        explain: "Luas selimut = πrs = 22/7 × 14 × 25 = 1.100 cm²."
      },
      {
        q: "Luas permukaan kerucut dengan jari-jari 6 cm dan garis pelukis 13 cm adalah ...",
        options: [
          "715,92 cm²",
          "178,98 cm²",
          "244,92 cm²",
          "357,96 cm²"
        ],
        answer: 3,
        explain: "Luas permukaan = πr(r + s) = 3,14 × 6 × (6 + 13) = 357,96 cm²."
      },
      {
        q: "Luas permukaan tabung dengan jari-jari 7 cm dan tinggi 20 cm adalah ...",
        options: [
          "1.188 cm²",
          "2.068 cm²",
          "880 cm²",
          "594 cm²"
        ],
        answer: 0,
        explain: "L = 2πr(r + t) = 2 × 22/7 × 7 × 27 = 1.188 cm²."
      },
      {
        q: "Volume tabung dengan jari-jari 7 cm dan tinggi 15 cm adalah ...",
        options: [
          "2.310 cm³",
          "4.620 cm³",
          "1.155 cm³",
          "330 cm³"
        ],
        answer: 0,
        explain: "V = πr²t = 22/7 × 7² × 15 = 2.310 cm³."
      },
      {
        q: "Luas permukaan bola dengan jari-jari 5 cm adalah ...",
        options: [
          "78,5 cm²",
          "157 cm²",
          "314 cm²",
          "628 cm²"
        ],
        answer: 2,
        explain: "L = 4πr² = 4 × 3,14 × 5² = 314 cm²."
      },
      {
        q: "Diameter bola 14 cm. Luas permukaan bola adalah ...",
        options: [
          "154 cm²",
          "1.232 cm²",
          "616 cm²",
          "308 cm²"
        ],
        answer: 2,
        explain: "r = 14/2 = 7 cm, L = 4π × 7² = 616 cm²."
      },
      {
        q: "Volume tabung 3.080 cm³ dengan jari-jari 7 cm (π = 22/7). Tinggi tabung adalah ...",
        options: [
          "21 cm",
          "40 cm",
          "19 cm",
          "20 cm"
        ],
        answer: 3,
        explain: "V = 22/7 × 7² × t = 3.080 → t = 20 cm."
      },
      {
        q: "Volume kerucut dengan jari-jari 14 cm dan tinggi 9 cm adalah ...",
        options: [
          "924 cm³",
          "5.544 cm³",
          "3.696 cm³",
          "1.848 cm³"
        ],
        answer: 3,
        explain: "V = ⅓πr²t = ⅓ × 22/7 × 14² × 9 = 1.848 cm³."
      }
    ]
  }
],
  },
];
