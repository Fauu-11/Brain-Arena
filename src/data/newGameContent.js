export const EXTRA_CONTENT={
  "codebreaker": {
    "title": {
      "id": "Pecahkan Sandi",
      "en": "Code Breaker"
    },
    "summary": {
      "id": "Tebak sandi angka melalui petunjuk posisi dan jumlah digit benar.",
      "en": "Crack a numeric code using exact-position and misplaced-digit feedback."
    },
    "rules": {
      "id": [
        "Ketik kode lengkap, termasuk nol di awal jika diperlukan.",
        "Tepat posisi menghitung digit yang benar pada posisi benar.",
        "Salah posisi menghitung digit benar yang posisinya berbeda; setiap digit hanya dihitung sekali.",
        "Gunakan semua hasil tebakan untuk mempersempit kemungkinan sebelum kesempatan habis."
      ],
      "en": [
        "Enter a full code, retaining leading zeros when needed.",
        "Exact counts correct digits in the correct positions.",
        "Misplaced counts correct digits in other positions; each digit is counted once.",
        "Use all previous results to narrow possibilities before attempts run out."
      ]
    },
    "tips": [
      {
        "id": "Uji digit berbeda dahulu untuk mengetahui anggota sandi.",
        "en": "Test different digits first to discover which digits occur."
      },
      {
        "id": "Ubah sedikit posisi setiap percobaan agar petunjuk bisa dibandingkan.",
        "en": "Change a few positions at a time so feedback is comparable."
      },
      {
        "id": "Perhatikan digit berulang; jumlah kemunculannya memengaruhi petunjuk.",
        "en": "Repeated digits matter: their frequency affects feedback."
      }
    ],
    "example": {
      "id": "Sandi 1123, tebakan 1214: satu tepat posisi dan dua salah posisi.",
      "en": "Code 1123, guess 1214: one exact and two misplaced."
    }
  },
  "lightsout": {
    "title": {
      "id": "Padamkan Lampu",
      "en": "Lights Out"
    },
    "summary": {
      "id": "Balik keadaan lampu dan tetangganya hingga seluruh papan padam.",
      "en": "Toggle lights and their neighbors until the entire board is dark."
    },
    "rules": {
      "id": [
        "Ketuk satu petak untuk membaliknya bersama tetangga atas, bawah, kiri, kanan.",
        "Lampu menyala maupun padam sama-sama boleh ditekan.",
        "Menekan petak yang sama dua kali membatalkan dampaknya.",
        "Urutan penekanan tidak mengubah hasil akhir jika petak yang ditekan sama."
      ],
      "en": [
        "Tap a cell to toggle it and its up, down, left and right neighbors.",
        "Both lit and unlit cells may be pressed.",
        "Pressing the same cell twice cancels its effect.",
        "Press order does not change the final result for the same set of cells."
      ]
    },
    "tips": [
      {
        "id": "Periksa dampak pada baris atas sebelum pindah ke baris berikutnya.",
        "en": "Inspect the top-row effect before moving to the next row."
      },
      {
        "id": "Catat langkah secara mental; hindari menekan petak yang sama tanpa tujuan.",
        "en": "Track presses mentally; avoid aimless repeated presses."
      },
      {
        "id": "Tombol yang terkunci pada variasi Universitas akan terbuka pada siklus berikutnya.",
        "en": "Locked Universitas buttons become available in the next cycle."
      }
    ],
    "example": {
      "id": "Pada papan 3×3, menekan tengah membalik lima lampu; menekan sudut membalik tiga.",
      "en": "On a 3×3 board, the center toggles five lights; a corner toggles three."
    }
  },
  "sequence": {
    "title": {
      "id": "Jejak Ingatan",
      "en": "Sequence Recall"
    },
    "summary": {
      "id": "Amati urutan tombol yang menyala lalu ulangi, satu langkah lebih panjang setiap ronde.",
      "en": "Watch a sequence of highlighted buttons and recall a growing sequence each round."
    },
    "rules": {
      "id": [
        "Selama preview, amati angka yang diberi sorotan dan label INGAT.",
        "Setelah preview selesai, ketuk angka sesuai urutan yang diminta.",
        "Kesalahan mengurangi satu nyawa dan mengulang preview ronde yang sama.",
        "Selesaikan seluruh ronde sebelum tiga nyawa habis. Keyboard 0 mewakili angka 10."
      ],
      "en": [
        "During preview, watch the highlighted number marked REMEMBER.",
        "After preview ends, tap numbers in the required order.",
        "An error costs a life and replays the same round preview.",
        "Clear all rounds before losing three lives. Keyboard 0 represents 10."
      ]
    },
    "tips": [
      {
        "id": "Kelompokkan urutan menjadi bagian dua atau tiga angka.",
        "en": "Chunk the sequence into groups of two or three numbers."
      },
      {
        "id": "Perhatikan aturan aktif: urutan balik atau tambah satu mengubah jawaban.",
        "en": "Read the active rule: reverse or plus-one changes the required answer."
      },
      {
        "id": "Pada mode tombol diacak, hafalkan angka, bukan hanya posisinya.",
        "en": "With shuffled buttons, remember the numbers rather than just their positions."
      }
    ],
    "example": {
      "id": "Urutan 2, 4, 1 pada mode balik dijawab 1, 4, 2. Pada mode +1 dengan 4 tombol, jawab 3, 1, 2.",
      "en": "Sequence 2, 4, 1 is answered 1, 4, 2 in reverse mode; with +1 and four symbols, answer 3, 1, 2."
    }
  },
  "kakuro": {
    "title": {
      "id": "Silang Angka",
      "en": "Kakuro"
    },
    "summary": {
      "id": "Isi kelompok angka 1–9 agar jumlah mendatar dan menurun sesuai petunjuk.",
      "en": "Fill crossing groups with digits 1–9 to match their clue sums."
    },
    "rules": {
      "id": [
        "Panah menunjukkan arah kelompok yang harus memenuhi jumlahnya.",
        "Isi angka 1–9; nol digunakan hanya untuk menghapus isian.",
        "Angka tidak boleh berulang dalam satu kelompok mendatar atau menurun.",
        "Angka awal terkunci. Gunakan persilangan kelompok untuk menemukan jawaban unik."
      ],
      "en": [
        "An arrow points toward the group that must match its sum.",
        "Enter 1–9; zero is only used for erasing.",
        "Digits cannot repeat within a horizontal or vertical group.",
        "Initial digits are locked. Use crossing groups to find the unique solution."
      ]
    },
    "tips": [
      {
        "id": "Jumlah 3 untuk dua petak hanya bisa memakai 1 dan 2.",
        "en": "Two cells summing to 3 must contain 1 and 2."
      },
      {
        "id": "Silangkan kandidat mendatar dan menurun sebelum mengisi angka.",
        "en": "Intersect horizontal and vertical candidates before entering a digit."
      },
      {
        "id": "Saat papan berputar, ikuti arah panah yang baru; jumlah dan isian tetap konsisten.",
        "en": "After rotation, follow the new arrow directions; sums and entries remain consistent."
      }
    ],
    "example": {
      "id": "Dua petak berjumlah 4 memakai {1,3}. Jika kelompok silang melarang 3 di petak pertama, petak itu harus 1.",
      "en": "Two cells summing to 4 use {1,3}. If a crossing group excludes 3 in the first cell, it must be 1."
    }
  },
  "slitherlink": {
    "title": {
      "id": "Lingkar Logika",
      "en": "Slitherlink"
    },
    "summary": {
      "id": "Hubungkan titik menjadi satu lingkaran sesuai jumlah sisi pada setiap petunjuk.",
      "en": "Join dots into one loop matching each numbered cell’s edge count."
    },
    "rules": {
      "id": [
        "Ketuk sisi antara dua titik untuk menggambar garis; mode X menandai sisi kosong.",
        "Angka 0–3 menunjukkan banyak sisi bergaris di sekitar petaknya.",
        "Garis harus membentuk satu lingkaran, tanpa cabang atau persilangan.",
        "Garis tebal dan X abu-abu adalah petunjuk awal yang terkunci. Petak tanpa angka tidak membatasi jumlah sisi."
      ],
      "en": [
        "Tap an edge between dots to draw a line; X mode marks an unused edge.",
        "Numbers 0–3 count the drawn edges surrounding each cell.",
        "Lines must form one loop without branches or crossings.",
        "Thick lines and gray X marks are locked initial clues. Blank cells impose no edge-count constraint."
      ]
    },
    "tips": [
      {
        "id": "Mulai dari angka 0: seluruh sisi di sekitarnya kosong.",
        "en": "Start with 0: every surrounding edge is unused."
      },
      {
        "id": "Setiap titik yang dilewati lingkaran memiliki tepat dua garis.",
        "en": "Every vertex used by the loop has exactly two lines."
      },
      {
        "id": "Jangan menutup lingkaran kecil jika masih ada garis lain yang harus disambungkan.",
        "en": "Do not close a small loop while other lines still need connecting."
      }
    ],
    "example": {
      "id": "Petak bernomor 3 memerlukan tiga sisi bergaris. Jika satu sisi sudah bertanda X, tiga sisi lain pasti bergaris.",
      "en": "A cell marked 3 needs three drawn edges. If one edge is X, the other three must be lines."
    }
  },
  "kenken": {
    "title": {"id": "KenKen", "en": "KenKen"},
    "summary": {"id": "Isi angka 1 sampai N agar tiap baris dan kolom lengkap dan tiap cage mencapai targetnya.", "en": "Fill digits 1 to N so every row and column is complete and each cage reaches its target."},
    "rules": {"id": ["Isi setiap petak dengan angka 1 sampai ukuran papan.", "Tiap baris dan kolom harus berisi setiap angka tepat satu kali.", "Angka dalam satu cage harus menghasilkan target dengan operasi yang tertera (+, -, x, atau bagi).", "Cage satu petak langsung berisi angka targetnya."], "en": ["Fill every cell with a digit from 1 to the board size.", "Each row and column must contain every digit exactly once.", "Digits in one cage must produce its target with the shown operation (+, -, x, or divide).", "A single-cell cage directly contains its target digit."]},
    "tips": [{"id": "Mulai dari cage kecil: target 1 dengan bagi atau selisih 1 memberi petunjuk kuat.", "en": "Start with small cages: a target of 1 with division or a difference of 1 gives strong clues."}, {"id": "Coret angka yang sudah ada di baris atau kolom yang sama.", "en": "Cross out digits already present in the same row or column."}, {"id": "Cage kali dengan target besar hanya punya sedikit pasangan faktor.", "en": "A multiply cage with a large target has only a few factor pairs."}],
    "example": {"id": "Cage 6x berisi dua angka yang dikalikan menjadi 6: 2 dan 3.", "en": "A 6x cage holds two digits that multiply to 6: 2 and 3."}
  },
  "hitori": {
    "title": {"id": "Hitori", "en": "Hitori"},
    "summary": {"id": "Hitamkan angka duplikat sampai tiap baris dan kolom bersih dan petak putih tetap terhubung.", "en": "Black out duplicate numbers until every row and column is clean and white cells stay connected."},
    "rules": {"id": ["Ketuk petak untuk menghitamkan atau memutihkannya kembali.", "Angka putih dalam satu baris atau kolom tidak boleh ada yang sama.", "Petak hitam tidak boleh bersebelahan atas-bawah atau kiri-kanan.", "Semua petak putih harus terhubung menjadi satu wilayah."], "en": ["Tap a cell to blacken it or turn it white again.", "White numbers in a row or column must all be different.", "Black cells cannot touch up-down or left-right.", "All white cells must stay connected as one region."]},
    "tips": [{"id": "Tiga angka sama berurutan: yang tengah pasti putih, tetangganya hitam.", "en": "Three equal numbers in a row: the middle one stays white, its neighbours turn black."}, {"id": "Pasangan angka sama yang bersebelahan: salah satu harus hitam.", "en": "An adjacent equal pair: one of them must be black."}, {"id": "Jangan hitamkan petak yang akan memutus wilayah putih.", "en": "Do not blacken a cell that would cut the white region apart."}],
    "example": {"id": "Baris berisi 3 3 1: salah satu angka 3 dihitamkan, angka 3 lainnya tetap putih.", "en": "A row with 3 3 1: one of the 3s is blackened, the other stays white."}
  },
  "nurikabe": {
    "title": {"id": "Nurikabe", "en": "Nurikabe"},
    "summary": {"id": "Bentuk pulau sesuai angka petunjuk dan biarkan laut terhubung tanpa blok 2x2.", "en": "Shape islands to match their clue numbers and keep the sea connected with no 2x2 block."},
    "rules": {"id": ["Ketuk petak untuk menandai laut atau darat.", "Setiap pulau berisi tepat satu angka petunjuk, dan ukuran pulau sama dengan angka itu.", "Pulau tidak boleh bersentuhan atas-bawah atau kiri-kanan.", "Seluruh laut harus terhubung dan tidak boleh ada blok laut 2x2."], "en": ["Tap a cell to mark sea or land.", "Each island holds exactly one clue number, and its size equals that number.", "Islands cannot touch up-down or left-right.", "All sea must stay connected with no 2x2 sea block."]},
    "tips": [{"id": "Pulau bernomor 1 sudah selesai: semua tetangganya adalah laut.", "en": "A 1-island is done: all its neighbours are sea."}, {"id": "Petak yang terjepit di antara dua pulau pasti laut.", "en": "A cell squeezed between two islands must be sea."}, {"id": "Laut yang terkurung di sudut harus tetap punya jalan keluar.", "en": "Sea trapped in a corner must keep an exit open."}],
    "example": {"id": "Petunjuk 2 berarti pulaunya berisi tepat dua petak darat, termasuk petak petunjuk itu.", "en": "A clue of 2 means its island holds exactly two land cells, including the clue cell."}
  },
  "sokoban": {
    "title": {"id": "Sokoban", "en": "Sokoban"},
    "summary": {"id": "Dorong semua kotak ke targetnya. Kotak tidak bisa ditarik dan bisa macet di sudut.", "en": "Push every box onto its target. Boxes cannot be pulled and can get stuck in corners."},
    "rules": {"id": ["Gerakkan pemain dengan tombol panah atau keyboard WASD/panah.", "Kotak hanya bergerak saat didorong dari belakang, tidak bisa ditarik.", "Kotak yang terdorong ke sudut atau ke dinding tanpa target akan macet.", "Level selesai saat semua kotak berada di atas target."], "en": ["Move the player with the arrow buttons or WASD/arrow keys.", "A box only moves when pushed from behind; it cannot be pulled.", "A box pushed into a corner or against a wall away from a target gets stuck.", "The level ends when every box sits on a target."]},
    "tips": [{"id": "Rencanakan urutan dorongan sebelum bergerak: kotak yang salah posisi sulit diperbaiki.", "en": "Plan the push order before moving: a misplaced box is hard to fix."}, {"id": "Jangan dorong kotak ke dinding kecuali targetnya ada di dinding itu.", "en": "Do not push a box against a wall unless its target is on that wall."}, {"id": "Gunakan tombol Ulang dari awal jika kotak macet.", "en": "Use Restart when a box gets stuck."}],
    "example": {"id": "Untuk mendorong kotak ke bawah, pemain harus berdiri tepat di atas kotak itu.", "en": "To push a box down, the player must stand directly above it."}
  },
  "wordle": {
    "title": {"id": "Tebak Kata", "en": "Word Guess"},
    "summary": {"id": "Tebak kata lima huruf dalam beberapa kesempatan dari petunjuk hijau dan kuning.", "en": "Guess the five-letter word in a few attempts using green and yellow clues."},
    "rules": {"id": ["Ketik tebakan lima huruf lalu tekan Periksa.", "Hijau berarti huruf benar pada posisi benar.", "Kuning berarti huruf ada di kata itu tetapi posisinya salah.", "Abu-abu berarti huruf tidak ada di kata rahasia."], "en": ["Type a five-letter guess, then press Check.", "Green means the letter is correct in the correct position.", "Yellow means the letter is in the word but in the wrong position.", "Gray means the letter is not in the secret word."]},
    "tips": [{"id": "Tebakan pertama yang baik memakai huruf yang sering muncul, misalnya A, E, R, T.", "en": "A good first guess uses common letters such as A, E, R, T."}, {"id": "Perhatikan huruf kuning: jangan ulangi posisi yang sama.", "en": "Watch yellow letters: do not repeat the same position."}, {"id": "Huruf yang sudah abu-abu tidak perlu ditebak lagi.", "en": "Gray letters do not need guessing again."}],
    "example": {"id": "Kata RUMAH, tebakan RAMAI: R hijau, A kuning, M kuning, A dan I abu-abu.", "en": "Word RUMAH, guess RAMAI: R green, A yellow, M yellow, A and I gray."}
  },
  "hanoi": {
    "title": {"id": "Menara Hanoi", "en": "Tower of Hanoi"},
    "summary": {"id": "Pindahkan seluruh menara cakram ke tiang lain tanpa menaruh yang besar di atas yang kecil.", "en": "Move the whole disk tower to another peg without placing a larger disk on a smaller one."},
    "rules": {"id": ["Ketuk tiang asal lalu tiang tujuan untuk memindahkan cakram teratas.", "Cakram besar tidak boleh ditaruh di atas cakram yang lebih kecil.", "Hanya satu cakram yang boleh dipindahkan dalam satu langkah.", "Menara selesai saat semua cakram tersusun di tiang ketiga."], "en": ["Tap a source peg, then a destination peg, to move the top disk.", "A larger disk cannot rest on a smaller one.", "Only one disk may move per step.", "The tower is complete when all disks are stacked on the third peg."]},
    "tips": [{"id": "Jumlah langkah minimum untuk N cakram adalah 2 pangkat N dikurangi 1.", "en": "The minimum number of moves for N disks is 2 to the power of N minus 1."}, {"id": "Pindahkan menara kecil ke tiang bantu sebelum memindahkan cakram terbesar.", "en": "Move the smaller tower to the spare peg before moving the largest disk."}, {"id": "Jangan pindahkan cakram terbesar dua kali tanpa perlu.", "en": "Do not move the largest disk twice without a reason."}],
    "example": {"id": "Tiga cakram selesai dalam 7 langkah: kecil, sedang, kecil, besar, kecil, sedang, kecil.", "en": "Three disks finish in 7 moves: small, medium, small, large, small, medium, small."}
  },
  "takuzu": {
    "title": {"id": "Takuzu", "en": "Takuzu"},
    "summary": {"id": "Isi papan dengan 0 dan 1 seimbang tanpa tiga angka sama berurutan dan tanpa baris kembar.", "en": "Fill the board with balanced 0s and 1s, no three equal in a row and no duplicate rows."},
    "rules": {"id": ["Ketuk petak untuk mengisi 0, lalu 1, lalu kosong lagi.", "Tiap baris dan kolom harus berisi 0 dan 1 sama banyak.", "Tidak boleh ada tiga angka sama berurutan dalam satu baris atau kolom.", "Tidak boleh ada dua baris atau dua kolom yang identik."], "en": ["Tap a cell to cycle 0, then 1, then empty again.", "Each row and column must hold equal numbers of 0s and 1s.", "No three equal digits may sit in a row within a row or column.", "No two rows or two columns may be identical."]},
    "tips": [{"id": "Dua angka sama bersebelahan memaksa angka ketiga menjadi lawannya.", "en": "Two equal neighbours force the third cell to be the opposite digit."}, {"id": "Baris yang hampir penuh 0 hanya bisa diisi 1.", "en": "A row almost full of 0s can only take 1s."}, {"id": "Bandingkan baris yang hampir lengkap untuk menemukan yang berbeda.", "en": "Compare nearly complete rows to spot the difference."}],
    "example": {"id": "Baris 0 0 kosong harus diisi 1 di petak kosong itu, karena tiga 0 dilarang.", "en": "A row 0 0 empty must take a 1 there, because three 0s are forbidden."}
  },
  "numberlink": {
    "title": {"id": "Hubungkan Aliran", "en": "Numberlink"},
    "summary": {"id": "Warnai setiap petak agar tiap aliran terhubung dari ujung ke ujung dan menutupi seluruh papan.", "en": "Colour every cell so each flow connects its two endpoints and covers the whole board."},
    "rules": {"id": ["Pilih warna aliran, lalu ketuk petak untuk mewarnainya.", "Setiap aliran harus terhubung dan berisi tepat dua ujung bernomor sama.", "Seluruh petak harus terwarnai, tidak boleh ada yang kosong.", "Aliran berbeda tidak boleh bersentuhan lewat petak yang sama."], "en": ["Pick a flow colour, then tap cells to colour them.", "Each flow must be connected and contain exactly its two numbered endpoints.", "Every cell must be coloured; none may stay empty.", "Different flows cannot share a cell."]},
    "tips": [{"id": "Mulai dari ujung yang terjepit di sudut atau tepi papan.", "en": "Start from endpoints trapped in a corner or at the edge."}, {"id": "Aliran yang jalurnya sempit harus diputuskan lebih dulu.", "en": "Decide narrow passages first."}, {"id": "Sisakan jalan bagi aliran lain sebelum menutup sebuah wilayah.", "en": "Leave a path for other flows before closing off a region."}],
    "example": {"id": "Dua ujung bernomor 1 yang bersebelahan langsung terhubung tanpa petak lain.", "en": "Two adjacent endpoints numbered 1 connect directly with no cell between them."}
  },
  "battleship": {
    "title": {"id": "Kapal Perang", "en": "Battleship"},
    "summary": {"id": "Temukan posisi kapal dari jumlah per baris dan kolom. Kapal lurus dan tidak boleh bersentuhan.", "en": "Find the ships from the row and column counts. Ships are straight and never touch."},
    "rules": {"id": ["Ketuk petak untuk menandai kapal atau air.", "Angka di tepi menunjukkan jumlah petak kapal pada baris atau kolom itu.", "Setiap kapal lurus mendatar atau menurun dengan ukuran yang tertera.", "Kapal tidak boleh bersentuhan, termasuk secara diagonal."], "en": ["Tap a cell to mark ship or water.", "Edge numbers count the ship cells in that row or column.", "Each ship is straight, horizontal or vertical, with the shown size.", "Ships cannot touch, including diagonally."]},
    "tips": [{"id": "Baris dengan angka 0 berarti seluruhnya air.", "en": "A row numbered 0 is all water."}, {"id": "Kapal ukuran 1 selalu dikelilingi air di semua sisi.", "en": "A size-1 ship is surrounded by water on every side."}, {"id": "Hitung sisa kapal yang belum ditemukan sebelum menandai petak ragu.", "en": "Count the ships still unfound before marking an uncertain cell."}],
    "example": {"id": "Baris berangka 3 dengan kapal ukuran 3 berarti seluruh baris itu adalah satu kapal.", "en": "A row numbered 3 with a size-3 ship means the whole row is one ship."}
  },
  "anagram": {
    "title": {"id": "Anagram Kilat", "en": "Anagram Rush"},
    "summary": {"id": "Susun huruf acak menjadi kata yang benar secepat mungkin, ronde demi ronde.", "en": "Unscramble the letters into the correct word as fast as you can, round after round."},
    "rules": {"id": ["Huruf-huruf ditampilkan dalam urutan acak.", "Ketik kata yang benar dari huruf-huruf itu lalu tekan Periksa.", "Setiap ronde memakai kata baru dengan panjang sesuai tingkat.", "Selesaikan semua ronde sebelum kesempatan habis."], "en": ["The letters are shown in random order.", "Type the correct word from those letters, then press Check.", "Each round uses a new word with a length matching the level.", "Finish all rounds before attempts run out."]},
    "tips": [{"id": "Cari awalan atau akhiran yang umum, seperti BER-, -AN, atau -KAN.", "en": "Look for common prefixes or suffixes such as BER-, -AN, or -KAN."}, {"id": "Kelompokkan huruf vokal dan konsonan secara terpisah.", "en": "Group vowels and consonants separately."}, {"id": "Ucapkan huruf-huruf itu dalam hati untuk memancing kata yang dikenal.", "en": "Sound the letters out in your head to trigger a familiar word."}],
    "example": {"id": "Huruf acak MHURA dapat disusun menjadi RUMAH.", "en": "Scrambled letters MHURA unscramble to RUMAH."}
  }
};
