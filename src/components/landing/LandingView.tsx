'use client';

import React from 'react';
import { Hero } from './Hero';
import { BeforeAfterToggle } from './BeforeAfterToggle';
import { LayoutGrid, Cpu, Palette, Sparkles, Wand2, Globe, Flame, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import SpotlightCard from '@/components/ui/SpotlightCard';
import ShinyText from '@/components/ui/ShinyText';
import Magnet from '@/components/ui/Magnet';
import { useTheme } from '@/components/theme/ThemeProvider';

const FEATURES = [
  {
    icon: <Palette size={20} />,
    title: 'Theme System',
    desc: 'Apply luminous color themes — from Dracula to Apple Liquid Glass — across all profile visuals in one click.',
    color: '#38bdf8',
    href: '/themes',
  },
  {
    icon: <Cpu size={20} />,
    title: 'Profile Analyzer',
    desc: 'Scan any GitHub profile to extract stats, streak counts, and language patterns automatically.',
    color: '#a78bfa',
    href: '/visualize',
  },
  {
    icon: <LayoutGrid size={20} />,
    title: 'Live Workspace',
    desc: 'Tweak sections, write bios, and customize SVG cards with instant side-by-side preview syncing.',
    color: '#f472b6',
    href: '/cards',
  },
  {
    icon: <Sparkles size={20} />,
    title: 'AI Bio Generator',
    desc: 'Generate polished career headlines, bios, and custom README blocks with one click.',
    color: '#34d399',
    href: '/ai',
  },
  {
    icon: <Wand2 size={20} />,
    title: 'GitHub Wrapped',
    desc: 'Get an AI-narrated year-in-code summary with stats, personality analysis, and benchmarks.',
    color: '#fbbf24',
    href: '/wrapped',
  },
  {
    icon: <Globe size={20} />,
    title: 'Profile & Repo Skins',
    desc: 'Build hosted, themed profile pages and repo showcase skins with animated glass widgets.',
    color: '#22d3ee',
    href: '/skins/repo',
  },
  {
    icon: <Flame size={20} />,
    title: 'Roast Lab',
    desc: 'Get a playful, shareable AI roast of any GitHub profile with instant card export.',
    color: '#fb7185',
    href: '/roast',
  },
  {
    icon: <Activity size={20} />,
    title: 'Repo Visualizer',
    desc: 'Turn repository structure, languages, and commit cadence into crisp visual diagrams.',
    color: '#60a5fa',
    href: '/visualize',
  },
];

export const LandingView: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="min-h-screen pb-12">
      <Hero />
      <BeforeAfterToggle />

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-16">
        <div className="text-center mb-12">
          <h3
            className="text-3xl md:text-4xl font-bold tracking-tight mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            Everything{' '}
            <ShinyText
              text="You Need"
              color={isLight ? '#2563eb' : '#38bdf8'}
              shineColor={isLight ? '#7c3aed' : '#e0f2fe'}
              speed={3}
            />
          </h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            A complete Apple Liquid Glass toolkit to design, customize, and export your GitHub presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <Link href={f.href} className="block h-full">
                <SpotlightCard
                  theme={isLight ? 'light' : 'dark'}
                  spotlightColor={f.color}
                  intensity={0.28}
                  borderGlow={0.35}
                  className="h-full p-6 rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    border: '1px solid var(--glass-border)',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(24px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                    boxShadow: 'inset 0 1px 0 var(--glass-highlight), var(--glass-shadow)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      border: `1px solid ${f.color}40`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), 0 8px 22px -8px ${f.color}55`,
                      backgroundColor: `${f.color}18`,
                      color: f.color,
                    }}
                  >
                    {f.icon}
                  </div>
                  <h4
                    className="text-base font-semibold tracking-tight mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {f.title}
                  </h4>
                  <p className="text-xs leading-relaxed font-sans" style={{ color: 'var(--text-secondary)' }}>
                    {f.desc}
                  </p>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Magnet padding={40} magnetStrength={4} maxOffset={8}>
            <Link href="/cards" className="btn-primary text-base px-9 py-4">
              Start Building Your Profile
            </Link>
          </Magnet>
        </motion.div>
      </div>
    </div>
  );
};
