'use client';

import React from 'react';
import { Heart, Code, Users, Sparkles, Terminal, Globe, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">
            About <span style={{ color: 'var(--accent)' }}>GitCraft</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A GitHub profile toolkit for README Studio, profile cards, avatars, themes, and developer portfolio visuals.
          </p>
        </motion.div>

        {/* Mission */}
        <div className="p-8 mb-8" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="font-black font-archivo text-xl uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}>
            <Heart size={20} /> Our Mission
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Every developer deserves a polished GitHub profile — not just those who are design experts. GitCraft exists to bridge the gap between raw GitHub data and a professional developer showcase.
          </p>
          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            We believe your code portfolio should be as well-crafted as your code itself. Our tools transform plain READMEs into visually stunning, themed developer profiles.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: <Code size={24} />, title: 'Free to Use', desc: 'All tools are completely free. No paywalls, no premium gates on core features.', color: 'var(--accent)' },
            { icon: <Users size={24} />, title: 'Community First', desc: 'Built by developers, for developers. We listen to feedback and ship features the community requests.', color: 'var(--purple)' },
            { icon: <Sparkles size={24} />, title: 'AI-Powered', desc: 'Leveraging AI to generate bios, analyze profiles, and create portfolio stories automatically.', color: 'var(--pink)' },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6"
              style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}
            >
              <div className="mb-3" style={{ color: value.color }}>{value.icon}</div>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-2" style={{ color: 'var(--text-primary)' }}>
                {value.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* What We Offer */}
        <div className="p-8 mb-8" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="font-black font-archivo text-xl uppercase tracking-wider mb-6 flex items-center gap-2" style={{ color: 'var(--purple)' }}>
            <Terminal size={20} /> What We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Card Studio — Design profile cards with live preview',
              'Theme Gallery — Curated color themes',
              'Avatar Studio — Generate theme-matched avatars',
              'AI Profile Lab — Analyze and optimize your profile',
              'README Generator — AI-powered README creation',
              'GitHub Wrapped — Year-in-code summary',
              'Daily Dev Card — Share your daily progress',
              'Repo Visualizer — Architecture diagrams',
              'SVG Card APIs — Stats, streak, and language cards',
              'Chrome Extension — Quick tools on GitHub',
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-2 text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--success)' }} className="mt-0.5">✓</span> {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Developer Credits */}
        <div className="p-8 text-center" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
          <Globe size={32} className="mx-auto mb-4" style={{ color: 'var(--accent)' }} />
          <h2 className="font-black font-archivo text-xl uppercase tracking-wider mb-4" style={{ color: 'var(--text-primary)' }}>
            Developed By
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://sahooshuvranshu.is-a.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-bold transition-colors hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <Terminal size={16} />
              SahooShuvranshu
            </a>
            <span style={{ color: 'var(--text-muted)' }}>&</span>
            <a
              href="https://github.com/Crystal-Studio-Labs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-bold transition-colors hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <Github size={16} />
              Crystal Studio Labs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
