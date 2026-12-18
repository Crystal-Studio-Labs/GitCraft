'use client';

import React from 'react';
import { Puzzle, Download, Globe, Zap, Shield, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExtensionPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-medium glass-pill rounded-full" style={{ color: 'var(--purple)' }}><Puzzle size={12} /> Chrome Extension</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">GitCraft <span style={{ color: 'var(--accent)' }}>Browser Extension</span></h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>Add GitCraft tools directly to GitHub. Create profile cards, avatars, and README snippets from any GitHub profile page.</p>
          <button className="btn-primary text-lg px-8 py-4 mx-auto"><Download size={20} /> Install Extension</button>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            { icon: <Zap size={24} />, title: 'Quick Profile Detection', desc: 'Automatically detects GitHub usernames on any profile page.', color: 'var(--accent)' },
            { icon: <Globe size={24} />, title: 'Card Creator', desc: 'Generate profile cards, stats cards, and avatar previews.', color: 'var(--purple)' },
            { icon: <Shield size={24} />, title: 'README Snippets', desc: 'Copy pre-built README sections directly to your clipboard.', color: 'var(--success)' },
            { icon: <Star size={24} />, title: 'Theme Preview', desc: 'Preview how any GitCraft theme would look on the current profile.', color: 'var(--pink)' },
            { icon: <Puzzle size={24} />, title: 'Profile Action Bar', desc: 'Adds a sleek action bar to GitHub profile pages.', color: 'var(--warning)' },
            { icon: <Zap size={24} />, title: 'Lightweight', desc: 'Minimal footprint. No tracking. Works entirely client-side.', color: 'var(--cyan)' },
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-card rounded-2xl p-6">
              <div className="mb-3" style={{ color: f.color }}>{f.icon}</div>
              <h3 className="font-semibold text-sm tracking-tight mb-2">{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel rounded-3xl p-8">
          <h2 className="font-bold text-xl tracking-tight mb-6 text-center" style={{ color: 'var(--accent)' }}>How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{ step: '1', title: 'Install', desc: 'Add from the Chrome Web Store' }, { step: '2', title: 'Browse', desc: 'Visit any GitHub profile page' }, { step: '3', title: 'Create', desc: 'Click the GitCraft action bar' }].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold" style={{ backgroundColor: 'var(--accent)', color: 'var(--text-inverse)' }}>{s.step}</div>
                <h3 className="font-semibold text-sm tracking-tight mb-1">{s.title}</h3>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
