'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { useTheme } from '@/components/theme/ThemeProvider';

export const BeforeAfterToggle: React.FC = () => {
  const [showFinished, setShowFinished] = useState(true);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="py-14 max-w-4xl mx-auto px-4">
      <div className="flex flex-col items-center mb-8">
        <h3
          className="text-2xl md:text-3xl font-bold tracking-tight text-center mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          See The Transformation
        </h3>
        <p className="text-sm mb-6 text-center max-w-md" style={{ color: 'var(--text-muted)' }}>
          Toggle to compare raw Markdown against a luminous GitCraft Liquid Glass profile.
        </p>

        {/* Segmented Glass Toggle Switch */}
        <div
          className="flex items-center gap-1 p-1.5 rounded-full"
          style={{
            border: '1px solid var(--glass-border)',
            boxShadow: 'inset 0 1px 0 var(--glass-highlight), var(--glass-shadow)',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(22px) saturate(180%)',
            WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          }}
        >
          <button
            onClick={() => setShowFinished(false)}
            className="px-5 py-2 rounded-full font-semibold text-xs transition-all duration-200"
            style={{
              color: !showFinished ? '#ffffff' : 'var(--text-secondary)',
              background: !showFinished ? 'linear-gradient(135deg, #f43f5e, #ec4899)' : 'transparent',
              boxShadow: !showFinished ? 'inset 0 1px 0 rgba(255,255,255,0.32), 0 8px 20px -6px rgba(244,63,94,0.45)' : 'none',
            }}
          >
            <span className="flex items-center gap-2">
              <EyeOff size={14} /> Raw Markdown
            </span>
          </button>
          <button
            onClick={() => setShowFinished(true)}
            className="px-5 py-2 rounded-full font-semibold text-xs transition-all duration-200"
            style={{
              color: showFinished ? '#ffffff' : 'var(--text-secondary)',
              background: showFinished ? 'linear-gradient(135deg, var(--accent), #6366f1)' : 'transparent',
              boxShadow: showFinished ? 'inset 0 1px 0 rgba(255,255,255,0.36), 0 8px 20px -6px rgba(var(--accent-rgb),0.45)' : 'none',
            }}
          >
            <span className="flex items-center gap-2">
              <Eye size={14} /> GitCraft Styled
            </span>
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <SpotlightCard
        theme={isLight ? 'light' : 'dark'}
        spotlightColor={isLight ? '#2563eb' : '#38bdf8'}
        intensity={0.22}
        borderGlow={0.32}
        className="relative p-7 min-h-[360px] flex flex-col justify-between overflow-hidden rounded-3xl"
        style={{
          border: '1px solid var(--glass-border)',
          boxShadow: 'inset 0 1px 0 var(--glass-highlight-strong), var(--glass-shadow)',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(24px) saturate(185%)',
          WebkitBackdropFilter: 'blur(24px) saturate(185%)',
        }}
      >
        <div className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {showFinished ? (
              <motion.div
                key="finished"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Visual Preview Mode */}
                <div
                  className="flex items-center gap-4 pb-5"
                  style={{ borderBottom: '1px solid var(--border-light)' }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base"
                    style={{
                      border: '1px solid rgba(var(--accent-rgb), 0.35)',
                      color: 'var(--accent)',
                      backgroundColor: 'var(--accent-light)',
                      boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                    }}
                  >
                    AV
                  </div>
                  <div>
                    <h4 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                      Alex Vance
                    </h4>
                    <p className="text-xs font-mono" style={{ color: 'var(--accent)' }}>
                      @alexvance_dev
                    </p>
                  </div>
                </div>

                <div className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p className="font-semibold mb-1.5" style={{ color: 'var(--purple)' }}>
                    Welcome to my developer profile
                  </p>
                  <p>Building next-generation open-source tools and writing AI agent workflows.</p>
                </div>

                {/* Mock Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-card p-5 relative">
                    <div
                      className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold"
                      style={{
                        color: 'var(--success)',
                        border: '1px solid rgba(52,211,153,0.35)',
                        backgroundColor: 'var(--success-light)',
                      }}
                    >
                      LIVE
                    </div>
                    <h5
                      className="text-xs font-semibold tracking-wide uppercase mb-3"
                      style={{ color: 'var(--success)' }}
                    >
                      GitStats Card
                    </h5>
                    <div className="space-y-2 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      <div className="flex justify-between">
                        <span>Stars Earned</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          1,420
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Commits (2026)</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          2,850
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>PRs Merged</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          340
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-5 relative">
                    <div
                      className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold"
                      style={{
                        color: 'var(--purple)',
                        border: '1px solid rgba(167,139,250,0.35)',
                        backgroundColor: 'var(--purple-light)',
                      }}
                    >
                      LIVE
                    </div>
                    <h5
                      className="text-xs font-semibold tracking-wide uppercase mb-3"
                      style={{ color: 'var(--purple)' }}
                    >
                      Top Languages
                    </h5>
                    <div className="space-y-3 font-mono text-xs">
                      <div>
                        <div className="flex justify-between mb-1.5" style={{ color: 'var(--text-muted)' }}>
                          <span>TypeScript</span>
                          <span style={{ color: 'var(--text-primary)' }}>45%</span>
                        </div>
                        <div
                          className="w-full h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: 'var(--border-light)' }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{ width: '45%', background: 'linear-gradient(90deg, var(--accent), #6366f1)' }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1.5" style={{ color: 'var(--text-muted)' }}>
                          <span>JavaScript</span>
                          <span style={{ color: 'var(--text-primary)' }}>28%</span>
                        </div>
                        <div
                          className="w-full h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: 'var(--border-light)' }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{ width: '28%', background: 'linear-gradient(90deg, var(--pink), var(--purple))' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="raw"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="font-mono text-xs p-5 h-[280px] overflow-y-auto whitespace-pre-wrap select-all rounded-2xl leading-relaxed"
                style={{
                  color: 'var(--accent)',
                  backgroundColor: 'var(--bg-code)',
                  border: '1px solid var(--glass-border)',
                  boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                }}
              >
                {`# Hi, I'm Alex Vance

Full-Stack Software Engineer

* Currently working on: GitCraft Studio
* Based in: San Francisco, CA

## Core Skills
React | Node.js | TypeScript | Python

## Analytics
![Stats Card](https://gitcraft.dev/api/card/stats?user=alex)
![Streak Card](https://gitcraft.dev/api/card/streak?user=alex)`}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Metrics */}
        <div
          className="relative z-10 flex justify-between items-center mt-6 pt-4 text-[11px] font-mono"
          style={{ borderTop: '1px solid var(--border-light)', color: 'var(--text-muted)' }}
        >
          <span>GitCraft Engine v2.0</span>
          <span>Status: Live &amp; Synced</span>
        </div>
      </SpotlightCard>
    </div>
  );
};
