// Matematika SMP Kelas 8 — Kurikulum Merdeka.
// Tiap bab: materi lengkap (4-5 bagian), 2-3 contoh soal, 5 soal latihan,
// bank 50 soal untuk kuis/ujian acak, Rumus Cepat, dan animasi kehidupan sehari-hari.
export const LEARN_TRACKS_MATH_SMP8 = [
  {
    "chapters": [
      {
        "animation": {
          "title": "Pola Bilangan yang Tumbuh",
          "story": "Rani menyusun kelereng mengikuti pola: 1, 3, 6, 10, ... Setiap langkah, kelerengnya membentuk segitiga yang makin besar.",
          "frames": [
            {
              "caption": "Pola dimulai dari 1 kelereng.",
              "value": "1",
              "visual": "dots"
            },
            {
              "caption": "Ditambah 2 kelereng menjadi 3.",
              "value": "3",
              "visual": "dots"
            },
            {
              "caption": "Ditambah 3 kelereng menjadi 6.",
              "value": "6",
              "visual": "dots"
            },
            {
              "caption": "Ditambah 4 kelereng menjadi 10. Polanya: tambah 1, 2, 3, 4, ...",
              "value": "10",
              "visual": "dots"
            },
            {
              "caption": "Jumlah kelereng tiap langkah membentuk batang yang makin tinggi.",
              "value": "1,3,6,10",
              "visual": "bars"
            }
          ]
        },
        "bank": [
          {
            "answer": 2,
            "explain": "3, 7, 11, 15, ... adalah barisan aritmetika dengan beda 4. Suku berikutnya = 15 + 4 = 19.",
            "options": [
              "20",
              "18",
              "19",
              "23"
            ],
            "q": "Suku berikutnya dari barisan 3, 7, 11, 15, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "b = (23 - 11) : (7 - 3) = 3, a = 11 - 2 x 3 = 5. U_10 = 5 + 9 x 3 = 32.",
            "options": [
              "29",
              "35",
              "26",
              "32"
            ],
            "q": "Diketahui U_3 = 11 dan U_7 = 23 pada barisan aritmetika. Suku ke-10 barisan tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "Pola persegi panjang suku ke-n = n(n + 1) = 12 x 13 = 156.",
            "options": [
              "156",
              "168",
              "144",
              "145"
            ],
            "q": "Suku ke-12 dari pola bilangan persegi panjang 2, 6, 12, 20, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "T_12 = 12(12 + 1) : 2 = 78.",
            "options": [
              "90",
              "78",
              "66",
              "79"
            ],
            "q": "Suku ke-12 dari pola bilangan segitiga 1, 3, 6, 10, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "10, 12, 14, 16, ... adalah barisan aritmetika dengan beda 2. Suku berikutnya = 16 + 2 = 18.",
            "options": [
              "18",
              "19",
              "17",
              "20"
            ],
            "q": "Suku berikutnya dari barisan 10, 12, 14, 16, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "Suku ke-n bilangan ganjil = 2n - 1, jadi 2 x 30 - 1 = 59.",
            "options": [
              "61",
              "57",
              "60",
              "59"
            ],
            "q": "Suku ke-30 dari barisan bilangan ganjil 1, 3, 5, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "Barisan geometri dengan rasio 4. Suku berikutnya = 64 x 4 = 256.",
            "options": [
              "256",
              "1.024",
              "257",
              "255"
            ],
            "q": "Suku berikutnya dari barisan 1, 4, 16, 64, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "5, 11, 17, 23, ... adalah barisan aritmetika dengan beda 6. Suku berikutnya = 23 + 6 = 29.",
            "options": [
              "30",
              "29",
              "28",
              "35"
            ],
            "q": "Suku berikutnya dari barisan 5, 11, 17, 23, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "Barisan geometri dengan rasio 3. Suku berikutnya = 108 x 3 = 324.",
            "options": [
              "324",
              "972",
              "325",
              "323"
            ],
            "q": "Suku berikutnya dari barisan 4, 12, 36, 108, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_8 = 2 + (8 - 1)b = 30, jadi (8 - 1)b = 28, b = 4.",
            "options": [
              "5",
              "3",
              "6",
              "4"
            ],
            "q": "Barisan aritmetika dengan suku pertama 2 dan suku ke-8 adalah 30. Beda barisan tersebut adalah ..."
          },
          {
            "answer": 2,
            "explain": "Suku ke-n pola kubus = n^3 = 5^3 = 125.",
            "options": [
              "126",
              "216",
              "125",
              "25"
            ],
            "q": "Suku ke-5 dari pola bilangan kubus 1, 8, 27, 64, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "Suku ke-n bilangan ganjil = 2n - 1, jadi 2 x 20 - 1 = 39.",
            "options": [
              "41",
              "39",
              "37",
              "40"
            ],
            "q": "Suku ke-20 dari barisan bilangan ganjil 1, 3, 5, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_8 = 2 + (8 - 1) x 5 = 2 + 35 = 37.",
            "options": [
              "42",
              "32",
              "38",
              "37"
            ],
            "q": "Suku ke-8 dari barisan aritmetika 2, 7, 12, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan aritmetika a = 12, b = -2. U_5 = 12 + 4 x (-2) = 4.",
            "options": [
              "7",
              "1",
              "4",
              "14"
            ],
            "q": "Tumpukan batu bata disusun: baris bawah 12 bata, tiap baris di atasnya 2 bata lebih sedikit. Banyak bata pada baris ke-5 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Tiap suku adalah jumlah dua suku sebelumnya: 8 + 13 = 21.",
            "options": [
              "22",
              "20",
              "21",
              "23"
            ],
            "q": "Suku berikutnya dari barisan 1, 1, 2, 3, 5, 8, 13, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan geometri dengan rasio 3. Suku berikutnya = 81 x 3 = 243.",
            "options": [
              "729",
              "244",
              "243",
              "242"
            ],
            "q": "Suku berikutnya dari barisan 3, 9, 27, 81, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "T_6 = 6(6 + 1) : 2 = 21.",
            "options": [
              "21",
              "27",
              "15",
              "22"
            ],
            "q": "Suku ke-6 dari pola bilangan segitiga 1, 3, 6, 10, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "Pola persegi panjang suku ke-n = n(n + 1) = 8 x 9 = 72.",
            "options": [
              "80",
              "72",
              "64",
              "65"
            ],
            "q": "Suku ke-8 dari pola bilangan persegi panjang 2, 6, 12, 20, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "Barisan geometri dengan rasio 4. Suku berikutnya = 128 x 4 = 512.",
            "options": [
              "512",
              "2.048",
              "513",
              "511"
            ],
            "q": "Suku berikutnya dari barisan 2, 8, 32, 128, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Pada 2, 6, 18, 54 rasionya tetap 3; yang lain selisihnya tetap (aritmetika) atau pola kuadrat.",
            "options": [
              "2, 5, 8, 11",
              "3, 6, 9, 12",
              "2, 6, 18, 54",
              "1, 4, 9, 16"
            ],
            "q": "Barisan berikut yang merupakan barisan geometri adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_6 = 4 + (6 - 1)b = 20, jadi (6 - 1)b = 16, b = 3,2.",
            "options": [
              "4,2",
              "2,2",
              "5,2",
              "3,2"
            ],
            "q": "Barisan aritmetika dengan suku pertama 4 dan suku ke-6 adalah 20. Beda barisan tersebut adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan geometri dengan rasio 5. Suku berikutnya = 125 x 5 = 625.",
            "options": [
              "3.125",
              "626",
              "625",
              "624"
            ],
            "q": "Suku berikutnya dari barisan 1, 5, 25, 125, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "Barisan geometri dengan rasio 2. Suku berikutnya = 40 x 2 = 80.",
            "options": [
              "80",
              "160",
              "81",
              "79"
            ],
            "q": "Suku berikutnya dari barisan 5, 10, 20, 40, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "U_8 = 2 x 2^7 = 2 x 128 = 256.",
            "options": [
              "256",
              "512",
              "258",
              "255"
            ],
            "q": "Suku ke-8 dari barisan geometri 2, 4, 8, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "2, 7, 12, 17, ... adalah barisan aritmetika dengan beda 5. Suku berikutnya = 17 + 5 = 22.",
            "options": [
              "23",
              "21",
              "27",
              "22"
            ],
            "q": "Suku berikutnya dari barisan 2, 7, 12, 17, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "Suku ke-n pola kubus = n^3 = 6^3 = 216.",
            "options": [
              "217",
              "343",
              "36",
              "216"
            ],
            "q": "Suku ke-6 dari pola bilangan kubus 1, 8, 27, 64, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_20 = 10 + (20 - 1) x 2 = 10 + 38 = 48.",
            "options": [
              "50",
              "46",
              "49",
              "48"
            ],
            "q": "Suku ke-20 dari barisan aritmetika 10, 12, 14, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "S_8 = 8/2 x (2 x 3 + 7 x 4) = 136.",
            "options": [
              "140",
              "132",
              "144",
              "136"
            ],
            "q": "Jumlah 8 suku pertama dari barisan 3, 7, 11, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan geometri dengan rasio 5. Suku berikutnya = 250 x 5 = 1250.",
            "options": [
              "6.250",
              "1.251",
              "1.250",
              "1.249"
            ],
            "q": "Suku berikutnya dari barisan 2, 10, 50, 250, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "U_11 = 6 + (11 - 1) x 4 = 6 + 40 = 46.",
            "options": [
              "50",
              "46",
              "42",
              "47"
            ],
            "q": "Suku ke-11 dari barisan aritmetika 6, 10, 14, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_7 = 8 + (7 - 1) x 5 = 8 + 30 = 38.",
            "options": [
              "43",
              "33",
              "39",
              "38"
            ],
            "q": "Suku ke-7 dari barisan aritmetika 8, 13, 18, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "U_5 = 1 x 4^4 = 1 x 256 = 256.",
            "options": [
              "1.024",
              "256",
              "257",
              "255"
            ],
            "q": "Suku ke-5 dari barisan geometri 1, 4, 16, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "U_7 = 5 + (7 - 1)b = 29, jadi (7 - 1)b = 24, b = 4.",
            "options": [
              "5",
              "3",
              "4",
              "6"
            ],
            "q": "Barisan aritmetika dengan suku pertama 5 dan suku ke-7 adalah 29. Beda barisan tersebut adalah ..."
          },
          {
            "answer": 1,
            "explain": "P_9 = 9^2 = 81.",
            "options": [
              "90",
              "81",
              "72",
              "100"
            ],
            "q": "Suku ke-9 dari pola bilangan persegi 1, 4, 9, 16, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "U_4 = 4 x 3^3 = 4 x 27 = 108.",
            "options": [
              "324",
              "112",
              "107",
              "108"
            ],
            "q": "Suku ke-4 dari barisan geometri 4, 12, 36, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "P_11 = 11^2 = 121.",
            "options": [
              "132",
              "110",
              "144",
              "121"
            ],
            "q": "Suku ke-11 dari pola bilangan persegi 1, 4, 9, 16, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Tiap suku adalah jumlah dua suku sebelumnya: 10 + 16 = 26.",
            "options": [
              "27",
              "25",
              "26",
              "28"
            ],
            "q": "Suku berikutnya dari barisan 2, 2, 4, 6, 10, 16, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan geometri dengan rasio 2. Suku berikutnya = 24 x 2 = 48.",
            "options": [
              "96",
              "49",
              "48",
              "47"
            ],
            "q": "Suku berikutnya dari barisan 3, 6, 12, 24, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "U_5 = 3 + (5 - 1)b = 23, jadi (5 - 1)b = 20, b = 5.",
            "options": [
              "5",
              "6",
              "4",
              "7"
            ],
            "q": "Barisan aritmetika dengan suku pertama 3 dan suku ke-5 adalah 23. Beda barisan tersebut adalah ..."
          },
          {
            "answer": 2,
            "explain": "U_12 = 7 + (12 - 1) x 3 = 7 + 33 = 40.",
            "options": [
              "43",
              "37",
              "40",
              "41"
            ],
            "q": "Suku ke-12 dari barisan aritmetika 7, 10, 13, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "U_10 = 3 + (10 - 1) x 4 = 3 + 36 = 39.",
            "options": [
              "39",
              "43",
              "35",
              "40"
            ],
            "q": "Suku ke-10 dari barisan aritmetika 3, 7, 11, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "S_7 = 7/2 x (2 x 6 + 6 x 3) = 105.",
            "options": [
              "108",
              "105",
              "102",
              "112"
            ],
            "q": "Jumlah 7 suku pertama dari barisan 6, 9, 12, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "T_8 = 8(8 + 1) : 2 = 36.",
            "options": [
              "44",
              "36",
              "28",
              "37"
            ],
            "q": "Suku ke-8 dari pola bilangan segitiga 1, 3, 6, 10, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "T_10 = 10(10 + 1) : 2 = 55.",
            "options": [
              "55",
              "65",
              "45",
              "56"
            ],
            "q": "Suku ke-10 dari pola bilangan segitiga 1, 3, 6, 10, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "Barisan aritmetika a = 50.000, b = 10.000. U_6 = 50.000 + 5 x 10.000 = 100.000.",
            "options": [
              "100.003",
              "100.000",
              "99.997",
              "100.010"
            ],
            "q": "Tabungan Rudi bertambah Rp10.000,00 tiap bulan. Jika bulan pertama Rp50.000,00, tabungan bulan ke-6 adalah ..."
          },
          {
            "answer": 2,
            "explain": "U_9 = 4 + (9 - 1) x 7 = 4 + 56 = 60.",
            "options": [
              "67",
              "53",
              "60",
              "61"
            ],
            "q": "Suku ke-9 dari barisan aritmetika 4, 11, 18, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "Tiap suku adalah jumlah dua suku sebelumnya: 21 + 34 = 55.",
            "options": [
              "56",
              "55",
              "54",
              "57"
            ],
            "q": "Suku berikutnya dari barisan 3, 5, 8, 13, 21, 34, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "Barisan aritmetika a = 20, b = 3. U_8 = 20 + 7 x 3 = 41.",
            "options": [
              "44",
              "38",
              "41",
              "51"
            ],
            "q": "Baris pertama gedung pertunjukan mempunyai 20 kursi. Tiap baris berikutnya bertambah 3 kursi. Banyak kursi pada baris ke-8 adalah ..."
          },
          {
            "answer": 1,
            "explain": "S_12 = 12/2 x (2 x 5 + 11 x 2) = 192.",
            "options": [
              "194",
              "192",
              "190",
              "204"
            ],
            "q": "Jumlah 12 suku pertama dari barisan 5, 7, 9, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "U_13 = 12 + (13 - 1) x 3 = 12 + 36 = 48.",
            "options": [
              "51",
              "45",
              "48",
              "49"
            ],
            "q": "Suku ke-13 dari barisan aritmetika 12, 15, 18, ... adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "39",
            "q": "Contoh: Tentukan suku ke-10 dari barisan 3, 7, 11, 15, ...",
            "steps": [
              "Barisan ini aritmetika dengan a = 3 dan b = 7 - 3 = 4.",
              "Rumus suku ke-n: U_n = a + (n - 1)b.",
              "U_10 = 3 + (10 - 1) x 4 = 3 + 36 = 39."
            ]
          },
          {
            "answer": "486",
            "q": "Contoh: Tentukan suku ke-6 dari barisan geometri 2, 6, 18, ...",
            "steps": [
              "Barisan ini geometri dengan a = 2 dan r = 6 : 2 = 3.",
              "Rumus suku ke-n: U_n = a x r^(n - 1).",
              "U_6 = 2 x 3^5 = 2 x 243 = 486."
            ]
          },
          {
            "answer": "155",
            "q": "Contoh: Hitung jumlah 10 suku pertama dari barisan 2, 5, 8, 11, ...",
            "steps": [
              "Barisan aritmetika dengan a = 2 dan b = 3.",
              "S_10 = 10/2 x (2 x 2 + (10 - 1) x 3) = 5 x (4 + 27) = 5 x 31.",
              "Jadi jumlahnya 155."
            ]
          }
        ],
        "id": "mat-smp8-pola-bilangan",
        "material": [
          {
            "heading": "Pola Bilangan",
            "points": [
              "Pola bilangan adalah susunan bilangan yang mengikuti aturan tertentu.",
              "Contoh pola: 1, 3, 5, 7, ... (bilangan ganjil, bertambah 2); 2, 4, 8, 16, ... (dikali 2).",
              "Pola bilangan segitiga: 1, 3, 6, 10, 15, ... dengan rumus suku ke-n: T_n = n(n + 1) : 2.",
              "Pola bilangan persegi: 1, 4, 9, 16, 25, ... dengan rumus suku ke-n: P_n = n^2.",
              "Pola bilangan persegi panjang: 2, 6, 12, 20, ... dengan rumus suku ke-n: n(n + 1)."
            ]
          },
          {
            "heading": "Barisan Aritmetika",
            "points": [
              "Barisan aritmetika: selisih (beda) antar suku selalu tetap.",
              "Rumus suku ke-n: U_n = a + (n - 1)b, dengan a = suku pertama dan b = beda.",
              "Contoh: 3, 7, 11, 15, ... mempunyai a = 3 dan b = 4, jadi U_10 = 3 + 9 x 4 = 39.",
              "Rumus jumlah n suku pertama: S_n = n/2 x (2a + (n - 1)b).",
              "Untuk mencari beda: b = U_n - U_(n-1), misalnya dari U_3 = 11 dan U_2 = 7 didapat b = 4."
            ]
          },
          {
            "heading": "Barisan Geometri",
            "points": [
              "Barisan geometri: perbandingan (rasio) antar suku selalu tetap.",
              "Rumus suku ke-n: U_n = a x r^(n - 1), dengan a = suku pertama dan r = rasio.",
              "Contoh: 2, 6, 18, 54, ... mempunyai a = 2 dan r = 3, jadi U_5 = 2 x 3^4 = 162.",
              "Rumus jumlah n suku pertama: S_n = a(r^n - 1) : (r - 1) untuk r > 1.",
              "Rasio dicari dengan r = U_n : U_(n-1), misalnya dari 5 dan 15 didapat r = 3."
            ]
          },
          {
            "heading": "Menentukan Suku Berikutnya dan Suku ke-n",
            "points": [
              "Lihat dulu selisih atau perbandingan antar suku untuk mengenali polanya.",
              "Jika selisih tetap, pakai rumus aritmetika; jika rasio tetap, pakai rumus geometri.",
              "Pola Fibonacci: tiap suku adalah jumlah dua suku sebelumnya, contoh 1, 1, 2, 3, 5, 8, 13, ...",
              "Pola bilangan kubus: 1, 8, 27, 64, ... dengan rumus suku ke-n: n^3."
            ]
          },
          {
            "heading": "Pola dalam Kehidupan Sehari-hari",
            "points": [
              "Jumlah kursi tiap baris gedung yang bertambah tetap membentuk barisan aritmetika.",
              "Bakteri yang membelah diri menjadi dua setiap jam membentuk barisan geometri.",
              "Tabungan yang bunganya tetap tiap bulan juga membentuk pola bilangan."
            ]
          }
        ],
        "practice": [
          {
            "answer": 3,
            "explain": "S_9 = 9/2 x (2 x 1 + 8 x 6) = 225.",
            "options": [
              "231",
              "219",
              "234",
              "225"
            ],
            "q": "Jumlah 9 suku pertama dari barisan 1, 7, 13, ... adalah ..."
          },
          {
            "answer": 0,
            "explain": "S_10 = 10/2 x (2 x 2 + 9 x 3) = 155.",
            "options": [
              "155",
              "158",
              "152",
              "165"
            ],
            "q": "Jumlah 10 suku pertama dari barisan 2, 5, 8, ... adalah ..."
          },
          {
            "answer": 1,
            "explain": "Suku ke-n pola kubus = n^3 = 4^3 = 64.",
            "options": [
              "65",
              "64",
              "125",
              "16"
            ],
            "q": "Suku ke-4 dari pola bilangan kubus 1, 8, 27, 64, ... adalah ..."
          },
          {
            "answer": 3,
            "explain": "Suku ke-n bilangan ganjil = 2n - 1, jadi 2 x 12 - 1 = 23.",
            "options": [
              "25",
              "21",
              "24",
              "23"
            ],
            "q": "Suku ke-12 dari barisan bilangan ganjil 1, 3, 5, ... adalah ..."
          },
          {
            "answer": 2,
            "explain": "8, 13, 18, 23, ... adalah barisan aritmetika dengan beda 5. Suku berikutnya = 23 + 5 = 28.",
            "options": [
              "29",
              "27",
              "28",
              "33"
            ],
            "q": "Suku berikutnya dari barisan 8, 13, 18, 23, ... adalah ..."
          }
        ],
        "quickTips": [
          "U_n aritmetika = a + (n - 1)b — ingat (n - 1), bukan n.",
          "U_n geometri = a x r^(n - 1) — pangkatnya (n - 1).",
          "S_n aritmetika = n/2 x (2a + (n - 1)b); bisa juga n/2 x (a + U_n).",
          "Pola segitiga T_n = n(n + 1) : 2; pola persegi P_n = n^2; pola persegi panjang = n(n + 1).",
          "Cek dulu: selisih tetap = aritmetika, rasio tetap = geometri."
        ],
        "summary": "Pola bilangan, barisan aritmetika dan geometri: suku ke-n, jumlah suku, serta pola dalam kehidupan sehari-hari.",
        "title": "Pola Bilangan & Barisan"
      },
      {
        "animation": {
          "title": "Menjelajah Bidang Kartesius",
          "story": "Dina berjalan di peta kota yang memakai koordinat. Dari titik asal, ia berjalan ke kanan lalu ke atas hingga sampai di taman.",
          "frames": [
            {
              "caption": "Titik asal O(0, 0) adalah tempat Dina mulai berjalan.",
              "value": "0,0",
              "visual": "coordinate"
            },
            {
              "caption": "Dina berjalan 3 langkah ke kanan dan 2 langkah ke atas.",
              "value": "3,2",
              "visual": "coordinate"
            },
            {
              "caption": "Titik taman berada di Kuadran I: (3, 2).",
              "value": "3,2;-2,4",
              "visual": "coordinate"
            },
            {
              "caption": "Titik di sebelah kiri atas peta berada di Kuadran II.",
              "value": "-2,4",
              "visual": "coordinate"
            }
          ]
        },
        "bank": [
          {
            "answer": 2,
            "explain": "Titik dengan y = 0 terletak pada sumbu X.",
            "options": [
              "Sumbu Y",
              "Kuadran I",
              "Sumbu X",
              "Kuadran IV"
            ],
            "q": "Titik (5, 0) terletak pada ..."
          },
          {
            "answer": 2,
            "explain": "Jarak ke sumbu Y adalah nilai mutlak x, yaitu |-3| = 3 satuan.",
            "options": [
              "2 satuan",
              "5 satuan",
              "3 satuan",
              "1 satuan"
            ],
            "q": "Jarak titik (-3, 2) terhadap sumbu Y adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(9^2 + 40^2) = akar(1681) = 41 satuan.",
            "options": [
              "42 satuan",
              "40 satuan",
              "41 satuan",
              "43 satuan"
            ],
            "q": "Jarak titik (9, 40) terhadap titik asal adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak ke sumbu X adalah nilai mutlak y, yaitu |-5| = 5 satuan.",
            "options": [
              "4 satuan",
              "9 satuan",
              "5 satuan",
              "1 satuan"
            ],
            "q": "Jarak titik (4, -5) terhadap sumbu X adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ke kanan 4 berarti x = 4, ke atas 3 berarti y = 3, jadi A(4, 3).",
            "options": [
              "(4, 3)",
              "(3, 4)",
              "(-4, 3)",
              "(4, -3)"
            ],
            "q": "Titik A berada 4 satuan ke kanan dan 3 satuan ke atas dari titik asal. Koordinat titik A adalah ..."
          },
          {
            "answer": 2,
            "explain": "Titik D harus berbagi x dengan A (x = 1) dan y dengan C (y = 6), jadi D(1, 6).",
            "options": [
              "(5, 2)",
              "(1, 2)",
              "(1, 6)",
              "(5, 6)"
            ],
            "q": "Persegi panjang ABCD mempunyai A(1, 2), B(5, 2), dan C(5, 6). Koordinat titik D adalah ..."
          },
          {
            "answer": 1,
            "explain": "Pencerminan terhadap sumbu Y mengubah tanda x saja: (-3, 2) menjadi (3, 2).",
            "options": [
              "(-3, -2)",
              "(3, 2)",
              "(3, -2)",
              "(-3, 2)"
            ],
            "q": "Jika titik (-3, 2) dicerminkan terhadap sumbu Y, koordinat bayangannya adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ke kanan 4: x = 2 + 4 = 6. Ke bawah 2: y = 3 - 2 = 1. Jadi (6, 1).",
            "options": [
              "(-2, 5)",
              "(6, 5)",
              "(2, 1)",
              "(6, 1)"
            ],
            "q": "Titik (2, 3) digeser 4 satuan ke kanan dan 2 satuan ke bawah. Koordinat bayangannya adalah ..."
          },
          {
            "answer": 2,
            "explain": "Titik keempat berbagi x dengan C (x = 5) dan y dengan A (y = 3), jadi (5, 3).",
            "options": [
              "(2, -1)",
              "(5, -1)",
              "(5, 3)",
              "(2, 3)"
            ],
            "q": "Titik A(2, 3), B(2, -1), dan C(5, -1) adalah tiga titik sudut persegi panjang. Titik sudut keempat adalah ..."
          },
          {
            "answer": 3,
            "explain": "x = -3 (negatif), y = 1 (positif), jadi titik berada di Kuadran II.",
            "options": [
              "Kuadran I",
              "Kuadran III",
              "Kuadran IV",
              "Kuadran II"
            ],
            "q": "Titik (-3, 1) terletak di ..."
          },
          {
            "answer": 3,
            "explain": "Titik dengan y = 0 terletak pada sumbu X.",
            "options": [
              "Sumbu Y",
              "Kuadran I",
              "Kuadran IV",
              "Sumbu X"
            ],
            "q": "Titik (6, 0) terletak pada ..."
          },
          {
            "answer": 3,
            "explain": "Kedua titik segaris mendatar, jaraknya = |-6 - -2| = 4 satuan.",
            "options": [
              "5 satuan",
              "3 satuan",
              "6 satuan",
              "4 satuan"
            ],
            "q": "Jarak titik (-6, 2) dan (-2, 2) adalah ..."
          },
          {
            "answer": 0,
            "explain": "x = 3 (positif), y = 4 (positif), jadi titik berada di Kuadran I.",
            "options": [
              "Kuadran I",
              "Kuadran II",
              "Kuadran III",
              "Kuadran IV"
            ],
            "q": "Titik (3, 4) terletak di ..."
          },
          {
            "answer": 1,
            "explain": "Pencerminan terhadap sumbu Y mengubah tanda x saja: (5, -4) menjadi (-5, -4).",
            "options": [
              "(5, 4)",
              "(-5, -4)",
              "(-5, 4)",
              "(5, -4)"
            ],
            "q": "Jika titik (5, -4) dicerminkan terhadap sumbu Y, koordinat bayangannya adalah ..."
          },
          {
            "answer": 2,
            "explain": "Ke kiri 2 berarti x = -2, ke atas 6 berarti y = 6, jadi C(-2, 6).",
            "options": [
              "(2, 6)",
              "(-2, -6)",
              "(-2, 6)",
              "(6, -2)"
            ],
            "q": "Titik C berada 2 satuan ke kiri dan 6 satuan ke atas dari titik asal. Koordinat titik C adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jarak = akar(9^2 + 12^2) = akar(225) = 15 satuan.",
            "options": [
              "16 satuan",
              "14 satuan",
              "17 satuan",
              "15 satuan"
            ],
            "q": "Jarak titik (9, 12) terhadap titik asal adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kedua titik segaris tegak, jaraknya = |3 - -4| = 7 satuan.",
            "options": [
              "7 satuan",
              "8 satuan",
              "6 satuan",
              "9 satuan"
            ],
            "q": "Jarak titik (1, 3) dan (1, -4) adalah ..."
          },
          {
            "answer": 2,
            "explain": "x = -4 (negatif), y = -3 (negatif), jadi titik berada di Kuadran III.",
            "options": [
              "Kuadran I",
              "Kuadran II",
              "Kuadran III",
              "Kuadran IV"
            ],
            "q": "Titik (-4, -3) terletak di ..."
          },
          {
            "answer": 2,
            "explain": "x = -3 + 5 = 2, y = 5 - 3 = 2. Jadi (2, 2).",
            "options": [
              "(-8, 2)",
              "(2, 8)",
              "(2, 2)",
              "(-3, 2)"
            ],
            "q": "Titik (-3, 5) digeser 5 satuan ke kanan dan 3 satuan ke bawah. Koordinat bayangannya adalah ..."
          },
          {
            "answer": 0,
            "explain": "x = 4 - 3 = 1, y = -1 + 4 = 3. Jadi (1, 3).",
            "options": [
              "(1, 3)",
              "(7, 3)",
              "(1, -5)",
              "(7, -5)"
            ],
            "q": "Titik (4, -1) digeser 3 satuan ke kiri dan 4 satuan ke atas. Koordinat bayangannya adalah ..."
          },
          {
            "answer": 1,
            "explain": "x = -2 (negatif), y = 5 (positif), jadi titik berada di Kuadran II.",
            "options": [
              "Kuadran I",
              "Kuadran II",
              "Kuadran III",
              "Kuadran IV"
            ],
            "q": "Titik (-2, 5) terletak di ..."
          },
          {
            "answer": 3,
            "explain": "Di atas berarti y bertambah 5: y = 3 + 5 = 8, x tetap 2. Jadi (2, 8).",
            "options": [
              "(7, 3)",
              "(2, -2)",
              "(-3, 3)",
              "(2, 8)"
            ],
            "q": "Koordinat titik yang berjarak 5 satuan di atas titik (2, 3) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Titik (0, 0) adalah titik asal, tempat sumbu X dan sumbu Y berpotongan.",
            "options": [
              "Titik sudut",
              "Titik tengah",
              "Titik asal",
              "Titik potong kuadran"
            ],
            "q": "Titik (0, 0) disebut ..."
          },
          {
            "answer": 0,
            "explain": "x = 4 (positif), y = -7 (negatif), jadi titik berada di Kuadran IV.",
            "options": [
              "Kuadran IV",
              "Kuadran I",
              "Kuadran II",
              "Kuadran III"
            ],
            "q": "Titik (4, -7) terletak di ..."
          },
          {
            "answer": 3,
            "explain": "Pencerminan terhadap sumbu X mengubah tanda y saja: (3, -2) menjadi (3, 2).",
            "options": [
              "(-3, -2)",
              "(-3, 2)",
              "(3, -2)",
              "(3, 2)"
            ],
            "q": "Jika titik P(3, -2) dicerminkan terhadap sumbu X, koordinat bayangannya adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jarak = akar(8^2 + 15^2) = akar(289) = 17 satuan.",
            "options": [
              "17 satuan",
              "18 satuan",
              "16 satuan",
              "19 satuan"
            ],
            "q": "Jarak titik (8, 15) terhadap titik asal adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kuadran III adalah daerah x negatif dan y negatif.",
            "options": [
              "x negatif dan y negatif",
              "x positif dan y positif",
              "x negatif dan y positif",
              "x positif dan y negatif"
            ],
            "q": "Titik yang terletak di Kuadran III mempunyai ..."
          },
          {
            "answer": 1,
            "explain": "Jarak = akar(24^2 + 7^2) = akar(625) = 25 satuan.",
            "options": [
              "26 satuan",
              "25 satuan",
              "24 satuan",
              "27 satuan"
            ],
            "q": "Jarak titik (24, 7) terhadap titik asal adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jarak = akar((4 - 1)^2 + (5 - 1)^2) = akar(25) = 5 satuan.",
            "options": [
              "6 satuan",
              "5 satuan",
              "4 satuan",
              "7 satuan"
            ],
            "q": "Jarak titik (1, 1) dan (4, 5) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Titik tengah: x = (2 + 8) : 2 = 5, y = (2 + 6) : 2 = 4. Jadi (5, 4).",
            "options": [
              "(3, 3)",
              "(6, 5)",
              "(4, 4)",
              "(5, 4)"
            ],
            "q": "Titik tengah ruas garis yang menghubungkan (2, 2) dan (8, 6) adalah ..."
          },
          {
            "answer": 1,
            "explain": "x = -6 (negatif), y = -2 (negatif), jadi titik berada di Kuadran III.",
            "options": [
              "Kuadran I",
              "Kuadran III",
              "Kuadran II",
              "Kuadran IV"
            ],
            "q": "Titik (-6, -2) terletak di ..."
          },
          {
            "answer": 2,
            "explain": "Kedua titik segaris mendatar, jaraknya = |1 - -5| = 6 satuan.",
            "options": [
              "7 satuan",
              "5 satuan",
              "6 satuan",
              "8 satuan"
            ],
            "q": "Jarak titik (1, 6) dan (-5, 6) adalah ..."
          },
          {
            "answer": 1,
            "explain": "x = 7 (positif), y = -4 (negatif), jadi titik berada di Kuadran IV.",
            "options": [
              "Kuadran I",
              "Kuadran IV",
              "Kuadran II",
              "Kuadran III"
            ],
            "q": "Titik (7, -4) terletak di ..."
          },
          {
            "answer": 2,
            "explain": "x = 5 (positif), y = -2 (negatif), jadi titik berada di Kuadran IV.",
            "options": [
              "Kuadran I",
              "Kuadran II",
              "Kuadran IV",
              "Kuadran III"
            ],
            "q": "Titik (5, -2) terletak di ..."
          },
          {
            "answer": 1,
            "explain": "Alas = 4, tinggi = 3, luas = 1/2 x 4 x 3 = 6 satuan luas.",
            "options": [
              "12 satuan luas",
              "6 satuan luas",
              "7 satuan luas",
              "9 satuan luas"
            ],
            "q": "Segitiga dengan titik sudut (0, 0), (4, 0), dan (0, 3) mempunyai luas ..."
          },
          {
            "answer": 1,
            "explain": "Panjang = 6 - 1 = 5, lebar = 4 - 1 = 3, keliling = 2 x (5 + 3) = 16 satuan.",
            "options": [
              "15 satuan",
              "16 satuan",
              "14 satuan",
              "20 satuan"
            ],
            "q": "Persegi panjang dengan titik sudut (1, 1), (6, 1), (6, 4), dan (1, 4) mempunyai keliling ..."
          },
          {
            "answer": 3,
            "explain": "x = 2 (positif), y = 9 (positif), jadi titik berada di Kuadran I.",
            "options": [
              "Kuadran II",
              "Kuadran III",
              "Kuadran IV",
              "Kuadran I"
            ],
            "q": "Titik (2, 9) terletak di ..."
          },
          {
            "answer": 3,
            "explain": "Titik S berbagi x dengan P (x = 2) dan y dengan R (y = 4), jadi S(2, 4).",
            "options": [
              "(7, 4)",
              "(2, 1)",
              "(7, 1)",
              "(2, 4)"
            ],
            "q": "Persegi panjang PQRS mempunyai P(2, 1), Q(7, 1), dan R(7, 4). Koordinat titik S adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(6^2 + 8^2) = akar(100) = 10 satuan.",
            "options": [
              "11 satuan",
              "9 satuan",
              "10 satuan",
              "12 satuan"
            ],
            "q": "Jarak titik (6, 8) terhadap titik asal adalah ..."
          },
          {
            "answer": 2,
            "explain": "Titik dengan x = 0 terletak pada sumbu Y.",
            "options": [
              "Sumbu X",
              "Kuadran III",
              "Sumbu Y",
              "Kuadran IV"
            ],
            "q": "Titik (0, -4) terletak pada ..."
          },
          {
            "answer": 3,
            "explain": "Kedua titik segaris mendatar, jaraknya = |2 - 8| = 6 satuan.",
            "options": [
              "7 satuan",
              "5 satuan",
              "8 satuan",
              "6 satuan"
            ],
            "q": "Jarak titik (2, 3) dan (8, 3) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(5^2 + 12^2) = akar(169) = 13 satuan.",
            "options": [
              "14 satuan",
              "12 satuan",
              "13 satuan",
              "15 satuan"
            ],
            "q": "Jarak titik (5, 12) terhadap titik asal adalah ..."
          },
          {
            "answer": 1,
            "explain": "Panjang = 6 - 1 = 5, lebar = 4 - 1 = 3, luas = 5 x 3 = 15 satuan luas.",
            "options": [
              "12 satuan luas",
              "15 satuan luas",
              "20 satuan luas",
              "10 satuan luas"
            ],
            "q": "Persegi panjang dengan titik sudut (1, 1), (6, 1), (6, 4), dan (1, 4) mempunyai luas ..."
          },
          {
            "answer": 1,
            "explain": "Jarak = akar(3^2 + 4^2) = akar(25) = 5 satuan.",
            "options": [
              "6 satuan",
              "5 satuan",
              "4 satuan",
              "7 satuan"
            ],
            "q": "Jarak titik (3, 4) terhadap titik asal adalah ..."
          },
          {
            "answer": 1,
            "explain": "Kedua titik segaris tegak, jaraknya = |-1 - 6| = 7 satuan.",
            "options": [
              "8 satuan",
              "7 satuan",
              "6 satuan",
              "9 satuan"
            ],
            "q": "Jarak titik (-2, -1) dan (-2, 6) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Di kiri berarti x berkurang 4: x = 1 - 4 = -3, y tetap -2. Jadi (-3, -2).",
            "options": [
              "(5, -2)",
              "(1, 2)",
              "(-3, -2)",
              "(1, -6)"
            ],
            "q": "Koordinat titik yang berjarak 4 satuan di kiri titik (1, -2) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jarak = akar((5 - 2)^2 + (7 - 3)^2) = akar(25) = 5 satuan.",
            "options": [
              "6 satuan",
              "4 satuan",
              "7 satuan",
              "5 satuan"
            ],
            "q": "Jarak titik (2, 3) dan (5, 7) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jarak = akar((7 - 1)^2 + (10 - 2)^2) = akar(100) = 10 satuan.",
            "options": [
              "11 satuan",
              "10 satuan",
              "9 satuan",
              "12 satuan"
            ],
            "q": "Jarak titik (1, 2) dan (7, 10) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kedua titik mempunyai y yang sama dan x yang berlawanan tanda, jadi simetris terhadap sumbu Y.",
            "options": [
              "Sumbu Y",
              "Sumbu X",
              "Titik asal",
              "Garis y = x"
            ],
            "q": "Titik A(3, -4) dan B(-3, -4) simetris terhadap ..."
          },
          {
            "answer": 0,
            "explain": "Ke kiri 5 berarti x = -5, ke bawah 2 berarti y = -2, jadi B(-5, -2).",
            "options": [
              "(-5, -2)",
              "(5, 2)",
              "(-5, 2)",
              "(5, -2)"
            ],
            "q": "Titik B berada 5 satuan ke kiri dan 2 satuan ke bawah dari titik asal. Koordinat titik B adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "Kuadran II",
            "q": "Contoh: Tentukan kuadran dari titik P(-4, 3).",
            "steps": [
              "Titik P mempunyai x = -4 (negatif) dan y = 3 (positif).",
              "x negatif dan y positif adalah ciri Kuadran II.",
              "Jadi titik P terletak di Kuadran II."
            ]
          },
          {
            "answer": "8 satuan",
            "q": "Contoh: Hitung jarak titik A(2, 5) dan B(2, -3).",
            "steps": [
              "Kedua titik mempunyai x yang sama (2), jadi jaraknya adalah selisih nilai y.",
              "Jarak = |5 - (-3)| = |8| = 8 satuan."
            ]
          },
          {
            "answer": "(1, -1)",
            "q": "Contoh: Titik (3, 4) digeser 2 satuan ke kiri dan 5 satuan ke bawah. Tentukan koordinat bayangannya.",
            "steps": [
              "Geser ke kiri 2 satuan: x = 3 - 2 = 1.",
              "Geser ke bawah 5 satuan: y = 4 - 5 = -1.",
              "Jadi bayangannya adalah titik (1, -1)."
            ]
          }
        ],
        "id": "mat-smp8-koordinat",
        "material": [
          {
            "heading": "Sistem Koordinat Kartesius",
            "points": [
              "Koordinat Kartesius dibentuk oleh dua garis bilangan yang tegak lurus: sumbu X (mendatar) dan sumbu Y (tegak).",
              "Titik potong kedua sumbu disebut titik asal, ditulis O(0, 0).",
              "Posisi titik ditulis (x, y): x = jarak dari sumbu Y, y = jarak dari sumbu X.",
              "Untuk menulis koordinat: sebutkan dulu x, lalu y. Contoh titik A(3, 2) berarti x = 3 dan y = 2."
            ]
          },
          {
            "heading": "Menentukan Koordinat Titik",
            "points": [
              "Tarik garis tegak dari titik ke sumbu X untuk membaca nilai x.",
              "Tarik garis mendatar dari titik ke sumbu Y untuk membaca nilai y.",
              "Titik di sebelah kanan sumbu Y mempunyai x positif; di sebelah kiri, x negatif.",
              "Titik di atas sumbu X mempunyai y positif; di bawah sumbu X, y negatif."
            ]
          },
          {
            "heading": "Kuadran",
            "points": [
              "Bidang koordinat dibagi menjadi empat kuadran oleh sumbu X dan sumbu Y.",
              "Kuadran I: x positif, y positif. Kuadran II: x negatif, y positif.",
              "Kuadran III: x negatif, y negatif. Kuadran IV: x positif, y negatif.",
              "Titik pada sumbu X atau sumbu Y tidak termasuk kuadran mana pun."
            ]
          },
          {
            "heading": "Jarak dan Posisi Titik",
            "points": [
              "Jarak dua titik yang segaris mendatar = selisih nilai x-nya: jarak A(x1, y) dan B(x2, y) adalah |x1 - x2|.",
              "Jarak dua titik yang segaris tegak = selisih nilai y-nya: jarak A(x, y1) dan B(x, y2) adalah |y1 - y2|.",
              "Jarak titik (a, b) ke titik asal memakai Pythagoras: akar(a^2 + b^2). Contoh titik (3, 4) jaraknya 5 satuan.",
              "Titik tengah ruas garis mendatar atau tegak: ambil nilai tengah dari x atau y-nya."
            ]
          },
          {
            "heading": "Menggambar Titik dan Bangun",
            "points": [
              "Untuk menggambar titik, cari dulu x pada sumbu X, lalu naik atau turun sejauh y.",
              "Empat titik dapat membentuk persegi panjang bila dua titik berbagi x yang sama dan dua titik berbagi y yang sama.",
              "Menggeser titik (a, b) sejauh p ke kanan dan q ke atas menghasilkan titik (a + p, b + q)."
            ]
          }
        ],
        "practice": [
          {
            "answer": 1,
            "explain": "Kedua titik segaris tegak, jaraknya = |4 - 2| = 2 satuan.",
            "options": [
              "3 satuan",
              "2 satuan",
              "1 satuan",
              "4 satuan"
            ],
            "q": "Jarak titik (-3, 4) dan (-3, 2) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Titik tengah: x = (1 + 7) : 2 = 4, y = (5 + 9) : 2 = 7. Jadi (4, 7).",
            "options": [
              "(3, 3)",
              "(6, 5)",
              "(4, 7)",
              "(4, 4)"
            ],
            "q": "Titik tengah ruas garis yang menghubungkan (1, 5) dan (7, 9) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jarak = akar(12^2 + 5^2) = akar(169) = 13 satuan.",
            "options": [
              "13 satuan",
              "14 satuan",
              "12 satuan",
              "15 satuan"
            ],
            "q": "Jarak titik (12, 5) terhadap titik asal adalah ..."
          },
          {
            "answer": 3,
            "explain": "Kedua titik segaris mendatar, jaraknya = |-3 - 4| = 7 satuan.",
            "options": [
              "8 satuan",
              "6 satuan",
              "9 satuan",
              "7 satuan"
            ],
            "q": "Jarak titik (-3, -1) dan (4, -1) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(20^2 + 21^2) = akar(841) = 29 satuan.",
            "options": [
              "30 satuan",
              "28 satuan",
              "29 satuan",
              "31 satuan"
            ],
            "q": "Jarak titik (20, 21) terhadap titik asal adalah ..."
          }
        ],
        "quickTips": [
          "Tulis koordinat selalu (x, y) — x dulu, baru y.",
          "Kuadran I (+, +), II (-, +), III (-, -), IV (+, -) — ingat urutannya berlawanan jarum jam dari kanan atas.",
          "Jarak mendatar = selisih x; jarak tegak = selisih y.",
          "Jarak ke titik asal (0, 0): akar(x^2 + y^2) — sering membentuk tripel Pythagoras (3, 4, 5).",
          "Geser kanan/turun: x tambah, y kurang; geser kiri/naik: x kurang, y tambah."
        ],
        "summary": "Posisi titik pada bidang Kartesius: sumbu X dan Y, kuadran, jarak titik, serta menggambar bangun.",
        "title": "Koordinat Kartesius"
      },
      {
        "animation": {
          "title": "Mesin Fungsi",
          "story": "Sebuah mesin menerima bilangan, lalu mengeluarkan bilangan lain. Mesin \"kali 2 tambah 1\" mengubah 1 menjadi 3, 2 menjadi 5, dan seterusnya.",
          "frames": [
            {
              "caption": "Mesin fungsi menerima bilangan 1.",
              "value": "1",
              "visual": "dots"
            },
            {
              "caption": "Mesin mengalikan 2 lalu menambah 1: 1 menjadi 3.",
              "value": "3",
              "visual": "dots"
            },
            {
              "caption": "Bilangan 2 masuk, keluar 5. Pasangan (1, 3) dan (2, 5) terbentuk.",
              "value": "1,2;3,5",
              "visual": "coordinate"
            },
            {
              "caption": "Setiap masukan punya tepat satu keluaran — itulah fungsi.",
              "value": "3,5,7,9",
              "visual": "bars"
            }
          ]
        },
        "bank": [
          {
            "answer": 3,
            "explain": "Hitung tiap nilai: f(1) = 2, f(2) = 5, f(3) = 8, jadi range-nya {2, 5, 8}.",
            "options": [
              "{1, 2, 3}",
              "{2, 4, 6}",
              "{4, 6, 8}",
              "{2, 5, 8}"
            ],
            "q": "Diketahui f(x) = 3x - 1 dengan domain {1, 2, 3}. Range fungsi tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(3) = 3a + 3 = 14, jadi 3a = 11, a = 4.",
            "options": [
              "4",
              "5",
              "3",
              "6"
            ],
            "q": "Fungsi f(x) = ax + 3 dan f(3) = 14. Nilai a adalah ..."
          },
          {
            "answer": 0,
            "explain": "Banyak pemetaan = (anggota B)^(anggota A) = 2^3 = 8.",
            "options": [
              "8",
              "9",
              "16",
              "6"
            ],
            "q": "Banyak pemetaan dari himpunan A yang mempunyai 3 anggota ke himpunan B yang mempunyai 2 anggota adalah ..."
          },
          {
            "answer": 1,
            "explain": "a = 8 - 5 = 3, lalu b = 5 - 3 = 2, jadi f(x) = 3x + 2.",
            "options": [
              "f(x) = 2x + 3",
              "f(x) = 3x + 2",
              "f(x) = 3x + 1",
              "f(x) = x + 4"
            ],
            "q": "Diketahui f(1) = 5 dan f(2) = 8 pada fungsi f(x) = ax + b. Rumus fungsi tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(-2) = 3 x -2 + 4 = -6 + 4 = -2.",
            "options": [
              "-2",
              "-1",
              "-3",
              "1"
            ],
            "q": "Diketahui f(x) = 3x + 4. Nilai f(-2) adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(2) = 1 x 2^2 - 3 x 2 + 2 = 0.",
            "options": [
              "1",
              "0",
              "-1",
              "2"
            ],
            "q": "Diketahui f(x) = 1x^2 - 3x + 2. Nilai f(2) adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(8) = 8/2 + 3 = 4 + 3 = 7.",
            "options": [
              "4",
              "11",
              "7",
              "5"
            ],
            "q": "Diketahui f(x) = x/2 + 3. Nilai f(8) adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(7) = 2 x 7 - 4 = 14 - 4 = 10.",
            "options": [
              "11",
              "10",
              "9",
              "12"
            ],
            "q": "Diketahui f(x) = 2x - 4. Nilai f(7) adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(5) = 3 x 5 - 2 = 15 - 2 = 13.",
            "options": [
              "14",
              "12",
              "13",
              "16"
            ],
            "q": "Diketahui f(x) = 3x - 2. Nilai f(5) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Range adalah semua anggota kedua: {1, 2, 3}.",
            "options": [
              "{1, 2, 3}",
              "{a, b, c}",
              "{1, 2}",
              "{a, 1, b}"
            ],
            "q": "Relasi {(a, 1), (b, 2), (c, 3)} dengan domain {a, b, c} mempunyai range ..."
          },
          {
            "answer": 3,
            "explain": "f(5) = 4 x 5 - 7 = 20 - 7 = 13.",
            "options": [
              "14",
              "12",
              "17",
              "13"
            ],
            "q": "Diketahui f(x) = 4x - 7. Nilai f(5) adalah ..."
          },
          {
            "answer": 1,
            "explain": "3x - 2 = 13, jadi 3x = 15, x = 5.",
            "options": [
              "6",
              "5",
              "4",
              "7"
            ],
            "q": "Diketahui f(x) = 3x - 2. Jika f(x) = 13, nilai x adalah ..."
          },
          {
            "answer": 1,
            "explain": "Banyak pemetaan = (anggota B)^(anggota A) = 2^2 = 4.",
            "options": [
              "5",
              "4",
              "8",
              "7"
            ],
            "q": "Banyak pemetaan dari himpunan A yang mempunyai 2 anggota ke himpunan B yang mempunyai 2 anggota adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(2) = 2a + 3 = 9, jadi 2a = 6, a = 3.",
            "options": [
              "3",
              "4",
              "2",
              "5"
            ],
            "q": "Fungsi f(x) = ax + 3 dan f(2) = 9. Nilai a adalah ..."
          },
          {
            "answer": 0,
            "explain": "2a - 5 = -1, jadi 2a = 4, a = 2.",
            "options": [
              "2",
              "1",
              "3",
              "-2"
            ],
            "q": "Diketahui f(x) = 2x - 5 dan f(a) = -1. Nilai a adalah ..."
          },
          {
            "answer": 2,
            "explain": "Range adalah semua anggota kedua: {3, 5}.",
            "options": [
              "{1, 2, 3}",
              "{2, 3, 4}",
              "{3, 5}",
              "{1, 3, 5}"
            ],
            "q": "Range dari himpunan pasangan berurutan {(-1, 3), (0, 3), (1, 5)} adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(3) = 6 x 3 - 5 = 18 - 5 = 13.",
            "options": [
              "14",
              "13",
              "12",
              "19"
            ],
            "q": "Diketahui f(x) = 6x - 5. Nilai f(3) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Hitung tiap nilai: f(1) = 3, f(2) = 5, f(3) = 7, jadi range-nya {3, 5, 7}.",
            "options": [
              "{1, 2, 3}",
              "{2, 4, 6}",
              "{4, 6, 8}",
              "{3, 5, 7}"
            ],
            "q": "Diketahui f(x) = 2x + 1 dengan domain {1, 2, 3}. Range fungsi tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(4) = 1 x 4^2 + 0 x 4 - 4 = 12.",
            "options": [
              "12",
              "13",
              "11",
              "14"
            ],
            "q": "Diketahui f(x) = 1x^2 + 0x - 4. Nilai f(4) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jam pertama 3.000, 4 jam berikutnya 4 x 1.500 = 6.000. Total 9.000.",
            "options": [
              "Rp7.500,00",
              "Rp9.000,00",
              "Rp10.500,00",
              "Rp6.000,00"
            ],
            "q": "Biaya parkir Rp3.000,00 untuk jam pertama dan Rp1.500,00 per jam berikutnya. Biaya parkir selama 5 jam adalah ..."
          },
          {
            "answer": 3,
            "explain": "f(-2) = 5 x (-2) - 3 = -10 - 3 = -13.",
            "options": [
              "-7",
              "7",
              "13",
              "-13"
            ],
            "q": "Diketahui f(x) = 5x - 3. Nilai f(-2) adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(3) = 1 x 3^2 + 2 x 3 - 1 = 14.",
            "options": [
              "15",
              "13",
              "14",
              "16"
            ],
            "q": "Diketahui f(x) = 1x^2 + 2x - 1. Nilai f(3) adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(3) = 3^2 - 5 x 3 + 6 = 9 - 15 + 6 = 0.",
            "options": [
              "1",
              "0",
              "-1",
              "2"
            ],
            "q": "Diketahui f(x) = x^2 - 5x + 6. Nilai f(3) adalah ..."
          },
          {
            "answer": 0,
            "explain": "5x - 3 = 12, jadi 5x = 15, x = 3.",
            "options": [
              "3",
              "4",
              "2",
              "5"
            ],
            "q": "Diketahui f(x) = 5x - 3. Jika f(x) = 12, nilai x adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(5) = 5a + 3 = 13, jadi 5a = 10, a = 2.",
            "options": [
              "3",
              "2",
              "1",
              "4"
            ],
            "q": "Fungsi f(x) = ax + 3 dan f(5) = 13. Nilai a adalah ..."
          },
          {
            "answer": 2,
            "explain": "Range adalah semua anggota kedua: {5, 7}.",
            "options": [
              "{1, 2, 3}",
              "{2, 3, 4}",
              "{5, 7}",
              "{1, 3, 5}"
            ],
            "q": "Range dari himpunan pasangan berurutan {(2, 5), (3, 5), (4, 7)} adalah ..."
          },
          {
            "answer": 0,
            "explain": "Range adalah semua anggota kedua: {2, 4, 6}.",
            "options": [
              "{2, 4, 6}",
              "{1, 2, 3}",
              "{2, 3, 4}",
              "{1, 3, 5}"
            ],
            "q": "Range dari himpunan pasangan berurutan {(1, 2), (2, 4), (3, 6)} adalah ..."
          },
          {
            "answer": 3,
            "explain": "Domain adalah semua anggota pertama: {2, 3, 4}.",
            "options": [
              "{2, 4, 6}",
              "{1, 2, 3, 4}",
              "{5, 7}",
              "{2, 3, 4}"
            ],
            "q": "Domain dari himpunan pasangan berurutan {(2, 5), (3, 5), (4, 7)} adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(4) = 5 x 4 - 3 = 20 - 3 = 17.",
            "options": [
              "18",
              "17",
              "16",
              "22"
            ],
            "q": "Diketahui f(x) = 5x - 3. Nilai f(4) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Anggota 3 mempunyai dua pasangan (1 dan 5), jadi bukan fungsi.",
            "options": [
              "Fungsi",
              "Relasi satu-satu",
              "Bukan fungsi",
              "Fungsi kuadrat"
            ],
            "q": "Himpunan pasangan berurutan {(3, 1), (4, 2), (3, 5)} merupakan ..."
          },
          {
            "answer": 2,
            "explain": "Domain adalah semua anggota pertama: {1, 2, 3}.",
            "options": [
              "{2, 4, 6}",
              "{1, 2, 3, 4}",
              "{1, 2, 3}",
              "{5, 7}"
            ],
            "q": "Domain dari himpunan pasangan berurutan {(1, 2), (2, 4), (3, 6)} adalah ..."
          },
          {
            "answer": 3,
            "explain": "f(4) = 4^2 - 5 x 4 + 6 = 16 - 20 + 6 = 2.",
            "options": [
              "3",
              "1",
              "4",
              "2"
            ],
            "q": "Diketahui f(x) = x^2 - 5x + 6. Nilai f(4) adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(3) = 10 - 2 x 3 = 10 - 6 = 4.",
            "options": [
              "3",
              "7",
              "4",
              "16"
            ],
            "q": "Diketahui f(x) = 10 - 2x. Nilai f(3) adalah ..."
          },
          {
            "answer": 1,
            "explain": "2x + 4 = 14, jadi 2x = 10, x = 5.",
            "options": [
              "6",
              "5",
              "4",
              "7"
            ],
            "q": "Diketahui f(x) = 2x + 4. Jika f(x) = 14, nilai x adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(3) = 2 x 3 + 5 = 6 + 5 = 11.",
            "options": [
              "12",
              "10",
              "11",
              "13"
            ],
            "q": "Diketahui f(x) = 2x + 5. Nilai f(3) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Anggota 2 muncul dua kali dengan pasangan berbeda (3 dan 4), jadi bukan fungsi.",
            "options": [
              "{(1, 2), (2, 3), (3, 4)}",
              "{(1, 2), (2, 3), (2, 4)}",
              "{(0, 1), (1, 2), (2, 3)}",
              "{(-1, 0), (0, 1), (1, 2)}"
            ],
            "q": "Relasi berikut yang BUKAN merupakan fungsi adalah ..."
          },
          {
            "answer": 2,
            "explain": "2x + 7 = 21, jadi 2x = 14, x = 7.",
            "options": [
              "8",
              "6",
              "7",
              "9"
            ],
            "q": "Diketahui f(x) = 2x + 7. Jika f(x) = 21, nilai x adalah ..."
          },
          {
            "answer": 0,
            "explain": "4x + 1 = 17, jadi 4x = 16, x = 4.",
            "options": [
              "4",
              "5",
              "3",
              "6"
            ],
            "q": "Diketahui f(x) = 4x + 1. Jika f(x) = 17, nilai x adalah ..."
          },
          {
            "answer": 3,
            "explain": "3x + 5 = 20, jadi 3x = 15, x = 5.",
            "options": [
              "6",
              "4",
              "7",
              "5"
            ],
            "q": "Diketahui f(x) = 3x + 5. Jika f(x) = 20, nilai x adalah ..."
          },
          {
            "answer": 2,
            "explain": "h(3) = 2 x 9 + 1 = 19.",
            "options": [
              "13",
              "10",
              "19",
              "7"
            ],
            "q": "Diketahui h(x) = 2x^2 + 1. Nilai h(3) adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(-2) = 4, f(-1) = 1, f(0) = 0, f(1) = 1, f(2) = 4. Range = {0, 1, 4}.",
            "options": [
              "{-2, -1, 0, 1, 2}",
              "{0, 1, 2}",
              "{0, 1, 4}",
              "{1, 4}"
            ],
            "q": "Diketahui f(x) = x^2 dengan domain {-2, -1, 0, 1, 2}. Range fungsi tersebut adalah ..."
          },
          {
            "answer": 3,
            "explain": "Kodomain adalah seluruh anggota himpunan B, yaitu {2, 4, 6, 8}.",
            "options": [
              "{1, 2, 3}",
              "{2, 4, 6}",
              "{1, 2, 3, 4}",
              "{2, 4, 6, 8}"
            ],
            "q": "Kodomain dari relasi yang memasangkan A = {1, 2, 3} ke B = {2, 4, 6, 8} adalah ..."
          },
          {
            "answer": 2,
            "explain": "Banyak pemetaan = (anggota B)^(anggota A) = 3^3 = 27.",
            "options": [
              "28",
              "54",
              "27",
              "9"
            ],
            "q": "Banyak pemetaan dari himpunan A yang mempunyai 3 anggota ke himpunan B yang mempunyai 3 anggota adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(1) = 2 x 1^2 + 1 x 1 - 2 = 1.",
            "options": [
              "1",
              "2",
              "0",
              "3"
            ],
            "q": "Diketahui f(x) = 2x^2 + 1x - 2. Nilai f(1) adalah ..."
          },
          {
            "answer": 3,
            "explain": "g(4) = 16 - 12 + 2 = 6.",
            "options": [
              "4",
              "10",
              "2",
              "6"
            ],
            "q": "Diketahui g(x) = x^2 - 3x + 2. Nilai g(4) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Pada {(1, 2), (2, 3), (3, 4)} tiap anggota pertama muncul sekali, jadi merupakan fungsi. Yang lain ada anggota pertama yang muncul dua kali.",
            "options": [
              "{(1, 2), (1, 3), (2, 4)}",
              "{(1, 2), (2, 3), (3, 4)}",
              "{(2, 1), (2, 2), (3, 1)}",
              "{(1, 5), (1, 6), (1, 7)}"
            ],
            "q": "Relasi berikut yang merupakan fungsi adalah ..."
          },
          {
            "answer": 3,
            "explain": "Banyak pemetaan = (anggota B)^(anggota A) = 3^2 = 9.",
            "options": [
              "10",
              "18",
              "6",
              "9"
            ],
            "q": "Banyak pemetaan dari himpunan A yang mempunyai 2 anggota ke himpunan B yang mempunyai 3 anggota adalah ..."
          },
          {
            "answer": 3,
            "explain": "f(2) = 2a + 3 = 11, jadi 2a = 8, a = 4.",
            "options": [
              "5",
              "3",
              "6",
              "4"
            ],
            "q": "Fungsi f(x) = ax + 3 dan f(2) = 11. Nilai a adalah ..."
          },
          {
            "answer": 2,
            "explain": "Domain adalah semua anggota pertama: {-1, 0, 1}.",
            "options": [
              "{2, 4, 6}",
              "{1, 2, 3, 4}",
              "{-1, 0, 1}",
              "{5, 7}"
            ],
            "q": "Domain dari himpunan pasangan berurutan {(-1, 3), (0, 3), (1, 5)} adalah ..."
          },
          {
            "answer": 3,
            "explain": "f(2) = 2^2 - 5 x 2 + 6 = 4 - 10 + 6 = 0.",
            "options": [
              "1",
              "-1",
              "2",
              "0"
            ],
            "q": "Diketahui f(x) = x^2 - 5x + 6. Nilai f(2) adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "Domain {1, 2, 3}, range {2, 4, 6}",
            "q": "Contoh: Diketahui himpunan pasangan berurutan {(1, 2), (2, 4), (3, 6)}. Tentukan domain dan range-nya.",
            "steps": [
              "Domain adalah semua anggota pertama: {1, 2, 3}.",
              "Range adalah semua anggota kedua: {2, 4, 6}.",
              "Relasi ini merupakan fungsi karena tiap anggota domain punya tepat satu pasangan."
            ]
          },
          {
            "answer": "13",
            "q": "Contoh: Jika f(x) = 3x - 2, tentukan nilai f(5).",
            "steps": [
              "Ganti x dengan 5: f(5) = 3 x 5 - 2.",
              "3 x 5 = 15, lalu 15 - 2 = 13.",
              "Jadi f(5) = 13."
            ]
          },
          {
            "answer": "4",
            "q": "Contoh: Fungsi f(x) = ax + 3 dan f(2) = 11. Tentukan nilai a.",
            "steps": [
              "f(2) = a x 2 + 3 = 11.",
              "2a = 11 - 3 = 8.",
              "Jadi a = 4."
            ]
          }
        ],
        "id": "mat-smp8-relasi-fungsi",
        "material": [
          {
            "heading": "Relasi",
            "points": [
              "Relasi adalah hubungan antara anggota dua himpunan.",
              "Relasi dapat dinyatakan dengan diagram panah, himpunan pasangan berurutan, dan grafik Kartesius.",
              "Contoh: relasi \"faktor dari\" dari A = {1, 2, 3} ke B = {2, 4, 6} memasangkan 1 dengan 2, 4, 6; 2 dengan 2, 4, 6; 3 dengan 6.",
              "Pada diagram panah, anggota himpunan pertama dihubungkan dengan panah ke pasangannya di himpunan kedua."
            ]
          },
          {
            "heading": "Fungsi atau Pemetaan",
            "points": [
              "Fungsi adalah relasi khusus: setiap anggota daerah asal mempunyai tepat satu pasangan.",
              "Syarat fungsi: tidak boleh ada anggota daerah asal yang tidak punya pasangan atau punya lebih dari satu pasangan.",
              "Contoh fungsi: relasi \"setengah dari\" dari {2, 4, 6} ke {1, 2, 3} — tiap anggota punya tepat satu pasangan.",
              "Bukan fungsi: relasi yang memasangkan satu anggota dengan dua pasangan berbeda."
            ]
          },
          {
            "heading": "Domain, Kodomain, dan Range",
            "points": [
              "Domain adalah daerah asal: semua anggota himpunan pertama.",
              "Kodomain adalah daerah kawan: semua anggota himpunan kedua.",
              "Range (daerah hasil) adalah anggota kodomain yang benar-benar menjadi pasangan.",
              "Range selalu merupakan bagian dari kodomain, bisa sama bisa juga lebih kecil."
            ]
          },
          {
            "heading": "Nilai Fungsi",
            "points": [
              "Fungsi biasa ditulis f(x) = ax + b. Nilai f(3) artinya ganti x dengan 3.",
              "Contoh: f(x) = 2x + 5, maka f(3) = 2 x 3 + 5 = 11.",
              "Untuk mencari x bila diketahui nilai fungsi, selesaikan persamaannya: f(x) = 14 pada f(x) = 2x + 4 berarti 2x = 10, x = 5.",
              "Rumus fungsi dapat dicari dari dua nilai yang diketahui, misalnya f(1) = 5 dan f(2) = 8 pada f(x) = ax + b."
            ]
          },
          {
            "heading": "Banyaknya Pemetaan",
            "points": [
              "Banyak pemetaan dari A ke B = (banyak anggota B) pangkat (banyak anggota A).",
              "Contoh: A mempunyai 2 anggota dan B mempunyai 3 anggota, banyak pemetaan dari A ke B = 3^2 = 9.",
              "Banyak pemetaan dari B ke A = (banyak anggota A) pangkat (banyak anggota B)."
            ]
          }
        ],
        "practice": [
          {
            "answer": 0,
            "explain": "4a + 1 = 21, jadi 4a = 20, a = 5.",
            "options": [
              "5",
              "4",
              "6",
              "3"
            ],
            "q": "Diketahui f(x) = 4x + 1 dan f(a) = 21. Nilai a adalah ..."
          },
          {
            "answer": 1,
            "explain": "f(2) = 4 x 2 + 1 = 8 + 1 = 9.",
            "options": [
              "10",
              "9",
              "8",
              "13"
            ],
            "q": "Diketahui f(x) = 4x + 1. Nilai f(2) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Banyak pemetaan = (anggota B)^(anggota A) = 4^2 = 16.",
            "options": [
              "17",
              "16",
              "32",
              "8"
            ],
            "q": "Banyak pemetaan dari himpunan A yang mempunyai 2 anggota ke himpunan B yang mempunyai 4 anggota adalah ..."
          },
          {
            "answer": 2,
            "explain": "f(4) = 4a + 3 = 19, jadi 4a = 16, a = 4.",
            "options": [
              "5",
              "3",
              "4",
              "6"
            ],
            "q": "Fungsi f(x) = ax + 3 dan f(4) = 19. Nilai a adalah ..."
          },
          {
            "answer": 0,
            "explain": "f(x) = 5.000 + 2.000x. f(10) = 5.000 + 20.000 = 25.000.",
            "options": [
              "Rp25.000,00",
              "Rp20.000,00",
              "Rp30.000,00",
              "Rp15.000,00"
            ],
            "q": "Biaya taksi Rp5.000,00 ditambah Rp2.000,00 per km. Biaya untuk perjalanan 10 km adalah ..."
          }
        ],
        "quickTips": [
          "Fungsi = tiap anggota domain tepat SATU pasangan. Satu x dua y = bukan fungsi.",
          "Domain = anggota pertama (x), range = anggota kedua (y) yang terpakai.",
          "f(a) artinya ganti semua x dengan a, lalu hitung.",
          "Banyak pemetaan A ke B = (anggota B)^(anggota A).",
          "Mencari x dari f(x) = k: pindahkan suku seperti menyelesaikan persamaan linear."
        ],
        "summary": "Relasi dan fungsi: diagram panah, domain, kodomain, range, nilai fungsi, dan banyaknya pemetaan.",
        "title": "Relasi & Fungsi"
      },
      {
        "animation": {
          "title": "Mendaki Garis Lurus",
          "story": "Rian mendaki jalan yang menanjak lurus. Setiap berjalan 2 meter ke depan, ia naik 3 meter. Kemiringan jalan itu adalah gradiennya.",
          "frames": [
            {
              "caption": "Titik awal pendakian di (0, 0).",
              "value": "0,0",
              "visual": "coordinate"
            },
            {
              "caption": "Setelah 2 meter ke depan, Rian naik 3 meter ke titik (2, 3).",
              "value": "0,0;2,3",
              "visual": "coordinate"
            },
            {
              "caption": "Setelah 4 meter ke depan, ia sampai di (4, 6). Garisnya lurus.",
              "value": "0,0;4,6",
              "visual": "coordinate"
            },
            {
              "caption": "Setiap 2 meter ke depan, Rian naik 3 meter — ketinggiannya tumbuh 3, 6, 9, ...",
              "value": "3,6,9",
              "visual": "bars"
            }
          ]
        },
        "bank": [
          {
            "answer": 3,
            "explain": "Hitung gradien dari kedua titik, lalu pakai rumus y - y1 = m(x - x1). Hasilnya y = 3/2x.",
            "options": [
              "y = 2x + 1",
              "y = x + 3",
              "y = 3x + 2",
              "y = 3/2x"
            ],
            "q": "Persamaan garis yang melalui titik (0, 0) dan (4, 6) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Gradien = y : x dari titik (3, 9), dan garis melalui titik asal berbentuk y = mx, jadi y = 3x.",
            "options": [
              "y = 3x",
              "y = x",
              "y = 2x + 1",
              "y = 3x + 1"
            ],
            "q": "Persamaan garis yang melalui titik asal dan titik (3, 9) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti x dengan 4 pada y = 2x + 3, didapat y = 11.",
            "options": [
              "11",
              "12",
              "10",
              "13"
            ],
            "q": "Nilai y pada garis y = 2x + 3 untuk x = 4 adalah ..."
          },
          {
            "answer": 2,
            "explain": "m = (7 - 1) : (4 - 1) = 6 : 3 = 2.",
            "options": [
              "1",
              "-1",
              "2",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (1, 1) dan (4, 7) adalah ..."
          },
          {
            "answer": 1,
            "explain": "m = (11 - 5) : (4 - 1) = 6 : 3 = 2.",
            "options": [
              "1",
              "2",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (1, 5) dan (4, 11) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Gunakan y - y1 = m(x - x1) dengan gradien 1/2 dan titik (0, 4), hasilnya y = 1/2x + 4.",
            "options": [
              "y = 1/2x + 4",
              "y = 2x + 1",
              "y = 3x + 1",
              "y = x + 2"
            ],
            "q": "Persamaan garis dengan gradien 1/2 yang melalui titik (0, 4) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Gradien tegak lurus dari 2 adalah -1/2. Hanya y = -1/2x + 2 yang gradiennya -1/2.",
            "options": [
              "y = 2x + 2",
              "y = 1/2x + 1",
              "y = -1/2x + 2",
              "y = -2x + 1"
            ],
            "q": "Garis berikut yang tegak lurus dengan garis y = 2x + 1 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Pada bentuk y = mx + c, gradiennya adalah koefisien x, yaitu -2.",
            "options": [
              "1",
              "-2",
              "2",
              "-1"
            ],
            "q": "Gradien garis y = -2x + 5 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Garis sejajar mempunyai gradien yang sama, yaitu 2. Hanya y = 2x - 5 yang gradiennya 2.",
            "options": [
              "y = 2x - 5",
              "y = -2x + 3",
              "y = 1/2x + 3",
              "y = -1/2x + 3"
            ],
            "q": "Garis berikut yang sejajar dengan garis y = 2x + 3 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti x dengan 3 pada y = -x + 7, didapat y = 4.",
            "options": [
              "4",
              "5",
              "3",
              "6"
            ],
            "q": "Nilai y pada garis y = -x + 7 untuk x = 3 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Gradien garis y = -x + 4 adalah -1. Gradien garis yang tegak lurus: m2 = -1 : -1 = 1.",
            "options": [
              "2",
              "-1",
              "-2",
              "1"
            ],
            "q": "Gradien garis yang tegak lurus dengan garis y = -x + 4 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Periksa: 3 x 2 + 1 = 7, sesuai dengan y titik (2, 7).",
            "options": [
              "Titik (2, 7) tidak dilalui garis y = 3x + 1",
              "Gradien garisnya 7",
              "Titik potong sumbu Y-nya 2",
              "Titik (2, 7) dilalui garis y = 3x + 1"
            ],
            "q": "Titik (2, 7) terletak pada garis y = 3x + 1. Pernyataan yang benar adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti x dengan -2 pada y = 4x + 1, didapat y = -7.",
            "options": [
              "-7",
              "-6",
              "-8",
              "-5"
            ],
            "q": "Nilai y pada garis y = 4x + 1 untuk x = -2 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Garis sejajar mempunyai gradien yang sama, yaitu -2.",
            "options": [
              "1",
              "-2",
              "-1",
              "2"
            ],
            "q": "Gradien garis yang sejajar dengan garis 2x + y = 4 adalah ..."
          },
          {
            "answer": 3,
            "explain": "m = (10 - 1) : (5 - 2) = 9 : 3 = 3.",
            "options": [
              "1",
              "2",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (2, 1) dan (5, 10) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis x + 2y = 8 adalah -1/2.",
            "options": [
              "1",
              "2",
              "-1/2",
              "-1"
            ],
            "q": "Gradien garis x + 2y = 8 adalah ..."
          },
          {
            "answer": 0,
            "explain": "m = (11 - 3) : (6 - 2) = 8 : 4 = 2.",
            "options": [
              "2",
              "1",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (2, 3) dan (6, 11) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Hitung gradien dari kedua titik, lalu pakai rumus y - y1 = m(x - x1). Hasilnya y = 3x - 1.",
            "options": [
              "y = 2x + 1",
              "y = 3x - 1",
              "y = x + 3",
              "y = 3x + 2"
            ],
            "q": "Persamaan garis yang melalui titik (1, 2) dan (3, 8) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Gradien = y : x dari titik (4, 8), dan garis melalui titik asal berbentuk y = mx, jadi y = 2x.",
            "options": [
              "y = 2x",
              "y = x",
              "y = 2x + 1",
              "y = 3x + 1"
            ],
            "q": "Persamaan garis yang melalui titik asal dan titik (4, 8) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan y = -2x + 8 dengan y = 2, didapat x = 3.",
            "options": [
              "4",
              "3",
              "2",
              "5"
            ],
            "q": "Nilai x pada garis y = -2x + 8 untuk y = 2 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan y = 3x - 2 dengan y = 13, didapat x = 5.",
            "options": [
              "6",
              "5",
              "4",
              "7"
            ],
            "q": "Nilai x pada garis y = 3x - 2 untuk y = 13 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Gradien tegak lurusnya -1 : gradien garis asal. Melalui (0, 4) didapat y = -1/2x + 4.",
            "options": [
              "y = -1/2x + 4",
              "y = -2x + 4",
              "y = 2x + 4",
              "y = -1/2x + 2"
            ],
            "q": "Persamaan garis yang tegak lurus dengan y = 2x + 1 dan melalui titik (0, 4) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Gradien tegak lurusnya -1 : gradien garis asal. Melalui (0, 2) didapat y = -1/3x + 2.",
            "options": [
              "y = -2x + 4",
              "y = 2x + 4",
              "y = -1/3x + 2",
              "y = -1/2x + 2"
            ],
            "q": "Persamaan garis yang tegak lurus dengan y = 3x - 1 dan melalui titik (0, 2) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Ganti x dengan 5 pada y = 3x - 2, didapat y = 13.",
            "options": [
              "14",
              "12",
              "13",
              "15"
            ],
            "q": "Nilai y pada garis y = 3x - 2 untuk x = 5 adalah ..."
          },
          {
            "answer": 3,
            "explain": "m = (9 - 0) : (3 - 0) = 9 : 3 = 3.",
            "options": [
              "1",
              "2",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (0, 0) dan (3, 9) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan y = 2x + 3 dengan y = 11, didapat x = 4.",
            "options": [
              "5",
              "3",
              "6",
              "4"
            ],
            "q": "Nilai x pada garis y = 2x + 3 untuk y = 11 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Gunakan y - y1 = m(x - x1) dengan gradien -2 dan titik (3, 1), hasilnya y = -2x + 7.",
            "options": [
              "y = 2x + 1",
              "y = -2x + 7",
              "y = 3x + 1",
              "y = x + 2"
            ],
            "q": "Persamaan garis dengan gradien -2 yang melalui titik (3, 1) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Hitung gradien dari kedua titik, lalu pakai rumus y - y1 = m(x - x1). Hasilnya y = 3x - 5.",
            "options": [
              "y = 2x + 1",
              "y = x + 3",
              "y = 3x - 5",
              "y = 3x + 2"
            ],
            "q": "Persamaan garis yang melalui titik (2, 1) dan (4, 7) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis 2x + y = 6 adalah -2.",
            "options": [
              "-2",
              "1",
              "2",
              "-1"
            ],
            "q": "Gradien garis 2x + y = 6 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis 3x - 2y = 12 adalah 3/2.",
            "options": [
              "3/2",
              "1",
              "2",
              "-1"
            ],
            "q": "Gradien garis 3x - 2y = 12 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Pada bentuk y = mx + c, gradiennya adalah koefisien x, yaitu -1.",
            "options": [
              "1",
              "-1",
              "2",
              "3"
            ],
            "q": "Gradien garis y = -x + 7 adalah ..."
          },
          {
            "answer": 1,
            "explain": "m = (8 - 0) : (6 - 2) = 8 : 4 = 2.",
            "options": [
              "1",
              "2",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (2, 0) dan (6, 8) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Pada bentuk y = mx + c, gradiennya adalah koefisien x, yaitu 3.",
            "options": [
              "1",
              "2",
              "3",
              "-1"
            ],
            "q": "Gradien garis y = 3x + 2 adalah ..."
          },
          {
            "answer": 2,
            "explain": "m = (4 - 6) : (5 - 1) = -2 : 4 = -1/2.",
            "options": [
              "1",
              "2",
              "-1/2",
              "-1"
            ],
            "q": "Gradien garis yang melalui titik (1, 6) dan (5, 4) adalah ..."
          },
          {
            "answer": 1,
            "explain": "m = (6 - 2) : (7 - 3) = 4 : 4 = 1.",
            "options": [
              "2",
              "1",
              "-1",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (3, 2) dan (7, 6) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Titik potong sumbu X dicari dengan y = 0 pada y = -x + 5, didapat x = 5, jadi (5, 0).",
            "options": [
              "(0, 3)",
              "(5, 0)",
              "(6, 0)",
              "(0, 0)"
            ],
            "q": "Garis y = -x + 5 memotong sumbu X di titik ..."
          },
          {
            "answer": 2,
            "explain": "Garis y = 5 adalah garis mendatar, gradiennya 0.",
            "options": [
              "1",
              "5",
              "0",
              "Tidak terdefinisi"
            ],
            "q": "Gradien garis y = 5 adalah ..."
          },
          {
            "answer": 2,
            "explain": "m = (-10 - 0) : (5 - 0) = -10 : 5 = -2.",
            "options": [
              "1",
              "2",
              "-2",
              "-1"
            ],
            "q": "Gradien garis yang melalui titik (0, 0) dan (5, -10) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Garis sejajar mempunyai gradien yang sama, yaitu 2.",
            "options": [
              "1",
              "-1",
              "2",
              "-2"
            ],
            "q": "Gradien garis yang sejajar dengan garis y = 2x + 3 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Pada bentuk y = mx + c, gradiennya adalah koefisien x, yaitu 1.",
            "options": [
              "2",
              "-1",
              "1",
              "3"
            ],
            "q": "Gradien garis y = x - 4 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Gradien garis y = 2x + 1 adalah 2. Gradien garis yang tegak lurus: m2 = -1 : 2 = -1/2.",
            "options": [
              "1",
              "-1/2",
              "2",
              "-1"
            ],
            "q": "Gradien garis yang tegak lurus dengan garis y = 2x + 1 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Titik potong sumbu Y adalah (0, c) dengan c = 4, jadi (0, 4).",
            "options": [
              "(0, 4)",
              "(0, 2)",
              "(0, 5)",
              "(4, 0)"
            ],
            "q": "Garis y = -3x + 4 memotong sumbu Y di titik ..."
          },
          {
            "answer": 1,
            "explain": "Pada bentuk y = mx + c, gradiennya adalah koefisien x, yaitu 5.",
            "options": [
              "1",
              "5",
              "2",
              "-1"
            ],
            "q": "Gradien garis y = 5x - 1 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Gunakan y - y1 = m(x - x1) dengan gradien -1 dan titik (2, 5), hasilnya y = -x + 7.",
            "options": [
              "y = -x + 7",
              "y = 2x + 1",
              "y = 3x + 1",
              "y = x + 2"
            ],
            "q": "Persamaan garis dengan gradien -1 yang melalui titik (2, 5) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Gradien garis y = 1/2x + 3 adalah 1/2. Gradien garis yang tegak lurus: m2 = -1 : 1/2 = -2.",
            "options": [
              "1",
              "2",
              "-2",
              "-1"
            ],
            "q": "Gradien garis yang tegak lurus dengan garis y = 1/2x + 3 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Gunakan y - y1 = m(x - x1) dengan gradien 3 dan titik (1, 1), hasilnya y = 3x - 2.",
            "options": [
              "y = 2x + 1",
              "y = 3x + 1",
              "y = x + 2",
              "y = 3x - 2"
            ],
            "q": "Persamaan garis dengan gradien 3 yang melalui titik (1, 1) adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis 4x + 3y = 12 adalah -4/3.",
            "options": [
              "-4/3",
              "1",
              "2",
              "-1"
            ],
            "q": "Gradien garis 4x + 3y = 12 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis 3x + y = 9 adalah -3.",
            "options": [
              "-3",
              "1",
              "2",
              "-1"
            ],
            "q": "Gradien garis 3x + y = 9 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Garis sejajar mempunyai gradien yang sama, yaitu -3.",
            "options": [
              "1",
              "-1",
              "2",
              "-3"
            ],
            "q": "Gradien garis yang sejajar dengan garis y = -3x + 1 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Titik potong sumbu Y adalah (0, c) dengan c = -5, jadi (0, -5).",
            "options": [
              "(0, 2)",
              "(0, -5)",
              "(0, -4)",
              "(-5, 0)"
            ],
            "q": "Garis y = 2x - 5 memotong sumbu Y di titik ..."
          }
        ],
        "examples": [
          {
            "answer": "1",
            "q": "Contoh: Tentukan gradien garis yang melalui titik (1, 2) dan (5, 6).",
            "steps": [
              "Rumus gradien: m = (y2 - y1) : (x2 - x1).",
              "m = (6 - 2) : (5 - 1) = 4 : 4 = 1.",
              "Jadi gradien garis tersebut adalah 1."
            ]
          },
          {
            "answer": "y = 3x - 2",
            "q": "Contoh: Tentukan persamaan garis dengan gradien 3 yang melalui titik (0, -2).",
            "steps": [
              "Garis melalui (0, -2) berarti titik potong sumbu Y-nya c = -2.",
              "Bentuk y = mx + c menjadi y = 3x - 2."
            ]
          },
          {
            "answer": "y = -1/2x + 4",
            "q": "Contoh: Tentukan persamaan garis yang tegak lurus y = 2x + 1 dan melalui (0, 4).",
            "steps": [
              "Gradien y = 2x + 1 adalah 2. Gradien garis yang tegak lurus adalah -1/2.",
              "Melalui (0, 4): y = -1/2 x + 4."
            ]
          }
        ],
        "id": "mat-smp8-pgl",
        "material": [
          {
            "heading": "Gradien (Kemiringan)",
            "points": [
              "Gradien garis, ditulis m, menunjukkan kemiringan garis.",
              "Rumus gradien dari dua titik (x1, y1) dan (x2, y2): m = (y2 - y1) : (x2 - x1).",
              "Gradien positif: garis naik ke kanan. Gradien negatif: garis turun ke kanan.",
              "Garis mendatar mempunyai gradien 0; garis tegak gradiennya tidak terdefinisi."
            ]
          },
          {
            "heading": "Persamaan Garis y = mx + c",
            "points": [
              "Bentuk umum persamaan garis: y = mx + c, dengan m = gradien dan c = titik potong sumbu Y.",
              "Contoh: y = 2x + 3 mempunyai gradien 2 dan memotong sumbu Y di (0, 3).",
              "Jika garis melalui titik asal, persamaannya y = mx (c = 0).",
              "Untuk menentukan c, ganti x dan y dengan koordinat titik yang dilalui garis."
            ]
          },
          {
            "heading": "Menentukan Persamaan dari Gradien dan Titik",
            "points": [
              "Jika diketahui gradien m dan titik (x1, y1), gunakan rumus y - y1 = m(x - x1).",
              "Contoh: gradien 2 melalui (1, 4) menghasilkan y - 4 = 2(x - 1), jadi y = 2x + 2.",
              "Ubah hasilnya ke bentuk y = mx + c agar mudah dibaca gradien dan titik potongnya."
            ]
          },
          {
            "heading": "Menentukan Persamaan dari Dua Titik",
            "points": [
              "Hitung dulu gradiennya dengan m = (y2 - y1) : (x2 - x1).",
              "Lalu gunakan rumus y - y1 = m(x - x1) dengan salah satu titik.",
              "Contoh: garis melalui (0, 1) dan (2, 5) mempunyai gradien 2, persamaannya y = 2x + 1.",
              "Periksa jawabanmu dengan memasukkan kedua titik ke persamaan yang didapat."
            ]
          },
          {
            "heading": "Garis Sejajar dan Tegak Lurus",
            "points": [
              "Dua garis sejajar mempunyai gradien yang sama: m1 = m2.",
              "Dua garis tegak lurus mempunyai hasil kali gradien -1: m1 x m2 = -1, atau m2 = -1 : m1.",
              "Contoh: garis yang tegak lurus y = 2x + 1 mempunyai gradien -1/2.",
              "Persamaan garis sejajar atau tegak lurus yang melalui titik tertentu dicari dengan rumus y - y1 = m(x - x1)."
            ]
          }
        ],
        "practice": [
          {
            "answer": 2,
            "explain": "m = (8 - 0) : (4 - 0) = 8 : 4 = 2.",
            "options": [
              "1",
              "-1",
              "2",
              "3"
            ],
            "q": "Gradien garis yang melalui titik (0, 0) dan (4, 8) adalah ..."
          },
          {
            "answer": 1,
            "explain": "Ubah ke bentuk y = mx + c: gradien garis 5x - 2y = 15 adalah 5/2.",
            "options": [
              "1",
              "5/2",
              "2",
              "-1"
            ],
            "q": "Gradien garis 5x - 2y = 15 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Hitung gradien dari kedua titik, lalu pakai rumus y - y1 = m(x - x1). Hasilnya y = 2x + 3.",
            "options": [
              "y = 2x + 1",
              "y = x + 3",
              "y = 3x + 2",
              "y = 2x + 3"
            ],
            "q": "Persamaan garis yang melalui titik (0, 3) dan (3, 9) adalah ..."
          },
          {
            "answer": 3,
            "explain": "m = (6 - 2) : (5 - 1) = 4 : 4 = 1.",
            "options": [
              "2",
              "-1",
              "3",
              "1"
            ],
            "q": "Gradien garis yang melalui titik (1, 2) dan (5, 6) adalah ..."
          },
          {
            "answer": 2,
            "explain": "m = (3 - 5) : (4 - 0) = -2 : 4 = -1/2.",
            "options": [
              "1",
              "2",
              "-1/2",
              "-1"
            ],
            "q": "Gradien garis yang melalui titik (0, 5) dan (4, 3) adalah ..."
          }
        ],
        "quickTips": [
          "m = (y2 - y1) : (x2 - x1) — atas selisih y, bawah selisih x.",
          "y = mx + c: m = gradien, c = titik potong sumbu Y.",
          "Rumus titik-gradien: y - y1 = m(x - x1).",
          "Sejajar: gradien sama. Tegak lurus: gradien dikali -1 lalu dibalik (m2 = -1 : m1).",
          "Bentuk ax + by = c: gradiennya -a : b."
        ],
        "summary": "Gradien dan persamaan garis lurus: menentukan persamaan dari gradien dan titik, dua titik, serta garis sejajar dan tegak lurus.",
        "title": "Persamaan Garis Lurus"
      },
      {
        "animation": {
          "title": "Dua Garis Bertemu",
          "story": "Dua garis berjalan di bidang Kartesius: garis x + y = 7 dan garis x - y = 3. Di mana keduanya bertemu, di situlah jawaban sistemnya.",
          "frames": [
            {
              "caption": "Garis pertama: x + y = 7, melalui titik (0, 7) dan (7, 0).",
              "value": "0,7;7,0",
              "visual": "coordinate"
            },
            {
              "caption": "Garis kedua: x - y = 3, melalui titik (0, -3) dan (3, 0).",
              "value": "0,-3;3,0",
              "visual": "coordinate"
            },
            {
              "caption": "Kedua garis berpotongan di titik (5, 2).",
              "value": "5,2",
              "visual": "coordinate"
            },
            {
              "caption": "Periksa: 5 + 2 = 7 dan 5 - 2 = 3. Benar! Penyelesaiannya x = 5, y = 2.",
              "value": "5,2;7,0",
              "visual": "coordinate"
            }
          ]
        },
        "bank": [
          {
            "answer": 3,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 20, x - y = 4. Jumlahkan: 2x = 24, x = 12.",
            "options": [
              "13",
              "11",
              "8",
              "12"
            ],
            "q": "Jumlah dua bilangan 20 dan selisihnya 4. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 1,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 24, x - y = 8. Jumlahkan: 2x = 32, x = 16.",
            "options": [
              "17",
              "16",
              "15",
              "8"
            ],
            "q": "Jumlah dua bilangan 24 dan selisihnya 8. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jumlahkan kedua persamaan: 3x + 3y = 21, jadi x + y = 7.",
            "options": [
              "6",
              "8",
              "9",
              "7"
            ],
            "q": "Jika x + 2y = 11 dan 2x + y = 10, nilai x + y adalah ..."
          },
          {
            "answer": 0,
            "explain": "Misalkan a = banyak lembar Rp5.000, b = banyak lembar Rp10.000: a + b = 8 dan 5.000a + 10.000b = 50.000. Selesaikan: b = 2.",
            "options": [
              "2 lembar",
              "3 lembar",
              "4 lembar",
              "5 lembar"
            ],
            "q": "Uang Rp50.000,00 terdiri dari 8 lembar uang Rp5.000,00 dan Rp10.000,00. Banyak lembar uang Rp10.000,00 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Misalkan buku = x, pensil = y: 2x + 3y = 17.000, x + 2y = 10.000. Selesaikan: y = 3.000, x = 4.000.",
            "options": [
              "Rp3.000,00",
              "Rp5.000,00",
              "Rp4.000,00",
              "Rp6.000,00"
            ],
            "q": "Harga 2 buku dan 3 pensil Rp17.000,00. Harga 1 buku dan 2 pensil Rp10.000,00. Harga 1 buku adalah ..."
          },
          {
            "answer": 2,
            "explain": "Misalkan buku = x, pensil = y: x + 3y = 18.000, 2x + y = 16.000. Selesaikan: y = 4.000, x = 6.000.",
            "options": [
              "Rp3.000,00",
              "Rp5.000,00",
              "Rp4.000,00",
              "Rp6.000,00"
            ],
            "q": "Harga 1 buku dan 3 pensil Rp18.000,00. Harga 2 buku dan 1 pensil Rp16.000,00. Harga 1 pensil adalah ..."
          },
          {
            "answer": 2,
            "explain": "Ganti y pada persamaan kedua dengan y = 2x, lalu selesaikan. Didapat x = 4 dan y = 8.",
            "options": [
              "x = 5, y = 8",
              "x = 4, y = 7",
              "x = 4, y = 8",
              "x = 8, y = 4"
            ],
            "q": "Penyelesaian dari sistem y = 2x dan x + y = 12 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kedua garis mempunyai gradien yang sama (2) tetapi titik potong sumbu Y berbeda, jadi sejajar dan tidak berpotongan.",
            "options": [
              "y = 2x + 1 dan y = 2x + 4",
              "y = 2x + 1 dan y = x + 1",
              "y = 2x + 1 dan y = -2x + 1",
              "y = x + 3 dan y = 2x - 1"
            ],
            "q": "Pasangan persamaan berikut yang grafiknya dua garis sejajar (tidak berpotongan) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan dengan eliminasi lalu substitusi. Didapat x = 2 dan y = 3.",
            "options": [
              "x = 3, y = 3",
              "x = 2, y = 4",
              "x = 1, y = 3",
              "x = 2, y = 3"
            ],
            "q": "Penyelesaian dari sistem 2x + 3y = 13 dan x - y = -1 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 4, y = 3 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 4, y = 3",
              "x = 5, y = 3",
              "x = 4, y = 4",
              "x = 3, y = 4"
            ],
            "q": "Penyelesaian dari sistem 3x - 2y = 6 dan x + y = 7 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 1, y = 8 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 2, y = 8",
              "x = 1, y = 9",
              "x = 1, y = 8",
              "x = 8, y = 1"
            ],
            "q": "Penyelesaian dari sistem x + 3y = 25 dan 2x + y = 10 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Periksa (1, 4): 1 + 8 = 9 dan 2 - 4 = -2. Benar.",
            "options": [
              "(1, 4)",
              "(2, 3)",
              "(4, 1)",
              "(3, 3)"
            ],
            "q": "Titik berikut yang merupakan penyelesaian dari sistem x + 2y = 9 dan 2x - y = -2 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 3, y = 2 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 4, y = 2",
              "x = 3, y = 3",
              "x = 2, y = 3",
              "x = 3, y = 2"
            ],
            "q": "Penyelesaian dari sistem x + 3y = 9 dan 2x - y = 4 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 36, x - y = 12. Jumlahkan: 2x = 48, x = 24.",
            "options": [
              "24",
              "25",
              "23",
              "12"
            ],
            "q": "Jumlah dua bilangan 36 dan selisihnya 12. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 3,
            "explain": "Periksa (4, 3): 2 x 4 + 3 = 11 dan 4 - 3 = 1. Benar.",
            "options": [
              "(3, 4)",
              "(5, 1)",
              "(2, 7)",
              "(4, 3)"
            ],
            "q": "Titik berikut yang merupakan penyelesaian dari sistem 2x + y = 11 dan x - y = 1 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 5, y = 2 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 6, y = 2",
              "x = 5, y = 3",
              "x = 5, y = 2",
              "x = 2, y = 5"
            ],
            "q": "Penyelesaian dari sistem x + y = 7 dan 2x - y = 8 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Persamaan kedua adalah kelipatan 2 dari persamaan pertama; kedua garis berimpit, jadi penyelesaiannya tak hingga.",
            "options": [
              "x + y = 5 dan x + y = 7",
              "x + y = 5 dan x - y = 1",
              "x + y = 5 dan 2x + 2y = 10",
              "2x + y = 8 dan x + y = 5"
            ],
            "q": "Sistem berikut yang mempunyai penyelesaian tak hingga banyaknya adalah ..."
          },
          {
            "answer": 0,
            "explain": "x + y = 70, x - y = 30. Jumlahkan: 2x = 100, x = 50.",
            "options": [
              "50 tahun",
              "35 tahun",
              "45 tahun",
              "25 tahun"
            ],
            "q": "Jumlah umur ibu dan anak 70 tahun, selisih umur mereka 30 tahun. Umur ibu adalah ..."
          },
          {
            "answer": 2,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 6, y = 1 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 7, y = 1",
              "x = 6, y = 2",
              "x = 6, y = 1",
              "x = 1, y = 6"
            ],
            "q": "Penyelesaian dari sistem x + 2y = 8 dan 3x - y = 17 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Selesaikan dengan eliminasi lalu substitusi. Didapat x = 6 dan y = 2.",
            "options": [
              "x = 6, y = 2",
              "x = 7, y = 2",
              "x = 6, y = 3",
              "x = 5, y = 2"
            ],
            "q": "Penyelesaian dari sistem x + y = 8 dan 2x - 3y = 6 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 4, y = 1 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 5, y = 1",
              "x = 4, y = 1",
              "x = 4, y = 2",
              "x = 1, y = 4"
            ],
            "q": "Penyelesaian dari sistem x + 2y = 6 dan 2x - y = 7 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Misalkan apel = x, jeruk = y: 2x + y = 35.000, x + 2y = 40.000. Selesaikan: x = 10.000, y = 15.000.",
            "options": [
              "Rp15.000,00",
              "Rp10.000,00",
              "Rp12.000,00",
              "Rp20.000,00"
            ],
            "q": "Harga 2 kg apel dan 1 kg jeruk Rp35.000,00. Harga 1 kg apel dan 2 kg jeruk Rp40.000,00. Harga 1 kg apel adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ganti x = 3, y = 1 ke 3x + ay = 11: 9 + a = 11, jadi a = 2.",
            "options": [
              "4",
              "5",
              "1.001",
              "2"
            ],
            "q": "Sistem 3x + ay = 11 dan x + y = 4 mempunyai penyelesaian x = 3 dan y = 1. Nilai a adalah ..."
          },
          {
            "answer": 3,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 50, x - y = 30. Jumlahkan: 2x = 80, x = 40.",
            "options": [
              "41",
              "39",
              "10",
              "40"
            ],
            "q": "Jumlah dua bilangan 50 dan selisihnya 30. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ganti y pada persamaan kedua dengan y = 3x - 2, lalu selesaikan. Didapat x = 3 dan y = 7.",
            "options": [
              "x = 4, y = 7",
              "x = 3, y = 6",
              "x = 7, y = 3",
              "x = 3, y = 7"
            ],
            "q": "Penyelesaian dari sistem y = 3x - 2 dan x + y = 10 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 2, y = 2 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 3, y = 2",
              "x = 2, y = 2",
              "x = 2, y = 3",
              "x = 1, y = 3"
            ],
            "q": "Penyelesaian dari sistem x + y = 4 dan 2x - y = 2 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Misalkan dewasa = x, anak = y: 2x + 3y = 60.000, x + y = 25.000. Selesaikan: y = 10.000, x = 15.000.",
            "options": [
              "Rp10.000,00",
              "Rp3.000,00",
              "Rp5.000,00",
              "Rp6.000,00"
            ],
            "q": "Harga 2 tiket dewasa dan 3 tiket anak Rp60.000,00. Harga 1 tiket dewasa dan 1 tiket anak Rp25.000,00. Harga 1 tiket anak adalah ..."
          },
          {
            "answer": 0,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 4, y = 2 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 4, y = 2",
              "x = 5, y = 2",
              "x = 4, y = 3",
              "x = 2, y = 4"
            ],
            "q": "Penyelesaian dari sistem 3x + y = 14 dan x - y = 2 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti y pada persamaan kedua dengan y = 2x - 1, lalu selesaikan. Didapat x = 3 dan y = 5.",
            "options": [
              "x = 3, y = 5",
              "x = 4, y = 5",
              "x = 3, y = 4",
              "x = 5, y = 3"
            ],
            "q": "Penyelesaian dari sistem y = 2x - 1 dan x + y = 8 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti y pada persamaan kedua dengan y = x + 2, lalu selesaikan. Didapat x = 4 dan y = 6.",
            "options": [
              "x = 4, y = 6",
              "x = 5, y = 6",
              "x = 4, y = 5",
              "x = 6, y = 4"
            ],
            "q": "Penyelesaian dari sistem y = x + 2 dan 3x + y = 18 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 4, y = 3 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 4, y = 3",
              "x = 5, y = 3",
              "x = 4, y = 4",
              "x = 3, y = 4"
            ],
            "q": "Penyelesaian dari sistem 2x + y = 11 dan x - y = 1 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Periksa (5, 2): 5 + 2 = 7 dan 5 - 2 = 3. Benar.",
            "options": [
              "(4, 3)",
              "(5, 2)",
              "(2, 5)",
              "(6, 1)"
            ],
            "q": "Titik berikut yang merupakan penyelesaian dari sistem x + y = 7 dan x - y = 3 adalah ..."
          },
          {
            "answer": 1,
            "explain": "a + b = 10 dan 5.000a + 10.000b = 70.000. Selesaikan: a = 6, b = 4.",
            "options": [
              "3 lembar",
              "6 lembar",
              "4 lembar",
              "5 lembar"
            ],
            "q": "Uang Rp70.000,00 terdiri dari 10 lembar uang Rp5.000,00 dan Rp10.000,00. Banyak lembar uang Rp5.000,00 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kurangkan: x = -2, lalu y = 3 - (-2) = 5.",
            "options": [
              "x = -2, y = 5",
              "x = 2, y = 1",
              "x = -2, y = -5",
              "x = 5, y = -2"
            ],
            "q": "Penyelesaian dari sistem x + y = 3 dan 2x + y = 1 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan dengan eliminasi lalu substitusi. Didapat x = 5 dan y = 1.",
            "options": [
              "x = 6, y = 1",
              "x = 5, y = 1",
              "x = 5, y = 2",
              "x = 4, y = 1"
            ],
            "q": "Penyelesaian dari sistem 2x + y = 11 dan x - 2y = 3 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 7, y = 2 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 8, y = 2",
              "x = 7, y = 2",
              "x = 7, y = 3",
              "x = 2, y = 7"
            ],
            "q": "Penyelesaian dari sistem x + 2y = 11 dan 2x - y = 12 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ganti x = 3, y = 2 ke ax - y = 7: 3a - 2 = 7, jadi 3a = 9, a = 3.",
            "options": [
              "2",
              "4",
              "5",
              "3"
            ],
            "q": "Sistem x + 2y = 7 dan ax - y = 7 mempunyai penyelesaian x = 3 dan y = 2. Nilai a adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jumlahkan: 4x = 20, x = 5. Dari x + y = 9 didapat y = 4. Jadi x - y = 1.",
            "options": [
              "2",
              "0",
              "3",
              "1"
            ],
            "q": "Diketahui sistem x + y = 9 dan 3x - y = 11. Nilai x - y adalah ..."
          },
          {
            "answer": 0,
            "explain": "Misalkan buku = x, pulpen = y: 3x + 2y = 19.000, x + y = 7.000. Selesaikan: x = 5.000, y = 2.000.",
            "options": [
              "Rp2.000,00",
              "Rp3.000,00",
              "Rp5.000,00",
              "Rp6.000,00"
            ],
            "q": "Harga 3 buku dan 2 pulpen Rp19.000,00. Harga 1 buku dan 1 pulpen Rp7.000,00. Harga 1 pulpen adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jumlahkan: 2x = 2, x = 1, lalu y = -2 - 1 = -3.",
            "options": [
              "x = -1, y = 3",
              "x = 1, y = -3",
              "x = 3, y = -1",
              "x = 1, y = 3"
            ],
            "q": "Penyelesaian dari sistem x + y = -2 dan x - y = 4 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 3, y = 4 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 4, y = 4",
              "x = 3, y = 4",
              "x = 3, y = 5",
              "x = 4, y = 3"
            ],
            "q": "Penyelesaian dari sistem 2x + y = 10 dan x - y = -1 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 8, y = 3 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 9, y = 3",
              "x = 8, y = 4",
              "x = 8, y = 3",
              "x = 3, y = 8"
            ],
            "q": "Penyelesaian dari sistem x + y = 11 dan 2x - y = 13 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jumlahkan: 3x = 21, jadi x = 7.",
            "options": [
              "6",
              "8",
              "7",
              "9"
            ],
            "q": "Jika x + y = 12 dan 2x - y = 9, nilai x adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ganti x = 2, y = 1 ke x + ay = 5: 2 + a = 5, jadi a = 3.",
            "options": [
              "3",
              "2",
              "4",
              "5"
            ],
            "q": "Sistem x + ay = 5 dan 2x + 3y = 10 mempunyai penyelesaian x = 2 dan y = 1. Nilai a adalah ..."
          },
          {
            "answer": 3,
            "explain": "x + y tidak mungkin sama dengan 5 dan 7 sekaligus; kedua garis sejajar, tidak berpotongan.",
            "options": [
              "x + y = 5 dan x - y = 1",
              "2x + y = 8 dan x + y = 5",
              "x - y = 2 dan 2x - 2y = 4",
              "x + y = 5 dan x + y = 7"
            ],
            "q": "Sistem berikut yang tidak mempunyai penyelesaian adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ganti y pada persamaan kedua dengan y = 3x, lalu selesaikan. Didapat x = 4 dan y = 12.",
            "options": [
              "x = 5, y = 12",
              "x = 4, y = 11",
              "x = 12, y = 4",
              "x = 4, y = 12"
            ],
            "q": "Penyelesaian dari sistem y = 3x dan x + y = 16 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 18, x - y = 6. Jumlahkan: 2x = 24, x = 12.",
            "options": [
              "13",
              "12",
              "11",
              "6"
            ],
            "q": "Jumlah dua bilangan 18 dan selisihnya 6. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 3,
            "explain": "Misalkan bilangan besar = x dan kecil = y: x + y = 30, x - y = 10. Jumlahkan: 2x = 40, x = 20.",
            "options": [
              "21",
              "19",
              "10",
              "20"
            ],
            "q": "Jumlah dua bilangan 30 dan selisihnya 10. Bilangan yang lebih besar adalah ..."
          },
          {
            "answer": 1,
            "explain": "Dari persamaan kedua x = 7 - y. Ganti: 2(7 - y) + 3y = 19, jadi 14 + y = 19, y = 5.",
            "options": [
              "6",
              "5",
              "8",
              "9"
            ],
            "q": "Jika 2x + 3y = 19 dan x + y = 7, nilai y adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan dengan eliminasi lalu substitusi. Didapat x = 3 dan y = 5.",
            "options": [
              "x = 4, y = 5",
              "x = 3, y = 6",
              "x = 2, y = 5",
              "x = 3, y = 5"
            ],
            "q": "Penyelesaian dari sistem x + 3y = 18 dan 2x - y = 1 adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "x = 6, y = 4",
            "q": "Contoh: Selesaikan sistem x + y = 10 dan x - y = 2.",
            "steps": [
              "Jumlahkan kedua persamaan: (x + y) + (x - y) = 10 + 2, jadi 2x = 12, x = 6.",
              "Ganti x = 6 ke persamaan pertama: 6 + y = 10, jadi y = 4.",
              "Penyelesaiannya adalah x = 6 dan y = 4."
            ]
          },
          {
            "answer": "x = 4, y = 3",
            "q": "Contoh: Selesaikan sistem 2x + y = 11 dan x - y = 1 dengan eliminasi.",
            "steps": [
              "Jumlahkan kedua persamaan: (2x + y) + (x - y) = 11 + 1, jadi 3x = 12.",
              "Dari 3x = 12 didapat x = 4.",
              "Ganti x = 4 ke x - y = 1: 4 - y = 1, jadi y = 3."
            ]
          },
          {
            "answer": "Rp4.000,00",
            "q": "Contoh: Harga 2 buku dan 3 pensil Rp17.000,00. Harga 1 buku dan 2 pensil Rp10.000,00. Tentukan harga 1 buku.",
            "steps": [
              "Misalkan harga buku = x dan pensil = y: 2x + 3y = 17.000 dan x + 2y = 10.000.",
              "Dari persamaan kedua: x = 10.000 - 2y. Ganti ke persamaan pertama: 2(10.000 - 2y) + 3y = 17.000.",
              "20.000 - y = 17.000, jadi y = 3.000. Maka x = 10.000 - 2 x 3.000 = 4.000."
            ]
          }
        ],
        "id": "mat-smp8-spldv",
        "material": [
          {
            "heading": "Pengertian SPLDV",
            "points": [
              "Sistem Persamaan Linear Dua Variabel (SPLDV) adalah dua persamaan linear dengan dua variabel yang sama, misalnya x + y = 7 dan x - y = 3.",
              "Penyelesaian SPLDV adalah pasangan nilai (x, y) yang memenuhi kedua persamaan sekaligus.",
              "SPLDV dapat mempunyai satu penyelesaian, tidak mempunyai penyelesaian, atau mempunyai penyelesaian tak hingga.",
              "Dua garis yang berpotongan memberi satu penyelesaian; dua garis sejajar tidak memberi penyelesaian; dua garis berimpit memberi penyelesaian tak hingga."
            ]
          },
          {
            "heading": "Metode Grafik",
            "points": [
              "Gambar kedua garis pada bidang Kartesius; titik potongnya adalah penyelesaiannya.",
              "Contoh: garis x + y = 7 dan x - y = 3 berpotongan di (5, 2), jadi penyelesaiannya x = 5, y = 2.",
              "Metode grafik cocok untuk melihat banyaknya penyelesaian, tetapi kurang teliti untuk jawaban yang bukan bilangan bulat."
            ]
          },
          {
            "heading": "Metode Substitusi",
            "points": [
              "Ubah salah satu persamaan menjadi bentuk x = ... atau y = ..., lalu ganti (substitusi) ke persamaan lain.",
              "Contoh: dari y = 2x + 1 dan x + y = 10 didapat x + (2x + 1) = 10, jadi 3x = 9, x = 3, dan y = 7.",
              "Substitusi paling mudah bila salah satu persamaan sudah berbentuk x = ... atau y = ...."
            ]
          },
          {
            "heading": "Metode Eliminasi",
            "points": [
              "Samakan koefisien salah satu variabel, lalu jumlahkan atau kurangkan kedua persamaan untuk menghilangkannya.",
              "Contoh: 2x + y = 11 dan x - y = 1 dijumlahkan menjadi 3x = 12, jadi x = 4, lalu y = 3.",
              "Bila koefisien belum sama, kalikan dulu salah satu atau kedua persamaan dengan bilangan yang sesuai."
            ]
          },
          {
            "heading": "Metode Gabungan dan Soal Cerita",
            "points": [
              "Metode gabungan: eliminasi dulu untuk mencari satu variabel, lalu substitusi untuk mencari variabel lainnya.",
              "Soal cerita: misalkan dulu dua hal yang dicari sebagai x dan y, susun dua persamaan, lalu selesaikan.",
              "Contoh: harga 2 buku dan 3 pensil Rp17.000,00; harga 1 buku dan 2 pensil Rp10.000,00. Misalkan buku = x, pensil = y, selesaikan 2x + 3y = 17.000 dan x + 2y = 10.000, didapat x = 4.000 dan y = 3.000."
            ]
          }
        ],
        "practice": [
          {
            "answer": 1,
            "explain": "Misalkan ayah = x, anak = y: x + y = 50, x - y = 30. Jumlahkan: 2x = 80, x = 40.",
            "options": [
              "35 tahun",
              "40 tahun",
              "45 tahun",
              "25 tahun"
            ],
            "q": "Jumlah umur ayah dan anak 50 tahun, selisih umur mereka 30 tahun. Umur ayah adalah ..."
          },
          {
            "answer": 0,
            "explain": "x + y = 45, x - y = 15. Jumlahkan: 2x = 60, x = 30.",
            "options": [
              "30 tahun",
              "35 tahun",
              "45 tahun",
              "25 tahun"
            ],
            "q": "Jumlah umur kakak dan adik 45 tahun, selisih umur mereka 15 tahun. Umur kakak adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan dengan eliminasi lalu substitusi. Didapat x = 1 dan y = 4.",
            "options": [
              "x = 2, y = 4",
              "x = 1, y = 5",
              "x = 0, y = 4",
              "x = 1, y = 4"
            ],
            "q": "Penyelesaian dari sistem x + 2y = 9 dan 2x - y = -2 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 2, y = 7 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 3, y = 7",
              "x = 2, y = 8",
              "x = 7, y = 2",
              "x = 2, y = 7"
            ],
            "q": "Penyelesaian dari sistem 3x + y = 13 dan x - y = -5 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Selesaikan dengan eliminasi atau substitusi. Periksa: masukkan x = 1, y = 6 ke kedua persamaan, keduanya benar.",
            "options": [
              "x = 1, y = 6",
              "x = 2, y = 6",
              "x = 1, y = 7",
              "x = 6, y = 1"
            ],
            "q": "Penyelesaian dari sistem 2x + y = 8 dan x - y = -5 adalah ..."
          }
        ],
        "quickTips": [
          "Eliminasi: samakan koefisien, lalu tambah/kurang untuk menghilangkan satu variabel.",
          "Substitusi: ubah satu persamaan jadi x = ... atau y = ..., lalu ganti ke persamaan lain.",
          "Cek jawaban: masukkan (x, y) ke KEDUA persamaan, keduanya harus benar.",
          "Soal cerita: misalkan dulu x dan y-nya, tulis dua persamaan, baru selesaikan.",
          "Dua garis sejajar = tidak ada penyelesaian; dua garis berimpit = penyelesaian tak hingga."
        ],
        "summary": "Menyelesaikan SPLDV dengan metode grafik, substitusi, eliminasi, dan gabungan, termasuk soal cerita.",
        "title": "Sistem Persamaan Linear Dua Variabel"
      },
      {
        "animation": {
          "title": "Segitiga Siku-Siku 3-4-5",
          "story": "Budi membuat segitiga siku-siku dari tiga batang kayu: 3 cm, 4 cm, dan 5 cm. Ternyata 3^2 + 4^2 = 5^2 — segitiganya benar-benar siku-siku!",
          "frames": [
            {
              "caption": "Batang pertama 3 cm berdiri tegak.",
              "value": "3,4,5",
              "visual": "triangle"
            },
            {
              "caption": "Batang kedua 4 cm diletakkan mendatar, membentuk sudut siku-siku.",
              "value": "3,4,5",
              "visual": "triangle"
            },
            {
              "caption": "Batang miring 5 cm menutup segitiga. 3^2 + 4^2 = 9 + 16 = 25 = 5^2.",
              "value": "3,4,5",
              "visual": "triangle"
            },
            {
              "caption": "Sudut siku-sikunya 90 derajat.",
              "value": "90",
              "visual": "angle"
            }
          ]
        },
        "bank": [
          {
            "answer": 2,
            "explain": "Sisi tegak = akar(29^2 - 20^2) = akar(441) = 21 cm.",
            "options": [
              "22 cm",
              "20 cm",
              "21 cm",
              "23 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 29 cm dan salah satu sisi tegak 20 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jarak = akar(3^2 + 4^2) = akar(25) = 5 satuan.",
            "options": [
              "5 satuan",
              "6 satuan",
              "4 satuan",
              "7 satuan"
            ],
            "q": "Jarak titik (0, 0) ke titik (3, 4) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Periksa: 5^2 + 12^2 = 25 + 144 = 169 = 13^2. Yang lain tidak memenuhi.",
            "options": [
              "(4, 5, 6)",
              "(5, 6, 7)",
              "(2, 3, 4)",
              "(5, 12, 13)"
            ],
            "q": "Tripel berikut yang merupakan tripel Pythagoras adalah ..."
          },
          {
            "answer": 0,
            "explain": "Periksa: 7^2 + 24^2 = 49 + 576 = 625 = 25^2, jadi segitiga siku-siku.",
            "options": [
              "Siku-siku",
              "Lancip",
              "Tumpul",
              "Sama sisi"
            ],
            "q": "Segitiga dengan panjang sisi 7 cm, 24 cm, dan 25 cm adalah segitiga ..."
          },
          {
            "answer": 3,
            "explain": "Sisi tegak = akar(17^2 - 8^2) = akar(225) = 15 cm.",
            "options": [
              "16 cm",
              "14 cm",
              "17 cm",
              "15 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 17 cm dan salah satu sisi tegak 8 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 3,
            "explain": "Keliling = 5 + 12 + 13 = 30 cm.",
            "options": [
              "31 cm",
              "29 cm",
              "32 cm",
              "30 cm"
            ],
            "q": "Keliling segitiga siku-siku dengan sisi 5 cm, 12 cm, dan 13 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Diagonal = akar(12^2 + 16^2) = akar(400) = 20 cm.",
            "options": [
              "21 cm",
              "19 cm",
              "22 cm",
              "20 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 12 cm x 16 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Kalikan tiap bilangan dengan 3: (9, 12, 15). Tetap tripel Pythagoras.",
            "options": [
              "(6, 8, 10)",
              "(12, 16, 20)",
              "(9, 12, 15)",
              "(5, 12, 13)"
            ],
            "q": "Kelipatan 3 dari tripel (3, 4, 5) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal = akar(5^2 + 12^2) = akar(169) = 13 cm.",
            "options": [
              "14 cm",
              "12 cm",
              "13 cm",
              "15 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 5 cm x 12 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "c = akar(20^2 + 21^2) = akar(841) = 29 cm.",
            "options": [
              "30 cm",
              "28 cm",
              "31 cm",
              "29 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 20 cm dan 21 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Tinggi = akar(13^2 - 5^2) = akar(169 - 25) = 12 m.",
            "options": [
              "12 m",
              "10 m",
              "7 m",
              "9 m"
            ],
            "q": "Sebuah tangga sepanjang 13 m disandarkan pada tembok. Kaki tangga berjarak 5 m dari tembok. Tinggi tembok yang dicapai tangga adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sisi tegak = akar(13^2 - 5^2) = akar(144) = 12 cm.",
            "options": [
              "13 cm",
              "11 cm",
              "12 cm",
              "14 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 13 cm dan salah satu sisi tegak 5 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 1,
            "explain": "Diagonal = akar(9^2 + 12^2) = akar(225) = 15 cm.",
            "options": [
              "16 cm",
              "15 cm",
              "14 cm",
              "17 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 9 cm x 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sisi tegak = akar(5^2 - 3^2) = akar(16) = 4 cm.",
            "options": [
              "5 cm",
              "3 cm",
              "4 cm",
              "6 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 5 cm dan salah satu sisi tegak 3 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 3,
            "explain": "Diagonal belah ketupat saling tegak lurus dan membagi dua sama panjang. Sisi = akar(6^2 + 8^2) = 10 cm.",
            "options": [
              "12 cm",
              "14 cm",
              "8 cm",
              "10 cm"
            ],
            "q": "Belah ketupat mempunyai diagonal 12 cm dan 16 cm. Panjang sisi belah ketupat tersebut adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas = 1/2 x 6 x 8 = 24 cm^2.",
            "options": [
              "25 cm^2",
              "24 cm^2",
              "23 cm^2",
              "26 cm^2"
            ],
            "q": "Luas segitiga siku-siku dengan sisi tegak 6 cm dan 8 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal persegi = s akar(2) = 12 akar(2) cm.",
            "options": [
              "12 cm",
              "24 cm",
              "12√2 cm",
              "12√3 cm"
            ],
            "q": "Panjang diagonal persegi dengan sisi 12 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sisi tegak = akar(25^2 - 15^2) = akar(400) = 20 cm.",
            "options": [
              "21 cm",
              "19 cm",
              "22 cm",
              "20 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 25 cm dan salah satu sisi tegak 15 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 2,
            "explain": "Periksa: 5^2 + 6^2 = 61, sedangkan 7^2 = 49. Karena 61 > 49, segitiga lancip.",
            "options": [
              "Siku-siku",
              "Tumpul",
              "Lancip",
              "Sama kaki"
            ],
            "q": "Segitiga dengan panjang sisi 5 cm, 6 cm, dan 7 cm adalah segitiga ..."
          },
          {
            "answer": 0,
            "explain": "Keliling = 8 + 15 + 17 = 40 cm.",
            "options": [
              "40 cm",
              "41 cm",
              "39 cm",
              "42 cm"
            ],
            "q": "Keliling segitiga siku-siku dengan sisi 8 cm, 15 cm, dan 17 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "c = akar(6^2 + 8^2) = akar(100) = 10 cm.",
            "options": [
              "11 cm",
              "9 cm",
              "12 cm",
              "10 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 6 cm dan 8 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Keliling = 3 + 4 + 5 = 12 cm.",
            "options": [
              "13 cm",
              "11 cm",
              "14 cm",
              "12 cm"
            ],
            "q": "Keliling segitiga siku-siku dengan sisi 3 cm, 4 cm, dan 5 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "c = akar(12^2 + 16^2) = akar(400) = 20 cm.",
            "options": [
              "21 cm",
              "20 cm",
              "19 cm",
              "22 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 12 cm dan 16 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "c = akar(10^2 + 24^2) = akar(676) = 26 cm.",
            "options": [
              "27 cm",
              "25 cm",
              "26 cm",
              "28 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 10 cm dan 24 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Sisi = akar(5^2 + 12^2) = akar(25 + 144) = 13 cm.",
            "options": [
              "12 cm",
              "13 cm",
              "14 cm",
              "17 cm"
            ],
            "q": "Belah ketupat mempunyai diagonal 10 cm dan 24 cm. Panjang sisi belah ketupat tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "Diagonal persegi = s akar(2) = 6 akar(2) cm.",
            "options": [
              "6√2 cm",
              "6 cm",
              "12 cm",
              "6√3 cm"
            ],
            "q": "Panjang diagonal persegi dengan sisi 6 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sisi tegak = akar(20^2 - 12^2) = akar(256) = 16 cm.",
            "options": [
              "17 cm",
              "15 cm",
              "18 cm",
              "16 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 20 cm dan salah satu sisi tegak 12 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 3,
            "explain": "c = akar(5^2 + 12^2) = akar(169) = 13 cm.",
            "options": [
              "14 cm",
              "12 cm",
              "15 cm",
              "13 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 5 cm dan 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "c = akar(15^2 + 20^2) = akar(625) = 25 cm.",
            "options": [
              "26 cm",
              "24 cm",
              "25 cm",
              "27 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 15 cm dan 20 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "c = akar(8^2 + 15^2) = akar(289) = 17 cm.",
            "options": [
              "18 cm",
              "16 cm",
              "17 cm",
              "19 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 8 cm dan 15 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jarak = akar(15^2 - 12^2) = akar(225 - 144) = 9 m.",
            "options": [
              "10 m",
              "9 m",
              "7 m",
              "11 m"
            ],
            "q": "Sebuah tangga sepanjang 15 m disandarkan pada tembok dan mencapai tinggi 12 m. Jarak kaki tangga dari tembok adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(5^2 + 12^2) = akar(169) = 13 satuan.",
            "options": [
              "14 satuan",
              "12 satuan",
              "13 satuan",
              "15 satuan"
            ],
            "q": "Jarak titik (0, 0) ke titik (5, 12) adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal persegi = s akar(2) = 5 akar(2) cm.",
            "options": [
              "5 cm",
              "10 cm",
              "5√2 cm",
              "5√3 cm"
            ],
            "q": "Panjang diagonal persegi dengan sisi 5 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "c = akar(9^2 + 40^2) = akar(1681) = 41 cm.",
            "options": [
              "41 cm",
              "42 cm",
              "40 cm",
              "43 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 9 cm dan 40 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal = akar(20^2 + 21^2) = akar(841) = 29 cm.",
            "options": [
              "30 cm",
              "28 cm",
              "29 cm",
              "31 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 20 cm x 21 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sisi tegak = akar(25^2 - 7^2) = akar(576) = 24 cm.",
            "options": [
              "25 cm",
              "23 cm",
              "26 cm",
              "24 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 25 cm dan salah satu sisi tegak 7 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 3,
            "explain": "Diagonal = akar(6^2 + 8^2) = akar(100) = 10 cm.",
            "options": [
              "11 cm",
              "9 cm",
              "12 cm",
              "10 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 6 cm x 8 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jarak = akar(6^2 + 8^2) = akar(100) = 10 satuan.",
            "options": [
              "11 satuan",
              "9 satuan",
              "10 satuan",
              "12 satuan"
            ],
            "q": "Jarak titik (0, 0) ke titik (6, 8) adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sisi terpanjang adalah sisi miring: akar(9^2 + 12^2) = akar(81 + 144) = 15 cm.",
            "options": [
              "12 cm",
              "21 cm",
              "9 cm",
              "15 cm"
            ],
            "q": "Sisi terpanjang segitiga siku-siku dengan sisi tegak 9 cm dan 12 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Luas = 1/2 x 5 x 12 = 30 cm^2.",
            "options": [
              "31 cm^2",
              "29 cm^2",
              "32 cm^2",
              "30 cm^2"
            ],
            "q": "Luas segitiga siku-siku dengan sisi tegak 5 cm dan 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal = akar(3^2 + 4^2) = akar(25) = 5 cm.",
            "options": [
              "6 cm",
              "4 cm",
              "5 cm",
              "7 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 3 cm x 4 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal = akar(8^2 + 15^2) = akar(289) = 17 cm.",
            "options": [
              "18 cm",
              "16 cm",
              "17 cm",
              "19 cm"
            ],
            "q": "Panjang diagonal persegi panjang berukuran 8 cm x 15 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "c = akar(9^2 + 12^2) = akar(225) = 15 cm.",
            "options": [
              "16 cm",
              "14 cm",
              "15 cm",
              "17 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 9 cm dan 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Tinggi = akar(17^2 - 8^2) = akar(289 - 64) = 15 m.",
            "options": [
              "10 m",
              "7 m",
              "15 m",
              "9 m"
            ],
            "q": "Sebuah tangga sepanjang 17 m disandarkan pada tembok. Kaki tangga berjarak 8 m dari tembok. Tinggi tembok yang dicapai tangga adalah ..."
          },
          {
            "answer": 1,
            "explain": "Tinggi membagi alas menjadi 5 cm dan 5 cm. Tinggi = akar(13^2 - 5^2) = akar(169 - 25) = 12 cm.",
            "options": [
              "10 cm",
              "12 cm",
              "11 cm",
              "13 cm"
            ],
            "q": "Segitiga sama kaki mempunyai sisi yang sama panjang 13 cm dan alas 10 cm. Tinggi segitiga tersebut adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas = 1/2 x 9 x 12 = 54 cm^2.",
            "options": [
              "55 cm^2",
              "54 cm^2",
              "53 cm^2",
              "56 cm^2"
            ],
            "q": "Luas segitiga siku-siku dengan sisi tegak 9 cm dan 12 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Keliling = 6 + 8 + 10 = 24 cm.",
            "options": [
              "24 cm",
              "25 cm",
              "23 cm",
              "26 cm"
            ],
            "q": "Keliling segitiga siku-siku dengan sisi 6 cm, 8 cm, dan 10 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Diagonal persegi = s akar(2) = 9 akar(2) cm.",
            "options": [
              "9 cm",
              "9√2 cm",
              "18 cm",
              "9√3 cm"
            ],
            "q": "Panjang diagonal persegi dengan sisi 9 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sisi tegak = akar(10^2 - 6^2) = akar(64) = 8 cm.",
            "options": [
              "9 cm",
              "7 cm",
              "8 cm",
              "10 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 10 cm dan salah satu sisi tegak 6 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 0,
            "explain": "c = akar(7^2 + 24^2) = akar(625) = 25 cm.",
            "options": [
              "25 cm",
              "26 cm",
              "24 cm",
              "27 cm"
            ],
            "q": "Panjang sisi miring segitiga siku-siku dengan sisi tegak 7 cm dan 24 cm adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "10 cm",
            "q": "Contoh: Tentukan panjang sisi miring segitiga siku-siku dengan sisi tegak 6 cm dan 8 cm.",
            "steps": [
              "Rumus: c^2 = a^2 + b^2 = 6^2 + 8^2.",
              "c^2 = 36 + 64 = 100.",
              "c = akar(100) = 10 cm."
            ]
          },
          {
            "answer": "12 cm",
            "q": "Contoh: Sisi miring segitiga siku-siku 13 cm dan salah satu sisi tegaknya 5 cm. Tentukan sisi tegak lainnya.",
            "steps": [
              "Rumus sisi tegak: b = akar(c^2 - a^2) = akar(13^2 - 5^2).",
              "b = akar(169 - 25) = akar(144).",
              "Jadi sisi tegak lainnya 12 cm."
            ]
          },
          {
            "answer": "8 m",
            "q": "Contoh: Sebuah tangga sepanjang 10 m disandarkan pada tembok. Kaki tangga berjarak 6 m dari tembok. Berapa tinggi tembok yang dicapai tangga?",
            "steps": [
              "Tangga adalah sisi miring (10 m), jarak kaki tangga adalah satu sisi tegak (6 m).",
              "Tinggi = akar(10^2 - 6^2) = akar(100 - 36) = akar(64).",
              "Jadi tangga mencapai tinggi 8 m."
            ]
          }
        ],
        "id": "mat-smp8-pythagoras",
        "material": [
          {
            "heading": "Teorema Pythagoras",
            "points": [
              "Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa) sama dengan jumlah kuadrat kedua sisi tegaknya.",
              "Rumusnya: c^2 = a^2 + b^2, dengan c = sisi miring dan a, b = sisi tegak.",
              "Sisi miring selalu berada di depan sudut siku-siku dan merupakan sisi terpanjang.",
              "Contoh: sisi tegak 3 cm dan 4 cm menghasilkan sisi miring 5 cm, karena 3^2 + 4^2 = 9 + 16 = 25 = 5^2."
            ]
          },
          {
            "heading": "Tripel Pythagoras",
            "points": [
              "Tripel Pythagoras adalah tiga bilangan asli yang memenuhi c^2 = a^2 + b^2.",
              "Tripel yang sering dipakai: (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (7, 24, 25), (9, 40, 41).",
              "Kelipatan tripel tetap tripel: (3, 4, 5) dikali 2 menjadi (6, 8, 10), dikali 3 menjadi (9, 12, 15).",
              "Menghafal tripel membuat soal cepat selesai tanpa menghitung akar kuadrat."
            ]
          },
          {
            "heading": "Mencari Sisi Miring",
            "points": [
              "Sisi miring c = akar(a^2 + b^2).",
              "Contoh: a = 6 cm dan b = 8 cm, maka c = akar(36 + 64) = akar(100) = 10 cm.",
              "Bila a^2 + b^2 bukan kuadrat sempurna, jawabannya ditulis dalam bentuk akar, misalnya akar(50) = 5 akar(2)."
            ]
          },
          {
            "heading": "Mencari Sisi Tegak",
            "points": [
              "Sisi tegak b = akar(c^2 - a^2).",
              "Contoh: sisi miring 13 cm dan satu sisi tegak 5 cm, maka sisi tegak lainnya = akar(169 - 25) = akar(144) = 12 cm.",
              "Perhatikan: sisi yang dicari dikurangkan, bukan dijumlahkan."
            ]
          },
          {
            "heading": "Penerapan dalam Kehidupan",
            "points": [
              "Diagonal persegi panjang: d = akar(p^2 + l^2). Persegi panjang 9 m x 12 m mempunyai diagonal 15 m.",
              "Diagonal persegi: d = s akar(2). Persegi dengan sisi 5 cm mempunyai diagonal 5 akar(2) cm.",
              "Tangga yang disandarkan ke tembok membentuk segitiga siku-siku: panjang tangga adalah sisi miringnya.",
              "Jarak dua titik pada bidang Kartesius juga memakai Pythagoras: jarak (0, 0) ke (6, 8) adalah 10 satuan."
            ]
          }
        ],
        "practice": [
          {
            "answer": 3,
            "explain": "Tinggi membagi alas menjadi 7 cm dan 7 cm. Tinggi = akar(25^2 - 7^2) = akar(625 - 49) = 24 cm.",
            "options": [
              "10 cm",
              "11 cm",
              "13 cm",
              "24 cm"
            ],
            "q": "Segitiga sama kaki mempunyai sisi yang sama panjang 25 cm dan alas 14 cm. Tinggi segitiga tersebut adalah ..."
          },
          {
            "answer": 1,
            "explain": "Sisi tegak = akar(15^2 - 9^2) = akar(144) = 12 cm.",
            "options": [
              "13 cm",
              "12 cm",
              "11 cm",
              "14 cm"
            ],
            "q": "Segitiga siku-siku mempunyai sisi miring 15 cm dan salah satu sisi tegak 9 cm. Panjang sisi tegak lainnya adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas = 1/2 x 3 x 4 = 6 cm^2.",
            "options": [
              "7 cm^2",
              "6 cm^2",
              "5 cm^2",
              "8 cm^2"
            ],
            "q": "Luas segitiga siku-siku dengan sisi tegak 3 cm dan 4 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Periksa: 6^2 + 9^2 = 36 + 81 = 117, sedangkan 11^2 = 121. Tidak sama, jadi bukan tripel Pythagoras.",
            "options": [
              "(6, 9, 11)",
              "(3, 4, 5)",
              "(5, 12, 13)",
              "(6, 8, 10)"
            ],
            "q": "Tripel berikut yang BUKAN merupakan tripel Pythagoras adalah ..."
          },
          {
            "answer": 0,
            "explain": "Luas = 1/2 x 8 x 15 = 60 cm^2.",
            "options": [
              "60 cm^2",
              "61 cm^2",
              "59 cm^2",
              "62 cm^2"
            ],
            "q": "Luas segitiga siku-siku dengan sisi tegak 8 cm dan 15 cm adalah ..."
          }
        ],
        "quickTips": [
          "c^2 = a^2 + b^2 — sisi miring dijumlahkan, sisi tegak dikurangkan.",
          "Hafal tripel: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (9, 40, 41).",
          "Kelipatan tripel tetap tripel: (3, 4, 5) x 2 = (6, 8, 10).",
          "Diagonal persegi panjang = akar(p^2 + l^2); diagonal persegi = s akar(2).",
          "Cek segitiga siku-siku: kuadrat sisi terpanjang harus sama dengan jumlah kuadrat dua sisi lainnya."
        ],
        "summary": "Teorema Pythagoras dan tripel Pythagoras: mencari sisi miring dan sisi tegak, serta penerapan pada diagonal, tangga, dan jarak.",
        "title": "Teorema Pythagoras"
      },
      {
        "animation": {
          "title": "Mengukur Lingkaran",
          "story": "Sinta mengukur roda sepedanya yang berjari-jari 14 cm. Dengan π = 22/7, ia menghitung keliling dan luas rodanya.",
          "frames": [
            {
              "caption": "Lingkaran dengan titik pusat O dan jari-jari 14 cm.",
              "value": "lingkaran",
              "visual": "shapes"
            },
            {
              "caption": "Jari-jari 14 cm: 14 satuan dari pusat ke tepi lingkaran.",
              "value": "14",
              "visual": "dots"
            },
            {
              "caption": "Keliling bertambah: seperempat lingkaran 22 cm, setengah 44 cm, penuh 88 cm.",
              "value": "22,44,88",
              "visual": "bars"
            },
            {
              "caption": "Sudut pusat 90 derajat, sudut kelilingnya 45 derajat.",
              "value": "90",
              "visual": "angle"
            }
          ]
        },
        "bank": [
          {
            "answer": 2,
            "explain": "Panjang garis singgung = akar(15^2 - 9^2) = akar(144) = 12 cm.",
            "options": [
              "13 cm",
              "11 cm",
              "12 cm",
              "14 cm"
            ],
            "q": "Panjang garis singgung dari titik yang berjarak 15 cm dari pusat lingkaran berjari-jari 9 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "r = 7 kelipatan 7, pakai π = 22/7. K = 2 x 22/7 x 7 = 44 cm.",
            "options": [
              "44 cm",
              "46 cm",
              "42 cm",
              "51 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 7 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Luas juring = 60/360 x luas lingkaran = 231 cm^2.",
            "options": [
              "231 cm^2",
              "238 cm^2",
              "224 cm^2",
              "245 cm^2"
            ],
            "q": "Luas juring dengan sudut pusat 60 derajat pada lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Sudut keliling = 1/2 x sudut pusat = 1/2 x 80 = 40 derajat.",
            "options": [
              "40 derajat",
              "80 derajat",
              "50 derajat",
              "160 derajat"
            ],
            "q": "Sudut keliling yang menghadap busur yang sama dengan sudut pusat 80 derajat adalah ..."
          },
          {
            "answer": 0,
            "explain": "r = 5 bukan kelipatan 7, pakai π = 3,14. K = 2 x 3,14 x 5 = 31,4 cm.",
            "options": [
              "31,4 cm",
              "33,4 cm",
              "29,4 cm",
              "41,4 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 5 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sudut pusat = panjang busur : r x 180 : π = 5,5 : 7 x 180 : π = 45 derajat.",
            "options": [
              "75 derajat",
              "30 derajat",
              "90 derajat",
              "45 derajat"
            ],
            "q": "Panjang busur 5,5 cm pada lingkaran berjari-jari 7 cm menghadap sudut pusat ..."
          },
          {
            "answer": 1,
            "explain": "r = 10 bukan kelipatan 7, pakai π = 3,14. K = 2 x 3,14 x 10 = 62,8 cm.",
            "options": [
              "64,8 cm",
              "62,8 cm",
              "60,8 cm",
              "72,8 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 10 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Luas juring = 90/360 x luas lingkaran = 38,5 cm^2.",
            "options": [
              "45,5 cm^2",
              "31,5 cm^2",
              "52,5 cm^2",
              "38,5 cm^2"
            ],
            "q": "Luas juring dengan sudut pusat 90 derajat pada lingkaran berjari-jari 7 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas lingkaran penuh 616 cm^2, setengahnya 308 cm^2.",
            "options": [
              "300 cm^2",
              "308 cm^2",
              "44 cm",
              "150 cm^2"
            ],
            "q": "Luas setengah lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Panjang garis singgung = akar(26^2 - 10^2) = akar(576) = 24 cm.",
            "options": [
              "25 cm",
              "23 cm",
              "24 cm",
              "26 cm"
            ],
            "q": "Panjang garis singgung dari titik yang berjarak 26 cm dari pusat lingkaran berjari-jari 10 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "r = 21 kelipatan 7, pakai π = 22/7. K = 2 x 22/7 x 21 = 132 cm.",
            "options": [
              "134 cm",
              "132 cm",
              "130 cm",
              "139 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sudut keliling = 1/2 x sudut pusat = 1/2 x 90 = 45 derajat.",
            "options": [
              "90 derajat",
              "55 derajat",
              "45 derajat",
              "180 derajat"
            ],
            "q": "Sudut keliling yang menghadap busur yang sama dengan sudut pusat 90 derajat adalah ..."
          },
          {
            "answer": 0,
            "explain": "Panjang busur = 90/360 x keliling = 90/360 x 88 = 22 cm.",
            "options": [
              "22 cm",
              "24 cm",
              "20 cm",
              "29 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 90 derajat pada lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Panjang garis singgung = akar(17^2 - 8^2) = akar(225) = 15 cm.",
            "options": [
              "16 cm",
              "15 cm",
              "14 cm",
              "17 cm"
            ],
            "q": "Panjang garis singgung dari titik yang berjarak 17 cm dari pusat lingkaran berjari-jari 8 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 14 kelipatan 7, pakai π = 22/7. L = 22/7 x 14^2 = 616 cm^2.",
            "options": [
              "630 cm^2",
              "602 cm^2",
              "616 cm^2",
              "644 cm^2"
            ],
            "q": "Luas lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 20 bukan kelipatan 7, pakai π = 3,14. K = 2 x 3,14 x 20 = 125,6 cm.",
            "options": [
              "127,6 cm",
              "123,6 cm",
              "125,6 cm",
              "135,6 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 20 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas juring = 90/360 x luas lingkaran = 154 cm^2.",
            "options": [
              "161 cm^2",
              "154 cm^2",
              "147 cm^2",
              "168 cm^2"
            ],
            "q": "Luas juring dengan sudut pusat 90 derajat pada lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "r = 14 kelipatan 7, pakai π = 22/7. K = 2 x 22/7 x 14 = 88 cm.",
            "options": [
              "88 cm",
              "90 cm",
              "86 cm",
              "95 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 21 kelipatan 7, pakai π = 22/7. L = 22/7 x 21^2 = 1386 cm^2.",
            "options": [
              "1.400 cm^2",
              "1.372 cm^2",
              "1.386 cm^2",
              "1.414 cm^2"
            ],
            "q": "Luas lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sudut pusat = 2 x sudut keliling = 2 x 25 = 50 derajat.",
            "options": [
              "25 derajat",
              "35 derajat",
              "60 derajat",
              "50 derajat"
            ],
            "q": "Sudut pusat yang menghadap busur yang sama dengan sudut keliling 25 derajat adalah ..."
          },
          {
            "answer": 1,
            "explain": "Tali busur menghubungkan dua titik pada lingkaran.",
            "options": [
              "Jari-jari",
              "Tali busur",
              "Apotema",
              "Busur"
            ],
            "q": "Garis yang menghubungkan dua titik pada lingkaran disebut ..."
          },
          {
            "answer": 2,
            "explain": "Sudut pusat = panjang busur : r x 180 : π = 22 : 14 x 180 : π = 90 derajat.",
            "options": [
              "120 derajat",
              "75 derajat",
              "90 derajat",
              "180 derajat"
            ],
            "q": "Panjang busur 22 cm pada lingkaran berjari-jari 14 cm menghadap sudut pusat ..."
          },
          {
            "answer": 0,
            "explain": "Sudut pusat = 2 x sudut keliling = 2 x 50 = 100 derajat.",
            "options": [
              "100 derajat",
              "50 derajat",
              "60 derajat",
              "110 derajat"
            ],
            "q": "Sudut pusat yang menghadap busur yang sama dengan sudut keliling 50 derajat adalah ..."
          },
          {
            "answer": 3,
            "explain": "Panjang busur = 45/360 x keliling = 45/360 x 176 = 22 cm.",
            "options": [
              "24 cm",
              "20 cm",
              "29 cm",
              "22 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 45 derajat pada lingkaran berjari-jari 28 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Luas juring = 120/360 x luas lingkaran = 462 cm^2.",
            "options": [
              "469 cm^2",
              "455 cm^2",
              "462 cm^2",
              "476 cm^2"
            ],
            "q": "Luas juring dengan sudut pusat 120 derajat pada lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sudut keliling = 1/2 x sudut pusat = 1/2 x 120 = 60 derajat.",
            "options": [
              "120 derajat",
              "70 derajat",
              "60 derajat",
              "240 derajat"
            ],
            "q": "Sudut keliling yang menghadap busur yang sama dengan sudut pusat 120 derajat adalah ..."
          },
          {
            "answer": 3,
            "explain": "r = 28 kelipatan 7, pakai π = 22/7. K = 2 x 22/7 x 28 = 176 cm.",
            "options": [
              "178 cm",
              "174 cm",
              "183 cm",
              "176 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 28 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "r = 7 kelipatan 7, pakai π = 22/7. L = 22/7 x 7^2 = 154 cm^2.",
            "options": [
              "168 cm^2",
              "140 cm^2",
              "182 cm^2",
              "154 cm^2"
            ],
            "q": "Luas lingkaran berjari-jari 7 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Tembereng adalah daerah yang dibatasi tali busur dan busur.",
            "options": [
              "Tembereng",
              "Juring",
              "Busur",
              "Apotema"
            ],
            "q": "Daerah yang dibatasi oleh tali busur dan busur disebut ..."
          },
          {
            "answer": 2,
            "explain": "Sudut pusat = panjang busur : r x 180 : π = 11 : 14 x 180 : π = 45 derajat.",
            "options": [
              "75 derajat",
              "30 derajat",
              "45 derajat",
              "90 derajat"
            ],
            "q": "Panjang busur 11 cm pada lingkaran berjari-jari 14 cm menghadap sudut pusat ..."
          },
          {
            "answer": 2,
            "explain": "r = 25 bukan kelipatan 7, pakai π = 3,14. K = 2 x 3,14 x 25 = 157 cm.",
            "options": [
              "159 cm",
              "155 cm",
              "157 cm",
              "167 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 25 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Luas cincin = π(R^2 - r^2) = 22/7 x (784 - 441) = 1078 cm^2.",
            "options": [
              "1092 cm^2",
              "1064 cm^2",
              "1078 cm^2",
              "1106 cm^2"
            ],
            "q": "Luas daerah cincin (annulus) dengan jari-jari luar 28 cm dan jari-jari dalam 21 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Luas juring = 180/360 x luas lingkaran = 308 cm^2.",
            "options": [
              "315 cm^2",
              "301 cm^2",
              "322 cm^2",
              "308 cm^2"
            ],
            "q": "Luas juring dengan sudut pusat 180 derajat pada lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "r = 5 bukan kelipatan 7, pakai π = 3,14. L = 3,14 x 5^2 = 78,5 cm^2.",
            "options": [
              "78,5 cm^2",
              "88,5 cm^2",
              "68,5 cm^2",
              "178,5 cm^2"
            ],
            "q": "Luas lingkaran berjari-jari 5 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 15 bukan kelipatan 7, pakai π = 3,14. K = 2 x 3,14 x 15 = 94,2 cm.",
            "options": [
              "96,2 cm",
              "92,2 cm",
              "94,2 cm",
              "104,2 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 15 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Luas juring = 1/2 x r x panjang busur = 1/2 x 14 x 22 = 154 cm^2.",
            "options": [
              "154 cm^2",
              "88 cm^2",
              "308 cm^2",
              "616 cm^2"
            ],
            "q": "Luas juring dengan panjang busur 22 cm pada lingkaran berjari-jari 14 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "K = πd, jadi 62,8 = 3,14 x d, d = 62,8 : 3,14 = 20 cm.",
            "options": [
              "10 cm",
              "31,4 cm",
              "20 cm",
              "40 cm"
            ],
            "q": "Diameter lingkaran yang kelilingnya 62,8 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Panjang busur = 60/360 x keliling = 60/360 x 132 = 22 cm.",
            "options": [
              "22 cm",
              "24 cm",
              "20 cm",
              "29 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 60 derajat pada lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 28 kelipatan 7, pakai π = 22/7. L = 22/7 x 28^2 = 2464 cm^2.",
            "options": [
              "2.478 cm^2",
              "2.450 cm^2",
              "2.464 cm^2",
              "2.492 cm^2"
            ],
            "q": "Luas lingkaran berjari-jari 28 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "r = 35 kelipatan 7, pakai π = 22/7. K = 2 x 22/7 x 35 = 220 cm.",
            "options": [
              "222 cm",
              "218 cm",
              "220 cm",
              "227 cm"
            ],
            "q": "Keliling lingkaran berjari-jari 35 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sudut pusat = panjang busur : r x 180 : π = 15,7 : 10 x 180 : π = 90 derajat.",
            "options": [
              "120 derajat",
              "75 derajat",
              "180 derajat",
              "90 derajat"
            ],
            "q": "Panjang busur 15,7 cm pada lingkaran berjari-jari 10 cm menghadap sudut pusat ..."
          },
          {
            "answer": 3,
            "explain": "Luas cincin = π(R^2 - r^2) = 22/7 x (196 - 49) = 462 cm^2.",
            "options": [
              "476 cm^2",
              "448 cm^2",
              "490 cm^2",
              "462 cm^2"
            ],
            "q": "Luas daerah cincin (annulus) dengan jari-jari luar 14 cm dan jari-jari dalam 7 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Panjang busur = 120/360 x keliling = 120/360 x 132 = 44 cm.",
            "options": [
              "46 cm",
              "44 cm",
              "42 cm",
              "51 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 120 derajat pada lingkaran berjari-jari 21 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Panjang garis singgung = akar(13^2 - 5^2) = akar(144) = 12 cm.",
            "options": [
              "13 cm",
              "11 cm",
              "12 cm",
              "14 cm"
            ],
            "q": "Panjang garis singgung dari titik yang berjarak 13 cm dari pusat lingkaran berjari-jari 5 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas cincin = π(R^2 - r^2) = 22/7 x (441 - 196) = 770 cm^2.",
            "options": [
              "784 cm^2",
              "770 cm^2",
              "756 cm^2",
              "798 cm^2"
            ],
            "q": "Luas daerah cincin (annulus) dengan jari-jari luar 21 cm dan jari-jari dalam 14 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Sudut pusat = 2 x sudut keliling = 2 x 35 = 70 derajat.",
            "options": [
              "35 derajat",
              "70 derajat",
              "45 derajat",
              "80 derajat"
            ],
            "q": "Sudut pusat yang menghadap busur yang sama dengan sudut keliling 35 derajat adalah ..."
          },
          {
            "answer": 1,
            "explain": "Sudut pusat = panjang busur : r x 180 : π = 33 : 21 x 180 : π = 90 derajat.",
            "options": [
              "120 derajat",
              "90 derajat",
              "75 derajat",
              "180 derajat"
            ],
            "q": "Panjang busur 33 cm pada lingkaran berjari-jari 21 cm menghadap sudut pusat ..."
          },
          {
            "answer": 1,
            "explain": "L = πr^2, jadi 616 = 22/7 x r^2, r^2 = 196, r = 14 cm.",
            "options": [
              "7 cm",
              "14 cm",
              "21 cm",
              "28 cm"
            ],
            "q": "Jari-jari lingkaran yang luasnya 616 cm^2 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Sudut keliling yang menghadap diameter (busur setengah lingkaran) besarnya 90 derajat.",
            "options": [
              "45 derajat",
              "90 derajat",
              "180 derajat",
              "60 derajat"
            ],
            "q": "Besar sudut keliling yang menghadap diameter adalah ..."
          },
          {
            "answer": 2,
            "explain": "Panjang busur = 90/360 x keliling = 90/360 x 44 = 11 cm.",
            "options": [
              "13 cm",
              "9 cm",
              "11 cm",
              "18 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 90 derajat pada lingkaran berjari-jari 7 cm adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "88 cm",
            "q": "Contoh: Hitung keliling lingkaran berjari-jari 14 cm.",
            "steps": [
              "Jari-jari 14 adalah kelipatan 7, jadi pakai π = 22/7.",
              "K = 2 x π x r = 2 x 22/7 x 14.",
              "K = 2 x 22 x 2 = 88 cm."
            ]
          },
          {
            "answer": "314 cm^2",
            "q": "Contoh: Hitung luas lingkaran berjari-jari 10 cm.",
            "steps": [
              "Jari-jari 10 bukan kelipatan 7, jadi pakai π = 3,14.",
              "L = π x r^2 = 3,14 x 10^2 = 3,14 x 100.",
              "L = 314 cm^2."
            ]
          },
          {
            "answer": "40 derajat",
            "q": "Contoh: Sudut pusat 80 derajat menghadap busur AB. Tentukan sudut keliling yang menghadap busur AB.",
            "steps": [
              "Sudut keliling = 1/2 x sudut pusat yang menghadap busur yang sama.",
              "Sudut keliling = 1/2 x 80 = 40 derajat."
            ]
          }
        ],
        "id": "mat-smp8-lingkaran",
        "material": [
          {
            "heading": "Unsur-Unsur Lingkaran",
            "points": [
              "Titik pusat adalah titik tengah lingkaran. Jari-jari (r) adalah jarak titik pusat ke lingkaran.",
              "Diameter (d) adalah garis lurus melalui titik pusat yang menghubungkan dua titik pada lingkaran; d = 2r.",
              "Busur adalah bagian dari keliling lingkaran. Tali busur adalah ruas garis yang menghubungkan dua titik pada lingkaran.",
              "Juring adalah daerah yang dibatasi dua jari-jari dan busur. Tembereng adalah daerah yang dibatasi tali busur dan busur.",
              "Apotema adalah jarak terpendek dari titik pusat ke tali busur (tegak lurus tali busur)."
            ]
          },
          {
            "heading": "Keliling dan Luas Lingkaran",
            "points": [
              "Keliling lingkaran: K = 2 x π x r atau K = π x d.",
              "Luas lingkaran: L = π x r^2.",
              "Gunakan π = 22/7 bila jari-jari kelipatan 7; gunakan π = 3,14 bila jari-jari bukan kelipatan 7.",
              "Contoh: r = 14 cm memakai π = 22/7, kelilingnya 2 x 22/7 x 14 = 88 cm dan luasnya 22/7 x 14^2 = 616 cm^2.",
              "Contoh: r = 10 cm memakai π = 3,14, kelilingnya 2 x 3,14 x 10 = 62,8 cm dan luasnya 3,14 x 10^2 = 314 cm^2."
            ]
          },
          {
            "heading": "Sudut Pusat dan Sudut Keliling",
            "points": [
              "Sudut pusat adalah sudut yang titik sudutnya di titik pusat lingkaran.",
              "Sudut keliling adalah sudut yang titik sudutnya di lingkaran.",
              "Sudut pusat = 2 x sudut keliling yang menghadap busur yang sama.",
              "Sudut keliling yang menghadap diameter (busur setengah lingkaran) besarnya 90 derajat."
            ]
          },
          {
            "heading": "Panjang Busur dan Luas Juring",
            "points": [
              "Panjang busur = (sudut pusat : 360) x keliling lingkaran.",
              "Luas juring = (sudut pusat : 360) x luas lingkaran.",
              "Rumus cepat luas juring dari panjang busur: L = 1/2 x r x panjang busur.",
              "Contoh: juring 90 derajat pada lingkaran r = 14 cm mempunyai luas 1/4 x 616 = 154 cm^2."
            ]
          },
          {
            "heading": "Garis Singgung Lingkaran",
            "points": [
              "Garis singgung adalah garis yang menyentuh lingkaran di tepat satu titik, yaitu titik singgung.",
              "Garis singgung tegak lurus dengan jari-jari di titik singgungnya.",
              "Panjang garis singgung dari titik di luar lingkaran: akar(d^2 - r^2), dengan d = jarak titik ke pusat.",
              "Contoh: titik berjarak 13 cm dari pusat lingkaran berjari-jari 5 cm, panjang garis singgungnya akar(169 - 25) = 12 cm."
            ]
          }
        ],
        "practice": [
          {
            "answer": 2,
            "explain": "Panjang busur = 180/360 x keliling = 180/360 x 44 = 22 cm.",
            "options": [
              "24 cm",
              "20 cm",
              "22 cm",
              "29 cm"
            ],
            "q": "Panjang busur dengan sudut pusat 180 derajat pada lingkaran berjari-jari 7 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sudut keliling = 1/2 x sudut pusat = 1/2 x 70 = 35 derajat.",
            "options": [
              "70 derajat",
              "45 derajat",
              "35 derajat",
              "140 derajat"
            ],
            "q": "Sudut keliling yang menghadap busur yang sama dengan sudut pusat 70 derajat adalah ..."
          },
          {
            "answer": 2,
            "explain": "Setengah keliling = 1/2 x 44 = 22 cm, ditambah diameter 14 cm, jadi 36 cm.",
            "options": [
              "300 cm^2",
              "44 cm",
              "36 cm",
              "150 cm^2"
            ],
            "q": "Keliling setengah lingkaran berjari-jari 7 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sudut pusat = 2 x sudut keliling = 2 x 60 = 120 derajat.",
            "options": [
              "60 derajat",
              "70 derajat",
              "130 derajat",
              "120 derajat"
            ],
            "q": "Sudut pusat yang menghadap busur yang sama dengan sudut keliling 60 derajat adalah ..."
          },
          {
            "answer": 2,
            "explain": "K = πd, jadi 88 = 22/7 x d, d = 88 x 7 : 22 = 28 cm.",
            "options": [
              "14 cm",
              "44 cm",
              "28 cm",
              "22 cm"
            ],
            "q": "Diameter lingkaran yang kelilingnya 88 cm adalah ..."
          }
        ],
        "quickTips": [
          "K = 2πr, L = πr^2 — jangan tertukar.",
          "π = 22/7 hanya bila r kelipatan 7; selain itu pakai 3,14.",
          "Sudut keliling = setengah sudut pusat (busur yang sama).",
          "Busur = sudut/360 x K; juring = sudut/360 x L; juring juga = 1/2 x r x busur.",
          "Garis singgung tegak lurus jari-jari di titik singgung; panjangnya akar(d^2 - r^2)."
        ],
        "summary": "Unsur lingkaran, keliling dan luas, sudut pusat dan sudut keliling, panjang busur, luas juring, serta garis singgung.",
        "title": "Lingkaran"
      },
      {
        "animation": {
          "title": "Membangun Kubus dan Balok",
          "story": "Andi menyusun kubus-kubus satuan menjadi balok. Ia menghitung berapa kubus satuan yang muat di dalam balok itu.",
          "frames": [
            {
              "caption": "Satu kubus satuan: 1 cm^3.",
              "value": "1",
              "visual": "dots"
            },
            {
              "caption": "Dua lapis kubus satuan membentuk balok kecil.",
              "value": "2x2",
              "visual": "grid"
            },
            {
              "caption": "Balok 3 x 2 x 2 memuat 12 kubus satuan.",
              "value": "3x4",
              "visual": "grid"
            },
            {
              "caption": "Volume balok = panjang x lebar x tinggi.",
              "value": "3,4,12",
              "visual": "bars"
            }
          ]
        },
        "bank": [
          {
            "answer": 0,
            "explain": "L = 2 x (5x4 + 5x2 + 4x2) = 2 x 38 = 76 cm^2.",
            "options": [
              "76 cm^2",
              "78 cm^2",
              "74 cm^2",
              "88 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 5 cm x 4 cm x 2 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Volume kubus = 64 cm^3. Balok 8 x 4 x 2 = 64 cm^3. Yang lain: 72, 75, dan 60 cm^3.",
            "options": [
              "6 cm x 4 cm x 3 cm",
              "8 cm x 4 cm x 2 cm",
              "5 cm x 5 cm x 3 cm",
              "10 cm x 3 cm x 2 cm"
            ],
            "q": "Volume kubus dengan rusuk 4 cm sama dengan volume balok berukuran ..."
          },
          {
            "answer": 0,
            "explain": "p = V : (l x t) = 96 : 12 = 8 cm.",
            "options": [
              "8 cm",
              "9 cm",
              "7 cm",
              "10 cm"
            ],
            "q": "Balok dengan volume 96 cm^3, lebar 4 cm, dan tinggi 3 cm mempunyai panjang ..."
          },
          {
            "answer": 0,
            "explain": "V = 1/3 x 144 x 5 = 240 cm^3.",
            "options": [
              "240 cm^3",
              "252 cm^3",
              "228 cm^3",
              "720 cm^3"
            ],
            "q": "Volume limas segiempat dengan alas 12 cm x 12 cm dan tinggi 5 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "V = s^3 = 12^3 = 1728 cm^3.",
            "options": [
              "1.729 cm^3",
              "1.727 cm^3",
              "2.197 cm^3",
              "1.728 cm^3"
            ],
            "q": "Volume kubus dengan panjang rusuk 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 2 x (9x4 + 9x2 + 4x2) = 2 x 62 = 124 cm^2.",
            "options": [
              "126 cm^2",
              "122 cm^2",
              "124 cm^2",
              "136 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 9 cm x 4 cm x 2 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 2 x (6x4 + 6x3 + 4x3) = 2 x 54 = 108 cm^2.",
            "options": [
              "110 cm^2",
              "106 cm^2",
              "108 cm^2",
              "120 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 6 cm x 4 cm x 3 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "V = p x l x t = 5 x 4 x 2 = 40 cm^3.",
            "options": [
              "41 cm^3",
              "40 cm^3",
              "39 cm^3",
              "50 cm^3"
            ],
            "q": "Volume balok berukuran 5 cm x 4 cm x 2 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "s = akar pangkat tiga dari 8 = 2 cm, karena 2^3 = 8.",
            "options": [
              "3 cm",
              "2 cm",
              "1 cm",
              "4 cm"
            ],
            "q": "Panjang rusuk kubus yang volumenya 8 cm^3 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Limas segiempat mempunyai 1 alas + 4 sisi tegak = 5 sisi.",
            "options": [
              "8",
              "10",
              "5",
              "6"
            ],
            "q": "Banyak sisi limas segiempat adalah ..."
          },
          {
            "answer": 3,
            "explain": "L = 2 x (10x4 + 10x3 + 4x3) = 2 x 82 = 164 cm^2.",
            "options": [
              "166 cm^2",
              "162 cm^2",
              "176 cm^2",
              "164 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 10 cm x 4 cm x 3 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 6s^2 = 6 x 36 = 216 cm^2.",
            "options": [
              "222 cm^2",
              "210 cm^2",
              "216 cm^2",
              "36 cm^2"
            ],
            "q": "Luas permukaan kubus dengan panjang rusuk 6 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "V = 1/3 x 6 x 9 = 18 cm^3.",
            "options": [
              "21 cm^3",
              "18 cm^3",
              "15 cm^3",
              "54 cm^3"
            ],
            "q": "Volume limas segitiga dengan luas alas 6 cm^2 dan tinggi 9 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Luas alas = 6 cm^2, keliling alas = 12 cm. L = 2 x 6 + 12 x 12 = 156 cm^2.",
            "options": [
              "168 cm^2",
              "144 cm^2",
              "156 cm^2",
              "180 cm^2"
            ],
            "q": "Luas permukaan prisma segitiga siku-siku 3-4-5 dengan tinggi prisma 12 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "6s^2 = 864, jadi s^2 = 144, s = 12 cm.",
            "options": [
              "12 cm",
              "13 cm",
              "11 cm",
              "14 cm"
            ],
            "q": "Panjang rusuk kubus yang luas permukaannya 864 cm^2 adalah ..."
          },
          {
            "answer": 2,
            "explain": "V = p x l x t = 6 x 4 x 3 = 72 cm^3.",
            "options": [
              "73 cm^3",
              "71 cm^3",
              "72 cm^3",
              "82 cm^3"
            ],
            "q": "Volume balok berukuran 6 cm x 4 cm x 3 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 2 x (6x6 + 6x4 + 6x4) = 2 x 84 = 168 cm^2.",
            "options": [
              "170 cm^2",
              "166 cm^2",
              "168 cm^2",
              "180 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 6 cm x 6 cm x 4 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "L = 6s^2 = 6 x 4 = 24 cm^2.",
            "options": [
              "30 cm^2",
              "24 cm^2",
              "18 cm^2",
              "4 cm^2"
            ],
            "q": "Luas permukaan kubus dengan panjang rusuk 2 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "6s^2 = 384, jadi s^2 = 64, s = 8 cm.",
            "options": [
              "9 cm",
              "8 cm",
              "7 cm",
              "10 cm"
            ],
            "q": "Panjang rusuk kubus yang luas permukaannya 384 cm^2 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Diagonal ruang = akar(9^2 + 12^2 + 20^2) = akar(625) = 25 cm.",
            "options": [
              "26 cm",
              "24 cm",
              "27 cm",
              "25 cm"
            ],
            "q": "Panjang diagonal ruang balok berukuran 9 cm x 12 cm x 20 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "V = s^3 = 7^3 = 343 cm^3.",
            "options": [
              "344 cm^3",
              "343 cm^3",
              "342 cm^3",
              "512 cm^3"
            ],
            "q": "Volume kubus dengan panjang rusuk 7 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "t = V : (p x l) = 96 : 32 = 3 cm.",
            "options": [
              "3 cm",
              "4 cm",
              "2 cm",
              "5 cm"
            ],
            "q": "Balok dengan volume 96 cm^3, panjang 8 cm, dan lebar 4 cm mempunyai tinggi ..."
          },
          {
            "answer": 0,
            "explain": "Limas segiempat mempunyai 4 titik sudut alas + 1 titik puncak = 5.",
            "options": [
              "5",
              "8",
              "10",
              "6"
            ],
            "q": "Banyak titik sudut limas segiempat adalah ..."
          },
          {
            "answer": 1,
            "explain": "t = V : (p x l) = 180 : 45 = 4 cm.",
            "options": [
              "5 cm",
              "4 cm",
              "3 cm",
              "6 cm"
            ],
            "q": "Balok dengan volume 180 cm^3, panjang 9 cm, dan lebar 5 cm mempunyai tinggi ..."
          },
          {
            "answer": 1,
            "explain": "Diagonal sisi = akar(5^2 + 12^2) = akar(169) = 13 cm.",
            "options": [
              "14 cm",
              "13 cm",
              "12 cm",
              "15 cm"
            ],
            "q": "Panjang diagonal sisi balok yang berukuran 5 cm x 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "s = akar pangkat tiga dari 1000 = 10 cm, karena 10^3 = 1000.",
            "options": [
              "11 cm",
              "9 cm",
              "10 cm",
              "12 cm"
            ],
            "q": "Panjang rusuk kubus yang volumenya 1000 cm^3 adalah ..."
          },
          {
            "answer": 1,
            "explain": "V = 1/3 x 36 x 4 = 48 cm^3.",
            "options": [
              "60 cm^3",
              "48 cm^3",
              "36 cm^3",
              "144 cm^3"
            ],
            "q": "Volume limas segiempat dengan alas 6 cm x 6 cm dan tinggi 4 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 6s^2 = 6 x 16 = 96 cm^2.",
            "options": [
              "102 cm^2",
              "90 cm^2",
              "96 cm^2",
              "16 cm^2"
            ],
            "q": "Luas permukaan kubus dengan panjang rusuk 4 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "V = s^3 = 4^3 = 64 cm^3.",
            "options": [
              "65 cm^3",
              "63 cm^3",
              "125 cm^3",
              "64 cm^3"
            ],
            "q": "Volume kubus dengan panjang rusuk 4 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "L = 6s^2 = 6 x 25 = 150 cm^2.",
            "options": [
              "156 cm^2",
              "150 cm^2",
              "144 cm^2",
              "25 cm^2"
            ],
            "q": "Luas permukaan kubus dengan panjang rusuk 5 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "t = V : (p x l) = 150 : 30 = 5 cm.",
            "options": [
              "6 cm",
              "4 cm",
              "7 cm",
              "5 cm"
            ],
            "q": "Balok dengan volume 150 cm^3, panjang 5 cm, dan lebar 6 cm mempunyai tinggi ..."
          },
          {
            "answer": 3,
            "explain": "V = p x l x t = 7 x 5 x 2 = 70 cm^3.",
            "options": [
              "71 cm^3",
              "69 cm^3",
              "80 cm^3",
              "70 cm^3"
            ],
            "q": "Volume balok berukuran 7 cm x 5 cm x 2 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Prisma segitiga mempunyai 9 rusuk.",
            "options": [
              "9",
              "8",
              "10",
              "6"
            ],
            "q": "Banyak rusuk prisma segitiga adalah ..."
          },
          {
            "answer": 0,
            "explain": "Luas alas = 1/2 x 10 x 4 = 20 cm^2. Volume = 20 x 7 = 140 cm^3.",
            "options": [
              "140 cm^3",
              "150 cm^3",
              "130 cm^3",
              "160 cm^3"
            ],
            "q": "Volume prisma segitiga dengan alas segitiga beralas 10 cm dan tinggi 4 cm, serta tinggi prisma 7 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 6s^2 = 6 x 81 = 486 cm^2.",
            "options": [
              "492 cm^2",
              "480 cm^2",
              "486 cm^2",
              "81 cm^2"
            ],
            "q": "Luas permukaan kubus dengan panjang rusuk 9 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "L = 2 x (12x3 + 12x5 + 3x5) = 2 x 111 = 222 cm^2.",
            "options": [
              "222 cm^2",
              "224 cm^2",
              "220 cm^2",
              "234 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 12 cm x 3 cm x 5 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "V = 1/3 x 6 x 12 = 24 cm^3.",
            "options": [
              "27 cm^3",
              "21 cm^3",
              "24 cm^3",
              "72 cm^3"
            ],
            "q": "Volume limas segitiga dengan luas alas 6 cm^2 dan tinggi 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "Luas alas = 100 cm^2. Luas 4 sisi tegak = 4 x (1/2 x 10 x 13) = 260 cm^2. Total 360 cm^2.",
            "options": [
              "370 cm^2",
              "350 cm^2",
              "360 cm^2",
              "380 cm^2"
            ],
            "q": "Luas permukaan limas segiempat dengan alas 10 cm x 10 cm dan tinggi sisi tegak 13 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Diagonal ruang = akar(8^2 + 9^2 + 12^2) = akar(289) = 17 cm.",
            "options": [
              "18 cm",
              "16 cm",
              "19 cm",
              "17 cm"
            ],
            "q": "Panjang diagonal ruang balok berukuran 8 cm x 9 cm x 12 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "V = 1/3 x 81 x 6 = 162 cm^3.",
            "options": [
              "174 cm^3",
              "150 cm^3",
              "162 cm^3",
              "486 cm^3"
            ],
            "q": "Volume limas segiempat dengan alas 9 cm x 9 cm dan tinggi 6 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "Luas alas = 36 cm^2. Luas 4 sisi tegak = 4 x (1/2 x 6 x 5) = 60 cm^2. Total 96 cm^2.",
            "options": [
              "106 cm^2",
              "96 cm^2",
              "86 cm^2",
              "116 cm^2"
            ],
            "q": "Luas permukaan limas segiempat dengan alas 6 cm x 6 cm dan tinggi sisi tegak 5 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Luas alas trapesium = (10 + 14)/2 x 6 = 72 cm^2. Volume = 72 x 8 = 576 cm^3.",
            "options": [
              "596 cm^3",
              "556 cm^3",
              "616 cm^3",
              "576 cm^3"
            ],
            "q": "Volume prisma dengan alas trapesium (sisi sejajar 10 cm dan 14 cm, tinggi trapesium 6 cm) dan tinggi prisma 8 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Kubus mempunyai 12 rusuk.",
            "options": [
              "8",
              "10",
              "6",
              "12"
            ],
            "q": "Banyak rusuk kubus adalah ..."
          },
          {
            "answer": 1,
            "explain": "s = akar pangkat tiga dari 27 = 3 cm, karena 3^3 = 27.",
            "options": [
              "4 cm",
              "3 cm",
              "2 cm",
              "5 cm"
            ],
            "q": "Panjang rusuk kubus yang volumenya 27 cm^3 adalah ..."
          },
          {
            "answer": 3,
            "explain": "V = s^3 = 3^3 = 27 cm^3.",
            "options": [
              "28 cm^3",
              "26 cm^3",
              "64 cm^3",
              "27 cm^3"
            ],
            "q": "Volume kubus dengan panjang rusuk 3 cm adalah ..."
          },
          {
            "answer": 1,
            "explain": "p = V : (l x t) = 120 : 20 = 6 cm.",
            "options": [
              "7 cm",
              "6 cm",
              "5 cm",
              "8 cm"
            ],
            "q": "Balok dengan volume 120 cm^3, lebar 4 cm, dan tinggi 5 cm mempunyai panjang ..."
          },
          {
            "answer": 0,
            "explain": "Balok mempunyai 6 sisi.",
            "options": [
              "6",
              "8",
              "10",
              "1.001"
            ],
            "q": "Banyak sisi balok adalah ..."
          },
          {
            "answer": 0,
            "explain": "Diagonal sisi = akar(6^2 + 8^2) = akar(100) = 10 cm.",
            "options": [
              "10 cm",
              "11 cm",
              "9 cm",
              "12 cm"
            ],
            "q": "Panjang diagonal sisi balok yang berukuran 6 cm x 8 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "p = V : (l x t) = 144 : 24 = 6 cm.",
            "options": [
              "7 cm",
              "5 cm",
              "6 cm",
              "8 cm"
            ],
            "q": "Balok dengan volume 144 cm^3, lebar 6 cm, dan tinggi 4 cm mempunyai panjang ..."
          },
          {
            "answer": 2,
            "explain": "Diagonal ruang = akar(4^2 + 4^2 + 7^2) = akar(81) = 9 cm.",
            "options": [
              "10 cm",
              "8 cm",
              "9 cm",
              "11 cm"
            ],
            "q": "Panjang diagonal ruang balok berukuran 4 cm x 4 cm x 7 cm adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "125 cm^3",
            "q": "Contoh: Hitung volume kubus dengan panjang rusuk 5 cm.",
            "steps": [
              "Rumus volume kubus: V = s^3.",
              "V = 5^3 = 5 x 5 x 5 = 125.",
              "Jadi volume kubus 125 cm^3."
            ]
          },
          {
            "answer": "108 cm^2",
            "q": "Contoh: Hitung luas permukaan balok berukuran 6 cm x 4 cm x 3 cm.",
            "steps": [
              "Rumus: L = 2 x (p x l + p x t + l x t).",
              "L = 2 x (6 x 4 + 6 x 3 + 4 x 3) = 2 x (24 + 18 + 12) = 2 x 54.",
              "Jadi luas permukaan balok 108 cm^2."
            ]
          },
          {
            "answer": "48 cm^3",
            "q": "Contoh: Hitung volume limas segiempat dengan alas 6 cm x 6 cm dan tinggi 4 cm.",
            "steps": [
              "Luas alas = 6 x 6 = 36 cm^2.",
              "V = 1/3 x luas alas x tinggi = 1/3 x 36 x 4 = 48.",
              "Jadi volume limas 48 cm^3."
            ]
          }
        ],
        "id": "mat-smp8-brsd",
        "material": [
          {
            "heading": "Kubus",
            "points": [
              "Kubus mempunyai 6 sisi berbentuk persegi, 12 rusuk, dan 8 titik sudut.",
              "Luas permukaan kubus: L = 6 x s^2, dengan s = panjang rusuk.",
              "Volume kubus: V = s^3.",
              "Contoh: kubus dengan rusuk 5 cm mempunyai luas permukaan 6 x 25 = 150 cm^2 dan volume 125 cm^3.",
              "Panjang rusuk dapat dicari dari volume: s = akar pangkat tiga dari V. Volume 64 cm^3 berarti rusuk 4 cm."
            ]
          },
          {
            "heading": "Balok",
            "points": [
              "Balok mempunyai 6 sisi berbentuk persegi panjang, 12 rusuk, dan 8 titik sudut.",
              "Luas permukaan balok: L = 2 x (p x l + p x t + l x t).",
              "Volume balok: V = p x l x t.",
              "Contoh: balok 6 cm x 4 cm x 3 cm mempunyai volume 72 cm^3 dan luas permukaan 2 x (24 + 18 + 12) = 108 cm^2.",
              "Diagonal ruang balok: akar(p^2 + l^2 + t^2). Balok 2 cm x 3 cm x 6 cm mempunyai diagonal ruang 7 cm."
            ]
          },
          {
            "heading": "Prisma",
            "points": [
              "Prisma mempunyai dua sisi alas yang kongruen dan sisi tegak berbentuk persegi panjang.",
              "Luas permukaan prisma: L = 2 x luas alas + keliling alas x tinggi prisma.",
              "Volume prisma: V = luas alas x tinggi prisma.",
              "Contoh: prisma segitiga dengan alas segitiga 3-4-5 dan tinggi prisma 10 cm: volume = 6 x 10 = 60 cm^3, luas permukaan = 12 + 12 x 10 = 132 cm^2.",
              "Prisma segitiga mempunyai 5 sisi, 9 rusuk, dan 6 titik sudut."
            ]
          },
          {
            "heading": "Limas",
            "points": [
              "Limas mempunyai satu alas dan sisi tegak berbentuk segitiga yang bertemu di satu titik puncak.",
              "Luas permukaan limas: L = luas alas + jumlah luas sisi tegak.",
              "Volume limas: V = 1/3 x luas alas x tinggi limas.",
              "Contoh: limas segiempat dengan alas 6 cm x 6 cm dan tinggi 4 cm mempunyai volume 1/3 x 36 x 4 = 48 cm^3.",
              "Limas segiempat mempunyai 5 sisi, 8 rusuk, dan 5 titik sudut."
            ]
          },
          {
            "heading": "Penerapan dan Jaring-Jaring",
            "points": [
              "Jaring-jaring adalah rangkaian bangun datar yang bila dilipat membentuk bangun ruang.",
              "Jaring-jaring kubus terdiri dari 6 persegi; jaring-jaring balok terdiri dari 6 persegi panjang.",
              "Soal cerita volume: bak air berbentuk balok 2 m x 1,5 m x 1 m menampung 3 m^3 air.",
              "Bila ukuran rusuk kubus dikali 2, volumenya menjadi 8 kali lipat."
            ]
          }
        ],
        "practice": [
          {
            "answer": 0,
            "explain": "6s^2 = 54, jadi s^2 = 9, s = 3 cm.",
            "options": [
              "3 cm",
              "4 cm",
              "2 cm",
              "5 cm"
            ],
            "q": "Panjang rusuk kubus yang luas permukaannya 54 cm^2 adalah ..."
          },
          {
            "answer": 2,
            "explain": "L = 2 x (7x5 + 7x2 + 5x2) = 2 x 59 = 118 cm^2.",
            "options": [
              "120 cm^2",
              "116 cm^2",
              "118 cm^2",
              "130 cm^2"
            ],
            "q": "Luas permukaan balok berukuran 7 cm x 5 cm x 2 cm adalah ..."
          },
          {
            "answer": 3,
            "explain": "Luas alas trapesium = (6 + 10)/2 x 4 = 32 cm^2. Volume = 32 x 12 = 384 cm^3.",
            "options": [
              "404 cm^3",
              "364 cm^3",
              "424 cm^3",
              "384 cm^3"
            ],
            "q": "Volume prisma dengan alas trapesium (sisi sejajar 6 cm dan 10 cm, tinggi trapesium 4 cm) dan tinggi prisma 12 cm adalah ..."
          },
          {
            "answer": 0,
            "explain": "Luas alas = 1/2 x 3 x 4 = 6 cm^2. Volume = 6 x 15 = 90 cm^3.",
            "options": [
              "90 cm^3",
              "100 cm^3",
              "80 cm^3",
              "110 cm^3"
            ],
            "q": "Volume prisma segitiga dengan alas segitiga beralas 3 cm dan tinggi 4 cm, serta tinggi prisma 15 cm adalah ..."
          },
          {
            "answer": 2,
            "explain": "s = akar pangkat tiga dari 343 = 7 cm, karena 7^3 = 343.",
            "options": [
              "8 cm",
              "6 cm",
              "7 cm",
              "9 cm"
            ],
            "q": "Panjang rusuk kubus yang volumenya 343 cm^3 adalah ..."
          }
        ],
        "quickTips": [
          "Kubus: L = 6s^2, V = s^3.",
          "Balok: L = 2(pl + pt + lt), V = p x l x t.",
          "Prisma: V = luas alas x tinggi; L = 2 x luas alas + keliling alas x tinggi.",
          "Limas: V = 1/3 x luas alas x tinggi — jangan lupa 1/3-nya.",
          "Diagonal ruang balok = akar(p^2 + l^2 + t^2)."
        ],
        "summary": "Kubus, balok, prisma, dan limas: luas permukaan, volume, diagonal ruang, serta banyak sisi, rusuk, dan titik sudut.",
        "title": "Bangun Ruang Sisi Datar"
      },
      {
        "animation": {
          "title": "Dadu dan Peluang",
          "story": "Rani melempar sebuah dadu. Ada 6 hasil yang mungkin, dan 3 di antaranya bermata genap — jadi peluangnya 1/2.",
          "frames": [
            {
              "caption": "Sebuah dadu mempunyai 6 sisi: 1 sampai 6.",
              "value": "6",
              "visual": "dots"
            },
            {
              "caption": "Mata genap adalah 2, 4, dan 6 — ada 3 sisi.",
              "value": "3",
              "visual": "dots"
            },
            {
              "caption": "Peluang mata genap = 3 : 6 = 1/2.",
              "value": "1/2",
              "visual": "fraction"
            },
            {
              "caption": "Dalam 120 lemparan, mata genap diharapkan muncul 60 kali.",
              "value": "60,120",
              "visual": "bars"
            }
          ]
        },
        "bank": [
          {
            "answer": 0,
            "explain": "Jangkauan = terbesar - terkecil = 15 - 3 = 12.",
            "options": [
              "12",
              "13",
              "11",
              "17"
            ],
            "q": "Jangkauan dari data 3, 7, 9, 12, 15 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Bilangan genap: 2, 4, 6, 8 (4 dari 8). P = 4/8 = 1/2.",
            "options": [
              "1/2",
              "1/4",
              "1/8",
              "3/8"
            ],
            "q": "Sebuah spinner 8 bagian bernomor 1 sampai 8 diputar sekali. Peluang jarum menunjuk bilangan genap adalah ..."
          },
          {
            "answer": 1,
            "explain": "Persentase = 90 : 360 x 100% = 25%.",
            "options": [
              "30%",
              "25%",
              "20%",
              "35%"
            ],
            "q": "Pada diagram lingkaran, bagian dengan sudut pusat 90 derajat mewakili ..."
          },
          {
            "answer": 3,
            "explain": "Pasangan berjumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 dari 36. P = 6/36 = 1/6.",
            "options": [
              "1/9",
              "1/18",
              "1/36",
              "1/6"
            ],
            "q": "Peluang muncul jumlah mata dadu 7 pada pelemparan dua dadu adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ruang sampel: AA, AG, GA, GG (4 hasil). P(AA) = 1/4.",
            "options": [
              "1/4",
              "1/2",
              "3/4",
              "1.001"
            ],
            "q": "Peluang muncul dua angka (AA) pada pelemparan dua keping uang logam adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jumlah gabungan = 300 + 1200 = 1500, banyak siswa = 20. Rata-rata = 75.",
            "options": [
              "76",
              "75",
              "74",
              "70"
            ],
            "q": "Kelompok A terdiri dari 5 siswa dengan rata-rata 60. Kelompok B terdiri dari 15 siswa dengan rata-rata 80. Rata-rata gabungan kedua kelompok adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jumlah = 64, banyak data = 10. Mean = 64 : 10 = 6,4.",
            "options": [
              "6,9",
              "5,9",
              "6,4",
              "7,4"
            ],
            "q": "Nilai ulangan: nilai 5 sebanyak 2, nilai 6 sebanyak 3, nilai 7 sebanyak 4, nilai 8 sebanyak 1. Rata-rata nilai tersebut adalah ..."
          },
          {
            "answer": 1,
            "explain": "Tepat satu angka: AG, GA (2 hasil dari 4). P = 2/4 = 1/2.",
            "options": [
              "1/4",
              "1/2",
              "3/4",
              "1.001"
            ],
            "q": "Peluang muncul tepat satu angka pada pelemparan dua keping uang logam adalah ..."
          },
          {
            "answer": 3,
            "explain": "Ada 26 kartu hitam dari 52 kartu. P = 26/52 = 1/2.",
            "options": [
              "1/13",
              "1/4",
              "3/13",
              "1/2"
            ],
            "q": "Peluang mengambil kartu berwarna hitam dari satu set kartu remi adalah ..."
          },
          {
            "answer": 3,
            "explain": "Data terurut dengan 5 datum; nilai tengahnya adalah 10.",
            "options": [
              "11",
              "9",
              "12",
              "10"
            ],
            "q": "Median dari data 4, 6, 10, 15, 21 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Ada 4 kartu King dari 52 kartu. P = 4/52 = 1/13.",
            "options": [
              "1/2",
              "1/13",
              "1/4",
              "3/13"
            ],
            "q": "Peluang mengambil kartu King dari satu set kartu remi adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jumlah data = 40, banyak data = 5. Mean = 40 : 5 = 8.",
            "options": [
              "9",
              "8",
              "7",
              "10"
            ],
            "q": "Mean dari data 4, 6, 8, 10, 12 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Hasil yang memuat angka: AA, AG, GA (3 hasil dari 4). P = 3/4.",
            "options": [
              "3/4",
              "1/2",
              "1/4",
              "1.001"
            ],
            "q": "Peluang muncul sekurang-kurangnya satu angka pada pelemparan dua keping uang logam adalah ..."
          },
          {
            "answer": 0,
            "explain": "Mata prima: 2, 3, 5 (3 sisi). P = 3 : 6 = 1/2.",
            "options": [
              "1/2",
              "1/3",
              "1/6",
              "2/3"
            ],
            "q": "Peluang muncul mata dadu prima pada pelemparan sebuah dadu adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jumlah = 5x6 + 8x7 + 7x8 = 30 + 56 + 56 = 142. Banyak siswa = 20. Rata-rata = 142 : 20 = 7,1.",
            "options": [
              "7",
              "7,5",
              "7,1",
              "8"
            ],
            "q": "Diagram batang menunjukkan nilai ulangan: 5 siswa mendapat nilai 6, 8 siswa mendapat nilai 7, dan 7 siswa mendapat nilai 8. Rata-rata nilai tersebut adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah data = 70, banyak data = 4. Mean = 70 : 4 = 17,5.",
            "options": [
              "17,5",
              "18,5",
              "16,5",
              "19,5"
            ],
            "q": "Mean dari data 7, 14, 21, 28 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Banyak data genap, median adalah rata-rata dua nilai tengah, yaitu 5.",
            "options": [
              "6",
              "4",
              "7",
              "5"
            ],
            "q": "Median dari data 2, 4, 6, 8 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Hanya satu sisi bermata 3. P = 1 : 6 = 1/6.",
            "options": [
              "1/2",
              "1/3",
              "2/3",
              "1/6"
            ],
            "q": "Peluang muncul mata dadu 3 pada pelemparan sebuah dadu adalah ..."
          },
          {
            "answer": 2,
            "explain": "Hanya (1,1) yang berjumlah 2. P = 1/36.",
            "options": [
              "1/6",
              "1/9",
              "1/36",
              "1/18"
            ],
            "q": "Peluang muncul jumlah mata dadu 2 pada pelemparan dua dadu adalah ..."
          },
          {
            "answer": 0,
            "explain": "Ruang sampel {Angka, Gambar}, n(S) = 2, n(Angka) = 1, jadi P = 1/2.",
            "options": [
              "1/2",
              "1/4",
              "1/3",
              "2/3"
            ],
            "q": "Peluang muncul angka pada pelemparan sekeping uang logam adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jumlah lama 30 ditambah 20 = 50, banyak data 4. Rata-rata baru = 12,5.",
            "options": [
              "13,5",
              "12,5",
              "11,5",
              "13"
            ],
            "q": "Rata-rata data 5, 10, 15 adalah 10. Jika ditambah satu data 20, rata-rata barunya adalah ..."
          },
          {
            "answer": 0,
            "explain": "n(S) = 8, n(kuning) = 3. P = 3/8.",
            "options": [
              "3/8",
              "1/2",
              "2/5",
              "3/5"
            ],
            "q": "Dalam kantong ada 5 bola hijau dan 3 bola kuning. Peluang mengambil bola kuning adalah ..."
          },
          {
            "answer": 2,
            "explain": "Sudut pusat = 10% x 360 = 36 derajat.",
            "options": [
              "54 derajat",
              "18 derajat",
              "36 derajat",
              "72 derajat"
            ],
            "q": "Pada diagram lingkaran, bagian yang mewakili 10% mempunyai sudut pusat ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah data = 100, banyak data = 4. Mean = 100 : 4 = 25.",
            "options": [
              "25",
              "26",
              "24",
              "27"
            ],
            "q": "Mean dari data 10, 20, 30, 40 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Frekuensi harapan = 1/2 x 80 = 40.",
            "options": [
              "45",
              "35",
              "50",
              "40"
            ],
            "q": "Peluang muncul mata dadu genap adalah 1/2. Dalam 80 kali lemparan, frekuensi harapan muncul mata dadu genap adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jangkauan = terbesar - terkecil = 18 - 2 = 16.",
            "options": [
              "17",
              "16",
              "15",
              "21"
            ],
            "q": "Jangkauan dari data 2, 4, 6, 8, 18 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Jumlah data = 45, banyak data = 5. Mean = 45 : 5 = 9.",
            "options": [
              "10",
              "9",
              "8",
              "11"
            ],
            "q": "Mean dari data 3, 6, 9, 12, 15 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jumlah lama 24 ditambah 12 = 36, banyak data 4. Rata-rata baru = 9.",
            "options": [
              "10",
              "8",
              "9,5",
              "9"
            ],
            "q": "Rata-rata data 6, 8, 10 adalah 8. Jika ditambah satu data 12, rata-rata barunya adalah ..."
          },
          {
            "answer": 1,
            "explain": "Data terurut dengan 5 datum; nilai tengahnya adalah 9.",
            "options": [
              "10",
              "9",
              "8",
              "11"
            ],
            "q": "Median dari data 3, 7, 9, 12, 15 adalah ..."
          },
          {
            "answer": 1,
            "explain": "4 x 2 = 8 hasil yang mungkin.",
            "options": [
              "6",
              "8",
              "12",
              "24"
            ],
            "q": "Sebuah spinner 4 bagian dan sekeping uang logam dilempar bersama. Banyak ruang sampelnya adalah ..."
          },
          {
            "answer": 1,
            "explain": "n(S) = 10, n(merah) = 3. P = 3/10.",
            "options": [
              "1/2",
              "3/10",
              "2/5",
              "3/5"
            ],
            "q": "Dalam kantong ada 3 bola merah, 5 bola putih, dan 2 bola hitam. Peluang mengambil bola merah adalah ..."
          },
          {
            "answer": 1,
            "explain": "Data yang paling sering muncul adalah 4.",
            "options": [
              "5",
              "4",
              "3",
              "2"
            ],
            "q": "Modus dari data 2, 4, 4, 4, 6, 8 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah gabungan = 1700 + 700 = 2400, banyak siswa = 30. Rata-rata = 80.",
            "options": [
              "80",
              "81",
              "79",
              "77,5"
            ],
            "q": "Kelompok A terdiri dari 20 siswa dengan rata-rata 85. Kelompok B terdiri dari 10 siswa dengan rata-rata 70. Rata-rata gabungan kedua kelompok adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah data = 42, banyak data = 6. Mean = 42 : 6 = 7.",
            "options": [
              "7",
              "8",
              "6",
              "9"
            ],
            "q": "Mean dari data 2, 4, 6, 8, 10, 12 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah lama 36 ditambah 16 = 52, banyak data 4. Rata-rata baru = 13.",
            "options": [
              "13",
              "14",
              "12",
              "13,5"
            ],
            "q": "Rata-rata data 10, 12, 14 adalah 12. Jika ditambah satu data 16, rata-rata barunya adalah ..."
          },
          {
            "answer": 0,
            "explain": "Frekuensi harapan = 3/4 x 60 = 45.",
            "options": [
              "45",
              "50",
              "40",
              "55"
            ],
            "q": "Peluang muncul sekurang-kurangnya satu angka pada pelemparan dua keping uang logam adalah 3/4. Dalam 60 kali pelemparan, frekuensi harapan munculnya adalah ..."
          },
          {
            "answer": 1,
            "explain": "Ada 12 kartu wajah dari 52 kartu. P = 12/52 = 3/13.",
            "options": [
              "1/13",
              "3/13",
              "1/2",
              "1/4"
            ],
            "q": "Peluang mengambil kartu wajah (J, Q, K) dari satu set kartu remi adalah ..."
          },
          {
            "answer": 0,
            "explain": "Data yang paling sering muncul adalah 6.",
            "options": [
              "6",
              "7",
              "5",
              "4"
            ],
            "q": "Modus dari data 4, 6, 6, 8, 9 adalah ..."
          },
          {
            "answer": 1,
            "explain": "Ada 13 kartu hati dari 52 kartu. P = 13/52 = 1/4.",
            "options": [
              "1/13",
              "1/4",
              "1/2",
              "3/13"
            ],
            "q": "Peluang mengambil kartu hati dari satu set kartu remi adalah ..."
          },
          {
            "answer": 2,
            "explain": "Data yang paling sering muncul adalah 9.",
            "options": [
              "10",
              "8",
              "9",
              "5"
            ],
            "q": "Modus dari data 5, 5, 8, 9, 9, 9, 11 adalah ..."
          },
          {
            "answer": 3,
            "explain": "Sudut pusat = 25% x 360 = 90 derajat.",
            "options": [
              "108 derajat",
              "72 derajat",
              "126 derajat",
              "90 derajat"
            ],
            "q": "Pada diagram lingkaran, bagian yang mewakili 25% mempunyai sudut pusat ..."
          },
          {
            "answer": 2,
            "explain": "2 x 6 = 12 hasil yang mungkin.",
            "options": [
              "6",
              "24",
              "12",
              "36"
            ],
            "q": "Banyak ruang sampel pada pelemparan sekeping uang logam dan sebuah dadu adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kembar: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) — 6 dari 36. P = 1/6.",
            "options": [
              "1/6",
              "1/9",
              "1/18",
              "1/36"
            ],
            "q": "Peluang muncul mata dadu kembar (sama) pada pelemparan dua dadu adalah ..."
          },
          {
            "answer": 3,
            "explain": "Jumlah gabungan = 520 + 900 = 1420, banyak siswa = 20. Rata-rata = 71.",
            "options": [
              "72",
              "70",
              "73",
              "71"
            ],
            "q": "Kelompok A terdiri dari 8 siswa dengan rata-rata 65. Kelompok B terdiri dari 12 siswa dengan rata-rata 75. Rata-rata gabungan kedua kelompok adalah ..."
          },
          {
            "answer": 2,
            "explain": "2 x 2 x 2 = 8 hasil yang mungkin.",
            "options": [
              "6",
              "12",
              "8",
              "24"
            ],
            "q": "Banyak ruang sampel pada pelemparan tiga keping uang logam adalah ..."
          },
          {
            "answer": 3,
            "explain": "Hanya satu bagian bernomor 5. P = 1/8.",
            "options": [
              "1/4",
              "3/8",
              "1.001",
              "1/8"
            ],
            "q": "Sebuah spinner 8 bagian bernomor 1 sampai 8 diputar sekali. Peluang jarum menunjuk angka 5 adalah ..."
          },
          {
            "answer": 2,
            "explain": "Jumlah = 40 + 50 + 60 = 150. Rata-rata = 150 : 3 = 50 kg.",
            "options": [
              "7",
              "7,5",
              "50 kg",
              "8"
            ],
            "q": "Diagram batang menunjukkan hasil panen (dalam kg): Januari 40, Februari 50, Maret 60. Rata-rata panen per bulan adalah ..."
          },
          {
            "answer": 3,
            "explain": "Data yang paling sering muncul adalah 7.",
            "options": [
              "8",
              "6",
              "3",
              "7"
            ],
            "q": "Modus dari data 3, 3, 5, 7, 7, 7 adalah ..."
          },
          {
            "answer": 0,
            "explain": "Bukan 6 ada 5 sisi. P = 5 : 6 = 5/6.",
            "options": [
              "5/6",
              "1/2",
              "1/3",
              "1/6"
            ],
            "q": "Peluang muncul mata dadu bukan 6 pada pelemparan sebuah dadu adalah ..."
          },
          {
            "answer": 2,
            "explain": "Hanya (6,6) yang berjumlah 12. P = 1/36.",
            "options": [
              "1/6",
              "1/9",
              "1/36",
              "1/18"
            ],
            "q": "Peluang muncul jumlah mata dadu 12 pada pelemparan dua dadu adalah ..."
          }
        ],
        "examples": [
          {
            "answer": "8",
            "q": "Contoh: Tentukan mean dari data 4, 6, 8, 10, 12.",
            "steps": [
              "Jumlah data = 4 + 6 + 8 + 10 + 12 = 40.",
              "Banyak data = 5.",
              "Mean = 40 : 5 = 8."
            ]
          },
          {
            "answer": "9",
            "q": "Contoh: Tentukan median dari data 3, 7, 9, 12, 15.",
            "steps": [
              "Data sudah terurut: 3, 7, 9, 12, 15.",
              "Banyak data 5 (ganjil), nilai tengahnya adalah data ke-3, yaitu 9."
            ]
          },
          {
            "answer": "1/2",
            "q": "Contoh: Sebuah dadu dilempar sekali. Tentukan peluang muncul mata dadu prima.",
            "steps": [
              "Ruang sampel dadu: {1, 2, 3, 4, 5, 6}, n(S) = 6.",
              "Mata dadu prima: 2, 3, 5, jadi n(A) = 3.",
              "P(A) = 3 : 6 = 1/2."
            ]
          }
        ],
        "id": "mat-smp8-statistika-peluang",
        "material": [
          {
            "heading": "Mean, Median, dan Modus",
            "points": [
              "Mean (rata-rata) = jumlah semua data dibagi banyaknya data.",
              "Median adalah nilai tengah data setelah diurutkan. Bila banyak data genap, median adalah rata-rata dua nilai tengah.",
              "Modus adalah data yang paling sering muncul.",
              "Contoh: data 4, 6, 8, 10, 12 mempunyai mean 8, median 8, dan tidak mempunyai modus."
            ]
          },
          {
            "heading": "Jangkauan dan Penyebaran Data",
            "points": [
              "Jangkauan = data terbesar - data terkecil.",
              "Jangkauan menunjukkan seberapa tersebar data itu.",
              "Kuartil membagi data terurut menjadi empat bagian sama banyak.",
              "Data dengan jangkauan besar berarti nilainya lebih beragam."
            ]
          },
          {
            "heading": "Penyajian Data",
            "points": [
              "Data dapat disajikan dalam tabel, diagram batang, diagram garis, dan diagram lingkaran.",
              "Pada diagram lingkaran, besar sudut tiap bagian = persentase x 360 derajat.",
              "Pada tabel frekuensi, mean dihitung dari jumlah (nilai x frekuensi) dibagi jumlah frekuensi.",
              "Diagram batang memudahkan membandingkan banyaknya data tiap kelompok."
            ]
          },
          {
            "heading": "Ruang Sampel dan Titik Sampel",
            "points": [
              "Ruang sampel adalah himpunan semua hasil yang mungkin dari suatu percobaan.",
              "Titik sampel adalah tiap anggota ruang sampel.",
              "Pelemparan sekeping uang logam: ruang sampel {Angka, Gambar}, banyaknya 2.",
              "Pelemparan sebuah dadu: ruang sampel {1, 2, 3, 4, 5, 6}, banyaknya 6.",
              "Pelemparan dua dadu: banyak ruang sampel = 6 x 6 = 36."
            ]
          },
          {
            "heading": "Peluang Kejadian",
            "points": [
              "Peluang kejadian A: P(A) = n(A) : n(S), dengan n(A) = banyak hasil kejadian A dan n(S) = banyak ruang sampel.",
              "Nilai peluang selalu antara 0 dan 1. Peluang 0 berarti mustahil, peluang 1 berarti pasti terjadi.",
              "Peluang komplemen: P(bukan A) = 1 - P(A).",
              "Frekuensi harapan = peluang x banyak percobaan.",
              "Contoh: peluang muncul mata dadu genap = 3 : 6 = 1/2. Dalam 120 lemparan, frekuensi harapannya 1/2 x 120 = 60."
            ]
          }
        ],
        "practice": [
          {
            "answer": 2,
            "explain": "n(S) = 8, n(hijau) = 5. P = 5/8.",
            "options": [
              "1/2",
              "2/5",
              "5/8",
              "3/5"
            ],
            "q": "Dalam kantong ada 5 bola hijau dan 3 bola kuning. Peluang mengambil bola hijau adalah ..."
          },
          {
            "answer": 0,
            "explain": "Kata BUKU mempunyai 4 huruf, 2 di antaranya vokal (U, U). P = 2/4 = 1/2.",
            "options": [
              "1/2",
              "1/3",
              "2/3",
              "1/4"
            ],
            "q": "Sebuah huruf diambil secara acak dari kata \"BUKU\". Peluang terambil huruf vokal adalah ..."
          },
          {
            "answer": 0,
            "explain": "Data terurut dengan 5 datum; nilai tengahnya adalah 11.",
            "options": [
              "11",
              "12",
              "10",
              "13"
            ],
            "q": "Median dari data 5, 8, 11, 14, 20 adalah ..."
          },
          {
            "answer": 0,
            "explain": "P(bukan merah) = 1 - P(merah) = 1 - 2/5 = 3/5.",
            "options": [
              "3/5",
              "1/2",
              "2/5",
              "1/5"
            ],
            "q": "Dalam kantong ada 4 bola merah dan 6 bola biru. Peluang mengambil bola bukan merah adalah ..."
          },
          {
            "answer": 0,
            "explain": "Jumlah = 73, banyak data = 10. Mean = 73 : 10 = 7,3.",
            "options": [
              "7,3",
              "7,8",
              "6,8",
              "8,3"
            ],
            "q": "Nilai ulangan: nilai 6 sebanyak 2, nilai 7 sebanyak 3, nilai 8 sebanyak 5. Rata-rata nilai tersebut adalah ..."
          }
        ],
        "quickTips": [
          "Mean = jumlah data : banyak data; median = nilai tengah setelah diurutkan; modus = paling sering muncul.",
          "Jangkauan = terbesar - terkecil.",
          "P(A) = n(A) : n(S). Peluang selalu antara 0 dan 1.",
          "Dadu: n(S) = 6; dua dadu: n(S) = 36; dua koin: n(S) = 4.",
          "Frekuensi harapan = peluang x banyak percobaan."
        ],
        "summary": "Mean, median, modus, jangkauan, penyajian data, ruang sampel, dan peluang kejadian.",
        "title": "Statistika & Peluang"
      }
    ],
    "grade": 8,
    "level": "smp",
    "subject": "matematika",
    "tagline": "Pola, fungsi, garis lurus, dan bangun ruang.",
    "title": "Matematika Kelas 8"
  }
];
