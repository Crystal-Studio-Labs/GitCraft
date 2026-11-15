'use client';

import React from 'react';
import { Hero } from './Hero';
import { BeforeAfterToggle } from './BeforeAfterToggle';
import { LayoutGrid, Cpu, Palette, Sparkles, Wand2, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlowCard } from '@/components/animations/GlowCard';
import { GradientText } from '@/components/animations/GradientText';

const FEATURES = [
  { icon: <Palette size={24} />, title: 'Theme System', desc: 'Apply complete color themes — from Dracula to Cyberpunk — across all your profile visuals in one click.', color: 'var(--accent)' },
  { icon: <Cpu size={24} />, title: 'Profile Analyzer', desc: 'Scan any GitHub profile to extract stats, streak counts, and language patterns automatically.', color: 'var(--purple)' },
  { icon: <LayoutGrid size={24} />, title: 'Live Workspace', desc: 'Tweak sections, write bios, and customize cards with instant side-by-side preview syncing.', color: 'var(--pink)' },
  { icon: <Sparkles size={24} />, title: 'AI Bio Generator', desc: 'Generate polished career headlines, bios, and custom text blocks with one click.', color: 'var(--success)' },
  { icon: <Wand2 size={24} />, title: 'GitHub Wrapped', desc: 'Get an AI-narrated year-in-code summary with stats, personality analysis, and benchmarks.', color: 'var(--warning)' },
  { icon: <Globe size={24} />, title: 'Profile Skins', desc: 'Create hosted, themed profile pages that showcase your work with animated cards and visuals.', color: 'var(--cyan)' },
];

export const LandingView: React.FC = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)' }} className="min-h-screen pb-20">
      <Hero />
      <BeforeAfterToggle />

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-black font-archivo tracking-wider uppercase mb-2" style={{ color: 'var(--text-primary)' }}>
            Everything <GradientText>You Need</GradientText>
          </h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            A complete toolkit to design, customize, and export your GitHub profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <GlowCard glowColor={f.color}>
                <div className="p-6">
                  <div
                    className="w-12 h-12 flex items-center justify-center mb-4"
                    style={{
                      border: 'var(--border-brutal)',
                      boxShadow: 'var(--shadow-sm)',
                      backgroundColor: 'var(--bg-primary)',
                      color: f.color,
                    }}
                  >
                    {f.icon}
                  </div>
                  <h4 className="text-lg font-black font-archivo uppercase mb-2 tracking-wide" style={{ color: 'var(--text-primary)' }}>
                    {f.title}
                  </h4>
                  <p className="text-xs leading-relaxed font-sans" style={{ color: 'var(--text-muted)' }}>
                    {f.desc}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/cards" className="btn-primary text-lg px-8 py-4">
            Start Building Your Profile
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
