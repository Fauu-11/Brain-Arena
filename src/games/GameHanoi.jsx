import React, { useEffect } from 'react';
import { ExtraFrame, finish, initial, rotStyle, useExtra } from './extraShared.jsx';
import { currentUniversityVariant, revealWindow } from '../utils/universityGameplay.js';
import { hanoiMove, hanoiSolution } from '../utils/newGames2.js';

const HANOI_STYLES = `
.hanoi-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 720px;
  width: 100%;
  margin: 14px auto;
}

/* Info Bar di Atas Papan */
.hanoi-meta-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.hanoi-meta-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: 0.8rem;
  font-weight: 600;
  color: #475569;
}

.hanoi-meta-chip.is-warning {
  background: #fef2f2;
  border-color: #fecaca;
  color: #b91c1c;
}

/* Pembungkus Papan & Alas Kayu */
.hanoi-board-wrap {
  width: 100%;
  box-sizing: border-box;
  padding: 18px 16px 14px;
  border-radius: 18px;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1.5px solid #e2e8f0;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
}

.hanoi-board-wrap .hanoi-board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  align-items: end;
  margin: 0;
}

/* Tombol Tiang */
.hanoi-board-wrap .hanoi-peg-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  padding: 10px 6px 6px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.72);
  border: 2px solid transparent;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.hanoi-board-wrap .hanoi-peg-btn:hover {
  background: #ffffff;
  border-color: #cbd5e1;
}

.hanoi-board-wrap .hanoi-peg-btn.selected {
  background: #eff6ff;
  border-color: #3b82f6;
}

.hanoi-board-wrap .hanoi-peg-btn.is-valid-target {
  background: #f0fdf4;
  border-color: #4ade80;
  border-style: dashed;
}

.hanoi-board-wrap .hanoi-peg-btn.is-invalid-target {
  background: #fef2f2;
  border-color: #fca5a5;
  opacity: 0.88;
}

/* Status kecil di puncak tiang */
.hanoi-peg-status {
  min-height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin-bottom: 6px;
  padding: 2px 8px;
  border-radius: 999px;
  color: #64748b;
}

.hanoi-peg-btn.selected .hanoi-peg-status {
  background: #dbeafe;
  color: #1d4ed8;
}

.hanoi-peg-btn.is-valid-target .hanoi-peg-status {
  background: #dcfce7;
  color: #15803d;
}

.hanoi-peg-btn.is-invalid-target .hanoi-peg-status {
  background: #fee2e2;
  color: #b91c1c;
}

.hanoi-peg-btn.is-goal:not(.selected):not(.is-valid-target):not(.is-invalid-target) .hanoi-peg-status {
  background: #fef3c7;
  color: #b45309;
}

/* Area Tiang & Tumpukan Cakram */
.hanoi-board-wrap .hanoi-peg {
  position: relative;
  width: 100%;
  height: calc(var(--disks, 4) * 28px + 48px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: 4px;
  border-bottom: 6px solid #78350f;
  border-radius: 4px;
  box-sizing: border-box;
}

/* Batang tiang vertikal */
.hanoi-rod {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: calc(100% - 14px);
  border-radius: 6px 6px 0 0;
  background: linear-gradient(90deg, #94a3b8 0%, #cbd5e1 45%, #64748b 100%);
  box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.4);
  z-index: 1;
}

.hanoi-peg-btn.is-goal .hanoi-rod {
  background: linear-gradient(90deg, #d97706 0%, #fbbf24 45%, #b45309 100%);
}

/* Tumpukan Cakram */
.hanoi-disk-stack {
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.hanoi-disk {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1.5px solid;
  border-bottom-width: 3px;
  color: #ffffff;
  font-style: normal;
  font-size: 0.78rem;
  font-weight: 800;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  box-shadow: 0 2px 4px rgba(15, 23, 42, 0.18);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
}

/* Cakram teratas terangkat saat tiang dipilih */
.hanoi-disk.is-floating {
  transform: translateY(-18px) scale(1.04);
  box-shadow: 0 10px 18px rgba(37, 99, 235, 0.32);
}

/* Alas Kayu Panggung */
.hanoi-base-plank {
  width: 100%;
  height: 12px;
  margin-top: 6px;
  border-radius: 8px;
  background: linear-gradient(180deg, #92400e 0%, #78350f 100%);
  border-bottom: 3px solid #451a03;
  box-shadow: 0 3px 6px rgba(69, 26, 3, 0.25);
}

/* Label Tiang di bawah alas tiang */
.hanoi-peg-label {
  margin-top: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #334155;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.hanoi-peg-label kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: #e2e8f0;
  border: 1px solid #cbd5e1;
  font-family: inherit;
  font-size: 0.7rem;
  color: #1e293b;
}

/* Pesan Peringatan */
.hanoi-alert {
  margin: 4px auto 0;
  max-width: 560px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 520px) {
  .hanoi-board-wrap {
    padding: 12px 8px 10px;
  }

  .hanoi-board-wrap .hanoi-board {
    gap: 6px;
  }

  .hanoi-peg-status {
    font-size: 0.64rem;
    padding: 2px 5px;
  }

  .hanoi-disk {
    height: 21px;
    font-size: 0.72rem;
  }

  .hanoi-peg-label {
    font-size: 0.74rem;
  }
}
`;

const HANOI_DISK_COLORS = [
  { bg: 'linear-gradient(180deg, #f87171 0%, #dc2626 100%)', border: '#991b1b' },
  { bg: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)', border: '#9a3412' },
  { bg: 'linear-gradient(180deg, #facc15 0%, #ca8a04 100%)', border: '#854d0e' },
  { bg: 'linear-gradient(180deg, #4ade80 0%, #16a34a 100%)', border: '#166534' },
  { bg: 'linear-gradient(180deg, #60a5fa 0%, #2563eb 100%)', border: '#1e40af' },
  { bg: 'linear-gradient(180deg, #c084fc 0%, #7c3aed 100%)', border: '#5b21b6' },
  { bg: 'linear-gradient(180deg, #f472b6 0%, #db2777 100%)', border: '#9d174d' },
];

export function GameHanoi(props) {
  const g = useExtra('hanoi');
  const { config, data, setData, challenge, copy } = g;

  const variant = currentUniversityVariant('hanoi');
  const optimalMoves = hanoiSolution(config.disks).length;

  const start = () => {
    const disks = config.disks;
    setData({
      ...initial(),
      phase: 'playing',
      pegs: [Array.from({ length: disks }, (_, i) => disks - i), [], []],
      moves: 0,
      selectedPeg: null,
      budget: variant === 'limited-hanoi' ? hanoiSolution(disks).length + 5 : null,
      message: '',
    });
  };

  const tap = (peg) => {
    if (data.phase !== 'playing') return;
    if (data.selectedPeg === null) {
      if (data.pegs[peg].length) setData({ ...data, selectedPeg: peg, message: '' });
      return;
    }
    const from = data.selectedPeg;
    if (from === peg) {
      setData({ ...data, selectedPeg: null, message: '' });
      return;
    }
    const next = hanoiMove(data.pegs, from, peg);
    if (!next) {
      if (variant === 'perfect-hanoi') {
        setData(
          finish(
            { ...data, selectedPeg: null },
            'loss',
            copy('Cakram besar tidak boleh di atas yang kecil.', 'A larger disk cannot rest on a smaller one.')
          )
        );
      } else {
        setData({
          ...data,
          selectedPeg: null,
          message: copy(
            'Langkah tidak sah: cakram besar tidak boleh di atas yang kecil.',
            'Illegal move: a larger disk cannot rest on a smaller one.'
          ),
        });
      }
      return;
    }

    const moves = data.moves + 1;
    const nextData = { ...data, pegs: next, moves, selectedPeg: null, message: '' };
    setData(
      next[2].length === config.disks
        ? finish(nextData, 'completed', copy(`Menara selesai dalam ${moves} langkah.`, `Tower finished in ${moves} moves.`))
        : data.budget && moves >= data.budget
          ? finish(nextData, 'loss', copy('Batas langkah tercapai.', 'Move limit reached.'))
          : nextData
    );
  };

  // Pintasan keyboard tombol 1, 2, 3 untuk memilih/menjatuhkan cakram pada tiang
  useEffect(() => {
    if (data.phase !== 'playing') return;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      if (e.key === '1' || e.key === '2' || e.key === '3') {
        e.preventDefault();
        tap(Number(e.key) - 1);
      } else if (e.key === 'Escape' && data.selectedPeg !== null) {
        setData((old) => ({ ...old, selectedPeg: null }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const sizesVisible = challenge.id !== 'hidden-hanoi' || revealWindow(challenge.seconds, 6, 20, 3);

  // Tentukan cakram yang sedang diangkat & validitas tujuan tiap tiang
  const selectedTopDisk =
    data.selectedPeg !== null && data.pegs?.[data.selectedPeg]?.length
      ? data.pegs[data.selectedPeg][data.pegs[data.selectedPeg].length - 1]
      : null;

  const getPegDropState = (pegIndex) => {
    if (!sizesVisible || selectedTopDisk === null || data.selectedPeg === pegIndex) return '';
    const targetStack = data.pegs?.[pegIndex] || [];
    const targetTop = targetStack.length ? targetStack[targetStack.length - 1] : Infinity;
    return selectedTopDisk < targetTop ? 'is-valid-target' : 'is-invalid-target';
  };

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.pegs
          ? [
              {
                label: copy('Langkah', 'Moves'),
                value: data.budget ? `${data.moves}/${data.budget}` : `${data.moves} (min ${optimalMoves})`,
              },
            ]
          : []
      }
    >
      <style>{HANOI_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Ketuk tiang asal lalu tiang tujuan. Cakram besar tidak boleh di atas yang kecil. Pindahkan semua ke tiang ketiga.',
          'Tap a source peg, then a destination peg. A larger disk cannot rest on a smaller one. Move everything to the third peg.'
        )}
      </p>

      {data.pegs && (
        <div className="hanoi-stage">
          {/* Bar Info Mode & Panduan Cepat */}
          <div className="hanoi-meta-bar">
            <span className="hanoi-meta-chip">
              {copy(`Target optimal: ${optimalMoves} langkah`, `Optimal target: ${optimalMoves} moves`)}
            </span>
            {variant === 'perfect-hanoi' && (
              <span className="hanoi-meta-chip is-warning">
                {copy('Mode Sempurna: 1 langkah salah = gagal', 'Perfect Mode: 1 illegal move = loss')}
              </span>
            )}
            <span className="hanoi-meta-chip">
              {copy('Keyboard: tekan 1 / 2 / 3', 'Keyboard: press 1 / 2 / 3')}
            </span>
          </div>

          {/* Papan Utama 3 Tiang */}
          <div className="hanoi-board-wrap" style={rotStyle(challenge)}>
            <div className="hanoi-board" style={{ '--disks': config.disks }}>
              {data.pegs.map((pegDisks, p) => {
                const isSelected = data.selectedPeg === p;
                const dropState = getPegDropState(p);
                const isGoalPeg = p === 2;

                return (
                  <button
                    type="button"
                    key={p}
                    data-hanoi-peg={p}
                    className={`hanoi-peg-btn ${isSelected ? 'selected' : ''} ${dropState} ${isGoalPeg ? 'is-goal' : ''}`}
                    aria-label={copy(
                      `Tiang ${p + 1}${isGoalPeg ? ' (Tujuan)' : ''}: ${pegDisks.length} cakram`,
                      `Peg ${p + 1}${isGoalPeg ? ' (Goal)' : ''}: ${pegDisks.length} disks`
                    )}
                    onClick={() => tap(p)}
                  >
                    {/* Badge Indikator Status di Atas Tiang */}
                    <span className="hanoi-peg-status" aria-hidden="true">
                      {isSelected
                        ? copy('Terangkat', 'Selected')
                        : dropState === 'is-valid-target'
                          ? copy('↓ Letakkan', '↓ Drop here')
                          : dropState === 'is-invalid-target'
                            ? copy('✕ Terlalu besar', '✕ Too large')
                            : isGoalPeg
                              ? copy('★ Tujuan', '★ Goal')
                              : ''}
                    </span>

                    {/* Area Batang Tiang & Tumpukan Cakram */}
                    <span className="hanoi-peg">
                      <span className="hanoi-rod" aria-hidden="true" />
                      <span className="hanoi-disk-stack">
                        {[...pegDisks].reverse().map((disk, idx) => {
                          const isTopDisk = idx === 0;
                          const isFloating = isSelected && isTopDisk;
                          const palette = HANOI_DISK_COLORS[(disk - 1) % HANOI_DISK_COLORS.length];
                          const widthPct = Math.round(24 + (disk / config.disks) * 68);

                          return (
                            <i
                              key={disk}
                              className={`hanoi-disk ${isFloating ? 'is-floating' : ''}`}
                              style={{
                                width: `${widthPct}%`,
                                background: palette.bg,
                                borderColor: palette.border,
                              }}
                            >
                              {sizesVisible ? disk : '?'}
                            </i>
                          );
                        })}
                      </span>
                    </span>

                    {/* Label Alas Tiang */}
                    <small className="hanoi-peg-label">
                      <kbd>{p + 1}</kbd> {copy('Tiang', 'Peg')} {p + 1}
                    </small>
                  </button>
                );
              })}
            </div>
            <div className="hanoi-base-plank" aria-hidden="true" />
          </div>
        </div>
      )}

      {data.message && (
        <p className="hanoi-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameHanoi;
