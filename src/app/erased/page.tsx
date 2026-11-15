'use client';

import React, { useState, useCallback } from 'react';
import { Eraser, RefreshCw, Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

function generateContributionGrid(): boolean[][] {
  return Array.from({ length: 52 }, () => Array.from({ length: 7 }, () => Math.random() > 0.35));
}

function getCellColor(active: boolean, erased: boolean): string {
  if (erased) return 'var(--bg-secondary)';
  if (!active) return 'var(--bg-secondary)';
  const r = Math.random();
  return r > 0.7 ? 'var(--success)' : r > 0.4 ? 'var(--accent)' : r > 0.15 ? 'var(--purple)' : 'var(--bg-card)';
}

export default function ErasedPage() {
  const [grid] = useState<boolean[][]>(generateContributionGrid);
  const [erasedCells, setErasedCells] = useState<Set<string>>(new Set());
  const [isErasing, setIsErasing] = useState(false);

  const handleMouseDown = useCallback((w: number, d: number) => { setIsErasing(true); setErasedCells((p) => { const n = new Set(p); n.add(`${w}-${d}`); return n; }); }, []);
  const handleMouseMove = useCallback((w: number, d: number) => { if (!isErasing) return; setErasedCells((p) => { const n = new Set(p); n.add(`${w}-${d}`); return n; }); }, [isErasing]);
  const handleMouseUp = useCallback(() => setIsErasing(false), []);

  const total = 52 * 7;
  const pct = Math.round((erasedCells.size / total) * 100);

  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--pink)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><Eraser size={12} /> Erased</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">Rub Out Your <span style={{ color: 'var(--pink)' }}>Contribution Graph</span></h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Drag to erase cells. The cells crumble, the dust falls, and everything grows back.</p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-20">
        <div className="flex items-center justify-between mb-6 p-4" style={card}>
          <span className="font-mono text-xs uppercase" style={{ color: 'var(--text-muted)' }}>Erased: <span style={{ color: 'var(--pink)' }}>{erasedCells.size}</span> / {total} ({pct}%)</span>
          <div className="flex gap-2">
            <button onClick={() => setErasedCells(new Set())} className="flex items-center gap-1" style={{ padding: '6px 12px', fontSize: '0.65rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}><RefreshCw size={10} /> Reset</button>
            <button onClick={() => { const all = new Set<string>(); for (let w = 0; w < 52; w++) for (let d = 0; d < 7; d++) all.add(`${w}-${d}`); setErasedCells(all); }} className="flex items-center gap-1" style={{ padding: '6px 12px', fontSize: '0.65rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: 'var(--text-inverse)', backgroundColor: 'var(--pink)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}><Eraser size={10} /> Erase All</button>
          </div>
        </div>

        <div className="p-6" style={card}>
          <h3 className="font-black font-archivo text-xs uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}><Sparkles size={12} /> Click and drag to erase — {pct}% destroyed</h3>
          <div className="overflow-x-auto">
            <div className="flex gap-[3px] min-w-[700px]">
              {grid.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((active, di) => {
                    const key = `${wi}-${di}`;
                    return <div key={di} className="w-[11px] h-[11px] cursor-crosshair transition-colors duration-150" style={{ backgroundColor: getCellColor(active, erasedCells.has(key)), border: '1px solid var(--border-light)' }} onMouseDown={() => handleMouseDown(wi, di)} onMouseMove={() => handleMouseMove(wi, di)} />;
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>Less</span>
            <div className="flex gap-1">{['var(--bg-secondary)', 'var(--bg-card)', 'var(--accent)', 'var(--purple)', 'var(--success)'].map((c) => <div key={c} className="w-3 h-3" style={{ backgroundColor: c, border: '1px solid var(--border-light)' }} />)}</div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
