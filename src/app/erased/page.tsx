'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Eraser, RefreshCw, Download, Sparkles, Loader2, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchContributionCalendar, ContributionDay } from '@/lib/github';

const LEVEL_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

function getLevelColor(level: number, erased: boolean): string {
  if (erased) return 'var(--bg-secondary)';
  return LEVEL_COLORS[Math.min(4, Math.max(0, level))];
}

function escapeXml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildErasedSvg(
  username: string,
  weeks: ContributionDay[][],
  erased: Set<string>,
  totalContributions: number
): string {
  const cell = 11;
  const gap = 3;
  const padX = 24;
  const padY = 56;
  const width = padX * 2 + weeks.length * (cell + gap);
  const height = padY + 7 * (cell + gap) + 36;

  let rects = '';
  weeks.forEach((week, wi) => {
    week.forEach((day, di) => {
      const key = `${wi}-${di}`;
      const isErased = erased.has(key);
      const fill = isErased ? '#111827' : LEVEL_COLORS[Math.min(4, Math.max(0, day.level))];
      const opacity = isErased ? '0.28' : '1';
      rects += `<rect x="${padX + wi * (cell + gap)}" y="${padY + di * (cell + gap)}" width="${cell}" height="${cell}" rx="2" fill="${fill}" opacity="${opacity}" stroke="#30363d" stroke-width="0.6"/>`;
    });
  });

  const pct = Math.round((erased.size / Math.max(1, weeks.length * 7)) * 100);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#0d1117"/>
  <rect x="8" y="8" width="${width - 16}" height="${height - 16}" rx="8" fill="none" stroke="#30363d" stroke-width="1.5"/>
  <text x="${padX}" y="34" fill="#f9fafb" font-family="monospace" font-size="14" font-weight="700">@${escapeXml(username)} — ${pct}% ERASED</text>
  <text x="${width - padX}" y="34" text-anchor="end" fill="#8b949e" font-family="monospace" font-size="11">${totalContributions.toLocaleString()} real contribs</text>
  ${rects}
  <text x="${width - padX}" y="${height - 16}" text-anchor="end" fill="#6e7681" font-family="monospace" font-size="10">GitCraft Erased</text>
</svg>`;
}

export default function ErasedPage() {
  const [usernameInput, setUsernameInput] = useState('torvalds');
  const [activeUser, setActiveUser] = useState('torvalds');
  const [weeks, setWeeks] = useState<ContributionDay[][]>([]);
  const [totalContributions, setTotalContributions] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [erasedCells, setErasedCells] = useState<Set<string>>(new Set());
  const [isErasing, setIsErasing] = useState(false);

  const loadUser = useCallback(async (user: string) => {
    const clean = user.trim().replace(/^@/, '');
    if (!clean) return;
    setLoading(true);
    setError('');
    setErasedCells(new Set());
    try {
      const cal = await fetchContributionCalendar(clean);
      const grid = cal.weeks.slice(-52).map((w) => w.contributionDays);
      setWeeks(grid);
      setTotalContributions(cal.totalContributions);
      setActiveUser(clean);
      setUsernameInput(clean);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contribution graph.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUser('torvalds');
  }, [loadUser]);

  const handleMouseDown = useCallback((w: number, d: number) => {
    setIsErasing(true);
    setErasedCells((prev) => {
      const next = new Set(prev);
      next.add(`${w}-${d}`);
      return next;
    });
  }, []);

  const handleMouseMove = useCallback(
    (w: number, d: number) => {
      if (!isErasing) return;
      setErasedCells((prev) => {
        if (prev.has(`${w}-${d}`)) return prev;
        const next = new Set(prev);
        next.add(`${w}-${d}`);
        return next;
      });
    },
    [isErasing]
  );

  const handleMouseUp = useCallback(() => setIsErasing(false), []);

  const handleExportSvg = () => {
    if (!weeks.length) return;
    const svg = buildErasedSvg(activeUser, weeks, erasedCells, totalContributions);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gitcraft-erased-${activeUser}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const totalCells = weeks.reduce((acc, w) => acc + w.length, 0) || 1;
  const pct = Math.round((erasedCells.size / totalCells) * 100);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--pink)' }}>
            <Eraser size={12} /> Erased
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Rub Out Any <span style={{ color: 'var(--pink)' }}>Contribution Graph</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Loads a real 52-week GitHub contribution graph. Click and drag to crumble cells away, then export your erased SVG.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-24 space-y-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void loadUser(usernameInput);
          }}
          className="glass-card p-5 flex flex-col sm:flex-row gap-3 items-center"
        >
          <input
            type="text"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            placeholder="GitHub username"
            className="flex-1 w-full"
          />
          <button type="submit" disabled={loading} className="btn-primary px-5 w-full sm:w-auto justify-center">
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
            Load Graph
          </button>
          <div className="flex gap-2">
            {['torvalds', 'gaearon', 'octocat'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => void loadUser(preset)}
                className={activeUser === preset ? 'btn-primary text-[10px] px-3 py-1.5' : 'btn-secondary text-[10px] px-3 py-1.5'}
              >
                @{preset}
              </button>
            ))}
          </div>
        </form>

        {error && (
          <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
            {error}
          </div>
        )}

        <div className="glass-card flex items-center justify-between flex-wrap gap-3 p-4">
          <div className="font-mono text-xs uppercase space-x-4" style={{ color: 'var(--text-muted)' }}>
            <span>User: <span style={{ color: 'var(--accent)' }}>@{activeUser}</span></span>
            <span>Real Contribs: <span style={{ color: 'var(--success)' }}>{totalContributions.toLocaleString()}</span></span>
            <span>Erased: <span style={{ color: 'var(--pink)' }}>{erasedCells.size}</span> / {totalCells} ({pct}%)</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button type="button" onClick={() => setErasedCells(new Set())} className="btn-secondary text-[11px] px-3 py-1.5">
              <RefreshCw size={12} /> Reset
            </button>
            <button
              type="button"
              onClick={() => {
                const all = new Set<string>();
                weeks.forEach((w, wi) => w.forEach((_, di) => all.add(`${wi}-${di}`)));
                setErasedCells(all);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl font-semibold tracking-tight text-[11px] uppercase"
              style={{
                backgroundColor: 'var(--pink)',
                color: 'var(--text-inverse)',
                border: '1px solid var(--border-light)',
                boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.35)',
              }}
            >
              <Eraser size={12} /> Erase All
            </button>
            <button type="button" onClick={handleExportSvg} disabled={!weeks.length} className="btn-primary text-[11px] px-3 py-1.5">
              <Download size={12} /> Export SVG
            </button>
          </div>
        </div>

        <div className="glass-panel p-6 select-none">
          <h3 className="font-semibold text-xs uppercase tracking-widest mb-4 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <Sparkles size={12} /> Click and drag to erase — {pct}% destroyed
          </h3>
          {loading ? (
            <div className="py-16 flex justify-center">
              <Loader2 className="animate-spin" size={28} style={{ color: 'var(--accent)' }} />
            </div>
          ) : weeks.length === 0 ? (
            <p className="py-10 text-center text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              No contribution calendar data available for @{activeUser}.
            </p>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-[3px] min-w-[720px]">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day, di) => {
                      const key = `${wi}-${di}`;
                      const isErased = erasedCells.has(key);
                      return (
                        <motion.div
                          key={day.date || di}
                          title={`${day.date}: ${day.contributionCount} contributions`}
                          animate={{
                            scale: isErased ? 0.55 : 1,
                            opacity: isErased ? 0.18 : 1,
                            rotate: isErased ? 18 : 0,
                          }}
                          transition={{ duration: 0.22 }}
                          className="w-[11px] h-[11px] rounded-[2px] cursor-crosshair"
                          style={{
                            backgroundColor: getLevelColor(day.level, isErased),
                            border: '1px solid var(--border-light)',
                          }}
                          onMouseDown={() => handleMouseDown(wi, di)}
                          onMouseMove={() => handleMouseMove(wi, di)}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mt-4 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>Less</span>
            <div className="flex gap-1">
              {LEVEL_COLORS.map((c) => (
                <div key={c} className="w-3 h-3 rounded-[2px]" style={{ backgroundColor: c, border: '1px solid var(--border-light)' }} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
