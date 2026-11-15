'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Terminal, Github } from 'lucide-react';

export const SiteFooter: React.FC = () => {
  return (
    <footer style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }} className="mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 flex items-center justify-center"
                style={{ backgroundColor: 'var(--accent)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
              >
                <span className="font-black font-archivo text-sm" style={{ color: 'var(--text-inverse)' }}>GC</span>
              </div>
              <span className="font-black font-archivo text-lg uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                GitCraft
              </span>
            </div>
            <p className="text-xs font-mono leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              GitHub profile toolkit. Design, customize, and export stunning READMEs, cards, and avatars.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-black font-archivo text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--accent)' }}>
              Tools
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/cards', label: 'Card Studio' },
                { href: '/themes', label: 'Themes' },
                { href: '/avatar', label: 'Avatar Studio' },
                { href: '/ai', label: 'AI Profile Lab' },
                { href: '/wrapped', label: 'GitHub Wrapped' },
                { href: '/daily', label: 'Daily Dev Card' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs font-mono transition-colors" style={{ color: 'var(--text-muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-black font-archivo text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--purple)' }}>
              Resources
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/readme-generator', label: 'README Generator' },
                { href: '/readme-agent', label: 'README Agent' },
                { href: '/visualize', label: 'Repo Visualizer' },
                { href: '/erased', label: 'Erased Tool' },
                { href: '/extension', label: 'Chrome Extension' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs font-mono transition-colors" style={{ color: 'var(--text-muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black font-archivo text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--pink)' }}>
              Project
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-xs font-mono transition-colors" style={{ color: 'var(--text-muted)' }}>
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Crystal-Studio-Labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono transition-colors flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Github size={10} /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar — Developer Credits */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border-light)' }}
        >
          <p className="text-[10px] font-mono uppercase tracking-wider flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
            <Terminal size={10} /> GitCraft &copy; {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-4 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>Developed by</span>
            <a
              href="https://sahooshuvranshu.is-a.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition-colors hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              SahooShuvranshu
            </a>
            <span>&</span>
            <a
              href="https://github.com/Crystal-Studio-Labs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition-colors hover:underline flex items-center gap-1"
              style={{ color: 'var(--accent)' }}
            >
              <Github size={10} /> Crystal Studio Labs
            </a>
          </div>

          <p className="text-[10px] font-mono uppercase tracking-wider flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
            Built with <Heart size={10} style={{ color: 'var(--danger)' }} /> for developers
          </p>
        </div>
      </div>
    </footer>
  );
};
