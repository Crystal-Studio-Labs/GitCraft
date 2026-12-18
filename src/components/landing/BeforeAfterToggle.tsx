'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export const BeforeAfterToggle: React.FC = () => {
  const [showFinished, setShowFinished] = useState(true);

  return (
    <div className="py-10 max-w-4xl mx-auto px-4">
      <div className="flex flex-col items-center mb-7">
        <h2
          className="text-2xl md:text-3xl font-bold tracking-tight text-center mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          See The Transformation
        </h2>
        <p className="text-sm mb-5 text-center max-w-md" style={{ color: 'var(--text-secondary)' }}>
          Switch between raw GitHub Markdown and a styled GitCraft profile.
        </p>

        {/* Segmented Liquid Glass Toggle */}
        <div className="glass-pill p-1.5 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowFinished(false)}
            className="px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all"
            style={{
              color: !showFinished ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              background: !showFinished ? 'var(--btn-primary-bg)' : 'transparent',
            }}
          >
            <EyeOff size={14} /> Raw Markdown
          </button>
          <button
            type="button"
            onClick={() => setShowFinished(true)}
            className="px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all"
            style={{
              color: showFinished ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              background: showFinished ? 'var(--btn-primary-bg)' : 'transparent',
            }}
          >
            <Eye size={14} /> GitCraft Styled
          </button>
        </div>
      </div>

      {/* Preview Card */}
      <div className="liquid-glass-elevated p-6 md:p-8 min-h-[340px] flex flex-col justify-between overflow-hidden">
        <AnimatePresence mode="wait">
          {showFinished ? (
            <motion.div
              key="finished"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div
                className="flex items-center gap-4 pb-5"
                style={{ borderBottom: '1px solid var(--border-light)' }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm"
                  style={{
                    border: '1px solid var(--glass-border-strong)',
                    color: 'var(--accent)',
                    background: 'var(--accent-light)',
                  }}
                >
                  AV
                </div>
                <div>
                  <h4 className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    Alex Vance
                  </h4>
                  <p className="text-xs font-mono" style={{ color: 'var(--accent)' }}>
                    @alexvance_dev · Full-Stack Systems
                  </p>
                </div>
              </div>

              <div className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Building open-source developer tools and AI agent workflows.
                </p>
                <p>Live SVG telemetry, zero-paywall themes, and automatic dark/light GitHub embeds.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                      GitHub Stats
                    </span>
                    <span className="badge text-[10px]">LIVE SVG</span>
                  </div>
                  <div className="space-y-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <div className="flex justify-between">
                      <span>Stars Earned</span>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>1,420</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Commits (2026)</span>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>2,850</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PRs Merged</span>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>340</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-4">
                  <span className="text-xs font-semibold block mb-3" style={{ color: 'var(--text-primary)' }}>
                    Top Languages
                  </span>
                  <div className="space-y-2.5 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>TypeScript</span>
                        <span>58%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--glass-bg-subtle)' }}>
                        <div className="h-full rounded-full" style={{ width: '58%', background: 'var(--accent)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Rust</span>
                        <span>28%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--glass-bg-subtle)' }}>
                        <div className="h-full rounded-full" style={{ width: '28%', background: 'var(--purple)' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.pre
              key="raw"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="p-5 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed"
              style={{
                background: 'var(--bg-code)',
                border: '1px solid var(--border-light)',
                color: 'var(--text-secondary)',
              }}
            >{`# Hi, I'm Alex Vance

Building open-source developer tools and AI agent workflows.

<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="https://gitcraft.dev/api/section/hero?username=alexvance&skin=liquid-glass&mode=dark" />
  <source media="(prefers-color-scheme: light)"
    srcset="https://gitcraft.dev/api/section/hero?username=alexvance&skin=liquid-glass&mode=light" />
  <img alt="GitHub Hero"
    src="https://gitcraft.dev/api/section/hero?username=alexvance&skin=liquid-glass&mode=dark" />
</picture>`}</motion.pre>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
