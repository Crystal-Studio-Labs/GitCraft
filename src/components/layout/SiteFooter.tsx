'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Terminal, Github } from 'lucide-react';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="mt-24 px-3 pb-28 md:px-6">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 glass-panel">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, var(--accent) 0%, #6366f1 100%)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.42), 0 8px 20px -6px rgba(var(--accent-rgb), 0.5)',
                }}
              >
                <span className="font-bold text-xs tracking-tight text-white">GC</span>
              </div>
              <span className="font-bold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
                GitCraft
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              GitHub profile studio crafted with Apple Liquid Glass. Design, customize, and export luminous READMEs, cards, skins, and avatars.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-semibold text-xs tracking-wide uppercase mb-4" style={{ color: 'var(--accent)' }}>
              Tools
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: '/cards', label: 'Card Studio' },
                { href: '/themes', label: 'Themes' },
                { href: '/skins/repo', label: 'Repo Skins' },
                { href: '/skins/widgets', label: 'Widgets Gallery' },
                { href: '/avatar', label: 'Avatar Studio' },
                { href: '/ai', label: 'AI Profile Lab' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-xs tracking-wide uppercase mb-4" style={{ color: 'var(--purple)' }}>
              Studio Labs
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: '/visualize', label: 'Repo Visualizer' },
                { href: '/roast', label: 'Profile Roast' },
                { href: '/wrapped', label: 'GitHub Wrapped' },
                { href: '/templates', label: 'Templates' },
                { href: '/readme-generator', label: 'README Generator' },
                { href: '/readme-agent', label: 'README Agent' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Project */}
          <div>
            <h4 className="font-semibold text-xs tracking-wide uppercase mb-4" style={{ color: 'var(--pink)' }}>
              Project
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="text-xs transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/daily" className="text-xs transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                  Daily Dev Card
                </Link>
              </li>
              <li>
                <Link href="/extension" className="text-xs transition-colors hover:underline" style={{ color: 'var(--text-secondary)' }}>
                  Chrome Extension
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Crystal-Studio-Labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs transition-colors hover:underline flex items-center gap-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Github size={11} /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border-light)' }}
        >
          <p className="text-[11px] font-mono flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
            <Terminal size={11} /> GitCraft &copy; {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <span>Developed by</span>
            <a
              href="https://sahooshuvranshu.is-a.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-colors hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              SahooShuvranshu
            </a>
            <span>&amp;</span>
            <a
              href="https://github.com/Crystal-Studio-Labs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-colors hover:underline flex items-center gap-1"
              style={{ color: 'var(--accent)' }}
            >
              <Github size={11} /> Crystal Studio Labs
            </a>
          </div>

          <p className="text-[11px] flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
            Built with <Heart size={11} style={{ color: 'var(--danger)' }} /> for developers
          </p>
        </div>
      </div>
    </footer>
  );
};
