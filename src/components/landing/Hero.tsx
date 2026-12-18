'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Palette, Cpu, LayoutGrid, Flame, Layers } from 'lucide-react';
import Link from 'next/link';
import BlurText from '@/components/ui/BlurText';
import Magnet from '@/components/ui/Magnet';
import { TypingEffect } from '@/components/ui/TypingEffect';

export const Hero: React.FC = () => {
  return (
    <section className="pt-12 pb-10 px-4 md:px-8 max-w-5xl mx-auto text-center">
      {/* Eyebrow Pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center justify-center mb-7"
      >
        <span className="glass-pill font-mono text-xs">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: 'var(--purple)',
              boxShadow: '0 0 10px var(--purple)',
            }}
          />
          100% OPEN SOURCE · ZERO PAYWALLS · LIQUID GLASS
        </span>
      </motion.div>

      {/* Main Headline */}
      <h1
        className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6"
        style={{ color: 'var(--text-primary)' }}
      >
        <BlurText
          text="Turn Your GitHub Into"
          delay={40}
          animateBy="words"
          direction="top"
          trigger="load"
          className="justify-center"
        />
        <span className="block mt-2 gradient-text">A Masterpiece.</span>
      </h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="text-base md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        Design smoked-glass markdown profiles, embed 12 animated SVG skins, visualize repositories, and generate AI-crafted developer bios — completely free.
      </motion.p>

      {/* Typing subline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="text-sm font-mono mb-9 h-6"
        style={{ color: 'var(--accent)' }}
      >
        <TypingEffect
          texts={[
            '12 SVG design skins & 10 animation styles',
            'BYOK Gemini, OpenAI, Anthropic & local Ollama',
            'Real GitHub GraphQL streaks & heatmaps',
            '22+ README templates with instant export',
          ]}
        />
      </motion.div>

      {/* Primary & Secondary CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.38 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
      >
        <Magnet padding={50} magnetStrength={4}>
          <Link href="/cards" className="btn-primary px-7 py-3.5 text-sm md:text-base">
            <Terminal size={17} />
            Launch README Studio
            <ArrowRight size={17} />
          </Link>
        </Magnet>
        <Magnet padding={50} magnetStrength={4}>
          <Link href="/cards/svg" className="btn-secondary px-6 py-3.5 text-sm md:text-base">
            <Layers size={17} />
            Explore 12 SVG Skins
          </Link>
        </Magnet>
      </motion.div>

      {/* Quick Capability Pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.5 }}
        className="flex flex-wrap justify-center gap-2.5 mt-10"
      >
        {[
          { icon: <Palette size={13} />, label: '38 Themes' },
          { icon: <Cpu size={13} />, label: 'BYOK & Ollama AI' },
          { icon: <LayoutGrid size={13} />, label: '20 SVG Sections' },
          { icon: <Flame size={13} />, label: 'Profile Roast' },
        ].map((pill) => (
          <span key={pill.label} className="glass-pill text-xs">
            <span style={{ color: 'var(--accent)' }}>{pill.icon}</span>
            {pill.label}
          </span>
        ))}
      </motion.div>
    </section>
  );
};
