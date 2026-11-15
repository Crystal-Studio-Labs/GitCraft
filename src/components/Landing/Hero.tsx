'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Palette, Cpu, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import { AnimatedBackground } from '@/components/animations/AnimatedBackground';
import { GradientText } from '@/components/animations/GradientText';
import { TypingEffect } from '@/components/animations/TypingEffect';
import { ShimmerButton } from '@/components/animations/ShimmerButton';

export const Hero: React.FC = () => {
  return (
    <div className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto text-center overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground density={30} />

      {/* Decorative Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to_right, var(--border-color) 1px, transparent 1px), linear-gradient(to_bottom, var(--border-color) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-semibold uppercase tracking-wider"
        style={{
          color: 'var(--accent)',
          border: 'var(--border-brutal)',
          boxShadow: 'var(--shadow-sm)',
          backgroundColor: 'var(--bg-card)',
        }}
      >
        ✦ GitHub Profile Studio
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-10 text-4xl md:text-6xl font-black font-archivo tracking-tight mb-6 uppercase leading-none"
        style={{ color: 'var(--text-primary)' }}
      >
        Turn Your GitHub Into
        <br />
        <span
          className="px-3 py-1 inline-block mt-2"
          style={{
            border: '2px solid var(--accent)',
            boxShadow: 'var(--shadow-md)',
            backgroundColor: 'var(--accent-light)',
          }}
        >
          <GradientText>A Masterpiece</GradientText>
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 text-lg md:text-xl max-w-2xl mx-auto mb-4 font-sans"
        style={{ color: 'var(--text-secondary)' }}
      >
        Design dynamic markdown profiles, render custom streaks, stats cards, and AI bios.
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-10 text-base font-mono mb-10 h-8"
        style={{ color: 'var(--accent)' }}
      >
        <TypingEffect
          texts={[
            'Profile cards & themes',
            'AI-powered README generation',
            'GitHub Wrapped & stats',
            'Developer avatars & portfolios',
          ]}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Link href="/cards" className="btn-primary text-lg px-8 py-4">
          <Terminal size={20} />
          Launch Card Studio
          <ArrowRight size={20} />
        </Link>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="relative z-10 flex flex-wrap justify-center gap-3 mt-12"
      >
        {[
          { icon: <Palette size={12} />, label: '10+ Themes' },
          { icon: <Cpu size={12} />, label: 'AI-Powered' },
          { icon: <LayoutGrid size={12} />, label: 'Live Preview' },
        ].map((pill, i) => (
          <span
            key={i}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider"
            style={{
              color: 'var(--text-muted)',
              border: '1px solid var(--border-light)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            {pill.icon}
            {pill.label}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
