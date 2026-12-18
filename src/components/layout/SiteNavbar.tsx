'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/theme/ThemeProvider';
import {
  Menu,
  X,
  Sparkles,
  Terminal,
  Palette,
  User,
  Wand2,
  LayoutGrid,
  Github,
  LogOut,
  LogIn,
  Sun,
  Moon,
  FileText,
  Layers,
  Flame,
  Activity,
  FolderGit2,
  Command,
  ChevronDown,
  Eraser,
  Calendar,
} from 'lucide-react';

const PRIMARY_TABS = [
  { href: '/', label: 'Home' },
  { href: '/cards', label: 'Studio' },
  { href: '/skins/repo', label: 'Skins' },
  { href: '/cards/svg', label: 'SVG Cards' },
  { href: '/themes', label: 'Themes' },
];

const ALL_TOOLS = [
  { href: '/', label: 'Home', desc: 'Landing & overview', icon: <Terminal size={15} /> },
  { href: '/cards', label: 'README Studio', desc: 'Split-pane builder & live preview', icon: <LayoutGrid size={15} /> },
  { href: '/cards/svg', label: '20-Design SVG Studio', desc: '12 skins, 10 styles, 38 themes', icon: <Sparkles size={15} /> },
  { href: '/skins/repo', label: 'Repo Skins', desc: 'Repository README skin generator', icon: <FolderGit2 size={15} /> },
  { href: '/skins/widgets', label: 'Profile Widgets', desc: '1–4 column bento profile widgets', icon: <Layers size={15} /> },
  { href: '/themes', label: 'Theme Gallery', desc: 'Browse 38 color palettes', icon: <Palette size={15} /> },
  { href: '/templates', label: '22+ Templates', desc: 'Ready-to-ship profile layouts', icon: <FileText size={15} /> },
  { href: '/visualize', label: 'Repo Visualizer', desc: 'Mermaid & module architecture maps', icon: <Activity size={15} /> },
  { href: '/ai', label: 'AI Profile Lab', desc: 'BYOK Gemini / OpenAI / Ollama', icon: <Sparkles size={15} /> },
  { href: '/readme-generator', label: 'README Generator', desc: 'One-click AI profile README', icon: <FileText size={15} /> },
  { href: '/readme-agent', label: 'Live README Agent', desc: 'Real-time streaming writer', icon: <Terminal size={15} /> },
  { href: '/roast', label: 'Profile Roast', desc: 'Playful GitHub roast card', icon: <Flame size={15} /> },
  { href: '/wrapped', label: 'GitHub Wrapped', desc: 'Year-in-code summary', icon: <Wand2 size={15} /> },
  { href: '/avatar', label: 'Avatar Studio', desc: 'SVG & 400–1024px PNG avatars', icon: <User size={15} /> },
  { href: '/erased', label: 'Erased', desc: 'Interactive contribution canvas', icon: <Eraser size={15} /> },
  { href: '/daily', label: 'Daily Dev Card', desc: '#BuildInPublic daily card', icon: <Calendar size={15} /> },
];

export const SiteNavbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isLight = theme === 'light';
  const user = session?.user;
  const isLoggedIn = !!user;

  const isTabActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/cards/svg') return pathname === '/cards/svg';
    if (href === '/cards') return pathname === '/cards';
    if (href === '/skins/repo') return pathname.startsWith('/skins');
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setToolsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTools = ALL_TOOLS.filter(
    (t) =>
      t.label.toLowerCase().includes(query.toLowerCase()) ||
      t.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-50 pt-3 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <nav
            aria-label="Primary Navigation"
            className="liquid-glass-elevated flex items-center justify-between gap-2 px-3 py-2"
            style={{ borderRadius: '9999px' }}
          >
            {/* Brand — Always visible on mobile & desktop */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 pl-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: isLight
                    ? 'linear-gradient(135deg, #0b1220 0%, #1e293b 100%)'
                    : 'rgba(255, 255, 255, 0.10)',
                  border: '1px solid var(--glass-border-strong)',
                  boxShadow: 'var(--glass-rim)',
                }}
              >
                <span
                  className="font-bold text-xs tracking-tight"
                  style={{ color: '#ffffff' }}
                >
                  GC
                </span>
              </div>
              <span
                className="font-bold text-sm tracking-tight whitespace-nowrap"
                style={{ color: 'var(--text-primary)' }}
              >
                GitCraft
              </span>
            </Link>

            {/* Desktop Capsule Pill Tabs */}
            <div
              className="hidden lg:flex items-center gap-1 p-1 rounded-full"
              style={{
                background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--glass-border)',
              }}
            >
              {PRIMARY_TABS.map((tab) => {
                const active = isTabActive(tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors"
                    style={{
                      color: active
                        ? isLight
                          ? '#ffffff'
                          : '#030407'
                        : 'var(--text-secondary)',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: isLight ? '#0b1220' : '#ffffff',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </Link>
                );
              })}

              {/* Tools Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setToolsOpen((p) => !p)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Tools <ChevronDown size={13} />
                </button>

                <AnimatePresence>
                  {toolsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-3 w-80 p-2 rounded-3xl liquid-glass-elevated grid grid-cols-1 gap-1 max-h-[70vh] overflow-y-auto"
                    >
                      {ALL_TOOLS.filter((t) => !PRIMARY_TABS.some((p) => p.href === t.href)).map((tool) => (
                        <Link
                          key={tool.href}
                          href={tool.href}
                          onClick={() => setToolsOpen(false)}
                          className="flex items-start gap-3 px-3 py-2 rounded-2xl transition-colors hover:bg-white/10"
                        >
                          <span className="mt-0.5" style={{ color: 'var(--accent)' }}>
                            {tool.icon}
                          </span>
                          <div>
                            <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                              {tool.label}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {tool.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Command Palette Trigger */}
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-colors"
                style={{
                  background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-secondary)',
                }}
                title="Quick Jump (Ctrl/Cmd + K)"
              >
                <Command size={12} />
                <span>K</span>
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
                title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                aria-label="Toggle theme"
              >
                {isLight ? <Moon size={14} /> : <Sun size={14} />}
              </button>

              {/* Auth */}
              {isLoggedIn ? (
                <div className="hidden md:flex items-center gap-1.5">
                  <div
                    className="flex items-center gap-2 px-2.5 py-1 rounded-full"
                    style={{
                      background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    {(user as any).avatarUrl ? (
                      <img
                        src={(user as any).avatarUrl}
                        alt={user.name || 'User'}
                        className="w-5 h-5 rounded-full"
                      />
                    ) : (
                      <User size={13} style={{ color: 'var(--accent)' }} />
                    )}
                    <span className="text-xs font-mono font-medium" style={{ color: 'var(--text-primary)' }}>
                      @{(user as any).login || user.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => signOut()}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: 'var(--danger-light)',
                      color: 'var(--danger)',
                      border: '1px solid rgba(239, 68, 68, 0.25)',
                    }}
                    title="Sign Out"
                  >
                    <LogOut size={13} />
                  </button>
                </div>
              ) : (
                <Link
                  href="/sign-in"
                  className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    background: isLight ? '#0b1220' : '#ffffff',
                    color: isLight ? '#ffffff' : '#030407',
                  }}
                >
                  <LogIn size={12} />
                  Sign In
                </Link>
              )}

              <a
                href="https://github.com/Crystal-Studio-Labs/GitCraft"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center"
                style={{
                  background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={15} /> : <Menu size={15} />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="lg:hidden mt-2 p-4 rounded-3xl liquid-glass-elevated"
              >
                <div className="grid grid-cols-2 gap-2">
                  {ALL_TOOLS.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-2 transition-colors"
                        style={{
                          color: active ? (isLight ? '#ffffff' : '#030407') : 'var(--text-primary)',
                          background: active
                            ? isLight
                              ? '#0b1220'
                              : '#ffffff'
                            : isLight
                            ? 'rgba(15, 23, 42, 0.04)'
                            : 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid var(--glass-border)',
                        }}
                      >
                        {link.icon}
                        <span className="truncate">{link.label}</span>
                      </Link>
                    );
                  })}
                </div>
                {!isLoggedIn && (
                  <Link
                    href="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full mt-3 text-xs py-2.5"
                  >
                    <Github size={14} /> Optional GitHub Sign In
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Command Palette Modal (⌘K) */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
            style={{ background: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(8px)' }}
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              className="w-full max-w-lg rounded-3xl liquid-glass-elevated p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to studio, skins, visualizer, roast..."
                className="mb-3"
              />
              <div className="max-h-72 overflow-y-auto space-y-1">
                {filteredTools.map((t) => (
                  <button
                    key={t.href}
                    type="button"
                    onClick={() => {
                      setPaletteOpen(false);
                      setQuery('');
                      router.push(t.href);
                    }}
                    className="w-full text-left flex items-center justify-between px-3 py-2.5 rounded-2xl transition-colors hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <span style={{ color: 'var(--accent)' }}>{t.icon}</span>
                      <div>
                        <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {t.label}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {t.desc}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {t.href}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
