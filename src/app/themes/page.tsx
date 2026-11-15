'use client';

import React, { useState } from 'react';
import { THEMES } from '@/lib/themes';
import { Palette, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ThemesPage() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
          >
            <Palette size={12} /> Theme Gallery
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">
            GitHub Profile <span style={{ color: 'var(--accent)' }}>Themes</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Browse and preview themes for your GitHub profile cards, README visuals, stats, and avatars.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {THEMES.map((theme, i) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className="transition-all cursor-pointer"
                style={{
                  border: selectedTheme === theme.id ? `3px solid var(--accent)` : 'var(--border-brutal)',
                  boxShadow: selectedTheme === theme.id ? 'var(--shadow-lg)' : 'var(--shadow-brutal)',
                }}
                onClick={() => setSelectedTheme(selectedTheme === theme.id ? null : theme.id)}
              >
                <div className="p-6 min-h-[200px] relative" style={{ backgroundColor: theme.bgColor }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ borderColor: theme.borderColor, color: theme.accentCyan, backgroundColor: theme.cardBg, border: `2px solid ${theme.borderColor}` }}
                    >
                      GC
                    </div>
                    <div>
                      <p className="text-sm font-bold" style={{ color: theme.primaryText }}>John Developer</p>
                      <p className="text-[10px] font-mono" style={{ color: theme.accentCyan }}>@johndev</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['TypeScript', 'React', 'Node.js'].map((tech) => (
                      <span key={tech} className="px-2 py-0.5 text-[9px] font-mono font-bold" style={{ borderColor: theme.borderColor, color: theme.primaryText, backgroundColor: theme.cardBg, border: `1px solid ${theme.borderColor}` }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="p-3" style={{ borderColor: theme.borderColor, backgroundColor: theme.cardBg, border: `1px solid ${theme.borderColor}` }}>
                    <div className="flex justify-between text-[10px] font-mono mb-1">
                      <span style={{ color: theme.accentCyan }}>Stars</span>
                      <span style={{ color: theme.primaryText }}>1,420</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span style={{ color: theme.accentPurple }}>Commits</span>
                      <span style={{ color: theme.primaryText }}>2,850</span>
                    </div>
                  </div>
                  {selectedTheme === theme.id && (
                    <div className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center" style={{ backgroundColor: 'var(--success)', border: '2px solid var(--border-color)' }}>
                      <Check size={12} style={{ color: 'var(--text-inverse)' }} />
                    </div>
                  )}
                </div>
                <div className="p-4" style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black font-archivo text-sm uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{theme.name}</h3>
                      <p className="text-[10px] font-mono mt-1 uppercase" style={{ color: 'var(--text-muted)' }}>{theme.id}</p>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-4 h-4" style={{ backgroundColor: theme.bgColor, border: '1px solid var(--border-color)' }} />
                      <div className="w-4 h-4" style={{ backgroundColor: theme.accentCyan, border: '1px solid var(--border-color)' }} />
                      <div className="w-4 h-4" style={{ backgroundColor: theme.accentPurple, border: '1px solid var(--border-color)' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/cards" className="btn-primary text-lg px-8 py-4">
            Try Any Theme in Card Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
