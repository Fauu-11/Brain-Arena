import React, { useEffect, useMemo } from 'react';
import { ExtraFrame, finish, initial, useExtra } from './extraShared.jsx';
import { useBoardSizing } from '../hooks/useBoardSizing.js';
import { useUniversityEvent } from '../hooks/useUniversityGameplay.js';
import { revealWindow } from '../utils/universityGameplay.js';
import { makeSlitherlink, rotateSlitherlink, slitherValid } from '../utils/slitherlink.js';

const SLITHERLINK_STYLES = `
.sl-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 660px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD ATURAN & VARIASI UNIVERSITAS ────────────────────────────────────── */
.sl-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sl-rules-bar,
.sl-variant-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 7px;
}

.sl-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #f8fafc);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #475569);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.sl-chip.is-ok {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.sl-chip.is-pending {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.sl-chip.is-error {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.sl-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

/* ─── KONTROL MODE GARIS / SILANG ─────────────────────────────────────────── */
.sl-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.sl-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: 11px;
  border: 1.5px solid var(--uw-border, #cbd5e1);
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: var(--uw-text, #1e293b);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sl-mode-btn:hover {
  transform: translateY(-1px);
}

.sl-mode-btn:active {
  transform: translateY(1px);
  border-bottom-width: 1.5px;
}

.sl-mode-btn.mode-line[aria-pressed='true'] {
  background: #2563eb;
  border-color: #1d4ed8;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28);
}

.sl-mode-btn.mode-cross[aria-pressed='true'] {
  background: #dc2626;
  border-color: #b91c1c;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);
}

.sl-mode-glyph {
  font-size: 1rem;
  font-weight: 900;
  line-height: 1;
}

/* ─── WADAH & PAPAN SVG SLITHERLINK ───────────────────────────────────────── */
.sl-board-shell {
  max-width: 100%;
  overflow: auto;
  padding: 14px;
  border-radius: 20px;
  background: linear-gradient(165deg, #f8fafc 0%, #eef2f6 100%);
  border: 2px solid #cbd5e1;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.1);
  outline: none;
  box-sizing: border-box;
}

.sl-board-shell:focus-visible {
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.35), 0 10px 26px rgba(15, 23, 42, 0.1);
}

.slither-board {
  display: block;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 14px;
  border: 1.5px solid #e2e8f0;
  user-select: none;
  touch-action: manipulation;
}

/* Angka Petunjuk di Tengah Petak */
.slither-clue {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 20px;
  font-weight: 800;
  fill: #1e293b;
  pointer-events: none;
  transition: fill 0.15s ease;
}

.slither-clue.is-matched {
  fill: #16a34a;
}

.slither-clue.is-over {
  fill: #dc2626;
}

.slither-clue.is-hidden {
  fill: #94a3b8;
}

/* Latar Petak Halus saat Angka Cocok / Kelebihan */
.slither-cell-bg {
  fill: transparent;
  pointer-events: none;
  transition: fill 0.16s ease;
}

.slither-cell-bg.is-matched {
  fill: rgba(16, 185, 129, 0.08);
}

.slither-cell-bg.is-over {
  fill: rgba(239, 68, 68, 0.1);
}

/* Sisi Interaktif */
.slither-edge-group {
  cursor: pointer;
  outline: none;
}

.slither-edge-group[aria-disabled='true'] {
  cursor: default;
}

.slither-guide {
  stroke: #e2e8f0;
  stroke-width: 1.5;
  stroke-dasharray: 3 4;
  stroke-linecap: round;
  pointer-events: none;
  transition: stroke 0.12s ease, stroke-width 0.12s ease;
}

.slither-edge-group:not([aria-disabled='true']):hover .slither-guide,
.slither-edge-group:not([aria-disabled='true']):focus-visible .slither-guide {
  stroke: #93c5fd;
  stroke-width: 4;
  stroke-dasharray: none;
}

.slither-hit {
  stroke: transparent;
  stroke-width: 20;
  stroke-linecap: round;
}

/* Garis Terpasang */
.slither-line {
  stroke: #2563eb;
  stroke-width: 4.5;
  stroke-linecap: round;
  pointer-events: none;
  transition: stroke 0.14s ease, stroke-width 0.14s ease;
}

.slither-line.fixed {
  stroke: #0f172a;
  stroke-width: 5.5;
}

.slither-line.is-branch-edge {
  stroke: #dc2626;
}

/* Tanda Silang (X) */
.slither-cross {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 16px;
  font-weight: 800;
  fill: #ef4444;
  pointer-events: none;
}

.slither-cross.fixed {
  fill: #94a3b8;
  font-size: 15px;
}

/* Titik Sudut (Vertex Dots) */
.slither-dot {
  fill: #475569;
  pointer-events: none;
  transition: fill 0.14s ease, r 0.14s ease;
}

.slither-dot.is-clean {
  fill: #1d4ed8;
}

.slither-dot.is-open {
  fill: #f59e0b;
}

.slither-dot.is-branch {
  fill: #dc2626;
}

.slither-dot-ring {
  fill: none;
  stroke: rgba(220, 38, 38, 0.35);
  stroke-width: 4;
  pointer-events: none;
}

/* ─── AKSI BAWAH & PANDUAN ────────────────────────────────────────────────── */
.sl-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.sl-actions .ba-button {
  min-width: 145px;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 800;
}

.sl-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.sl-alert {
  margin: 6px auto 0;
  max-width: 540px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 480px) {
  .sl-board-shell {
    padding: 8px;
    border-radius: 16px;
  }

  .sl-actions .ba-button {
    flex: 1;
  }
}
`;

export function GameSlitherlink(props) {
  const g = useExtra('slitherlink');
  const { config, data, setData, challenge, copy, random } = g;

  const start = () => {
    const puzzle = makeSlitherlink(config, random);
    setData({
      ...initial(),
      phase: 'playing',
      puzzle,
      marks: puzzle.fixed.map((v) => (v === 1 ? 1 : v === 0 ? 2 : 0)),
      ink: 'line',
      moves: 0,
    });
  };

  const sizing = useBoardSizing(config.size, { min: 44, max: 64, gutter: 32 });
  const cell = sizing.cell;
  const margin = 22;
  const width = config.size * cell + margin * 2;
  const visible = challenge.id !== 'fading-loop-clues' || revealWindow(challenge.seconds, 12, 20, 4);
  const isPermanent = challenge.id === 'permanent-loop';
  const rotateCountdown = challenge.id === 'rotating-loop' ? 20 - (challenge.seconds % 20) : null;

  useUniversityEvent(challenge, 'rotating-loop', 20, data.phase === 'playing', () =>
    setData((old) => ({ ...old, ...rotateSlitherlink(old.puzzle, old.marks) }))
  );

  // Pintasan keyboard: 1/L = Garis, 2/X = Silang (×)
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;
      if (e.key === '1' || e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setData((old) => ({ ...old, ink: 'line' }));
      } else if (e.key === '2' || e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        setData((old) => ({ ...old, ink: 'cross' }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, setData]);

  const mark = (index, ink = data.ink) => {
    if (data.phase !== 'playing' || data.puzzle.fixed[index] >= 0 || (isPermanent && data.marks[index] === 1)) return;
    const value = ink === 'line' ? 1 : 2;
    setData({
      ...data,
      marks: data.marks.map((old, i) => (i === index ? (old === value ? 0 : value) : old)),
      moves: data.moves + 1,
      message: '',
    });
  };

  const clearEditable = () => {
    if (data.phase !== 'playing' || !data.puzzle || isPermanent) return;
    setData({
      ...data,
      marks: data.puzzle.fixed.map((v) => (v === 1 ? 1 : v === 0 ? 2 : 0)),
      message: '',
    });
  };

  const check = () =>
    setData(
      slitherValid(data.puzzle, data.marks)
        ? finish(
            data,
            'completed',
            copy('Satu lingkaran utuh sesuai seluruh petunjuk.', 'One complete loop matches every clue.')
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa petunjuk, cabang, dan lingkaran yang terpisah.',
              'Not solved. Check clues, branches and disconnected loops.'
            ),
          }
    );

  const position = (vertex) => [
    margin + (vertex % (config.size + 1)) * cell,
    margin + Math.floor(vertex / (config.size + 1)) * cell,
  ];

  // Analisis aturan Slitherlink secara langsung: derajat simpul, jumlah sisi tiap petak, & keutuhan lingkaran
  const analysis = useMemo(() => {
    const empty = {
      vertexDegrees: [],
      cellLineCounts: [],
      branchVertices: new Set(),
      branchEdges: new Set(),
      matchedClues: 0,
      overClues: 0,
      totalClues: 0,
      hasLines: false,
      isSingleClosedLoop: false,
    };
    if (!data.puzzle?.topology || !data.marks) return empty;

    const { vertices, edges } = data.puzzle.topology;
    const marks = data.marks;
    const n = config.size;
    const stride = n + 1;

    const vertexDegrees = Array(vertices.length).fill(0);
    const adj = Array.from({ length: vertices.length }, () => []);
    const cellLineCounts = Array(n * n).fill(0);
    let lineCount = 0;

    edges.forEach(([a, b], idx) => {
      if (marks[idx] !== 1) return;
      lineCount++;
      vertexDegrees[a]++;
      vertexDegrees[b]++;
      adj[a].push(b);
      adj[b].push(a);

      const ra = Math.floor(a / stride);
      const ca = a % stride;
      const rb = Math.floor(b / stride);
      const cb = b % stride;

      if (ra === rb) {
        const c = Math.min(ca, cb);
        if (ra > 0) cellLineCounts[(ra - 1) * n + c]++;
        if (ra < n) cellLineCounts[ra * n + c]++;
      } else if (ca === cb) {
        const r = Math.min(ra, rb);
        if (ca > 0) cellLineCounts[r * n + (ca - 1)]++;
        if (ca < n) cellLineCounts[r * n + ca]++;
      }
    });

    const branchVertices = new Set();
    const activeVertices = [];
    let allDegreeTwo = lineCount > 0;

    vertexDegrees.forEach((deg, vIdx) => {
      if (deg > 2) {
        branchVertices.add(vIdx);
        allDegreeTwo = false;
      } else if (deg === 1) {
        allDegreeTwo = false;
      }
      if (deg > 0) activeVertices.push(vIdx);
    });

    const branchEdges = new Set();
    if (branchVertices.size > 0) {
      edges.forEach(([a, b], idx) => {
        if (marks[idx] === 1 && (branchVertices.has(a) || branchVertices.has(b))) {
          branchEdges.add(idx);
        }
      });
    }

    let isSingleClosedLoop = false;
    if (allDegreeTwo && activeVertices.length > 0) {
      const visited = new Set([activeVertices[0]]);
      const queue = [activeVertices[0]];
      while (queue.length) {
        const cur = queue.shift();
        for (const nb of adj[cur]) {
          if (!visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
          }
        }
      }
      isSingleClosedLoop = visited.size === activeVertices.length;
    }

    let matchedClues = 0;
    let overClues = 0;
    let totalClues = 0;
    data.puzzle.clues.forEach((clue, i) => {
      if (clue === null) return;
      totalClues++;
      if (cellLineCounts[i] === clue) matchedClues++;
      else if (cellLineCounts[i] > clue) overClues++;
    });

    return {
      vertexDegrees,
      cellLineCounts,
      branchVertices,
      branchEdges,
      matchedClues,
      overClues,
      totalClues,
      hasLines: lineCount > 0,
      isSingleClosedLoop,
    };
  }, [data.puzzle, data.marks, config.size]);

  const drawnLinesCount = data.marks ? data.marks.filter((v) => v === 1).length : 0;

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={
        data.marks
          ? [
              { label: copy('Garis', 'Lines'), value: drawnLinesCount },
              { label: copy('Langkah', 'Moves'), value: data.moves },
            ]
          : []
      }
    >
      <style>{SLITHERLINK_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Buat satu lingkaran utuh tanpa cabang. Angka menunjukkan banyak sisi bergaris di sekeliling petak. Garis gelap dan tanda × abu-abu terkunci.',
          'Make one continuous loop without branches. Numbers count the drawn sides around each cell. Dark lines and gray × marks are locked.'
        )}
      </p>

      {data.puzzle && (
        <div className="sl-stage">
          {/* HUD Status 3 Aturan & Variasi Universitas */}
          <div className="sl-hud">
            <div className="sl-rules-bar" aria-label={copy('Status aturan Slitherlink', 'Slitherlink rules status')}>
              <span
                className={`sl-chip ${
                  !visible
                    ? ''
                    : analysis.overClues > 0
                      ? 'is-error'
                      : analysis.matchedClues === analysis.totalClues && analysis.totalClues > 0
                        ? 'is-ok'
                        : 'is-pending'
                }`}
              >
                {!visible
                  ? copy('Petunjuk: ?', 'Clues: ?')
                  : analysis.overClues > 0
                    ? copy(`✕ Kelebihan sisi (${analysis.overClues})`, `✕ Clue exceeded (${analysis.overClues})`)
                    : copy(
                        `Petunjuk: ${analysis.matchedClues}/${analysis.totalClues}`,
                        `Clues: ${analysis.matchedClues}/${analysis.totalClues}`
                      )}
              </span>

              <span className={`sl-chip ${analysis.branchVertices.size > 0 ? 'is-error' : 'is-ok'}`}>
                {analysis.branchVertices.size > 0
                  ? copy('✕ Ada cabang', '✕ Branch detected')
                  : copy('✓ Tanpa cabang', '✓ No branches')}
              </span>

              <span
                className={`sl-chip ${
                  analysis.isSingleClosedLoop ? 'is-ok' : analysis.hasLines ? 'is-pending' : ''
                }`}
              >
                {analysis.isSingleClosedLoop
                  ? copy('✓ 1 Lingkaran utuh', '✓ 1 Closed loop')
                  : copy('◌ Lingkaran belum utuh', '◌ Loop incomplete')}
              </span>
            </div>

            {(isPermanent || challenge.id === 'fading-loop-clues' || rotateCountdown !== null) && (
              <div className="sl-variant-bar">
                {isPermanent && (
                  <span className="sl-chip is-error">
                    {copy('⚠ Garis Permanen: garis terkunci', '⚠ Permanent Loop: lines lock')}
                  </span>
                )}
                {challenge.id === 'fading-loop-clues' && (
                  <span className={`sl-chip ${visible ? 'is-info' : 'is-pending'}`}>
                    {visible
                      ? copy('👁 Petunjuk terlihat', '👁 Clues visible')
                      : copy('◌ Petunjuk disembunyikan', '◌ Clues hidden')}
                  </span>
                )}
                {rotateCountdown !== null && (
                  <span className={`sl-chip ${rotateCountdown <= 5 ? 'is-error' : 'is-pending'}`}>
                    {copy(`↻ Putar 180° dalam ${rotateCountdown}d`, `↻ Rotate 180° in ${rotateCountdown}s`)}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Kontrol Mode Garis / Silang */}
          <div className="loop-tools sl-controls" role="group" aria-label={copy('Mode garis', 'Edge mode')}>
            <button
              type="button"
              className="sl-mode-btn mode-line"
              aria-pressed={data.ink === 'line'}
              onClick={() => setData({ ...data, ink: 'line' })}
            >
              <span className="sl-mode-glyph" aria-hidden="true">
                ━
              </span>
              <span>{copy('Garis', 'Line')}</span>
            </button>
            <button
              type="button"
              className="sl-mode-btn mode-cross"
              aria-pressed={data.ink === 'cross'}
              onClick={() => setData({ ...data, ink: 'cross' })}
            >
              <span className="sl-mode-glyph" aria-hidden="true">
                ×
              </span>
              <span>{copy('Tanda Kosong', 'Mark Empty')}</span>
            </button>
          </div>

          {/* Papan SVG Slitherlink */}
          <div
            ref={sizing.ref}
            className="extra-board-scroll slither-scroll sl-board-shell"
            role="region"
            tabIndex={0}
            aria-label={copy('Papan Slitherlink, geser jika diperlukan', 'Slitherlink board, scroll as needed')}
          >
            <svg width={width} height={width} viewBox={`0 0 ${width} ${width}`} className="slither-board" aria-label="Slitherlink">
              {/* Latar & Angka Petunjuk Petak */}
              {data.puzzle.clues.map((clue, i) => {
                const col = i % config.size;
                const row = Math.floor(i / config.size);
                const x = margin + col * cell;
                const y = margin + row * cell;
                const count = analysis.cellLineCounts[i] || 0;
                const isMatched = visible && clue !== null && count === clue;
                const isOver = visible && clue !== null && count > clue;

                return (
                  <g key={`c${i}`}>
                    {clue !== null && (
                      <rect
                        x={x + 4}
                        y={y + 4}
                        width={Math.max(0, cell - 8)}
                        height={Math.max(0, cell - 8)}
                        rx="8"
                        className={`slither-cell-bg ${isMatched ? 'is-matched' : isOver ? 'is-over' : ''}`}
                      />
                    )}
                    <text
                      x={x + cell * 0.5}
                      y={y + cell * 0.5}
                      dominantBaseline="central"
                      textAnchor="middle"
                      className={`slither-clue ${
                        clue !== null && !visible ? 'is-hidden' : isMatched ? 'is-matched' : isOver ? 'is-over' : ''
                      }`}
                    >
                      {clue === null ? '' : visible ? clue : '?'}
                    </text>
                  </g>
                );
              })}

              {/* Sisi-Sisi Interaktif */}
              {data.puzzle.topology.edges.map(([a, b], i) => {
                const [x1, y1] = position(a);
                const [x2, y2] = position(b);
                const fixed = data.puzzle.fixed[i] >= 0;
                const isLocked = fixed || (isPermanent && data.marks[i] === 1);
                const isBranchEdge = analysis.branchEdges.has(i);

                return (
                  <g
                    key={i}
                    data-loop-edge={i}
                    className="slither-edge-group"
                    role="button"
                    tabIndex={isLocked ? -1 : 0}
                    aria-disabled={isLocked}
                    aria-label={copy(
                      `Sisi ${i + 1}: ${data.marks[i] === 1 ? 'garis' : data.marks[i] === 2 ? 'X' : 'kosong'}${
                        isLocked ? ', terkunci' : ''
                      }`,
                      `Edge ${i + 1}: ${data.marks[i] === 1 ? 'line' : data.marks[i] === 2 ? 'X' : 'empty'}${
                        isLocked ? ', locked' : ''
                      }`
                    )}
                    onClick={() => mark(i)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      mark(i, 'cross');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        mark(i);
                      }
                    }}
                  >
                    <line x1={x1} y1={y1} x2={x2} y2={y2} className="slither-guide" />
                    <line x1={x1} y1={y1} x2={x2} y2={y2} className="slither-hit" />
                    {data.marks[i] === 1 && (
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        className={`slither-line ${fixed ? 'fixed' : ''} ${isBranchEdge ? 'is-branch-edge' : ''}`}
                      />
                    )}
                    {data.marks[i] === 2 && (
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2}
                        dominantBaseline="central"
                        textAnchor="middle"
                        className={fixed ? 'slither-cross fixed' : 'slither-cross'}
                      >
                        ×
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Titik Sudut (Vertices) di Lapisan Teratas */}
              {data.puzzle.topology.vertices.map((_, i) => {
                const [cx, cy] = position(i);
                const deg = analysis.vertexDegrees[i] || 0;
                const dotClass = deg > 2 ? 'is-branch' : deg === 2 ? 'is-clean' : deg === 1 ? 'is-open' : '';
                return (
                  <g key={`v${i}`}>
                    {deg > 2 && <circle cx={cx} cy={cy} r="6.5" className="slither-dot-ring" />}
                    <circle cx={cx} cy={cy} r={deg > 2 ? 4.2 : deg > 0 ? 3.5 : 2.8} className={`slither-dot ${dotClass}`} />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Aksi Bawah */}
          <div className="sl-actions">
            {!isPermanent && (
              <button type="button" className="ba-button outline" onClick={clearEditable}>
                ↻ {copy('Bersihkan', 'Clear lines')}
              </button>
            )}
            <button type="button" className="ba-button primary" onClick={check}>
              ✓ {copy('Periksa papan', 'Check board')}
            </button>
          </div>

          <p className="sl-hint">
            {copy(
              'Tips: klik sisi = mode aktif · klik kanan = tanda × · tombol 1/L (Garis) · 2/X (Kosong).',
              'Tips: click edge = active mode · right-click = × mark · keys 1/L (Line) · 2/X (Empty).'
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="sl-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameSlitherlink;
