'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Github } from 'lucide-react';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="mt-20 pb-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="glass-panel p-8">
          <div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8"
            style={{ borderBottom: '1px solid var(--border-light)' }}
          >
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border-strong)',
                    boxShadow: 'var(--glass-rim)',
                  }}
                >
                  <span className="font-bold text-xs" style={{ color: 'var(--text-primary)' }}>
                    GC
                  </span>
                </div>
                <span className="font-bold text-base tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  GitCraft
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                100% free, open-source GitHub profile studio. Design READMEs, animated SVG skins, and developer visuals without paywalls.
              </p>
            </div>

            {/* Builders */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                Builders
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  { href: '/cards', label: 'README Studio' },
                  { href: '/cards/svg', label: '20-Design SVG Studio' },
                  { href: '/skins/repo', label: 'Repo Skins' },
                  { href: '/skins/widgets', label: 'Bento Widgets' },
                  { href: '/themes', label: 'Themes (38)' },
                  { href: '/avatar', label: 'Avatar Studio' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio Labs */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                Studio Labs
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  { href: '/visualize', label: 'Repo Visualizer' },
                  { href: '/ai', label: 'AI Profile Lab' },
                  { href: '/roast', label: 'Profile Roast' },
                  { href: '/wrapped', label: 'GitHub Wrapped' },
                  { href: '/templates', label: '22+ Templates' },
                  { href: '/readme-agent', label: 'Live README Agent' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                Project
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/about" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                    About GitCraft
                  </Link>
                </li>
                <li>
                  <Link href="/daily" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                    Daily Dev Card
                  </Link>
                </li>
                <li>
                  <Link href="/erased" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                    Erased Graph Toy
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/Crystal-Studio-Labs/GitCraft"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Github size={12} /> GitHub Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} GitCraft · Open Source (MIT)
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono" style={{ color: 'var(--text-muted)' }}>
              <span>Built by</span>
              <a
                href="https://sahooshuvranshu.is-a.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                SahooShuvranshu
              </a>
              <span>&amp;</span>
              <a
                href="https://github.com/Crystal-Studio-Labs"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline inline-flex items-center gap-1"
                style={{ color: 'var(--text-primary)' }}
              >
                <Github size={11} /> Crystal Studio Labs
              </a>
            </div>

            <span className="glass-pill text-[11px] font-mono">
              Made with <Heart size={11} style={{ color: 'var(--danger)' }} /> · Press ⌘K
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
