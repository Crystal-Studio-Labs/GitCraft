'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ArrowLeft, Sparkles, Github } from 'lucide-react';
import Link from 'next/link';
import { SvgCardGrid, CARD_TYPES, type CardType } from '@/components/cards/SvgCardGrid';

export default function SvgCardsPage() {
  const [username, setUsername] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardType>('profile');
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setHasSearched(true);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8 pb-4">
        <Link
          href="/cards"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider mb-6 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={12} />
          Back to Card Studio
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{
              color: 'var(--accent)',
              border: '1px solid var(--border-light)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <Code2 size={12} />
            SVG Card Generator
          </div>
          <h1
            className="text-3xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-3"
          >
            Generate <span style={{ color: 'var(--accent)' }}>Embeddable</span> Cards
          </h1>
          <p className="text-base md:text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Create beautiful SVG cards for your GitHub README. Pick a card type, choose a theme,
            and grab the embed code — it works anywhere markdown is supported.
          </p>
        </motion.div>
      </div>

      {/* Username Input */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 max-w-xl"
        >
          <div
            className="flex items-center gap-2 flex-1 px-4 py-3"
            style={{
              border: 'var(--border-brutal)',
              boxShadow: 'var(--shadow-sm)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <Github size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>github.com/</span>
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
          <button type="submit" className="btn-primary px-6 py-3 text-sm">
            <Sparkles size={14} />
            Generate
          </button>
        </motion.form>
      </div>

      {/* Card Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
        {hasSearched || username ? (
          <motion.div
            key={`${username}-${selectedCard}-${selectedTheme}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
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
            transition={{ delay: 0.4 }}
            className="text-center py-20"
          >
            {/* Card type overview grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
              {CARD_TYPES.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="p-5 text-left cursor-pointer transition-all hover:scale-[1.02]"
                  style={{
                    border: 'var(--border-brutal)',
                    boxShadow: 'var(--shadow-brutal)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                  onClick={() => {
                    setSelectedCard(card.id);
                    setUsername('octocat');
                    setHasSearched(true);
                  }}
                >
                  <span className="text-2xl">{card.icon}</span>
                  <h3
                    className="text-sm font-black font-archivo uppercase tracking-wider mt-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {card.name}
                  </h3>
                  <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                    {card.description}
                  </p>
                  <div
                    className="mt-3 text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-1 inline-block"
                    style={{
                      color: 'var(--accent)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--accent-light)',
                    }}
                  >
                    {card.width} × {card.height}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
              ↑ Enter a GitHub username above to preview all cards
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
