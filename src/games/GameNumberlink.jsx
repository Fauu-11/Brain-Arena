import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExtraFrame, fading, finish, initial, permanent, rotStyle, useExtra } from './extraShared.jsx';
import { makeNumberlink, numberlinkValid } from '../utils/newGames2.js';

const NUMBERLINK_STYLES = `
.nl-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 560px;
  width: 100%;
  margin: 12px auto;
}

/* ─── HUD & PROGRES ALIRAN ────────────────────────────────────────────────── */
.nl-hud {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nl-hud-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nl-hud-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.nl-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--uw-surface-strong, #ffffff);
  border: 1px solid var(--uw-border, #cbd5e1);
  color: var(--uw-text, #334155);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.nl-chip.is-done {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

.nl-chip.is-danger {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #b91c1c;
}

.nl-chip.is-warn {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #b45309;
}

.nl-chip.is-info {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.nl-progress-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--uw-text-muted, #64748b);
}

.nl-progress-track {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.nl-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3d7ec2 0%, #3d9b5f 100%);
  transition: width 0.22s ease;
}

/* ─── PALET WARNA ALIRAN ──────────────────────────────────────────────────── */
.nl-palette {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
}

.nl-flow-btn {
  position: relative;
  min-width: 48px;
  height: 40px;
  padding: 0 12px;
  border-radius: 12px;
  border: 2px solid var(--btn-color, #64748b);
  border-bottom-width: 3px;
  background: var(--uw-surface-strong, #ffffff);
  color: var(--uw-text, #1e293b);
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
}

.nl-flow-btn:hover {
  transform: translateY(-1px);
}

.nl-flow-btn:active {
  transform: translateY(1px);
  border-bottom-width: 2px;
}

.nl-flow-swatch {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--btn-color, #64748b);
  border: 1.5px solid rgba(255, 255, 255, 0.7);
  flex-shrink: 0;
}

.nl-flow-btn.is-active {
  background: var(--btn-color, #3d7ec2);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.22);
  transform: translateY(-1px);
}

.nl-flow-btn.is-active .nl-flow-swatch {
  background: #ffffff;
  border-color: rgba(255, 255, 255, 0.9);
}

.nl-flow-done {
  font-size: 0.76rem;
  font-weight: 900;
  color: #10b981;
}

.nl-flow-btn.is-active .nl-flow-done {
  color: #fef08a;
}

.nl-flow-btn.is-eraser {
  border-color: #94a3b8;
  color: #475569;
  font-size: 0.84rem;
}

.nl-flow-btn.is-eraser.is-active {
  background: #334155;
  border-color: #1e293b;
  color: #ffffff;
}

/* ─── BINGKAI & PAPAN NUMBERLINK ──────────────────────────────────────────── */
.nl-board-frame {
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1e293b 0%, #0f172a 100%);
  border: 2.5px solid #334155;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.28);
  max-width: 100%;
  box-sizing: border-box;
}

.nl-board-frame .nl-board {
  display: grid;
  grid-template-columns: repeat(var(--size, 5), var(--nl-cell, 58px));
  grid-template-rows: repeat(var(--size, 5), var(--nl-cell, 58px));
  gap: 0;
  margin: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #475569;
  background: #0f172a;
  user-select: none;
  touch-action: none;
}

/* ─── PETAK & PIPA ALIRAN ─────────────────────────────────────────────────── */
.nl-board-frame .nl-cell {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border-radius: 0;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: #0f172a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  box-shadow: none;
  overflow: hidden;
  transition: background-color 0.12s ease;
}

.nl-board-frame .nl-cell:hover:not(.is-locked) {
  background: #17253d;
}

.nl-board-frame .nl-cell.is-locked {
  cursor: default;
}

/* Latar tipis berwarna aliran */
.nl-cell-tint {
  position: absolute;
  inset: 0;
  background: var(--flow-color);
  opacity: 0.18;
  pointer-events: none;
}

/* Segmen Pipa Tersambung */
.nl-arm {
  position: absolute;
  background: var(--flow-color);
  pointer-events: none;
  z-index: 1;
}

.nl-arm.up {
  top: 0;
  left: 33%;
  width: 34%;
  height: 50%;
}

.nl-arm.down {
  bottom: 0;
  left: 33%;
  width: 34%;
  height: 50%;
}

.nl-arm.left {
  left: 0;
  top: 33%;
  width: 50%;
  height: 34%;
}

.nl-arm.right {
  right: 0;
  top: 33%;
  width: 50%;
  height: 34%;
}

.nl-joint {
  position: relative;
  z-index: 2;
  width: 34%;
  height: 34%;
  border-radius: 50%;
  background: var(--flow-color);
  pointer-events: none;
}

.nl-joint.is-isolated {
  width: 44%;
  height: 44%;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.35);
}

/* Titik Ujung (Endpoint Node) */
.nl-node {
  position: relative;
  z-index: 3;
  width: 68%;
  height: 68%;
  border-radius: 50%;
  background: var(--flow-color);
  border: 2.5px solid #ffffff;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.42);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(0.85rem, calc(var(--nl-cell, 58px) * 0.34), 1.2rem);
  font-weight: 900;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  transition: transform 0.14s ease, box-shadow 0.14s ease;
}

.nl-cell.is-active-color .nl-node {
  transform: scale(1.07);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.35), 0 4px 12px rgba(0, 0, 0, 0.45);
}

.nl-cell.is-flow-connected .nl-node {
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.65), 0 0 14px var(--flow-color);
}

/* ─── BAR AKSI BAWAH ──────────────────────────────────────────────────────── */
.nl-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.nl-actions .ba-button {
  min-width: 140px;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 800;
}

.nl-hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--uw-text-muted, #64748b);
  text-align: center;
}

.nl-alert {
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
  .nl-board-frame {
    padding: 8px;
    border-radius: 16px;
  }

  .nl-flow-btn {
    min-width: 42px;
    height: 36px;
    padding: 0 10px;
    font-size: 0.85rem;
  }

  .nl-actions .ba-button {
    flex: 1;
  }
}
`;

const FLOW_COLORS = [
  '#d95f4b',
  '#3d7ec2',
  '#3d9b5f',
  '#d9a441',
  '#8d69c7',
  '#db6698',
  '#2ca6a4',
  '#e67e22',
  '#5c6bc0',
];

export function GameNumberlink(props) {
  const g = useExtra('numberlink');
  const { config, data, setData, challenge, copy, random } = g;
  const [color, setColor] = useState(1);

  const dragRef = useRef({
    active: false,
    paintValue: 1,
    startIndex: -1,
    hasDragged: false,
  });

  const isPermanent = permanent(challenge);
  const endpointsVisible = fading(challenge, 10);
  const size = data.puzzle?.size || config.size;
  const flowCount = data.puzzle?.flows || config.flows;
  const values = data.values || [];

  const start = () => {
    const puzzle = makeNumberlink(config, random);
    setColor(1);
    dragRef.current = { active: false, paintValue: 1, startIndex: -1, hasDragged: false };
    setData({ ...initial(), phase: 'playing', puzzle, values: [...puzzle.givens] });
  };

  // Pastikan mode hapus tidak aktif jika variasi tinta permanen berlaku
  useEffect(() => {
    if (isPermanent && color === 0) setColor(1);
  }, [isPermanent, color]);

  // Hentikan mode drag ketika pointer dilepas di mana saja
  useEffect(() => {
    let resetTimer = null;
    const stopDrag = () => {
      dragRef.current.active = false;
      if (dragRef.current.hasDragged) {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          dragRef.current.hasDragged = false;
        }, 0);
      }
    };
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
    window.addEventListener('mouseup', stopDrag);
    return () => {
      clearTimeout(resetTimer);
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('pointercancel', stopDrag);
      window.removeEventListener('mouseup', stopDrag);
    };
  }, []);

  // Pintasan keyboard: 1..N memilih warna aliran, 0/E memilih hapus
  useEffect(() => {
    if (data.phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName) || el?.isContentEditable) return;

      if (/^[1-9]$/.test(e.key)) {
        const num = Number(e.key);
        if (num <= flowCount) {
          e.preventDefault();
          setColor(num);
        }
      } else if ((e.key === '0' || e.key === 'e' || e.key === 'E') && !isPermanent) {
        e.preventDefault();
        setColor(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data.phase, flowCount, isPermanent]);

  const applyValueToCell = useCallback(
    (index, nextValue) => {
      setData((old) => {
        if (old.phase !== 'playing' || !old.puzzle || old.puzzle.givens[index]) return old;
        if (isPermanent && old.values[index]) return old;
        if (old.values[index] === nextValue) return old;
        return {
          ...old,
          values: old.values.map((v, i) => (i === index ? nextValue : v)),
          message: '',
        };
      });
    },
    [setData, isPermanent]
  );

  const paint = useCallback(
    (index) => {
      if (data.phase !== 'playing' || !data.puzzle) return;
      const givenColor = data.puzzle.givens[index];
      if (givenColor) {
        setColor(givenColor);
        return;
      }
      if (isPermanent && values[index]) return;
      const nextVal = color === 0 ? 0 : values[index] === color ? 0 : color;
      setData({
        ...data,
        values: values.map((old, i) => (i === index ? nextVal : old)),
        message: '',
      });
    },
    [data, setData, values, color, isPermanent]
  );

  const handlePointerDown = (e, index) => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || data.phase !== 'playing' || !data.puzzle) return;
    const givenColor = data.puzzle.givens[index];
    if (givenColor) {
      setColor(givenColor);
      dragRef.current = {
        active: true,
        paintValue: givenColor,
        startIndex: index,
        hasDragged: false,
      };
      return;
    }

    const targetPaint = color === 0 ? 0 : values[index] === color ? 0 : color;
    dragRef.current = {
      active: true,
      paintValue: targetPaint,
      startIndex: index,
      hasDragged: false,
    };
  };

  const handleMouseEnter = (index) => {
    const drag = dragRef.current;
    if (!drag.active || index === drag.startIndex) return;
    if (!drag.hasDragged) {
      drag.hasDragged = true;
      applyValueToCell(drag.startIndex, drag.paintValue);
    }
    applyValueToCell(index, drag.paintValue);
  };

  const handleBoardPointerMove = (e) => {
    if (!dragRef.current.active || typeof document.elementFromPoint !== 'function') return;
    const cellEl = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-numberlink-cell]');
    if (!cellEl) return;
    const index = Number(cellEl.getAttribute('data-numberlink-cell'));
    if (!Number.isNaN(index)) handleMouseEnter(index);
  };

  const handleCellClick = (index) => {
    if (dragRef.current.hasDragged) {
      dragRef.current.hasDragged = false;
      return;
    }
    paint(index);
  };

  const handleRightClick = (e, index) => {
    e.preventDefault();
    if (isPermanent) return;
    applyValueToCell(index, 0);
  };

  const clearNonGivens = () => {
    if (data.phase !== 'playing' || !data.puzzle || isPermanent) return;
    setData({ ...data, values: [...data.puzzle.givens], message: '' });
  };

  const check = () =>
    setData(
      numberlinkValid(data.puzzle, values)
        ? finish(
            data,
            'completed',
            copy(
              'Semua aliran terhubung dan seluruh papan terwarnai.',
              'Every flow is connected and the whole board is coloured.'
            )
          )
        : {
            ...data,
            message: copy(
              'Belum cocok. Periksa aliran yang terputus, ujung yang salah, dan petak yang masih kosong.',
              'Not solved. Check disconnected flows, wrong endpoints and empty cells.'
            ),
          }
    );

  // Deteksi status keterhubungan setiap aliran dari ujung ke ujung via BFS
  const connectedFlows = useMemo(() => {
    const connected = new Set();
    if (!data.puzzle?.givens || !values.length) return connected;

    for (let f = 1; f <= flowCount; f++) {
      const endpoints = [];
      for (let i = 0; i < data.puzzle.givens.length; i++) {
        if (data.puzzle.givens[i] === f) endpoints.push(i);
      }
      if (endpoints.length < 2) continue;

      const visited = new Set([endpoints[0]]);
      const queue = [endpoints[0]];
      while (queue.length) {
        const cur = queue.shift();
        if (cur === endpoints[1]) {
          connected.add(f);
          break;
        }
        const r = Math.floor(cur / size);
        const c = cur % size;
        const neighbors = [
          r > 0 ? cur - size : -1,
          r + 1 < size ? cur + size : -1,
          c > 0 ? cur - 1 : -1,
          c + 1 < size ? cur + 1 : -1,
        ];
        for (const nb of neighbors) {
          if (nb !== -1 && values[nb] === f && !visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
          }
        }
      }
    }
    return connected;
  }, [data.puzzle, values, flowCount, size]);

  const filledCount = values.filter(Boolean).length;
  const totalCells = size * size;
  const fillPct = totalCells > 0 ? Math.round((filledCount / totalCells) * 100) : 0;
  const cellSizePx = size <= 5 ? '62px' : size === 6 ? '54px' : size === 7 ? '46px' : '40px';
  const getColorHex = (id) => FLOW_COLORS[(id - 1) % FLOW_COLORS.length];

  return (
    <ExtraFrame
      game={g}
      start={start}
      {...props}
      stats={data.puzzle ? [{ label: copy('Terwarnai', 'Coloured'), value: `${filledCount}/${totalCells}` }] : []}
    >
      <style>{NUMBERLINK_STYLES}</style>

      <p className="extra-instruction">
        {copy(
          'Pilih warna aliran lalu ketuk atau seret petak. Hubungkan setiap pasangan ujung dan warnai seluruh papan.',
          'Pick a flow colour, then tap or drag across cells. Connect each endpoint pair and fill the entire board.'
        )}
      </p>

      {data.puzzle && (
        <div className="nl-stage">
          {/* HUD Progres & Variasi Universitas */}
          <div className="nl-hud">
            <div className="nl-hud-row">
              <div className="nl-hud-chips">
                <span className={`nl-chip ${connectedFlows.size === flowCount ? 'is-done' : ''}`}>
                  {copy(
                    `Terhubung: ${connectedFlows.size}/${flowCount}`,
                    `Connected: ${connectedFlows.size}/${flowCount}`
                  )}
                </span>
                <span className={`nl-chip ${filledCount === totalCells ? 'is-done' : ''}`}>
                  {copy(`Terwarnai: ${filledCount}/${totalCells}`, `Coloured: ${filledCount}/${totalCells}`)}
                </span>
              </div>

              <div className="nl-hud-chips">
                {isPermanent && (
                  <span className="nl-chip is-danger">
                    {copy('⚠ Tinta Permanen: warna terkunci', '⚠ Permanent Ink: colours lock')}
                  </span>
                )}
                {!endpointsVisible ? (
                  <span className="nl-chip is-warn">
                    {copy('◌ Nomor ujung disembunyikan', '◌ Endpoint numbers hidden')}
                  </span>
                ) : challenge.id?.includes('fading') ? (
                  <span className="nl-chip is-info">
                    {copy('👁 Nomor ujung terlihat', '👁 Endpoint numbers visible')}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="nl-progress-wrap" aria-label={copy('Progres papan terwarnai', 'Board coverage progress')}>
              <span>{copy('Cakupan', 'Coverage')}</span>
              <div className="nl-progress-track">
                <div className="nl-progress-fill" style={{ width: `${fillPct}%` }} />
              </div>
              <span>{fillPct}%</span>
            </div>
          </div>

          {/* Palet Pemilih Warna Aliran */}
          <div className="nl-palette" role="group" aria-label={copy('Warna aliran', 'Flow colour')}>
            {Array.from({ length: flowCount }, (_, i) => {
              const id = i + 1;
              const hex = getColorHex(id);
              const isActive = color === id;
              const isConnected = connectedFlows.has(id);

              return (
                <button
                  type="button"
                  key={id}
                  className={`nl-flow-btn flow-pick ${isActive ? 'is-active' : ''}`}
                  style={{ '--btn-color': hex }}
                  aria-pressed={isActive}
                  onClick={() => setColor(id)}
                >
                  <span className="nl-flow-swatch" aria-hidden="true" />
                  <span>{id}</span>
                  {isConnected && (
                    <span className="nl-flow-done" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}

            {!isPermanent && (
              <button
                type="button"
                className={`nl-flow-btn is-eraser ${color === 0 ? 'is-active' : ''}`}
                aria-pressed={color === 0}
                onClick={() => setColor(0)}
                title={copy('Hapus warna petak (atau klik kanan)', 'Erase cell colour (or right-click)')}
              >
                ⌫ {copy('Hapus', 'Erase')}
              </button>
            )}
          </div>

          {/* Papan Numberlink */}
          <div className="nl-board-frame" style={rotStyle(challenge)}>
            <div
              className="grid-board nl-board"
              style={{ '--size': size, '--nl-cell': cellSizePx }}
              onPointerMove={handleBoardPointerMove}
            >
              {values.map((value, i) => {
                const isGiven = Boolean(data.puzzle.givens[i]);
                const r = Math.floor(i / size);
                const c = i % size;
                const hex = value ? getColorHex(value) : undefined;

                const connUp = Boolean(value && r > 0 && values[i - size] === value);
                const connDown = Boolean(value && r + 1 < size && values[i + size] === value);
                const connLeft = Boolean(value && c > 0 && values[i - 1] === value);
                const connRight = Boolean(value && c + 1 < size && values[i + 1] === value);
                const hasAnyConn = connUp || connDown || connLeft || connRight;

                const isLocked = isPermanent && !isGiven && Boolean(value);
                const isFlowConnected = Boolean(value && connectedFlows.has(value));

                const cellClasses = [
                  'nl-cell',
                  isGiven ? 'is-given' : '',
                  isLocked ? 'is-locked' : '',
                  value && value === color ? 'is-active-color' : '',
                  isFlowConnected ? 'is-flow-connected' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    type="button"
                    key={i}
                    data-numberlink-cell={i}
                    className={cellClasses}
                    style={hex ? { '--flow-color': hex } : undefined}
                    aria-label={copy(
                      `Petak ${i + 1}: ${value ? `aliran ${value}` : 'kosong'}`,
                      `Cell ${i + 1}: ${value ? `flow ${value}` : 'empty'}`
                    )}
                    onPointerDown={(e) => handlePointerDown(e, i)}
                    onMouseEnter={() => handleMouseEnter(i)}
                    onClick={() => handleCellClick(i)}
                    onContextMenu={(e) => handleRightClick(e, i)}
                  >
                    {value > 0 && (
                      <>
                        <span className="nl-cell-tint" aria-hidden="true" />
                        {connUp && <span className="nl-arm up" aria-hidden="true" />}
                        {connDown && <span className="nl-arm down" aria-hidden="true" />}
                        {connLeft && <span className="nl-arm left" aria-hidden="true" />}
                        {connRight && <span className="nl-arm right" aria-hidden="true" />}
                        {isGiven ? (
                          <span className="nl-node">{endpointsVisible ? value : '?'}</span>
                        ) : (
                          <span className={`nl-joint ${hasAnyConn ? '' : 'is-isolated'}`} aria-hidden="true" />
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="nl-actions">
            {!isPermanent && (
              <button type="button" className="ba-button outline" onClick={clearNonGivens}>
                ↻ {copy('Bersihkan', 'Clear board')}
              </button>
            )}
            <button type="button" className="ba-button primary" onClick={check}>
              ✓ {copy('Periksa papan', 'Check board')}
            </button>
          </div>

          <p className="nl-hint">
            {copy(
              `Tips: ketuk ujung untuk pilih warna · seret untuk menggambar · klik kanan untuk hapus · tombol 1–${flowCount}.`,
              `Tips: tap an endpoint to pick its colour · drag to draw · right-click to erase · keys 1–${flowCount}.`
            )}
          </p>
        </div>
      )}

      {data.message && (
        <p className="nl-alert" role="alert">
          {data.message}
        </p>
      )}
    </ExtraFrame>
  );
}

export default GameNumberlink;
