'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Palette, Cpu, LayoutGrid, Flame, Layers } from 'lucide-react';
import Link from 'next/link';
import Plasma from '@/components/ui/Plasma';
import GlassSurface from '@/components/ui/GlassSurface';
import BlurText from '@/components/ui/BlurText';
import ShinyText from '@/components/ui/ShinyText';
import Magnet from '@/components/ui/Magnet';
import { TypingEffect } from '@/components/ui/TypingEffect';
import { useTheme } from '@/components/theme/ThemeProvider';

export const Hero: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="relative py-20 md:py-28 px-4 md:px-8 max-w-6xl mx-auto text-center overflow-hidden">
      {/* Liquid Plasma centerpiece */}
      <div
        className="absolute inset-x-0 -top-6 h-[480px] pointer-events-none rounded-[36px] overflow-hidden opacity-90"
        aria-hidden="true"
      >
        <Plasma
          color={isLight ? '#007aff' : '#38bdf8'}
          speed={0.65}
          direction="forward"
          scale={1.1}
          twist={1.1}
          wave={1.0}
          softness={1.15}
          shine={0.75}
          brightness={isLight ? 0.9 : 0.85}
          grain={0.03}
          quality={0.75}
          mouseInteractive
          opacity={isLight ? 0.36 : 0.65}
          lightMode={isLight}
        />
      </div>

      {/* Top floating glass pill */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 inline-flex items-center gap-2 mb-8"
      >
        <span className="glass-pill">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: 'var(--accent)',
              boxShadow: '0 0 10px rgba(var(--accent-rgb), 0.8)',
            }}
          />
          <ShinyText
            text="GitHub Profile Studio • Liquid Glass"
            color={isLight ? '#0f172a' : '#e2e8f0'}
            shineColor={isLight ? '#2563eb' : '#38bdf8'}
            speed={3.2}
          />
        </span>
      </motion.div>

      {/* Main Heading with BlurText */}
      <div className="relative z-10 mb-6">
        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.04]"
          style={{ color: 'var(--text-primary)' }}
        >
          <BlurText
            text="Turn Your GitHub Into"
            delay={45}
            animateBy="words"
            direction="top"
            trigger="load"
            className="justify-center"
          />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-4 inline-flex justify-center"
        >
          <GlassSurface
            width="auto"
            height="auto"
            borderRadius={28}
            borderWidth={0.07}
            brightness={isLight ? 68 : 44}
            opacity={isLight ? 0.85 : 0.88}
            blur={14}
            displace={0.45}
            backgroundOpacity={isLight ? 0.35 : 0.14}
            saturation={1.6}
            distortionScale={-140}
            className="px-7 py-2.5"
          >
            <ShinyText
              text="A Masterpiece"
              color={isLight ? '#0062cc' : '#7dd3fc'}
              shineColor={isLight ? '#7c3aed' : '#ffffff'}
              speed={2.8}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none"
            />
          </GlassSurface>
        </motion.div>
      </div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="relative z-10 text-base md:text-xl max-w-2xl mx-auto mb-4 font-sans leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        Design luminous, frosted markdown profiles, render live streaks, repo skins, and AI-crafted bios.
      </motion.p>

      {/* Typing subline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="relative z-10 text-sm md:text-base font-mono mb-10 h-7"
        style={{ color: 'var(--accent)' }}
      >
        <TypingEffect
          texts={[
            'Profile cards & Liquid Glass themes',
            'AI-powered README generation & Roast Lab',
            'Repo Skins, Widgets & GitHub Wrapped',
            'Developer avatars & visualizers',
          ]}
        />
      </motion.div>

      {/* CTA Row with Magnet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.55 }}
        className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Magnet padding={40} magnetStrength={4} maxOffset={8}>
          <Link href="/cards" className="btn-primary text-base px-8 py-3.5">
            <Terminal size={18} />
            Launch Card Studio
            <ArrowRight size={18} />
          </Link>
        </Magnet>

        <Magnet padding={36} magnetStrength={4} maxOffset={7}>
          <Link href="/skins/repo" className="btn-secondary text-base px-7 py-3.5">
            <Layers size={18} />
            Explore Repo Skins
          </Link>
        </Magnet>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.65 }}
        className="relative z-10 flex flex-wrap justify-center gap-2.5 mt-12"
      >
        {[
          { icon: <Palette size={13} />, label: '10+ Themes' },
          { icon: <Cpu size={13} />, label: 'AI-Powered' },
          { icon: <LayoutGrid size={13} />, label: 'Live Preview' },
          { icon: <Flame size={13} />, label: 'Roast Lab' },
        ].map((pill, i) => (
          <span key={i} className="glass-pill">
            {pill.icon}
            {pill.label}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
