'use client';

import React from 'react';
import { Hero } from './Hero';
import { BeforeAfterToggle } from './BeforeAfterToggle';
import { LayoutGrid, Cpu, Palette, Sparkles, Wand2, Globe, Flame, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Magnet from '@/components/ui/Magnet';
import { useTheme } from '@/components/theme/ThemeProvider';

const FEATURES = [
  {
    icon: <Palette size={19} />,
    title: '38 Color Themes',
    desc: 'Apply Dracula, Tokyo Night, Matrix, Aurora, or Liquid Glass across every card and README block.',
    color: '#60a5fa',
    href: '/themes',
  },
  {
    icon: <Globe size={19} />,
    title: '12 SVG Design Skins',
    desc: 'Blueprint CAD, CRT/TUI, Pixel RPG, Holo Foil, PCB, and macOS Aqua in light & dark modes.',
    color: '#a855f7',
    href: '/skins/repo',
  },
  {
    icon: <LayoutGrid size={19} />,
    title: 'README Studio',
    desc: 'Split-pane editor with section reordering, <picture> dual-mode embeds, and zero-login export.',
    color: '#38bdf8',
    href: '/cards',
  },
  {
    icon: <Sparkles size={19} />,
    title: 'BYOK & Ollama AI',
    desc: 'Generate bios, stream READMEs, and analyze profiles with Gemini, OpenAI, Anthropic, or local Ollama.',
    color: '#34d399',
    href: '/ai',
  },
  {
    icon: <Wand2 size={19} />,
    title: 'GitHub Wrapped',
    desc: 'Real GraphQL year-in-code summary with streaks, top languages, and shareable SVG cards.',
    color: '#fbbf24',
    href: '/wrapped',
  },
  {
    icon: <Activity size={19} />,
    title: 'Repo Visualizer',
    desc: 'Inspect any repository tree and export Mermaid.js architecture diagrams and module maps.',
    color: '#60a5fa',
    href: '/visualize',
  },
  {
    icon: <Flame size={19} />,
    title: 'Profile Roast',
    desc: 'Playful AI or deterministic roast of any GitHub account with a downloadable SVG card.',
    color: '#fb7185',
    href: '/roast',
  },
  {
    icon: <Cpu size={19} />,
    title: 'Avatar & Showcase',
    desc: 'Procedural theme-matched PNG avatars (up to 1024px) and exportable developer showcase pages.',
    color: '#c084fc',
    href: '/avatar',
  },
];

export const LandingView: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="min-h-screen pb-8">
      <Hero />
      <BeforeAfterToggle />

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 mt-14">
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl font-bold tracking-tight mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Everything <span className="gradient-text">You Need</span>
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A complete, open-source developer profile toolkit — unified in Apple Liquid Glass.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <Link href={f.href} className="block h-full">
                <SpotlightCard
                  theme={isLight ? 'light' : 'dark'}
                  spotlightColor={f.color}
                  intensity={0.22}
                  borderGlow={0.28}
                  className="glass-card h-full p-6"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.07)',
                      border: '1px solid var(--glass-border)',
                      color: f.color,
                    }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold tracking-tight mb-1.5" style={{ color: 'var(--text-primary)' }}>
                    {f.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {f.desc}
                  </p>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Magnet padding={50} magnetStrength={4}>
            <Link href="/cards" className="btn-primary text-sm md:text-base px-8 py-3.5">
              Start Building Your Profile
            </Link>
          </Magnet>
        </div>
      </section>
    </div>
  );
};
