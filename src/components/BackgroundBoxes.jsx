import React, { useEffect, useRef, useState } from 'react';

const LOGO_COLORS = ['#2563eb', '#ec4899', '#ff5a1f', '#10b981', '#06b6d4'];
const SKEW_X_DEG = -28;
const SKEW_Y_DEG = 10;
const CELL_SIZE = 56;

export default function BackgroundBoxes({ stageRef }) {
  const gridRef = useRef(null);
  const [dims, setDims] = useState({ cols: 24, rows: 16, gw: 1400, gh: 900 });

  useEffect(() => {
    const stage = stageRef?.current;
    if (!stage) return;

    const updateDims = () => {
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || window.innerHeight;
      const gw = Math.ceil(w * 1.6);
      const gh = Math.ceil(h * 2.1);
      const cols = Math.max(10, Math.ceil(gw / CELL_SIZE));
      const rows = Math.max(8, Math.ceil(gh / CELL_SIZE));
      setDims({ cols, rows, gw, gh });
    };

    updateDims();
    const ro = new ResizeObserver(updateDims);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [stageRef]);

  useEffect(() => {
    const stage = stageRef?.current;
    const grid = gridRef.current;
    if (!stage || !grid) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const { cols, rows, gw, gh } = dims;
    const cells = Array.from(grid.children);
    const ta = Math.tan((SKEW_X_DEG * Math.PI) / 180);
    const tb = Math.tan((SKEW_Y_DEG * Math.PI) / 180);

    let lastIdx = -1;
    let visible = true;

    const lightCell = (idx, pct) => {
      if (idx < 0 || idx >= cells.length) return;
      const el = cells[idx];
      const color = LOGO_COLORS[idx % LOGO_COLORS.length];
      el.style.transition = 'background-color 0.06s ease';
      el.style.backgroundColor = `color-mix(in oklch, ${color} ${pct}%, transparent)`;
      clearTimeout(el._fadeTimer);
      el._fadeTimer = setTimeout(() => {
        el.style.transition = 'background-color 1s ease';
        el.style.backgroundColor = 'transparent';
      }, 150);
    };

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const qx = e.clientX - (rect.left + rect.width / 2);
      const qy = e.clientY - (rect.top + rect.height / 2);

      const px = qx - ta * qy + gw / 2;
      const py = -tb * qx + (1 + ta * tb) * qy + gh / 2;

      const col = Math.floor((px / gw) * cols);
      const row = Math.floor((py / gh) * rows);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return;

      const idx = row * cols + col;
      if (idx === lastIdx) return;
      lastIdx = idx;

      lightCell(idx, 64);
      if (col > 0) lightCell(idx - 1, 26);
      if (col < cols - 1) lightCell(idx + 1, 26);
      if (row > 0) lightCell(idx - cols, 26);
      if (row < rows - 1) lightCell(idx + cols, 26);
    };

    const onPointerLeave = () => {
      lastIdx = -1;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
    });
    io.observe(stage);

    const flickerTimer = setInterval(() => {
      if (!visible || !cells.length) return;
      const randIdx = Math.floor(Math.random() * cells.length);
      lightCell(randIdx, 54);
    }, 420);

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);

    return () => {
      clearInterval(flickerTimer);
      io.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      cells.forEach((el) => clearTimeout(el._fadeTimer));
    };
  }, [stageRef, dims]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        maskImage:
          'radial-gradient(ellipse 88% 80% at 50% 50%, #000 50%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 88% 80% at 50% 50%, #000 50%, transparent 100%)',
      }}
    >
      <div
        ref={gridRef}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: `${dims.gw}px`,
          height: `${dims.gh}px`,
          display: 'grid',
          gridTemplateColumns: `repeat(${dims.cols}, 1fr)`,
          gridTemplateRows: `repeat(${dims.rows}, 1fr)`,
          transform: `translate(-50%, -50%) skewX(${SKEW_X_DEG}deg) skewY(${SKEW_Y_DEG}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {Array.from({ length: dims.cols * dims.rows }, (_, i) => (
          <div
            key={i}
            style={{
              borderRight: '1px solid rgba(0, 40, 70, 0.085)',
              borderBottom: '1px solid rgba(0, 40, 70, 0.085)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
