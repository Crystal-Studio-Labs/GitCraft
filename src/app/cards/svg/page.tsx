'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ArrowLeft, Sparkles, Github } from 'lucide-react';
import Link from 'next/link';
import { SvgCardGrid, CARD_TYPES, type CardType } from '@/components/cards/SvgCardGrid';

export default function SvgCardsPage() {
  const [username, setUsername] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardType>('section:skin-hero');
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen" style={{ color: 'var(--text-primary)' }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-4">
        <Link
          href="/cards"
          className="inline-flex items-center gap-2 text-xs font-mono font-medium mb-6 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={13} />
          Back to Card Studio
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 text-xs font-medium glass-pill rounded-full"
            style={{ color: 'var(--accent)' }}
          >
            <Code2 size={12} />
            {CARD_TYPES.length} Cards &amp; Sections · 12 Skins · 10 Styles
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            SVG Card &amp; <span style={{ color: 'var(--accent)' }}>Design Studio</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Preview classic stats cards and dynamic animated sections across 12 distinct skins,
            10 motion styles, and 24+ themes — with 1-click Markdown, HTML, and{' '}
            <code className="font-mono text-sm">&lt;picture&gt;</code> dual-mode embeds.
          </p>
        </motion.div>
      </div>

      {/* Username Input */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-5">
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="flex flex-col sm:flex-row gap-3 max-w-xl"
        >
          <div className="glass-card rounded-full flex items-center gap-2 flex-1 px-5 py-3">
            <Github size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
              github.com/
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (e.target.value.trim()) setHasSearched(true);
              }}
              placeholder="torvalds"
              className="flex-1 bg-transparent outline-none text-sm font-mono font-semibold"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
          <button type="submit" className="btn-primary rounded-full px-6 py-3 text-sm">
            <Sparkles size={14} />
            Explore Studio
          </button>
        </motion.form>
      </div>

      {/* Card Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
        {hasSearched || username ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <SvgCardGrid
              username={username || 'octocat'}
              selectedCard={selectedCard}
              selectedTheme={selectedTheme}
              onSelectCard={setSelectedCard}
              onSelectTheme={setSelectedTheme}
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="py-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {CARD_TYPES.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.35) }}
                  className="glass-card rounded-2xl p-5 text-left cursor-pointer transition-transform hover:scale-[1.02]"
                  onClick={() => {
                    setSelectedCard(card.id);
                    setUsername('octocat');
                    setHasSearched(true);
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{card.icon}</span>
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{
                        color: 'var(--accent)',
                        backgroundColor: 'var(--accent-light)',
                      }}
                    >
                      {card.category}
                    </span>
                  </div>
                  <h3
                    className="text-sm font-semibold tracking-tight mt-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {card.name}
                  </h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {card.description}
                  </p>
                  <div
                    className="mt-3 text-[10px] font-mono font-medium px-2.5 py-0.5 inline-block rounded-full"
                    style={{
                      color: 'var(--text-muted)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-secondary)',
                    }}
                  >
                    {card.width} × {card.height}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
