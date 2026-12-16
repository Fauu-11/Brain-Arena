// Simulasi interaktif bab "Operasi Pecahan & Desimal & Bilangan Bulat"
// (Kelas 6) — port asli komponen React dari media pembelajaran HTML
// kiriman Fauzi (3 modul: Bilangan Bulat, Operasi Pecahan, Operasi Desimal).
// Canvas 2D + state React saja, tanpa dependensi baru dan tanpa CDN:
// skenario, langkah, persamaan, dan kuis mininya sama dengan file aslinya.
import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export const SIM_MODULES = [
  { id: 'integer', title: 'Bilangan Bulat' },
  { id: 'fraction', title: 'Operasi Pecahan' },
  { id: 'decimal', title: 'Operasi Desimal' },
];

export const SIM_CURRICULUM = {
  integer: {
    presets: [
      { label: 'Ikan di Bawah Laut (-6 + 4)', title: 'Ikan di Bawah Laut', desc: 'Seekor ikan berenang 6 meter di bawah permukaan laut, lalu naik 4 meter. Bilangan bulat menunjukkan posisi ikan.', scene: 'ocean', start: -6, delta: 4 },
      { label: 'Suhu Termometer Kota (-4 + 7)', title: 'Suhu Termometer Kota', desc: 'Suhu awal kota pada pagi hari adalah -4°C, lalu matahari terbit sehingga suhu naik 7°C. Berapa suhu kota sekarang?', scene: 'thermometer', start: -4, delta: 7 },
      { label: 'Menyelam Lebih Dalam (-2 + (-6))', title: 'Menyelam ke Dasar Karang', desc: 'Ikan berada di kedalaman -2 meter, lalu menyelam turun lagi sejauh 6 meter (-6). Di kedalaman berapa ikan sekarang?', scene: 'ocean', start: -2, delta: -6 },
    ],
    quiz: [
      { q: 'Seekor ikan berada 5 meter di bawah permukaan laut (-5), lalu naik 8 meter. Di mana posisi ikan sekarang?', options: ['-13 meter', '-3 meter', '3 meter', '13 meter'], answer: 2, explain: '-5 + 8 = 3 meter (ikan melompat 3 meter di atas permukaan laut!).' },
      { q: 'Suhu di puncak gunung mula-mula -3°C, kemudian turun lagi sebesar 4°C. Berapa suhu sekarang?', options: ['-7°C', '-1°C', '1°C', '7°C'], answer: 0, explain: '-3 + (-4) = -3 - 4 = -7°C.' },
      { q: 'Berapakah hasil dari 50 - 6 × (-5)?', options: ['-220', '20', '80', '110'], answer: 2, explain: 'Kerjakan perkalian dulu: 6 × (-5) = -30. Lalu 50 - (-30) = 50 + 30 = 80.' },
    ],
  },
  fraction: {
    presets: [
      { label: 'Penjumlahan Beda Penyebut (1/2 + 1/3)', title: 'Membelah & Menyatukan Pecahan (1/2 + 1/3)', desc: 'Perhatikan bagaimana dua batang pecahan dengan ukuran potongan berbeda dibelah menjadi bagian sama besar (KPK = 6) lalu disatukan.', n1: 1, d1: 2, n2: 1, d2: 3, op: '+' },
      { label: 'Pengurangan Beda Penyebut (3/4 - 1/2)', title: 'Mengurangi Bagian Pecahan (3/4 - 1/2)', desc: 'Dari 3/4 batang utuh, kita ubah 1/2 menjadi 2/4 terlebih dahulu lalu mengangkat keluar 2 bagian untuk melihat sisanya.', n1: 3, d1: 4, n2: 1, d2: 2, op: '-' },
      { label: 'Penjumlahan Seperlima (2/5 + 1/2)', title: 'Menyatukan Persepuluhan (2/5 + 1/2)', desc: 'KPK dari 5 dan 2 adalah 10. Setiap batang dipotong menjadi 10 bagian kecil agar dapat dijumlahkan.', n1: 2, d1: 5, n2: 1, d2: 2, op: '+' },
      { label: 'Perkalian Pecahan (3/4 × 2/3)', title: 'Perkalian Pecahan (3/4 × 2/3)', desc: 'Kalikan pembilang dengan pembilang dan penyebut dengan penyebut, lalu sederhanakan.', n1: 3, d1: 4, n2: 2, d2: 3, op: '×' },
      { label: 'Pembagian Pecahan (3/4 ÷ 3/2)', title: 'Pembagian Pecahan (3/4 ÷ 3/2)', desc: 'Balik pecahan pembagi menjadi kebalikannya, lalu kalikan pembilang dan penyebutnya.', n1: 3, d1: 4, n2: 3, d2: 2, op: '÷' },
    ],
    quiz: [
      { q: 'Jika 1/2 dan 1/3 disamakan penyebutnya menggunakan KPK, keduanya berubah menjadi...', options: ['2/5 dan 1/5', '3/6 dan 2/6', '2/6 dan 3/6', '1/6 dan 1/6'], answer: 1, explain: 'KPK dari 2 dan 3 adalah 6. Maka 1/2 = 3/6 dan 1/3 = 2/6.' },
      { q: 'Berapakah hasil dari 3/4 - 1/2?', options: ['2/2', '1/4', '2/4', '1/2'], answer: 1, explain: '3/4 - 2/4 = 1/4.' },
      { q: 'Hasil dari 2/5 + 1/2 adalah...', options: ['3/7', '3/10', '7/10', '9/10'], answer: 3, explain: '4/10 + 5/10 = 9/10.' },
    ],
  },
  decimal: {
    presets: [
      { label: 'Penjumlahan dengan Simpanan (0,45 + 0,38)', title: 'Penjumlahan Desimal & Simpanan (0,45 + 0,38)', desc: 'Saksikan bagaimana 5 perseratusan + 8 perseratusan = 13 perseratusan, lalu 10 kotak menyatu menjadi 1 batang persepuluhan baru!', val1: 0.45, val2: 0.38, op: '+' },
      { label: 'Pengurangan Melintasi Satuan (1,25 - 0,70)', title: 'Pengurangan Desimal Dua Blok (1,25 - 0,70)', desc: 'Dari 1 satuan utuh dan 0,25 (total 125 kotak perseratusan), kita kurangi 0,70 (70 kotak) untuk melihat sisa nilainya.', val1: 1.25, val2: 0.70, op: '-' },
      { label: 'Penjumlahan Mencapai 1 Utuh (0,64 + 0,36)', title: 'Melengkapi 1 Satuan Utuh (0,64 + 0,36)', desc: 'Gabungkan 0,64 dan 0,36 pada grid perseratusan untuk membentuk tepat 1,00 (100 kotak penuh).', val1: 0.64, val2: 0.36, op: '+' },
    ],
    quiz: [
      { q: 'Pada penjumlahan 0,45 + 0,38, berapa hasil penjumlahan angka perseratusannya (5 + 8)?', options: ['3 (simpan 1 persepuluhan)', '13 satuan', '8 persepuluhan', '0,03 saja'], answer: 0, explain: '5 + 8 = 13 perseratusan = 1 persepuluhan (disimpan) dan 3 perseratusan.' },
      { q: 'Aturan paling penting saat menjumlahkan atau mengurangkan desimal secara bersusun adalah...', options: ['Meratakan angka paling kiri', 'Meluruskan tanda koma (,)', 'Menghilangkan semua angka nol', 'Mengalikan dengan 100 dulu'], answer: 1, explain: 'Tanda koma harus lurus vertikal agar nilai tempat satuan, persepuluhan, dan perseratusan sejajar.' },
      { q: 'Berapakah hasil dari 1,25 - 0,70?', options: ['0,45', '0,55', '0,65', '1,18'], answer: 1, explain: '125 perseratusan - 70 perseratusan = 55 perseratusan = 0,55.' },
    ],
  },
};

export const TOTAL_STEPS = 4;
const ROSE = '#d9385a';
const ROSE_DARK = '#a8183b';
const INK = '#2c1e22';
const MUTED = '#6b5a5f';

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = t => { const c1 = 1.70158; const c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a || 1; };
export const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
export const fmtComma = num => Number(num.toFixed(2)).toString().replace('.', ',');

export function fractionMath({ n1, d1, n2, d2, op }) {
  if (op === '×' || op === '÷') {
    const rawN = op === '×' ? n1 * n2 : n1 * d2;
    const rawD = op === '×' ? d1 * d2 : d1 * n2;
    const g = gcd(rawN, rawD);
    return {
      cD: rawD,
      eN1: n1,
      eN2: n2,
      resN: rawN,
      simp: rawN !== 0 && rawD / g !== rawD ? ` = ${rawN / g}/${rawD / g}` : '',
    };
  }
  const cD = lcm(d1, d2);
  const eN1 = n1 * (cD / d1);
  const eN2 = n2 * (cD / d2);
  const resN = op === '+' ? eN1 + eN2 : eN1 - eN2;
  const g = gcd(resN, cD);
  return { cD, eN1, eN2, resN, simp: resN !== 0 && cD / g !== cD ? ` = ${resN / g}/${cD / g}` : '' };
}

export function decimalMath({ val1, val2, op }) {
  const c1 = Math.round(val1 * 100);
  const c2 = Math.round(val2 * 100);
  const cRes = op === '+' ? c1 + c2 : c1 - c2;
  return { c1, c2, cRes, hasCarry: op === '+' && (c1 % 10) + (c2 % 10) >= 10 };
}

// Persamaan + penjelasan tiap langkah, sama seperti media aslinya.
export function simStepInfo(module, data, step) {
  if (module === 'integer') {
    const end = data.start + data.delta;
    const deltaSign = data.delta >= 0 ? `+ ${data.delta}` : `+ (${data.delta})`;
    const eq = `${data.start} ${deltaSign} = ${end}`;
    const isOcean = data.scene === 'ocean';
    const caps = [
      isOcean ? 'Permukaan laut berada di titik 0 meter. Bilangan negatif menunjukkan kedalaman di bawah laut.' : 'Titik beku air berada pada suhu 0°C sebagai titik acuan pada garis bilangan.',
      isOcean ? `Ikan menyelam dari 0 menuju posisi awal ${data.start} meter (${Math.abs(data.start)} m di bawah laut).` : `Suhu pagi hari turun menuju ${data.start}°C (${Math.abs(data.start)} satuan di kiri nol).`,
      data.delta >= 0 ? `Karena ditambah ${data.delta}, ikan berenang naik dan penanda bergeser ke kanan sejauh ${data.delta} langkah menuju ${end}.` : `Karena ditambah (${data.delta}), ikan menyelam turun dan penanda bergeser ke kiri sejauh ${Math.abs(data.delta)} langkah menuju ${end}.`,
      isOcean ? `Hasil akhir: ${data.start} ${deltaSign} = ${end} meter. Posisi ikan sekarang ${Math.abs(end)} meter di ${end < 0 ? 'bawah' : 'atas'} permukaan laut.` : `Hasil akhir: ${data.start} ${deltaSign} = ${end}°C. Suhu kota kini menjadi ${end}°C.`,
    ];
    return { equation: eq, caption: caps[step] };
  }
  if (module === 'fraction') {
    const { n1, d1, n2, d2, op } = data;
    const { cD, eN1, eN2, resN, simp } = fractionMath(data);
    const eq = `${n1}/${d1} ${op} ${n2}/${d2} = ${resN}/${cD}${simp}`;
    const caps = op === '×'
      ? [
          `Dua pecahan: ${n1}/${d1} (merah) dikalikan dengan ${n2}/${d2} (biru).`,
          `Kalikan pembilang (${n1} × ${n2} = ${resN}) dan penyebut (${d1} × ${d2} = ${cD}).`,
          `Terbentuk ${resN} bagian dari ${cD} potongan sama besar.`,
          `Hasil akhir perkalian adalah ${resN}/${cD}${simp}.`,
        ]
      : op === '÷'
        ? [
            `Pembagian pecahan: ${n1}/${d1} dibagi ${n2}/${d2}.`,
            `Balik pecahan kedua menjadi ${d2}/${n2}, lalu kalikan: (${n1} × ${d2}) / (${d1} × ${n2}).`,
            `Diperoleh ${resN} bagian dari ${cD} potongan sama besar.`,
            `Hasil akhir pembagian adalah ${resN}/${cD}${simp}.`,
          ]
        : [
            `Dua pecahan terpisah: ${n1}/${d1} (merah) dan ${n2}/${d2} (biru) memiliki ukuran potongan yang berbeda.`,
            `Pisau pemotong membelah kedua batang menjadi ${cD} bagian sama kecil (KPK dari ${d1} dan ${d2} adalah ${cD}).`,
            op === '+' ? `Potongan pecahan kedua (${eN2}/${cD}) melayang masuk untuk menyatu dengan pecahan pertama (${eN1}/${cD}).` : `Sebanyak ${eN2}/${cD} potongan terangkat keluar dari ${eN1}/${cD} untuk dikurangkan.`,
            `Hasil akhir penyatuan pecahan adalah ${resN}/${cD}${simp}.`,
          ];
    return { equation: eq, caption: caps[step] };
  }
  const { val1, val2, op } = data;
  const { c1, c2, cRes, hasCarry } = decimalMath(data);
  const s1 = fmtComma(val1);
  const s2 = fmtComma(val2);
  const sRes = fmtComma(cRes / 100);
  const eq = `${s1} ${op} ${s2} = ${sRes}`;
  const caps = [
    'Kotak grid 10×10 mewakili 1 satuan utuh (100 kotak kecil, tiap kotak bernilai 0,01).',
    `Mengisi ${c1} kotak perseratusan untuk bilangan pertama (${s1}) sambil meluruskan tanda koma.`,
    op === '+' ? (hasCarry ? `Menambahkan ${c2} kotak (${s2}). Karena ${c1 % 10} + ${c2 % 10} = ${(c1 % 10) + (c2 % 10)} perseratusan, 10 kotak menyatu menjadi 1 batang persepuluhan (simpan 1)!` : `Menambahkan ${c2} kotak perseratusan (${s2}) secara berurutan ke dalam grid.`) : `Mengurangi ${c2} kotak perseratusan (${s2}) dari total ${c1} kotak yang tersedia.`,
    `Hasil akhir perhitungan bersusun dan grid visual adalah ${s1} ${op} ${s2} = ${sRes}.`,
  ];
  return { equation: eq, caption: caps[step] };
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawArc(ctx, x1, x2, y, progress, color, label, dashed) {
  if (progress <= 0.01) return;
  const curX = lerp(x1, x2, progress);
  const midX = (x1 + curX) / 2;
  const height = Math.min(42, Math.abs(curX - x1) * 0.22 + 16);
  const ctrlY = y - height;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = dashed ? 2 : 2.8;
  if (dashed) ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.quadraticCurveTo(midX, ctrlY, curX, y);
  ctx.stroke();
  ctx.setLineDash([]);
  const dir = x2 >= x1 ? 1 : -1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(curX, y);
  ctx.lineTo(curX - dir * 7, y - 6);
  ctx.lineTo(curX - dir * 3, y - 1);
  ctx.closePath();
  ctx.fill();
  if (progress > 0.35) {
    const badgeY = ctrlY + height * 0.38 - 8;
    ctx.fillStyle = color;
    roundRectPath(ctx, midX - 18, badgeY - 9, 36, 17, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '800 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, midX, badgeY + 3);
  }
  ctx.restore();
}

function drawFish(ctx, x, y, size, facingRight, bob) {
  ctx.save();
  ctx.translate(x, y + bob);
  if (!facingRight) ctx.scale(-1, 1);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(-size * 0.85, 0);
  ctx.lineTo(-size * 1.45, -size * 0.5);
  ctx.lineTo(-size * 1.45, size * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(size * 0.5, -size * 0.15, size * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(size * 0.53, -size * 0.15, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOcean(ctx, w, top, height, currentVal, step, t, bubbles) {
  const valToY = v => top + 14 + ((4 - v) / 14) * (height - 28);
  const surfaceY = valToY(0);
  const grad = ctx.createLinearGradient(0, top, 0, top + height);
  grad.addColorStop(0, '#7dd3fc');
  grad.addColorStop(0.35, '#38bdf8');
  grad.addColorStop(1, '#0369a1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, top, w, height);
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 8) ctx.lineTo(x, surfaceY + Math.sin(x / 46 + t * 1.6) * 3);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Permukaan laut = 0 m', 12, surfaceY - 8);
  for (let v = -10; v <= 4; v += 2) {
    const y = valToY(v);
    ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w - 46, y);
    ctx.lineTo(w - 38, y);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.font = '600 10px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${v} m`, w - 50, y + 3);
  }
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.moveTo(24, top + height);
  ctx.quadraticCurveTo(30, top + height - 42, 44, top + height - 46);
  ctx.quadraticCurveTo(52, top + height - 20, 62, top + height);
  ctx.closePath();
  ctx.fill();
  for (const b of bubbles) {
    ctx.strokeStyle = `rgba(255,255,255,${b.alpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(b.x + Math.sin(t * 2 + b.wobble) * 4, b.y, b.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const fishY = valToY(clamp(currentVal, -10, 4));
  drawFish(ctx, w * 0.42, fishY, 26, step !== 2 || data.delta >= 0, Math.sin(t * 2.2) * 4);
  ctx.fillStyle = '#fff';
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Posisi ikan: ${currentVal.toFixed(0)} m`, w / 2, top + height - 12);
}

function drawThermometer(ctx, w, top, height, currentVal, _step, _t) {
  const cx = w / 2;
  const tubeTop = top + 18;
  const tubeBottom = top + height - 44;
  const valToY = v => tubeBottom - ((v + 10) / 20) * (tubeBottom - tubeTop);
  ctx.fillStyle = '#fff';
  roundRectPath(ctx, cx - 26, tubeTop, 52, tubeBottom - tubeTop + 26, 22);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = ROSE;
  ctx.beginPath();
  ctx.arc(cx, tubeBottom + 8, 24, 0, Math.PI * 2);
  ctx.fill();
  const mercuryY = valToY(clamp(currentVal, -10, 10));
  ctx.fillStyle = ROSE;
  roundRectPath(ctx, cx - 12, mercuryY, 24, tubeBottom - mercuryY + 10, 10);
  ctx.fill();
  ctx.fillStyle = MUTED;
  ctx.font = '600 10px system-ui, sans-serif';
  ctx.textAlign = 'left';
  for (let v = -10; v <= 10; v += 5) {
    const y = valToY(v);
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(cx + 30, y);
    ctx.lineTo(cx + 40, y);
    ctx.stroke();
    ctx.fillText(`${v}°C`, cx + 44, y + 3);
  }
  ctx.fillStyle = INK;
  ctx.font = '800 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Suhu: ${currentVal.toFixed(0)}°C`, cx, top + height - 12);
}

function drawIntegerScene(ctx, w, h, data, step, t, bubbles) {
  const { start, delta } = data;
  const end = start + delta;
  let currentVal = 0;
  if (step === 1) currentVal = lerp(0, start, t);
  else if (step === 2) currentVal = lerp(start, end, t);
  else if (step >= 3) currentVal = end;
  const nlY = 74;
  const padX = Math.max(28, w * 0.065);
  const nlLeft = padX;
  const nlRight = w - padX;
  const valToX = v => nlLeft + ((v + 10) / 20) * (nlRight - nlLeft);
  ctx.fillStyle = 'rgba(255,255,255,.65)';
  roundRectPath(ctx, 14, 12, w - 28, 98, 14);
  ctx.fill();
  if (step >= 1 && start !== 0) drawArc(ctx, valToX(0), valToX(start), nlY - 12, step === 1 ? t : 1, MUTED, `${start}`, true);
  if (step >= 2 && delta !== 0) drawArc(ctx, valToX(start), valToX(end), nlY - 14, step === 2 ? t : 1, delta >= 0 ? '#059669' : ROSE, delta >= 0 ? `+${delta}` : `${delta}`, false);
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(nlLeft - 10, nlY);
  ctx.lineTo(nlRight + 10, nlY);
  ctx.stroke();
  ctx.textAlign = 'center';
  for (let v = -10; v <= 10; v++) {
    const tx = valToX(v);
    const isZero = v === 0;
    const glow = Math.abs(v - currentVal) < 0.65 ? 1 - Math.abs(v - currentVal) / 0.65 : 0;
    ctx.strokeStyle = isZero ? ROSE_DARK : glow > 0.2 ? ROSE : '#1d4ed8';
    ctx.lineWidth = isZero ? 3 : 2 + glow;
    ctx.beginPath();
    ctx.moveTo(tx, nlY - (isZero ? 11 : 7 + glow * 3));
    ctx.lineTo(tx, nlY + (isZero ? 11 : 7 + glow * 3));
    ctx.stroke();
    if (w >= 520 || v % 2 === 0 || v === start || v === end) {
      ctx.font = `${isZero || glow > 0.4 ? '800' : '600'} ${isZero ? 12 : 11}px system-ui, sans-serif`;
      ctx.fillStyle = isZero ? ROSE_DARK : glow > 0.4 ? ROSE : INK;
      ctx.fillText(String(v), tx, nlY + 24);
    }
  }
  const markerX = valToX(currentVal);
  ctx.fillStyle = 'rgba(217,56,90,.22)';
  ctx.beginPath();
  ctx.arc(markerX, nlY, 10 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = ROSE;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(markerX, nlY, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const sceneTop = 122;
  const sceneH = h - 14 - sceneTop;
  ctx.save();
  roundRectPath(ctx, 14, sceneTop, w - 28, sceneH, 16);
  ctx.clip();
  if (data.scene === 'thermometer') drawThermometer(ctx, w, sceneTop, sceneH, currentVal, step, t);
  else drawOcean(ctx, w, sceneTop, sceneH, currentVal, step, t, bubbles);
  ctx.restore();
}

function drawFractionScene(ctx, w, h, data, step, t) {
  const { n1, d1, n2, d2, op } = data;
  const { cD, eN1, eN2, resN, simp } = fractionMath(data);
  const marginX = Math.max(24, w * 0.06);
  const gap = 36;
  const barW = (w - marginX * 2 - gap) / 2;
  const barH = 48;
  const topBarY = 78;
  const bar1X = marginX;
  const bar2X = marginX + barW + gap;
  const showSubdivided = step >= 2 || (step === 1 && t > 0.65);
  const drawBar = (x, y, bw, bh, parts, filled, fillColor, label, subLabel) => {
    ctx.font = '800 13px system-ui, sans-serif';
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(label, x, y - 10);
    ctx.font = '700 11.5px system-ui, sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(subLabel, x + bw, y - 10);
    const pw = bw / parts;
    for (let i = 0; i < parts; i++) {
      ctx.fillStyle = i < filled ? fillColor : '#fff';
      ctx.fillRect(x + i * pw, y, pw, bh);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x + i * pw, y, pw, bh);
    }
  };
  drawBar(bar1X, topBarY, barW, barH, showSubdivided ? cD : d1, showSubdivided ? eN1 : n1, ROSE, showSubdivided ? `${n1}/${d1} → ${eN1}/${cD}` : `Pecahan 1: ${n1}/${d1}`, showSubdivided ? `${eN1} dari ${cD} bagian` : `${n1} dari ${d1} bagian`);
  ctx.font = '900 22px system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.fillText(op, bar1X + barW + gap / 2, topBarY + barH / 2 + 8);
  drawBar(bar2X, topBarY, barW, barH, showSubdivided ? cD : d2, showSubdivided ? eN2 : n2, '#2563eb', showSubdivided ? `${n2}/${d2} → ${eN2}/${cD}` : `Pecahan 2: ${n2}/${d2}`, showSubdivided ? `${eN2} dari ${cD} bagian` : `${n2} dari ${d2} bagian`);
  if (step === 1) {
    const bladeProgress = easeOutCubic(clamp(t / 0.75, 0, 1));
    const bladeY = lerp(topBarY - 26, topBarY + barH + 8, bladeProgress);
    [{ bx: bar1X, origD: d1 }, { bx: bar2X, origD: d2 }].forEach(b => {
      const subW = barW / cD;
      const mult = cD / b.origD;
      for (let k = 1; k < cD; k++) {
        if (k % mult !== 0) {
          const lx = b.bx + k * subW;
          ctx.strokeStyle = ROSE_DARK;
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(lx, topBarY - 12);
          ctx.lineTo(lx, Math.min(bladeY, topBarY + barH));
          ctx.stroke();
          ctx.setLineDash([]);
          if (bladeProgress < 1) {
            ctx.fillStyle = ROSE;
            ctx.beginPath();
            ctx.arc(lx, bladeY, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    });
  }
  const resBarW = Math.min(w - marginX * 2, 480);
  const resBarX = (w - resBarW) / 2;
  const resBarY = topBarY + barH + 74;
  const resPartW = resBarW / cD;
  ctx.font = '800 13.5px system-ui, sans-serif';
  ctx.fillStyle = step === 3 ? ROSE_DARK : MUTED;
  ctx.textAlign = 'left';
  ctx.fillText(step >= 2 ? `Batang Hasil (Penyebut ${cD}):` : 'Batang Hasil Penyatuan:', resBarX, resBarY - 10);
  if (step === 3) {
    ctx.textAlign = 'right';
    ctx.fillStyle = ROSE_DARK;
    ctx.fillText(`Total: ${resN}/${cD}${simp}`, resBarX + resBarW, resBarY - 10);
  }
  for (let i = 0; i < cD; i++) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(resBarX + i * resPartW, resBarY, resPartW, barH);
    ctx.strokeStyle = step >= 2 ? INK : '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(resBarX + i * resPartW, resBarY, resPartW, barH);
  }
  if (step >= 2) {
    const flyT = step === 2 ? easeOutBack(clamp(t, 0, 1)) : 1;
    if (op === '+') {
      const srcW1 = barW / cD;
      for (let i = 0; i < eN1; i++) {
        const cx = lerp(bar1X + i * srcW1, resBarX + i * resPartW, flyT);
        const cy = lerp(topBarY, resBarY, flyT);
        const cw = lerp(srcW1, resPartW, flyT);
        ctx.fillStyle = ROSE;
        ctx.fillRect(cx, cy, cw, barH);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx, cy, cw, barH);
      }
      const srcW2 = barW / cD;
      for (let j = 0; j < eN2; j++) {
        const arcLift = Math.sin(clamp(t, 0, 1) * Math.PI) * (step === 2 ? -24 : 0);
        const cx = lerp(bar2X + j * srcW2, resBarX + (eN1 + j) * resPartW, flyT);
        const cy = lerp(topBarY, resBarY, flyT) + arcLift;
        const cw = lerp(srcW2, resPartW, flyT);
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(cx, cy, cw, barH);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx, cy, cw, barH);
      }
    } else {
      for (let i = 0; i < resN; i++) {
        ctx.fillStyle = ROSE;
        ctx.fillRect(resBarX + i * resPartW, resBarY, resPartW, barH);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(resBarX + i * resPartW, resBarY, resPartW, barH);
      }
      if (step === 2) {
        const liftT = easeOutCubic(t);
        for (let k = resN; k < eN1; k++) {
          ctx.save();
          ctx.globalAlpha = 1 - liftT;
          ctx.fillStyle = '#fca5a5';
          ctx.fillRect(resBarX + k * resPartW, resBarY - liftT * 36, resPartW, barH);
          ctx.strokeStyle = ROSE;
          ctx.strokeRect(resBarX + k * resPartW, resBarY - liftT * 36, resPartW, barH);
          ctx.restore();
        }
      }
    }
  }
  if (step === 3 && resN > 0) {
    const shimmerX = resBarX + ((t * 260) % (resN * resPartW + 60)) - 30;
    ctx.save();
    ctx.beginPath();
    ctx.rect(resBarX, resBarY, resN * resPartW, barH);
    ctx.clip();
    const grad = ctx.createLinearGradient(shimmerX - 25, 0, shimmerX + 25, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(resBarX, resBarY, resN * resPartW, barH);
    ctx.restore();
  }
}

function drawDecimalScene(ctx, w, h, data, step, _t) {
  const { val1, val2, op } = data;
  const { c1, c2, cRes, hasCarry } = decimalMath(data);
  const maxBoxes = Math.max(c1, op === '+' ? c1 + c2 : c1);
  const gridCount = maxBoxes > 100 ? 2 : 1;
  const gap = 16;
  const gridSize = gridCount === 2 ? Math.min((w - 56 - gap) / 2, 220) : Math.min(w - 48, 300);
  const cell = gridSize / 10;
  const totalW = gridCount * gridSize + (gridCount - 1) * gap;
  const startX = (w - totalW) / 2;
  const gy = 56;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText(gridCount === 2 ? '2 Grid 10×10 = 2 satuan utuh (tiap kotak 0,01)' : 'Grid 10×10 = 1 satuan utuh (tiap kotak 0,01)', startX, gy - 12);
  const filledUntil = step === 0 ? 0 : step === 1 ? c1 : op === '+' ? c1 + c2 : c1 - c2;
  const shown = clamp(filledUntil, 0, gridCount * 100);
  const carryStart = Math.floor(c1 / 10) * 10;
  for (let gIdx = 0; gIdx < gridCount; gIdx++) {
    const gx = startX + gIdx * (gridSize + gap);
    for (let i = 0; i < 100; i++) {
      const boxIdx = gIdx * 100 + i;
      const row = Math.floor(i / 10);
      const col = i % 10;
      let fill = '#fff';
      if (boxIdx < shown) fill = boxIdx < c1 ? ROSE : '#2563eb';
      if (op === '-' && step >= 2 && boxIdx >= c1 - c2 && boxIdx < c1) fill = '#fee2e2';
      if (step === 2 && op === '+' && hasCarry && boxIdx >= carryStart && boxIdx < carryStart + 10) fill = '#059669';
      ctx.fillStyle = fill;
      ctx.fillRect(gx + col * cell, gy + row * cell, cell, cell);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.strokeRect(gx + col * cell, gy + row * cell, cell, cell);
    }
  }
  ctx.fillStyle = ROSE;
  ctx.fillRect(startX, gy - 30, 12, 12);
  ctx.fillStyle = INK;
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText(`= ${fmtComma(val1)}`, startX + 16, gy - 20);
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(startX + 90, gy - 30, 12, 12);
  ctx.fillStyle = INK;
  ctx.fillText(`= ${fmtComma(val2)}`, startX + 106, gy - 20);
  const resY = gy + gridSize + 34;
  ctx.textAlign = 'center';
  if (step >= 3) {
    ctx.fillStyle = ROSE_DARK;
    ctx.font = '800 18px system-ui, sans-serif';
    ctx.fillText(`${fmtComma(val1)} ${op} ${fmtComma(val2)} = ${fmtComma(cRes / 100)}`, w / 2, resY);
    ctx.fillStyle = MUTED;
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(`${cRes} kotak perseratusan terisi`, w / 2, resY + 20);
  } else if (step === 2 && op === '+' && hasCarry) {
    ctx.fillStyle = '#059669';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('10 kotak hijau menyatu → 1 batang persepuluhan (simpan 1)!', w / 2, resY);
  } else {
    ctx.fillStyle = MUTED;
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(`Terisi: ${shown} dari 100 kotak`, w / 2, resY);
  }
}

export default function BulatPecahanSim() {
  const [module, setModule] = useState('integer');
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [explore, setExplore] = useState(false);
  const [custom, setCustom] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPicked, setQuizPicked] = useState(null);
  const [quizDone, setQuizDone] = useState(false);
  const [exStart, setExStart] = useState('-6');
  const [exDelta, setExDelta] = useState('4');
  const [exFrac, setExFrac] = useState({ n1: '1', d1: '2', n2: '1', d2: '3', op: '+' });
  const [exDec, setExDec] = useState({ v1: '0,45', v2: '0,38', op: '+' });

  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const progressRef = useRef(null);
  const animRef = useRef({ progress: 0, time: 0, last: 0, bubbles: [] });
  const stateRef = useRef({ module, step, playing, speed });
  stateRef.current = { module, step, playing, speed };

  const data = custom || SIM_CURRICULUM[module].presets[presetIdx];
  const quiz = SIM_CURRICULUM[module].quiz;
  const { equation, caption } = simStepInfo(module, data, step);

  const goStep = next => {
    animRef.current.progress = 0;
    setStep(clamp(next, 0, TOTAL_STEPS - 1));
  };
  const switchModule = m => {
    setModule(m); setPresetIdx(0); setCustom(null); setExplore(false);
    setQuizMode(false); setQuizIdx(0); setQuizScore(0); setQuizPicked(null); setQuizDone(false);
    setStep(0); setPlaying(false); animRef.current.progress = 0;
  };
  const selectPreset = idx => {
    setPresetIdx(idx); setCustom(null); setExplore(false);
    setQuizMode(false); setStep(0); setPlaying(false); animRef.current.progress = 0;
  };
  const togglePlay = () => {
    if (!playing && step === TOTAL_STEPS - 1) { goStep(0); setPlaying(true); return; }
    if (!playing && animRef.current.progress >= 0.99 && step < TOTAL_STEPS - 1) { goStep(step + 1); setPlaying(true); return; }
    setPlaying(!playing);
  };
  const applyCustom = () => {
    let next = null;
    if (module === 'integer') {
      const rawStart = parseInt(exStart, 10);
      const rawDelta = parseInt(exDelta, 10);
      if (!Number.isFinite(rawStart) || !Number.isFinite(rawDelta)) return;
      const start = clamp(rawStart, -10, 10);
      const delta = clamp(rawDelta, -10 - start, 10 - start);
      next = { label: 'Angka sendiri', title: `Bilangan Bulat (${start} + ${delta})`, desc: `Posisi awal ${start}, lalu bergerak ${delta >= 0 ? 'naik' : 'turun'} ${Math.abs(delta)}.`, scene: 'ocean', start, delta };
    } else if (module === 'fraction') {
      const n1 = parseInt(exFrac.n1, 10); const d1 = parseInt(exFrac.d1, 10);
      const n2 = parseInt(exFrac.n2, 10); const d2 = parseInt(exFrac.d2, 10);
      if (![n1, d1, n2, d2].every(Number.isFinite) || d1 <= 0 || d2 <= 0 || n1 < 0 || n2 < 0) return;
      if (exFrac.op === '÷' && n2 === 0) return;
      const swap = exFrac.op === '-' && n1 * d2 < n2 * d1;
      const aN = swap ? n2 : n1; const aD = swap ? d2 : d1;
      const bN = swap ? n1 : n2; const bD = swap ? d1 : d2;
      next = { label: 'Pecahan sendiri', title: `Pecahan (${aN}/${aD} ${exFrac.op} ${bN}/${bD})`, desc: `Samakan penyebut ${aN}/${aD} dan ${bN}/${bD} dengan KPK, lalu ${exFrac.op === '+' ? 'satukan' : 'kurangkan'}.`, n1: aN, d1: aD, n2: bN, d2: bD, op: exFrac.op };
    } else {
      const parseDec = s => { const v = parseFloat(String(s).replace(',', '.')); return Number.isFinite(v) ? clamp(v, 0.01, 1.99) : null; };
      let v1 = parseDec(exDec.v1); let v2 = parseDec(exDec.v2);
      if (v1 === null || v2 === null) return;
      if (exDec.op === '-' && v1 < v2) [v1, v2] = [v2, v1];
      if (exDec.op === '+' && v1 + v2 > 2) v2 = Number(Math.max(0.01, 2 - v1).toFixed(2));
      next = { label: 'Desimal sendiri', title: `Desimal (${fmtComma(v1)} ${exDec.op} ${fmtComma(v2)})`, desc: `Luruskan koma, lalu hitung ${fmtComma(v1)} ${exDec.op} ${fmtComma(v2)} pada grid perseratusan.`, val1: v1, val2: v2, op: exDec.op };
    }
    setCustom(next); setStep(0); setPlaying(true); animRef.current.progress = 0;
  };
  const startQuiz = () => { setQuizMode(true); setQuizIdx(0); setQuizScore(0); setQuizPicked(null); setQuizDone(false); setPlaying(false); };
  const pickQuiz = i => {
    if (quizPicked !== null) return;
    setQuizPicked(i);
    if (i === quiz[quizIdx].answer) setQuizScore(s => s + 1);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.getContext !== 'function') return undefined;
    if (typeof requestAnimationFrame !== 'function') return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    const loop = ts => {
      const anim = animRef.current;
      const dt = anim.last ? Math.min(0.05, (ts - anim.last) / 1000) : 0.016;
      anim.last = ts;
      anim.time += dt;
      const st = stateRef.current;
      if (st.playing) {
        anim.progress += (dt * st.speed) / 1.4;
        if (anim.progress >= 1) {
          anim.progress = 0;
          if (st.step < TOTAL_STEPS - 1) setStep(s => Math.min(s + 1, TOTAL_STEPS - 1));
          else setPlaying(false);
        }
      }
      const wrap = wrapRef.current;
      if (wrap && wrap.clientWidth > 0) {
        const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
        const cw = wrap.clientWidth;
        const ch = 370;
        if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
          canvas.width = Math.round(cw * dpr);
          canvas.height = Math.round(ch * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#f5efef';
        ctx.fillRect(0, 0, cw, ch);
        const t = easeInOutCubic(clamp(anim.progress, 0, 1));
        if (st.module === 'integer') {
          if (Math.random() < 0.06 && anim.bubbles.length < 14) anim.bubbles.push({ x: 30 + Math.random() * (cw - 60), y: 300 + Math.random() * 40, r: 2 + Math.random() * 3.5, vy: 22 + Math.random() * 26, wobble: Math.random() * Math.PI * 2, alpha: 0.7 });
          anim.bubbles = anim.bubbles.filter(b => (b.y -= b.vy * dt) > 130);
          drawIntegerScene(ctx, cw, ch, data, st.step, t, anim.bubbles);
        } else if (st.module === 'fraction') drawFractionScene(ctx, cw, ch, data, st.step, t);
        else drawDecimalScene(ctx, cw, ch, data, st.step, t);
        if (progressRef.current) progressRef.current.style.width = `${(st.step * 1 + clamp(anim.progress, 0, 1)) / TOTAL_STEPS * 100}%`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // data sengaja tidak di-dependency: digambar dari nilai terbaru lewat closure tiap render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module, presetIdx, custom]);

  return (
    <section className="learn-animation bpsim" aria-label="Simulasi interaktif">
      <h3>Simulasi Interaktif: {data.title}</h3>
      <p className="learn-animation-story">{data.desc}</p>
      <div className="bpsim-tabs" role="tablist" aria-label="Pilih topik">
        {SIM_MODULES.map(m => (
          <button key={m.id} type="button" role="tab" aria-selected={module === m.id} className={`bpsim-tab${module === m.id ? ' active' : ''}`} onClick={() => switchModule(m.id)}>
            <span className="bpsim-tab-dot" />{m.title}
          </button>
        ))}
      </div>
      <div className="bpsim-preset-row">
        <select aria-label="Pilih skenario" value={custom ? -1 : presetIdx} onChange={e => selectPreset(parseInt(e.target.value, 10))}>
          {SIM_CURRICULUM[module].presets.map((p, i) => <option key={i} value={i}>{p.label}</option>)}
          {custom && <option value={-1}>Angka sendiri</option>}
        </select>
        <button type="button" className="ba-button outline" onClick={() => setExplore(!explore)}>{explore ? 'Tutup' : 'Coba Sendiri'}</button>
        <button type="button" className="ba-button outline" onClick={startQuiz}>Kuis Mini</button>
      </div>
      {explore && (
        <div className="bpsim-explore">
          <strong>Eksplorasi Angka Sendiri</strong>
          {module === 'integer' && <div className="bpsim-explore-inputs">
            <label>Posisi awal <input type="number" value={exStart} onChange={e => setExStart(e.target.value)} /></label>
            <label>Bergerak <input type="number" value={exDelta} onChange={e => setExDelta(e.target.value)} /></label>
          </div>}
          {module === 'fraction' && <div className="bpsim-explore-inputs">
            <label>Pecahan 1 <span><input type="number" value={exFrac.n1} onChange={e => setExFrac({ ...exFrac, n1: e.target.value })} /> / <input type="number" value={exFrac.d1} onChange={e => setExFrac({ ...exFrac, d1: e.target.value })} /></span></label>
            <label>Operasi <select value={exFrac.op} onChange={e => setExFrac({ ...exFrac, op: e.target.value })}><option value="+">+</option><option value="-">-</option><option value="×">×</option><option value="÷">÷</option></select></label>
            <label>Pecahan 2 <span><input type="number" value={exFrac.n2} onChange={e => setExFrac({ ...exFrac, n2: e.target.value })} /> / <input type="number" value={exFrac.d2} onChange={e => setExFrac({ ...exFrac, d2: e.target.value })} /></span></label>
          </div>}
          {module === 'decimal' && <div className="bpsim-explore-inputs">
            <label>Bilangan 1 <input value={exDec.v1} onChange={e => setExDec({ ...exDec, v1: e.target.value })} /></label>
            <label>Operasi <select value={exDec.op} onChange={e => setExDec({ ...exDec, op: e.target.value })}><option value="+">+</option><option value="-">-</option></select></label>
            <label>Bilangan 2 <input value={exDec.v2} onChange={e => setExDec({ ...exDec, v2: e.target.value })} /></label>
          </div>}
          <button type="button" className="ba-button primary" onClick={applyCustom}>Terapkan & Putar</button>
        </div>
      )}
      {quizMode ? (
        <div className="bpsim-quiz" aria-label="Kuis Mini">
          {quizDone ? (
            <div className="bpsim-quiz-done">
              <strong>Skor Kuis Mini: {quizScore}/{quiz.length}</strong>
              <p>{quizScore === quiz.length ? 'Sempurna! Semua benar.' : quizScore >= 2 ? 'Hebat! Sedikit lagi sempurna.' : 'Belum lulus. Coba putar lagi simulasinya, lalu ulangi kuisnya.'}</p>
              <div className="learn-animation-controls">
                <button type="button" className="ba-button primary" onClick={startQuiz}>Ulangi Kuis</button>
                <button type="button" className="ba-button outline" onClick={() => setQuizMode(false)}>Kembali ke Simulasi</button>
              </div>
            </div>
          ) : (
            <>
              <p className="bpsim-quiz-count">Kuis Mini · Soal {quizIdx + 1} dari {quiz.length} · Skor {quizScore}</p>
              <p><strong>{quiz[quizIdx].q}</strong></p>
              <div className="learn-options">
                {quiz[quizIdx].options.map((opt, i) => {
                  let cls = 'learn-option';
                  if (quizPicked !== null) {
                    if (i === quiz[quizIdx].answer) cls += ' correct';
                    else if (i === quizPicked) cls += ' wrong';
                  } else if (i === quizPicked) cls += ' selected';
                  return <button type="button" key={i} className={cls} disabled={quizPicked !== null} onClick={() => pickQuiz(i)}><span>{String.fromCharCode(65 + i)}</span>{opt}</button>;
                })}
              </div>
              {quizPicked !== null && (
                <div className={`learn-feedback ${quizPicked === quiz[quizIdx].answer ? 'good' : 'bad'}`}>
                  <p><strong>{quizPicked === quiz[quizIdx].answer ? 'Benar!' : 'Belum tepat.'}</strong> {quiz[quizIdx].explain}</p>
                  <button type="button" className="ba-button primary" onClick={() => {
                    if (quizIdx + 1 >= quiz.length) setQuizDone(true);
                    else { setQuizIdx(quizIdx + 1); setQuizPicked(null); }
                  }}>{quizIdx + 1 >= quiz.length ? 'Lihat skor' : 'Soal berikutnya'} →</button>
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <>
          <div className="bpsim-stage" ref={wrapRef}>
            <div className="bpsim-equation"><span>Persamaan:</span><strong>{equation}</strong></div>
            <canvas ref={canvasRef} className="bpsim-canvas" aria-label={caption} />
            <div className="bpsim-progress"><div ref={progressRef} className="bpsim-progress-fill" /></div>
          </div>
          <p className="learn-animation-caption"><strong>{`Langkah ${step + 1} dari ${TOTAL_STEPS}: `}</strong>{caption}</p>
          <div className="learn-animation-controls">
            {playing ? (
              <button type="button" className="ba-button outline" onClick={togglePlay}><Icon name="pause" size={16} /> Jeda</button>
            ) : (
              <button type="button" className="ba-button primary" onClick={togglePlay}><Icon name="play" size={16} /> {step === TOTAL_STEPS - 1 ? 'Putar lagi' : 'Putar'}</button>
            )}
            <button type="button" className="ba-button outline" onClick={() => { goStep(step - 1); setPlaying(false); }} aria-label="Langkah sebelumnya"><Icon name="back" size={16} /></button>
            <button type="button" className="ba-button outline" onClick={() => { goStep(step + 1 === TOTAL_STEPS ? 0 : step + 1); setPlaying(false); }}>Lanjut</button>
            <button type="button" className="ba-button outline" onClick={() => { goStep(0); setPlaying(true); }}><Icon name="refresh" size={16} /> Ulangi</button>
            <span className="bpsim-speed" role="group" aria-label="Kecepatan">
              {[0.75, 1, 1.5].map(s => (
                <button key={s} type="button" className={`bpsim-speed-btn${speed === s ? ' selected' : ''}`} onClick={() => setSpeed(s)}>{s}x</button>
              ))}
            </span>
          </div>
          <div className="learn-animation-dots" role="group" aria-label="Pindah langkah">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => (
              <button key={i} type="button" aria-label={`Langkah ${i + 1}`} className={`learn-animation-dot${i === step ? ' selected' : ''}`} onClick={() => { goStep(i); setPlaying(false); }} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
