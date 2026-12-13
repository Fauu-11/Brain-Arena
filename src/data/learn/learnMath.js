export const LEARN_TRACKS_MATH = [
  {
    "subject": "matematika",
    "level": "sma",
    "title": "Matematika SMA",
    "tagline": "Matematika yang lebih abstrak: fungsi, trigonometri, dan statistika.",
    "chapters": [
      {
        "id": "mat-sma-fungsi",
        "title": "Fungsi dan Grafik",
        "summary": "Mengenal fungsi, menghitung nilai fungsi, dan membaca grafiknya.",
        "material": [
          {
            "heading": "Materi",
            "points": [
              "Fungsi memasangkan setiap anggota domain tepat satu anggota kodomain.",
              "Notasi f(x) dibaca f dari x; nilainya dihitung dengan mengganti x.",
              "Domain adalah himpunan semua nilai x yang mungkin.",
              "Grafik fungsi linear f(x) = ax + b berbentuk garis lurus.",
              "Gradien a menentukan kemiringan garis: a positif garis naik, a negatif garis turun.",
              "Grafik fungsi kuadrat f(x) = ax^2 + bx + c berbentuk parabola."
            ]
          }
        ],
        "examples": [
          {
            "q": "Contoh: Diketahui f(x) = 3x - 2. Hitung f(5).",
            "steps": [
              "Ganti x dengan 5: f(5) = 3(5) - 2.",
              "Hitung: 3 x 5 = 15, lalu 15 - 2 = 13."
            ],
            "answer": "f(5) = 13"
          }
        ],
        "practice": [
          {
            "q": "Jika f(x) = 2x + 3, nilai f(4) adalah ...",
            "options": [
              "9",
              "10",
              "11",
              "12"
            ],
            "answer": 2,
            "explain": "f(4) = 2(4) + 3 = 8 + 3 = 11."
          },
          {
            "q": "Jika f(x) = x^2 - 1, nilai f(-3) adalah ...",
            "options": [
              "10",
              "8",
              "-10",
              "-8"
            ],
            "answer": 1,
            "explain": "f(-3) = (-3)^2 - 1 = 9 - 1 = 8."
          },
          {
            "q": "Gradien garis y = -2x + 5 adalah ...",
            "options": [
              "2",
              "-2",
              "5",
              "-5"
            ],
            "answer": 1,
            "explain": "Pada y = ax + b, gradien adalah a = -2."
          },
          {
            "q": "Titik potong grafik y = x + 1 dengan sumbu Y adalah ...",
            "options": [
              "(0, 1)",
              "(1, 0)",
              "(0, -1)",
              "(-1, 0)"
            ],
            "answer": 0,
            "explain": "Titik potong sumbu Y terjadi saat x = 0: y = 0 + 1 = 1, jadi (0, 1)."
          }
        ],
        "bank": [
          {
            "q": "Jika f(x) = 5 - x, nilai f(2) adalah ...",
            "options": [
              "7",
              "3",
              "-3",
              "2"
            ],
            "answer": 1,
            "explain": "f(2) = 5 - 2 = 3."
          },
          {
            "q": "Domain dari f(x) = x + 1 untuk x bilangan real adalah ...",
            "options": [
              "x > 0",
              "Semua bilangan real",
              "x >= 1",
              "x = 0 saja"
            ],
            "answer": 1,
            "explain": "Fungsi linear terdefinisi untuk semua bilangan real."
          },
          {
            "q": "Nilai x agar f(x) = 0 untuk f(x) = 4x - 12 adalah ...",
            "options": [
              "2",
              "4",
              "3",
              "12"
            ],
            "answer": 2,
            "explain": "4x - 12 = 0 berarti 4x = 12, jadi x = 3."
          },
          {
            "q": "Grafik fungsi f(x) = x^2 - 4 memotong sumbu X di ...",
            "options": [
              "x = 2 saja",
              "x = -2 saja",
              "Tidak memotong",
              "x = 2 dan x = -2"
            ],
            "answer": 3,
            "explain": "x^2 - 4 = 0 berarti x^2 = 4, jadi x = 2 atau x = -2."
          },
          {
            "q": "Jika f(x) = 2x dan g(x) = x + 1, nilai (f + g)(2) adalah ...",
            "options": [
              "5",
              "6",
              "8",
              "7"
            ],
            "answer": 3,
            "explain": "(f + g)(2) = f(2) + g(2) = 4 + 3 = 7."
          },
          {
            "q": "Jika f(x) = 3x - 7, nilai f(-2) adalah ...",
            "options": [
              "-13",
              "-1",
              "1",
              "13"
            ],
            "answer": 0,
            "explain": "Substitusi x = -2: 3 x (-2) - 7 = -6 - 7 = -13."
          },
          {
            "q": "Jika f(x) = x^2 - 3x, nilai f(5) adalah ...",
            "options": [
              "40",
              "5",
              "10",
              "25"
            ],
            "answer": 2,
            "explain": "Substitusi x = 5: 25 - 15 = 10."
          },
          {
            "q": "Grafik garis y = 3x - 6 memotong sumbu X di titik ...",
            "options": [
              "(0, 2)",
              "(2, 0)",
              "(0, -6)",
              "(-2, 0)"
            ],
            "answer": 1,
            "explain": "Pada sumbu X, y = 0, jadi 0 = 3x - 6, x = 2, titiknya (2, 0)."
          },
          {
            "q": "Jika f(x) = x + 4 dan g(x) = 2x - 1, nilai (f o g)(2) adalah ...",
            "options": [
              "9",
              "11",
              "5",
              "7"
            ],
            "answer": 3,
            "explain": "g(2) = 3, lalu f(3) = 3 + 4 = 7."
          }
        ]
      },
      {
        "id": "mat-sma-trigonometri",
        "title": "Trigonometri Dasar",
        "summary": "Mengenal sin, cos, dan tan pada segitiga siku-siku beserta sudut istimewa.",
        "material": [
          {
            "heading": "Materi",
            "points": [
              "Pada segitiga siku-siku, sin sudut = sisi depan : sisi miring.",
              "cos sudut = sisi samping : sisi miring.",
              "tan sudut = sisi depan : sisi samping.",
              "Identitas dasar: sin^2 A + cos^2 A = 1.",
              "Sudut istimewa: sin 30 derajat = 1/2 dan cos 60 derajat = 1/2.",
              "tan A = sin A : cos A."
            ]
          }
        ],
        "examples": [
          {
            "q": "Contoh: Segitiga siku-siku dengan sudut 30 derajat dan sisi miring 10 cm. Berapa panjang sisi depan sudut 30 derajat?",
            "steps": [
              "sin 30 derajat = sisi depan : sisi miring.",
              "sin 30 derajat = 1/2, jadi sisi depan = 10 x 1/2 = 5 cm."
            ],
            "answer": "5 cm"
          }
        ],
        "practice": [
          {
            "q": "Nilai sin 30 derajat adalah ...",
            "options": [
              "1/2",
              "1/3",
              "1",
              "0"
            ],
            "answer": 0,
            "explain": "Sudut istimewa: sin 30 derajat = 1/2."
          },
          {
            "q": "Nilai cos 60 derajat adalah ...",
            "options": [
              "1",
              "0",
              "1/2",
              "1/3"
            ],
            "answer": 2,
            "explain": "Sudut istimewa: cos 60 derajat = 1/2."
          },
          {
            "q": "Jika sin A = 3/5 dan sisi miring 10, sisi depan sudut A adalah ...",
            "options": [
              "5",
              "8",
              "3",
              "6"
            ],
            "answer": 3,
            "explain": "Sisi depan = 10 x 3/5 = 6."
          },
          {
            "q": "Nilai tan 45 derajat adalah ...",
            "options": [
              "0",
              "1/2",
              "1",
              "2"
            ],
            "answer": 2,
            "explain": "tan 45 derajat = sin 45 derajat : cos 45 derajat = 1."
          }
        ],
        "bank": [
          {
            "q": "Nilai sin 90 derajat adalah ...",
            "options": [
              "0",
              "1/2",
              "2",
              "1"
            ],
            "answer": 3,
            "explain": "sin 90 derajat = 1."
          },
          {
            "q": "Jika cos A = 4/5 dan A sudut lancip, nilai sin A adalah ...",
            "options": [
              "5/4",
              "3/5",
              "4/3",
              "1/5"
            ],
            "answer": 1,
            "explain": "sin^2 A = 1 - cos^2 A = 1 - 16/25 = 9/25, jadi sin A = 3/5."
          },
          {
            "q": "Nilai tan 30 derajat adalah ...",
            "options": [
              "1",
              "akar 3",
              "1/2",
              "1/akar 3"
            ],
            "answer": 3,
            "explain": "tan 30 derajat = sin 30 derajat : cos 30 derajat = 1/akar 3."
          },
          {
            "q": "Segitiga siku-siku mempunyai sisi depan 8 dan sisi miring 10. Nilai cos sudut tersebut adalah ...",
            "options": [
              "4/5",
              "3/5",
              "5/3",
              "8/6"
            ],
            "answer": 1,
            "explain": "Sisi samping = akar(100 - 64) = 6, jadi cos = 6/10 = 3/5."
          },
          {
            "q": "Nilai dari sin^2 30 derajat + cos^2 30 derajat adalah ...",
            "options": [
              "0",
              "1/2",
              "1",
              "2"
            ],
            "answer": 2,
            "explain": "Identitas dasar berlaku untuk semua sudut: sin^2 A + cos^2 A = 1."
          },
          {
            "q": "Nilai cos 30 derajat adalah ...",
            "options": [
              "1/2",
              "akar 3/2",
              "1",
              "akar 2/2"
            ],
            "answer": 1,
            "explain": "Pada segitiga 30-60-90, cos 30 derajat = sisi samping per miring = akar 3/2."
          },
          {
            "q": "Nilai tan 60 derajat adalah ...",
            "options": [
              "1",
              "1/akar 3",
              "akar 3",
              "3"
            ],
            "answer": 2,
            "explain": "tan 60 derajat = sin 60 / cos 60 = (akar 3/2) / (1/2) = akar 3."
          },
          {
            "q": "Segitiga siku-siku mempunyai sisi depan 6 dan sisi miring 10. Nilai tan sudut tersebut adalah ...",
            "options": [
              "4/3",
              "3/4",
              "6/10",
              "8/6"
            ],
            "answer": 1,
            "explain": "Sisi samping = akar(100 - 36) = 8, jadi tan = depan/samping = 6/8 = 3/4."
          },
          {
            "q": "Jika sin A = 12/13 dan A sudut lancip, nilai cos A adalah ...",
            "options": [
              "5/13",
              "12/5",
              "13/12",
              "1/13"
            ],
            "answer": 0,
            "explain": "Dengan Pythagoras, sisi samping = akar(169 - 144) = 5, jadi cos A = 5/13."
          }
        ]
      },
      {
        "id": "mat-sma-statistika",
        "title": "Statistika: Mean, Median, Modus",
        "summary": "Menghitung dan menafsirkan mean, median, dan modus dari sekumpulan data.",
        "material": [
          {
            "heading": "Materi",
            "points": [
              "Mean adalah jumlah semua data dibagi banyak data.",
              "Median adalah nilai tengah data setelah data diurutkan.",
              "Modus adalah data yang paling sering muncul.",
              "Jika banyak data ganjil, median adalah data tepat di tengah.",
              "Jika banyak data genap, median adalah rata-rata dua data tengah.",
              "Data dapat disajikan dalam tabel, diagram batang, dan diagram lingkaran."
            ]
          }
        ],
        "examples": [
          {
            "q": "Contoh: Data nilai 5, 7, 7, 8, 9. Tentukan mean, median, dan modus.",
            "steps": [
              "Mean = (5 + 7 + 7 + 8 + 9) : 5 = 36 : 5 = 7,2.",
              "Data sudah urut, median adalah data ke-3, yaitu 7.",
              "Modus adalah 7 karena muncul 2 kali, paling sering."
            ],
            "answer": "Mean 7,2; median 7; modus 7"
          }
        ],
        "practice": [
          {
            "q": "Mean dari data 4, 6, 8, 10 adalah ...",
            "options": [
              "6",
              "8",
              "7",
              "9"
            ],
            "answer": 2,
            "explain": "Jumlah data 28 dibagi 4 data = 7."
          },
          {
            "q": "Median dari data 3, 5, 7, 9, 11 adalah ...",
            "options": [
              "7",
              "5",
              "9",
              "3"
            ],
            "answer": 0,
            "explain": "Data sudah urut, nilai tengah dari 5 data adalah 7."
          },
          {
            "q": "Modus dari data 2, 3, 3, 5, 5, 5, 7 adalah ...",
            "options": [
              "3",
              "7",
              "5",
              "2"
            ],
            "answer": 2,
            "explain": "Angka 5 muncul 3 kali, paling sering dibanding yang lain."
          },
          {
            "q": "Mean dari data 10, 20, 30 adalah ...",
            "options": [
              "15",
              "25",
              "30",
              "20"
            ],
            "answer": 3,
            "explain": "Jumlah data 60 dibagi 3 data = 20."
          }
        ],
        "bank": [
          {
            "q": "Median dari data 2, 4, 6, 8 adalah ...",
            "options": [
              "4",
              "6",
              "5",
              "8"
            ],
            "answer": 2,
            "explain": "Banyak data genap, median = (4 + 6) : 2 = 5."
          },
          {
            "q": "Modus dari data 4, 4, 6, 6, 6, 9 adalah ...",
            "options": [
              "6",
              "4",
              "9",
              "Tidak ada"
            ],
            "answer": 0,
            "explain": "Angka 6 muncul 3 kali, lebih sering dari angka 4 yang muncul 2 kali."
          },
          {
            "q": "Mean dari data 5, 5, 5, 5, 10 adalah ...",
            "options": [
              "5",
              "6",
              "7",
              "10"
            ],
            "answer": 1,
            "explain": "Jumlah data 30 dibagi 5 data = 6."
          },
          {
            "q": "Data 7, 8, 9, 10, 11 mempunyai median ...",
            "options": [
              "8",
              "10",
              "7",
              "9"
            ],
            "answer": 3,
            "explain": "Data sudah urut, nilai tengah dari 5 data adalah 9."
          },
          {
            "q": "Jika mean dari 4 bilangan adalah 12, jumlah keempat bilangan itu adalah ...",
            "options": [
              "36",
              "24",
              "48",
              "12"
            ],
            "answer": 2,
            "explain": "Jumlah = mean x banyak data = 12 x 4 = 48."
          },
          {
            "q": "Mean dari data 2, 4, 6, 8, 10, 12 adalah ...",
            "options": [
              "6",
              "7",
              "8",
              "9"
            ],
            "answer": 1,
            "explain": "Jumlah data 42 dibagi banyak data 6 sama dengan 7."
          },
          {
            "q": "Median dari data 5, 9, 4, 7, 6 adalah ...",
            "options": [
              "7",
              "5",
              "9",
              "6"
            ],
            "answer": 3,
            "explain": "Setelah diurutkan 4, 5, 6, 7, 9, nilai tengahnya adalah 6."
          },
          {
            "q": "Modus dari data 8, 8, 9, 9, 9, 10, 10 adalah ...",
            "options": [
              "8",
              "10",
              "9",
              "Tidak ada"
            ],
            "answer": 2,
            "explain": "Nilai 9 muncul tiga kali, paling sering dibanding nilai lain."
          },
          {
            "q": "Jangkauan (range) dari data 3, 8, 5, 12, 7 adalah ...",
            "options": [
              "9",
              "12",
              "7",
              "5"
            ],
            "answer": 0,
            "explain": "Jangkauan = nilai terbesar dikurangi nilai terkecil = 12 - 3 = 9."
          }
        ]
      }
    ]
  }
];
