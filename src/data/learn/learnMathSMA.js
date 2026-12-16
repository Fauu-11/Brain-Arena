export const LEARN_TRACK_MATH_SMA = {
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
        },
        {
          "heading": "Fungsi Komposisi & Invers",
          "points": [
            "Komposisi fungsi (f ∘ g)(x) = f(g(x)) berarti menghitung g(x) terlebih dahulu lalu hasilnya dimasukkan ke f.",
            "Urutan komposisi penting: umumnya (f ∘ g)(x) ≠ (g ∘ f)(x).",
            "Fungsi invers f⁻¹(x) membalikkan pemetaan f: jika f(a) = b maka f⁻¹(b) = a."
          ]
        },
        {
          "heading": "Grafik Linear & Kuadrat",
          "points": [
            "Grafik memotong sumbu Y saat x = 0 dan memotong sumbu X saat y = 0.",
            "Pada parabola f(x) = ax² + bx + c, sumbu simetrinya x = -b / (2a).",
            "Jika a > 0 parabola terbuka ke atas; jika a < 0 parabola terbuka ke bawah."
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
        },
        {
          "q": "Contoh: Diketahui f(x) = x + 4 dan g(x) = 2x - 1. Hitung (f ∘ g)(3).",
          "steps": [
            "Hitung fungsi dalam terlebih dahulu: g(3) = 2(3) - 1 = 5.",
            "Masukkan hasil ke fungsi luar: f(5) = 5 + 4 = 9."
          ],
          "answer": "(f ∘ g)(3) = 9"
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
        },
        {
          "q": "Sumbu simetri grafik f(x) = x² - 6x + 5 adalah ...",
          "options": [
            "x = 3",
            "x = -3",
            "x = 6",
            "x = 5"
          ],
          "answer": 0,
          "explain": "x = -b/(2a) = -(-6)/(2·1) = 3."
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
        },
        {
          "q": "Diketahui f(x) = 2x + 5. Nilai f(3) adalah ...",
          "options": [
            "9",
            "15",
            "11",
            "13"
          ],
          "answer": 2,
          "explain": "Substitusi x = 3: f(3) = 2(3) + 5 = 6 + 5 = 11."
        },
        {
          "q": "Diketahui f(x) = 3x - 4. Nilai f(5) adalah ...",
          "options": [
            "9",
            "15",
            "11",
            "13"
          ],
          "answer": 2,
          "explain": "Substitusi x = 5: f(5) = 3(5) - 4 = 15 - 4 = 11."
        },
        {
          "q": "Diketahui f(x) = -2x + 7. Nilai f(4) adalah ...",
          "options": [
            "3",
            "-1",
            "1",
            "-3"
          ],
          "answer": 1,
          "explain": "Substitusi x = 4: f(4) = -2(4) + 7 = -8 + 7 = -1."
        },
        {
          "q": "Diketahui f(x) = 4x + 1. Nilai f(-2) adalah ...",
          "options": [
            "-3",
            "-7",
            "-5",
            "-9"
          ],
          "answer": 1,
          "explain": "Substitusi x = -2: f(-2) = 4(-2) + 1 = -8 + 1 = -7."
        },
        {
          "q": "Diketahui f(x) = -3x + 10. Nilai f(2) adalah ...",
          "options": [
            "4",
            "6",
            "2",
            "8"
          ],
          "answer": 0,
          "explain": "Substitusi x = 2: f(2) = -3(2) + 10 = -6 + 10 = 4."
        },
        {
          "q": "Diketahui f(x) = 5x - 3. Nilai f(3) adalah ...",
          "options": [
            "10",
            "16",
            "12",
            "14"
          ],
          "answer": 2,
          "explain": "Substitusi x = 3: f(3) = 5(3) - 3 = 15 - 3 = 12."
        },
        {
          "q": "Diketahui f(x) = 2x - 9. Nilai f(6) adalah ...",
          "options": [
            "1",
            "7",
            "3",
            "5"
          ],
          "answer": 2,
          "explain": "Substitusi x = 6: f(6) = 2(6) - 9 = 12 - 9 = 3."
        },
        {
          "q": "Diketahui f(x) = -4x + 12. Nilai f(3) adalah ...",
          "options": [
            "0",
            "2",
            "-2",
            "4"
          ],
          "answer": 0,
          "explain": "Substitusi x = 3: f(3) = -4(3) + 12 = -12 + 12 = 0."
        },
        {
          "q": "Diketahui f(x) = 6x + 2. Nilai f(-1) adalah ...",
          "options": [
            "0",
            "-4",
            "-2",
            "-6"
          ],
          "answer": 1,
          "explain": "Substitusi x = -1: f(-1) = 6(-1) + 2 = -6 + 2 = -4."
        },
        {
          "q": "Diketahui f(x) = 3x + 7. Nilai f(-2) adalah ...",
          "options": [
            "5",
            "1",
            "3",
            "-1"
          ],
          "answer": 1,
          "explain": "Substitusi x = -2: f(-2) = 3(-2) + 7 = -6 + 7 = 1."
        },
        {
          "q": "Diketahui f(x) = 5x + 4. Nilai f(2) adalah ...",
          "options": [
            "12",
            "18",
            "14",
            "16"
          ],
          "answer": 2,
          "explain": "Substitusi x = 2: f(2) = 5(2) + 4 = 10 + 4 = 14."
        },
        {
          "q": "Diketahui f(x) = -5x + 15. Nilai f(4) adalah ...",
          "options": [
            "-5",
            "-3",
            "-7",
            "-1"
          ],
          "answer": 0,
          "explain": "Substitusi x = 4: f(4) = -5(4) + 15 = -20 + 15 = -5."
        },
        {
          "q": "Diketahui f(x) = 7x - 6. Nilai f(2) adalah ...",
          "options": [
            "6",
            "12",
            "8",
            "10"
          ],
          "answer": 2,
          "explain": "Substitusi x = 2: f(2) = 7(2) - 6 = 14 - 6 = 8."
        },
        {
          "q": "Diketahui f(x) = -2x - 3. Nilai f(-4) adalah ...",
          "options": [
            "5",
            "7",
            "3",
            "9"
          ],
          "answer": 0,
          "explain": "Substitusi x = -4: f(-4) = -2(-4) - 3 = 8 - 3 = 5."
        },
        {
          "q": "Diketahui f(x) = 4x - 8. Nilai f(5) adalah ...",
          "options": [
            "10",
            "16",
            "12",
            "14"
          ],
          "answer": 2,
          "explain": "Substitusi x = 5: f(5) = 4(5) - 8 = 20 - 8 = 12."
        },
        {
          "q": "Jika f(x) = x² + 2x + 1, nilai f(3) adalah ...",
          "options": [
            "14",
            "20",
            "16",
            "18"
          ],
          "answer": 2,
          "explain": "f(3) = (3)² + (2)(3) + (1) = 9 + (6) + (1) = 16."
        },
        {
          "q": "Jika f(x) = x² - 3x + 2, nilai f(4) adalah ...",
          "options": [
            "4",
            "10",
            "6",
            "8"
          ],
          "answer": 2,
          "explain": "f(4) = (4)² + (-3)(4) + (2) = 16 + (-12) + (2) = 6."
        },
        {
          "q": "Jika f(x) = x² + 4x - 5, nilai f(2) adalah ...",
          "options": [
            "5",
            "11",
            "7",
            "9"
          ],
          "answer": 2,
          "explain": "f(2) = (2)² + (4)(2) + (-5) = 4 + (8) + (-5) = 7."
        },
        {
          "q": "Jika f(x) = x² - 2x + 3, nilai f(-1) adalah ...",
          "options": [
            "10",
            "6",
            "8",
            "4"
          ],
          "answer": 1,
          "explain": "f(-1) = (-1)² + (-2)(-1) + (3) = 1 + (2) + (3) = 6."
        },
        {
          "q": "Jika f(x) = x² + x - 6, nilai f(3) adalah ...",
          "options": [
            "8",
            "4",
            "10",
            "6"
          ],
          "answer": 3,
          "explain": "f(3) = (3)² + (1)(3) + (-6) = 9 + (3) + (-6) = 6."
        },
        {
          "q": "Jika f(x) = x² - 4x + 4, nilai f(5) adalah ...",
          "options": [
            "7",
            "13",
            "9",
            "11"
          ],
          "answer": 2,
          "explain": "f(5) = (5)² + (-4)(5) + (4) = 25 + (-20) + (4) = 9."
        },
        {
          "q": "Jika f(x) = x² + 3x + 2, nilai f(-2) adalah ...",
          "options": [
            "4",
            "0",
            "2",
            "-2"
          ],
          "answer": 1,
          "explain": "f(-2) = (-2)² + (3)(-2) + (2) = 4 + (-6) + (2) = 0."
        },
        {
          "q": "Jika f(x) = x² - 5x + 6, nilai f(4) adalah ...",
          "options": [
            "0",
            "6",
            "2",
            "4"
          ],
          "answer": 2,
          "explain": "f(4) = (4)² + (-5)(4) + (6) = 16 + (-20) + (6) = 2."
        },
        {
          "q": "Jika f(x) = x² + 2x - 8, nilai f(-3) adalah ...",
          "options": [
            "-1",
            "-5",
            "-3",
            "-7"
          ],
          "answer": 1,
          "explain": "f(-3) = (-3)² + (2)(-3) + (-8) = 9 + (-6) + (-8) = -5."
        },
        {
          "q": "Jika f(x) = x² + 6x + 1, nilai f(-1) adalah ...",
          "options": [
            "0",
            "-4",
            "-2",
            "-6"
          ],
          "answer": 1,
          "explain": "f(-1) = (-1)² + (6)(-1) + (1) = 1 + (-6) + (1) = -4."
        },
        {
          "q": "Diketahui f(x) = x + 3 dan g(x) = 2x + 1. Nilai (f ∘ g)(4) adalah ...",
          "options": [
            "9",
            "14",
            "10",
            "12"
          ],
          "answer": 3,
          "explain": "Hitung g(4) = 2(4) + 1 = 9, lalu f(9) = 9 + 3 = 12."
        },
        {
          "q": "Diketahui f(x) = x - 2 dan g(x) = 3x + 2. Nilai (f ∘ g)(2) adalah ...",
          "options": [
            "8",
            "4",
            "10",
            "6"
          ],
          "answer": 3,
          "explain": "Hitung g(2) = 3(2) + 2 = 8, lalu f(8) = 8 - 2 = 6."
        },
        {
          "q": "Diketahui f(x) = x + 5 dan g(x) = 2x - 3. Nilai (f ∘ g)(5) adalah ...",
          "options": [
            "7",
            "14",
            "10",
            "12"
          ],
          "answer": 3,
          "explain": "Hitung g(5) = 2(5) - 3 = 7, lalu f(7) = 7 + 5 = 12."
        },
        {
          "q": "Diketahui f(x) = x + 4 dan g(x) = 4x - 1. Nilai (f ∘ g)(3) adalah ...",
          "options": [
            "11",
            "17",
            "13",
            "15"
          ],
          "answer": 3,
          "explain": "Hitung g(3) = 4(3) - 1 = 11, lalu f(11) = 11 + 4 = 15."
        },
        {
          "q": "Diketahui f(x) = x - 5 dan g(x) = 2x + 7. Nilai (f ∘ g)(6) adalah ...",
          "options": [
            "19",
            "16",
            "12",
            "14"
          ],
          "answer": 3,
          "explain": "Hitung g(6) = 2(6) + 7 = 19, lalu f(19) = 19 - 5 = 14."
        },
        {
          "q": "Diketahui f(x) = x + 1 dan g(x) = 3x - 4. Nilai (f ∘ g)(3) adalah ...",
          "options": [
            "5",
            "8",
            "4",
            "6"
          ],
          "answer": 3,
          "explain": "Hitung g(3) = 3(3) - 4 = 5, lalu f(5) = 5 + 1 = 6."
        },
        {
          "q": "Diketahui f(x) = x + 6 dan g(x) = 2x . Nilai (f ∘ g)(5) adalah ...",
          "options": [
            "18",
            "14",
            "16",
            "10"
          ],
          "answer": 2,
          "explain": "Hitung g(5) = 2(5)  = 10, lalu f(10) = 10 + 6 = 16."
        },
        {
          "q": "Diketahui f(x) = x - 3 dan g(x) = 5x - 2. Nilai (f ∘ g)(2) adalah ...",
          "options": [
            "8",
            "7",
            "3",
            "5"
          ],
          "answer": 3,
          "explain": "Hitung g(2) = 5(2) - 2 = 8, lalu f(8) = 8 - 3 = 5."
        },
        {
          "q": "Diketahui f(x) = x + 2 dan g(x) = 4x + 3. Nilai (f ∘ g)(1) adalah ...",
          "options": [
            "7",
            "11",
            "13",
            "9"
          ],
          "answer": 3,
          "explain": "Hitung g(1) = 4(1) + 3 = 7, lalu f(7) = 7 + 2 = 9."
        },
        {
          "q": "Diketahui f(x) = x + 7 dan g(x) = 3x - 5. Nilai (f ∘ g)(4) adalah ...",
          "options": [
            "7",
            "16",
            "12",
            "14"
          ],
          "answer": 3,
          "explain": "Hitung g(4) = 3(4) - 5 = 7, lalu f(7) = 7 + 7 = 14."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = x² - 6x + 5 adalah ...",
          "options": [
            "x = 1",
            "x = 3",
            "x = -3",
            "x = 5"
          ],
          "answer": 1,
          "explain": "Sumbu simetri x = -b/(2a) = -(-6)/(2·1) = 3."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = x² - 8x + 5 adalah ...",
          "options": [
            "x = 2",
            "x = 4",
            "x = -4",
            "x = 6"
          ],
          "answer": 1,
          "explain": "Sumbu simetri x = -b/(2a) = -(-8)/(2·1) = 4."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = x² + 4x + 5 adalah ...",
          "options": [
            "x = -4",
            "x = -2",
            "x = 2",
            "x = 0"
          ],
          "answer": 1,
          "explain": "Sumbu simetri x = -b/(2a) = -(4)/(2·1) = -2."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = 2x² - 8x + 5 adalah ...",
          "options": [
            "x = 2",
            "x = -2",
            "x = 4",
            "x = 0"
          ],
          "answer": 0,
          "explain": "Sumbu simetri x = -b/(2a) = -(-8)/(2·2) = 2."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = 2x² + 12x + 5 adalah ...",
          "options": [
            "x = 3",
            "x = -1",
            "x = -5",
            "x = -3"
          ],
          "answer": 3,
          "explain": "Sumbu simetri x = -b/(2a) = -(12)/(2·2) = -3."
        },
        {
          "q": "Persamaan sumbu simetri parabola y = x² - 10x + 5 adalah ...",
          "options": [
            "x = 5",
            "x = -5",
            "x = 7",
            "x = 3"
          ],
          "answer": 0,
          "explain": "Sumbu simetri x = -b/(2a) = -(-10)/(2·1) = 5."
        }
      ],
      "quickTips": [
        "Untuk memotong sumbu Y, langsung substitusi x = 0.",
        "Untuk memotong sumbu X, buat f(x) = 0 lalu cari nilai x.",
        "Pada komposisi (f ∘ g)(x), kerjakan dari kanan ke kiri: hitung g(x) dulu.",
        "Sumbu simetri parabola f(x) = ax² + bx + c selalu x = -b / (2a)."
      ],
      "animation": {
        "title": "Parabola Fungsi Kuadrat f(x) = x² - 4",
        "story": "Mengamati titik puncak, sumbu simetri, dan pergeseran parabola fungsi kuadrat.",
        "frames": [
          {
            "caption": "Fungsi dasar f(x) = x² berpuncak di (0, 0) dan terbuka ke atas.",
            "visual": "parabola",
            "value": "1,0,0"
          },
          {
            "caption": "Geser ke bawah 4 satuan menjadi f(x) = x² - 4.",
            "visual": "parabola",
            "value": "1,0,-4"
          },
          {
            "caption": "Bentuk f(x) = x² - 2x - 3 menggeser puncak ke x = 1.",
            "visual": "parabola",
            "value": "1,-2,-3"
          }
        ]
      }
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
        },
        {
          "heading": "Tabel Sudut Istimewa",
          "points": [
            "sin 0° = 0, sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, sin 90° = 1.",
            "Nilai cos adalah kebalikan urutan sin: cos 0° = 1 hingga cos 90° = 0.",
            "tan 0° = 0, tan 30° = √3/3, tan 45° = 1, dan tan 60° = √3."
          ]
        },
        {
          "heading": "Penerapan pada Segitiga Siku-Siku",
          "points": [
            "Gunakan Teorema Pythagoras c² = a² + b² untuk mencari sisi ketiga yang belum diketahui.",
            "Pilih perbandingan sin, cos, atau tan sesuai pasangan sisi yang diketahui terhadap sudut."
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
        },
        {
          "q": "Contoh: Segitiga siku-siku memiliki sisi depan 3 cm dan sisi samping 4 cm. Tentukan sin A.",
          "steps": [
            "Cari sisi miring dengan Pythagoras: √(3² + 4²) = √25 = 5 cm.",
            "sin A = depan : miring = 3/5."
          ],
          "answer": "sin A = 3/5"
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
        },
        {
          "q": "Nilai dari sin 30° + cos 60° adalah ...",
          "options": [
            "1/2",
            "1",
            "0",
            "2"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2 dan cos 60° = 1/2, sehingga 1/2 + 1/2 = 1."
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
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 4 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "3 cm",
            "5 cm",
            "2 cm",
            "4 cm"
          ],
          "answer": 2,
          "explain": "sin 30° = 1/2, jadi sisi depan = 4 × 1/2 = 2 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 6 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "4 cm",
            "2 cm",
            "3 cm",
            "6 cm"
          ],
          "answer": 2,
          "explain": "sin 30° = 1/2, jadi sisi depan = 6 × 1/2 = 3 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 8 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "5 cm",
            "7 cm",
            "4 cm",
            "8 cm"
          ],
          "answer": 2,
          "explain": "sin 30° = 1/2, jadi sisi depan = 8 × 1/2 = 4 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 12 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "9 cm",
            "6 cm",
            "12 cm",
            "7 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 12 × 1/2 = 6 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 14 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "10 cm",
            "7 cm",
            "14 cm",
            "8 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 14 × 1/2 = 7 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 16 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "11 cm",
            "8 cm",
            "16 cm",
            "9 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 16 × 1/2 = 8 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 18 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "12 cm",
            "9 cm",
            "18 cm",
            "10 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 18 × 1/2 = 9 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 20 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "13 cm",
            "10 cm",
            "20 cm",
            "11 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 20 × 1/2 = 10 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 24 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "15 cm",
            "12 cm",
            "24 cm",
            "13 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 24 × 1/2 = 12 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 30° memiliki sisi miring 30 cm. Panjang sisi depan sudut 30° adalah ...",
          "options": [
            "18 cm",
            "15 cm",
            "30 cm",
            "16 cm"
          ],
          "answer": 1,
          "explain": "sin 30° = 1/2, jadi sisi depan = 30 × 1/2 = 15 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 4 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "2 cm",
            "4 cm",
            "3 cm",
            "5 cm"
          ],
          "answer": 0,
          "explain": "cos 60° = 1/2, jadi sisi samping = 4 × 1/2 = 2 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 6 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "3 cm",
            "6 cm",
            "4 cm",
            "2 cm"
          ],
          "answer": 0,
          "explain": "cos 60° = 1/2, jadi sisi samping = 6 × 1/2 = 3 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 8 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "4 cm",
            "8 cm",
            "5 cm",
            "7 cm"
          ],
          "answer": 0,
          "explain": "cos 60° = 1/2, jadi sisi samping = 8 × 1/2 = 4 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 10 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "10 cm",
            "6 cm",
            "8 cm",
            "5 cm"
          ],
          "answer": 3,
          "explain": "cos 60° = 1/2, jadi sisi samping = 10 × 1/2 = 5 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 12 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "12 cm",
            "7 cm",
            "9 cm",
            "6 cm"
          ],
          "answer": 3,
          "explain": "cos 60° = 1/2, jadi sisi samping = 12 × 1/2 = 6 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 16 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "16 cm",
            "9 cm",
            "11 cm",
            "8 cm"
          ],
          "answer": 3,
          "explain": "cos 60° = 1/2, jadi sisi samping = 16 × 1/2 = 8 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 20 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "20 cm",
            "11 cm",
            "13 cm",
            "10 cm"
          ],
          "answer": 3,
          "explain": "cos 60° = 1/2, jadi sisi samping = 20 × 1/2 = 10 cm."
        },
        {
          "q": "Segitiga siku-siku bersudut 60° memiliki sisi miring 22 cm. Panjang sisi samping sudut 60° adalah ...",
          "options": [
            "22 cm",
            "12 cm",
            "14 cm",
            "11 cm"
          ],
          "answer": 3,
          "explain": "cos 60° = 1/2, jadi sisi samping = 22 × 1/2 = 11 cm."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 3 cm dan sisi samping 4 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "3/4",
            "5/3",
            "3/5",
            "4/5"
          ],
          "answer": 2,
          "explain": "Sisi miring = √(3² + 4²) = 5 cm, maka sin = depan/miring = 3/5."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 3 cm dan sisi samping 4 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "4/3",
            "5/4",
            "4/5",
            "3/5"
          ],
          "answer": 2,
          "explain": "Sisi miring = √(3² + 4²) = 5 cm, maka cos = samping/miring = 4/5."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 5 cm dan sisi samping 12 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "13/5",
            "5/13",
            "12/13",
            "5/12"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(5² + 12²) = 13 cm, maka sin = depan/miring = 5/13."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 5 cm dan sisi samping 12 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "13/12",
            "12/13",
            "5/13",
            "12/5"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(5² + 12²) = 13 cm, maka cos = samping/miring = 12/13."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 8 cm dan sisi samping 15 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "17/8",
            "8/17",
            "15/17",
            "8/15"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(8² + 15²) = 17 cm, maka sin = depan/miring = 8/17."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 8 cm dan sisi samping 15 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "17/15",
            "15/17",
            "8/17",
            "15/8"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(8² + 15²) = 17 cm, maka cos = samping/miring = 15/17."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 7 cm dan sisi samping 24 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "25/7",
            "7/25",
            "24/25",
            "7/24"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(7² + 24²) = 25 cm, maka sin = depan/miring = 7/25."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 7 cm dan sisi samping 24 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "25/24",
            "24/25",
            "7/25",
            "24/7"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(7² + 24²) = 25 cm, maka cos = samping/miring = 24/25."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 9 cm dan sisi samping 12 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "15/9",
            "9/15",
            "12/15",
            "9/12"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(9² + 12²) = 15 cm, maka sin = depan/miring = 9/15."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 9 cm dan sisi samping 12 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "15/12",
            "12/15",
            "9/15",
            "12/9"
          ],
          "answer": 1,
          "explain": "Sisi miring = √(9² + 12²) = 15 cm, maka cos = samping/miring = 12/15."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 12 cm dan sisi samping 16 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "12/20",
            "16/20",
            "12/16",
            "20/12"
          ],
          "answer": 0,
          "explain": "Sisi miring = √(12² + 16²) = 20 cm, maka sin = depan/miring = 12/20."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 12 cm dan sisi samping 16 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "16/20",
            "12/20",
            "16/12",
            "20/16"
          ],
          "answer": 0,
          "explain": "Sisi miring = √(12² + 16²) = 20 cm, maka cos = samping/miring = 16/20."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 15 cm dan sisi samping 20 cm. Nilai sin sudut tersebut adalah ...",
          "options": [
            "15/25",
            "20/25",
            "15/20",
            "25/15"
          ],
          "answer": 0,
          "explain": "Sisi miring = √(15² + 20²) = 25 cm, maka sin = depan/miring = 15/25."
        },
        {
          "q": "Segitiga siku-siku memiliki sisi depan 15 cm dan sisi samping 20 cm. Nilai cos sudut tersebut adalah ...",
          "options": [
            "20/25",
            "15/25",
            "20/15",
            "25/20"
          ],
          "answer": 0,
          "explain": "Sisi miring = √(15² + 20²) = 25 cm, maka cos = samping/miring = 20/25."
        },
        {
          "q": "Nilai sin 0° adalah ...",
          "options": [
            "√2/2",
            "0",
            "1",
            "1/2"
          ],
          "answer": 1,
          "explain": "Pada sudut 0°, sin 0° = 0."
        },
        {
          "q": "Nilai cos 0° adalah ...",
          "options": [
            "√3/2",
            "1",
            "0",
            "1/2"
          ],
          "answer": 1,
          "explain": "Pada sudut 0°, cos 0° = 1."
        },
        {
          "q": "Nilai sin 90° adalah ...",
          "options": [
            "1",
            "0",
            "1/2",
            "√3/2"
          ],
          "answer": 0,
          "explain": "Pada sudut 90°, sin 90° = 1."
        },
        {
          "q": "Nilai cos 90° adalah ...",
          "options": [
            "0",
            "1",
            "1/2",
            "√2/2"
          ],
          "answer": 0,
          "explain": "Pada sudut 90°, cos 90° = 0."
        },
        {
          "q": "Nilai tan 0° adalah ...",
          "options": [
            "Tak terdefinisi",
            "0",
            "1",
            "1/2"
          ],
          "answer": 1,
          "explain": "tan 0° = sin 0° / cos 0° = 0 / 1 = 0."
        },
        {
          "q": "Nilai sin 45° adalah ...",
          "options": [
            "√2/2",
            "1/2",
            "√3/2",
            "1"
          ],
          "answer": 0,
          "explain": "Sudut istimewa 45° memiliki sin 45° = 1/2 √2 = √2/2."
        },
        {
          "q": "Nilai cos 45° adalah ...",
          "options": [
            "√2/2",
            "1/2",
            "√3/2",
            "0"
          ],
          "answer": 0,
          "explain": "Sudut istimewa 45° memiliki cos 45° = 1/2 √2 = √2/2."
        },
        {
          "q": "Nilai sin 60° adalah ...",
          "options": [
            "√3/2",
            "1/2",
            "√2/2",
            "1"
          ],
          "answer": 0,
          "explain": "Sudut istimewa 60° memiliki sin 60° = 1/2 √3 = √3/2."
        },
        {
          "q": "Nilai cos 30° adalah ...",
          "options": [
            "√3/2",
            "1/2",
            "√2/2",
            "0"
          ],
          "answer": 0,
          "explain": "Sudut istimewa 30° memiliki cos 30° = 1/2 √3 = √3/2."
        }
      ],
      "quickTips": [
        "Hafalkan singkatan DeMi (Depan/Miring = sin), SaMi (Samping/Miring = cos), DeSa (Depan/Samping = tan).",
        "sin 30° selalu sama dengan cos 60° = 1/2 karena 30° + 60° = 90°.",
        "Identitas sin² A + cos² A = 1 berlaku untuk setiap sudut A.",
        "Jika dua sisi diketahui, cari sisi ketiga dengan tripel Pythagoras (3-4-5, 5-12-13, 8-15-17)."
      ],
      "animation": {
        "title": "Segitiga Siku-Siku Trigonometri",
        "story": "Perbandingan sisi depan, sisi samping, dan sisi miring membentuk nilai sin, cos, dan tan.",
        "frames": [
          {
            "caption": "Segitiga siku-siku dasar 3-4-5: sin = 4/5, cos = 3/5.",
            "visual": "triangle",
            "value": "3,4,5"
          },
          {
            "caption": "Skala 2× menjadi 6-8-10: perbandingan trigonometri tetap sama.",
            "visual": "triangle",
            "value": "6,8,10"
          },
          {
            "caption": "Tripel 5-12-13 juga membentuk segitiga siku-siku tepat.",
            "visual": "triangle",
            "value": "5,12,13"
          }
        ]
      }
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
        },
        {
          "heading": "Menentukan Median & Modus",
          "points": [
            "Selalu urutkan data dari terkecil ke terbesar sebelum mencari median.",
            "Untuk data berjumlah ganjil n, median adalah data ke-(n + 1)/2.",
            "Untuk data berjumlah genap n, median adalah rata-rata data ke-(n/2) dan ke-(n/2 + 1)."
          ]
        },
        {
          "heading": "Ukuran Penyebaran Data",
          "points": [
            "Jangkauan (range) = nilai maksimum - nilai minimum.",
            "Jangkauan menunjukkan seberapa lebar sebaran nilai dalam kumpulan data."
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
        },
        {
          "q": "Contoh: Tentukan median dari data genap 12, 6, 10, 8.",
          "steps": [
            "Urutkan data: 6, 8, 10, 12.",
            "Ambil rata-rata dua nilai tengah: (8 + 10) : 2 = 9."
          ],
          "answer": "Median = 9"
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
        },
        {
          "q": "Jangkauan dari data 4, 15, 7, 11, 9 adalah ...",
          "options": [
            "11",
            "15",
            "4",
            "9"
          ],
          "answer": 0,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 15 - 4 = 11."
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
        },
        {
          "q": "Mean (rata-rata) dari data 4, 6, 8, 12, 10 adalah ...",
          "options": [
            "9",
            "7",
            "10",
            "8"
          ],
          "answer": 3,
          "explain": "Jumlah data = 40, banyak data = 5, maka mean = 40 : 5 = 8."
        },
        {
          "q": "Mean (rata-rata) dari data 5, 7, 9, 11, 13 adalah ...",
          "options": [
            "10",
            "8",
            "11",
            "9"
          ],
          "answer": 3,
          "explain": "Jumlah data = 45, banyak data = 5, maka mean = 45 : 5 = 9."
        },
        {
          "q": "Mean (rata-rata) dari data 10, 12, 14, 16, 18 adalah ...",
          "options": [
            "14",
            "15",
            "13",
            "16"
          ],
          "answer": 0,
          "explain": "Jumlah data = 70, banyak data = 5, maka mean = 70 : 5 = 14."
        },
        {
          "q": "Mean (rata-rata) dari data 6, 8, 10, 12 adalah ...",
          "options": [
            "8",
            "11",
            "9",
            "10"
          ],
          "answer": 2,
          "explain": "Jumlah data = 36, banyak data = 4, maka mean = 36 : 4 = 9."
        },
        {
          "q": "Mean (rata-rata) dari data 7, 9, 11, 13 adalah ...",
          "options": [
            "9",
            "12",
            "10",
            "11"
          ],
          "answer": 2,
          "explain": "Jumlah data = 40, banyak data = 4, maka mean = 40 : 4 = 10."
        },
        {
          "q": "Mean (rata-rata) dari data 12, 15, 18, 21, 24 adalah ...",
          "options": [
            "18",
            "19",
            "17",
            "20"
          ],
          "answer": 0,
          "explain": "Jumlah data = 90, banyak data = 5, maka mean = 90 : 5 = 18."
        },
        {
          "q": "Mean (rata-rata) dari data 3, 5, 7, 9, 11 adalah ...",
          "options": [
            "7",
            "8",
            "6",
            "9"
          ],
          "answer": 0,
          "explain": "Jumlah data = 35, banyak data = 5, maka mean = 35 : 5 = 7."
        },
        {
          "q": "Mean (rata-rata) dari data 20, 25, 30, 35, 40 adalah ...",
          "options": [
            "30",
            "31",
            "29",
            "32"
          ],
          "answer": 0,
          "explain": "Jumlah data = 150, banyak data = 5, maka mean = 150 : 5 = 30."
        },
        {
          "q": "Mean (rata-rata) dari data 8, 10, 12, 14, 16 adalah ...",
          "options": [
            "14",
            "12",
            "13",
            "11"
          ],
          "answer": 1,
          "explain": "Jumlah data = 60, banyak data = 5, maka mean = 60 : 5 = 12."
        },
        {
          "q": "Mean (rata-rata) dari data 14, 16, 18, 20 adalah ...",
          "options": [
            "17",
            "18",
            "16",
            "19"
          ],
          "answer": 0,
          "explain": "Jumlah data = 68, banyak data = 4, maka mean = 68 : 4 = 17."
        },
        {
          "q": "Mean (rata-rata) dari data 5, 10, 15, 20, 25 adalah ...",
          "options": [
            "17",
            "15",
            "16",
            "14"
          ],
          "answer": 1,
          "explain": "Jumlah data = 75, banyak data = 5, maka mean = 75 : 5 = 15."
        },
        {
          "q": "Mean (rata-rata) dari data 6, 9, 12, 15, 18 adalah ...",
          "options": [
            "11",
            "14",
            "12",
            "13"
          ],
          "answer": 2,
          "explain": "Jumlah data = 60, banyak data = 5, maka mean = 60 : 5 = 12."
        },
        {
          "q": "Mean (rata-rata) dari data 9, 11, 13, 15, 17 adalah ...",
          "options": [
            "15",
            "13",
            "14",
            "12"
          ],
          "answer": 1,
          "explain": "Jumlah data = 65, banyak data = 5, maka mean = 65 : 5 = 13."
        },
        {
          "q": "Mean (rata-rata) dari data 10, 20, 30, 40 adalah ...",
          "options": [
            "25",
            "26",
            "24",
            "27"
          ],
          "answer": 0,
          "explain": "Jumlah data = 100, banyak data = 4, maka mean = 100 : 4 = 25."
        },
        {
          "q": "Mean (rata-rata) dari data 7, 8, 9, 10, 11 adalah ...",
          "options": [
            "10",
            "8",
            "11",
            "9"
          ],
          "answer": 3,
          "explain": "Jumlah data = 45, banyak data = 5, maka mean = 45 : 5 = 9."
        },
        {
          "q": "Median dari data 12, 5, 9, 14, 7 adalah ...",
          "options": [
            "5",
            "9",
            "7",
            "12"
          ],
          "answer": 1,
          "explain": "Setelah diurutkan (5, 7, 9, 12, 14), nilai tengah adalah 9."
        },
        {
          "q": "Median dari data 20, 11, 15, 18, 13 adalah ...",
          "options": [
            "18",
            "11",
            "15",
            "13"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (11, 13, 15, 18, 20), nilai tengah adalah 15."
        },
        {
          "q": "Median dari data 8, 3, 10, 6, 4 adalah ...",
          "options": [
            "8",
            "3",
            "6",
            "4"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (3, 4, 6, 8, 10), nilai tengah adalah 6."
        },
        {
          "q": "Median dari data 25, 17, 21, 19, 30 adalah ...",
          "options": [
            "25",
            "17",
            "21",
            "19"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (17, 19, 21, 25, 30), nilai tengah adalah 21."
        },
        {
          "q": "Median dari data 16, 9, 12, 14, 7 adalah ...",
          "options": [
            "12",
            "9",
            "14",
            "7"
          ],
          "answer": 0,
          "explain": "Setelah diurutkan (7, 9, 12, 14, 16), nilai tengah adalah 12."
        },
        {
          "q": "Median dari data 31, 22, 27, 24, 29 adalah ...",
          "options": [
            "29",
            "22",
            "27",
            "24"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (22, 24, 27, 29, 31), nilai tengah adalah 27."
        },
        {
          "q": "Median dari data 11, 4, 8, 6, 15 adalah ...",
          "options": [
            "4",
            "8",
            "6",
            "11"
          ],
          "answer": 1,
          "explain": "Setelah diurutkan (4, 6, 8, 11, 15), nilai tengah adalah 8."
        },
        {
          "q": "Median dari data 19, 13, 17, 15, 23 adalah ...",
          "options": [
            "19",
            "13",
            "17",
            "15"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (13, 15, 17, 19, 23), nilai tengah adalah 17."
        },
        {
          "q": "Median dari data 28, 14, 22, 18, 26 adalah ...",
          "options": [
            "26",
            "14",
            "22",
            "18"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (14, 18, 22, 26, 28), nilai tengah adalah 22."
        },
        {
          "q": "Median dari data 9, 2, 7, 5, 13 adalah ...",
          "options": [
            "9",
            "2",
            "7",
            "5"
          ],
          "answer": 2,
          "explain": "Setelah diurutkan (2, 5, 7, 9, 13), nilai tengah adalah 7."
        },
        {
          "q": "Modus dari data 4, 5, 6, 6, 7, 8 adalah ...",
          "options": [
            "8",
            "6",
            "5",
            "7"
          ],
          "answer": 1,
          "explain": "Nilai 6 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 10, 12, 12, 12, 14, 15 adalah ...",
          "options": [
            "10",
            "14",
            "15",
            "12"
          ],
          "answer": 3,
          "explain": "Nilai 12 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 3, 4, 5, 5, 5, 6, 7 adalah ...",
          "options": [
            "6",
            "7",
            "5",
            "4"
          ],
          "answer": 2,
          "explain": "Nilai 5 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 7, 8, 9, 9, 9, 10 adalah ...",
          "options": [
            "9",
            "7",
            "8",
            "10"
          ],
          "answer": 0,
          "explain": "Nilai 9 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 15, 16, 17, 17, 18, 19 adalah ...",
          "options": [
            "15",
            "16",
            "18",
            "17"
          ],
          "answer": 3,
          "explain": "Nilai 17 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 2, 3, 4, 4, 4, 5, 6 adalah ...",
          "options": [
            "5",
            "6",
            "4",
            "3"
          ],
          "answer": 2,
          "explain": "Nilai 4 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 20, 21, 22, 22, 23, 24 adalah ...",
          "options": [
            "20",
            "21",
            "23",
            "22"
          ],
          "answer": 3,
          "explain": "Nilai 22 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Modus dari data 6, 7, 8, 8, 8, 9, 10 adalah ...",
          "options": [
            "10",
            "8",
            "7",
            "9"
          ],
          "answer": 1,
          "explain": "Nilai 8 paling sering muncul dibanding nilai lainnya."
        },
        {
          "q": "Jangkauan (range) dari data 5, 12, 8, 19, 10 adalah ...",
          "options": [
            "16",
            "14",
            "19",
            "5"
          ],
          "answer": 1,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 19 - 5 = 14."
        },
        {
          "q": "Jangkauan (range) dari data 11, 24, 15, 18, 13 adalah ...",
          "options": [
            "24",
            "11",
            "15",
            "13"
          ],
          "answer": 3,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 24 - 11 = 13."
        },
        {
          "q": "Jangkauan (range) dari data 4, 17, 9, 12, 6 adalah ...",
          "options": [
            "4",
            "15",
            "13",
            "17"
          ],
          "answer": 2,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 17 - 4 = 13."
        },
        {
          "q": "Jangkauan (range) dari data 20, 35, 25, 30, 22 adalah ...",
          "options": [
            "35",
            "20",
            "17",
            "15"
          ],
          "answer": 3,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 35 - 20 = 15."
        },
        {
          "q": "Jangkauan (range) dari data 7, 21, 14, 10, 16 adalah ...",
          "options": [
            "14",
            "21",
            "7",
            "16"
          ],
          "answer": 0,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 21 - 7 = 14."
        },
        {
          "q": "Jangkauan (range) dari data 13, 29, 18, 22, 15 adalah ...",
          "options": [
            "29",
            "13",
            "18",
            "16"
          ],
          "answer": 3,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 29 - 13 = 16."
        },
        {
          "q": "Jangkauan (range) dari data 6, 18, 11, 9, 15 adalah ...",
          "options": [
            "14",
            "12",
            "18",
            "6"
          ],
          "answer": 1,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 18 - 6 = 12."
        },
        {
          "q": "Jangkauan (range) dari data 15, 33, 20, 25, 19 adalah ...",
          "options": [
            "33",
            "15",
            "20",
            "18"
          ],
          "answer": 3,
          "explain": "Jangkauan = nilai terbesar - nilai terkecil = 33 - 15 = 18."
        }
      ],
      "quickTips": [
        "Mean = Jumlah semua nilai ÷ Banyak data.",
        "Median wajib urutkan data dulu dari kecil ke besar.",
        "Modus adalah nilai dengan frekuensi terbanyak (paling sering muncul).",
        "Jangkauan (range) cukup kurangkan nilai terbesar dengan nilai terkecil."
      ],
      "animation": {
        "title": "Visualisasi Diagram Batang Data",
        "story": "Membandingkan tinggi batang membantu melihat modus, nilai maksimum, minimum, dan sebaran data.",
        "frames": [
          {
            "caption": "Empat kelompok data awal: 4, 6, 8, 10.",
            "visual": "bars",
            "value": "4,6,8,10"
          },
          {
            "caption": "Data diperbarui: 5, 9, 7, 12 (jangkauan = 12 - 5 = 7).",
            "visual": "bars",
            "value": "5,9,7,12"
          },
          {
            "caption": "Batang tertinggi menunjukkan nilai maksimum atau frekuensi terbesar.",
            "visual": "bars",
            "value": "6,10,14,8"
          }
        ]
      }
    }
  ]
};
