'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export const BeforeAfterToggle: React.FC = () => {
  const [showFinished, setShowFinished] = useState(true);

  return (
    <div className="py-12 max-w-4xl mx-auto px-4">
      <div className="flex flex-col items-center mb-8">
        <h3
          className="text-2xl font-black font-archivo tracking-wider text-center mb-4 uppercase"
          style={{ color: 'var(--text-primary)' }}
        >
          See The Transformation
        </h3>
        <p className="text-sm mb-6 text-center max-w-md" style={{ color: 'var(--text-muted)' }}>
          Toggle to see raw Markdown vs. a polished GitCraft-styled profile.
        </p>

        {/* Toggle Switch */}
        <div
          className="flex items-center gap-1 p-1"
          style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}
        >
          <button
            onClick={() => setShowFinished(false)}
            className="px-4 py-2 font-black font-archivo text-xs uppercase tracking-wider transition-all duration-150"
            style={{
              color: !showFinished ? 'var(--text-inverse)' : 'var(--text-muted)',
              backgroundColor: !showFinished ? 'var(--danger)' : 'transparent',
              border: !showFinished ? '2px solid var(--border-color)' : '2px solid transparent',
              boxShadow: !showFinished ? 'var(--shadow-sm)' : 'none',
            }}
          >
            <span className="flex items-center gap-2">
              <EyeOff size={14} /> Raw Markdown
            </span>
          </button>
          <button
            onClick={() => setShowFinished(true)}
            className="px-4 py-2 font-black font-archivo text-xs uppercase tracking-wider transition-all duration-150"
            style={{
              color: showFinished ? 'var(--text-inverse)' : 'var(--text-muted)',
              backgroundColor: showFinished ? 'var(--accent)' : 'transparent',
              border: showFinished ? '2px solid var(--border-color)' : '2px solid transparent',
              boxShadow: showFinished ? 'var(--shadow-sm)' : 'none',
            }}
          >
            <span className="flex items-center gap-2">
              <Eye size={14} /> GitCraft Styled
            </span>
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div
        className="relative p-6 min-h-[350px] flex flex-col justify-between overflow-hidden"
        style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}
      >
        {/* Decorative Grid Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: `linear-gradient(to_right, var(--border-color) 1px, transparent 1px), linear-gradient(to_bottom, var(--border-color) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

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
                  className="flex items-center gap-4 pb-4"
                  style={{ borderBottom: '2px solid var(--border-light)' }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold"
                    style={{
                      border: '2px solid var(--accent)',
                      color: 'var(--accent)',
                      backgroundColor: 'var(--accent-light)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    AV
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-archivo" style={{ color: 'var(--text-primary)' }}>
                      ALEX VANCE
                    </h4>
                    <p className="text-xs font-mono" style={{ color: 'var(--accent)' }}>@alexvance_dev</p>
                  </div>
                </div>

                <div className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p className="font-semibold mb-2" style={{ color: 'var(--purple)' }}>
                    👋 Welcome to my developer profile!
                  </p>
                  <p>Building next-generation open-source tools and writing AI agent workflows.</p>
                </div>

                {/* SVG Mock Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div
                    className="p-4 relative"
                    style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-primary)' }}
                  >
                    <div
                      className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-mono uppercase"
                      style={{ color: 'var(--success)', border: '1px solid var(--success)', backgroundColor: 'var(--success-light)' }}
                    >
                      API LIVE
                    </div>
                    <h5
                      className="font-archivo text-xs font-black uppercase tracking-wider mb-3"
                      style={{ color: 'var(--success)' }}
                    >
                      🔥 GitStats Card
                    </h5>
                    <div className="space-y-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      <div className="flex justify-between">
                        <span>Stars Earned:</span>
                        <span className="font-bold" style={{ color: 'var(--text-primary)' }}>1,420</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Commits (2026):</span>
                        <span className="font-bold" style={{ color: 'var(--text-primary)' }}>2,850</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PRs Merged:</span>
                        <span className="font-bold" style={{ color: 'var(--text-primary)' }}>340</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="p-4 relative"
                    style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-primary)' }}
                  >
                    <div
                      className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-mono uppercase"
                      style={{ color: 'var(--purple)', border: '1px solid var(--purple)', backgroundColor: 'var(--purple-light)' }}
                    >
                      API LIVE
                    </div>
                    <h5
                      className="font-archivo text-xs font-black uppercase tracking-wider mb-2"
                      style={{ color: 'var(--purple)' }}
                    >
                      💻 Top Languages
                    </h5>
                    <div className="space-y-2 font-mono text-[11px]">
                      <div>
                        <div className="flex justify-between mb-1" style={{ color: 'var(--text-muted)' }}>
                          <span>TypeScript:</span>
                          <span style={{ color: 'var(--text-primary)' }}>45%</span>
                        </div>
                        <div className="w-full h-2" style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-secondary)' }}>
                          <div className="h-full" style={{ width: '45%', backgroundColor: 'var(--accent)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1" style={{ color: 'var(--text-muted)' }}>
                          <span>JavaScript:</span>
                          <span style={{ color: 'var(--text-primary)' }}>28%</span>
                        </div>
                        <div className="w-full h-2" style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-secondary)' }}>
                          <div className="h-full" style={{ width: '28%', backgroundColor: 'var(--pink)' }} />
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
                className="font-mono text-xs p-4 h-[280px] overflow-y-auto whitespace-pre-wrap select-all"
                style={{ color: 'var(--accent)', backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)' }}
              >
{`# Hi, I'm Alex Vance 👋

Full-Stack Software Engineer

* 🔭 Currently working on: GitCraft Studio
* 📍 Based in: San Francisco, CA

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
          className="flex justify-between items-center mt-6 pt-4 text-[10px] font-mono"
          style={{ borderTop: '1px solid var(--border-light)', color: 'var(--text-muted)' }}
        >
          <span>GITCRAFT TRANSFORMER: V1.0</span>
          <span>COMPILATION: 100% SUCCESS</span>
        </div>
      </div>
    </div>
  );
};
