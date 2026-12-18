'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from '@/components/theme/ThemeProvider';
import Dock, { type DockItemData } from '@/components/ui/Dock';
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
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: <Terminal size={13} /> },
  { href: '/cards', label: 'Cards', icon: <LayoutGrid size={13} /> },
  { href: '/themes', label: 'Themes', icon: <Palette size={13} /> },
  { href: '/skins/repo', label: 'Repo Skins', icon: <FolderGit2 size={13} /> },
  { href: '/skins/widgets', label: 'Widgets', icon: <Layers size={13} /> },
  { href: '/visualize', label: 'Visualize', icon: <Activity size={13} /> },
  { href: '/roast', label: 'Roast', icon: <Flame size={13} /> },
  { href: '/ai', label: 'AI Lab', icon: <Sparkles size={13} /> },
  { href: '/wrapped', label: 'Wrapped', icon: <Wand2 size={13} /> },
  { href: '/avatar', label: 'Avatar', icon: <User size={13} /> },
  { href: '/templates', label: 'Templates', icon: <FileText size={13} /> },
];

const DESKTOP_PRIMARY_LINKS = [
  { href: '/cards', label: 'Cards', icon: <LayoutGrid size={13} /> },
  { href: '/themes', label: 'Themes', icon: <Palette size={13} /> },
  { href: '/skins/repo', label: 'Repo Skins', icon: <FolderGit2 size={13} /> },
  { href: '/skins/widgets', label: 'Widgets', icon: <Layers size={13} /> },
  { href: '/roast', label: 'Roast', icon: <Flame size={13} /> },
  { href: '/visualize', label: 'Visualizer', icon: <Activity size={13} /> },
  { href: '/ai', label: 'AI Lab', icon: <Sparkles size={13} /> },
];

export const SiteNavbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const user = session?.user;
  const isLoggedIn = !!user;

  const dockItems: DockItemData[] = useMemo(
    () => [
      {
        label: 'Studio',
        icon: <Terminal size={20} />,
        active: pathname === '/',
        onClick: () => router.push('/'),
      },
      {
        label: 'Skins',
        icon: <Layers size={20} />,
        active: pathname.startsWith('/skins'),
        onClick: () => router.push('/skins/repo'),
      },
      {
        label: 'Cards',
        icon: <LayoutGrid size={20} />,
        active: pathname.startsWith('/cards'),
        onClick: () => router.push('/cards'),
      },
      {
        label: 'Themes',
        icon: <Palette size={20} />,
        active: pathname.startsWith('/themes'),
        onClick: () => router.push('/themes'),
      },
      {
        label: 'Avatar',
        icon: <User size={20} />,
        active: pathname.startsWith('/avatar'),
        onClick: () => router.push('/avatar'),
      },
      {
        label: 'AI Lab',
        icon: <Sparkles size={20} />,
        active: pathname.startsWith('/ai'),
        onClick: () => router.push('/ai'),
      },
      {
        label: 'Wrapped',
        icon: <Wand2 size={20} />,
        active: pathname.startsWith('/wrapped'),
        onClick: () => router.push('/wrapped'),
      },
      {
        label: 'Visualizer',
        icon: <Activity size={20} />,
        active: pathname.startsWith('/visualize'),
        onClick: () => router.push('/visualize'),
      },
    ],
    [pathname, router]
  );

  return (
    <>
      <div className="sticky top-0 z-50 px-3 pt-4 md:px-6 pointer-events-none">
        <header
          className="max-w-7xl mx-auto pointer-events-auto rounded-full transition-all duration-300"
          style={{
            background: 'var(--bg-nav)',
            backdropFilter: 'blur(26px) saturate(190%)',
            WebkitBackdropFilter: 'blur(26px) saturate(190%)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'inset 0 1px 0 var(--glass-highlight), var(--glass-shadow)',
          }}
        >
          <div className="px-3.5 md:px-5 flex items-center justify-between h-14 gap-3">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, var(--accent) 0%, #6366f1 100%)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.42), 0 8px 20px -6px rgba(var(--accent-rgb), 0.55)',
                }}
              >
                <span className="font-bold text-xs tracking-tight text-white">GC</span>
              </div>
              <span
                className="font-bold text-base tracking-tight hidden sm:block"
                style={{ color: 'var(--text-primary)' }}
              >
                GitCraft
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-1">
              {DESKTOP_PRIMARY_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-1.5 font-medium text-xs flex items-center gap-1.5 rounded-full transition-all duration-200 whitespace-nowrap"
                    style={{
                      color: active ? '#ffffff' : 'var(--text-secondary)',
                      background: active
                        ? 'linear-gradient(135deg, var(--accent) 0%, #6366f1 100%)'
                        : 'transparent',
                      border: active ? '1px solid rgba(255,255,255,0.24)' : '1px solid transparent',
                      boxShadow: active
                        ? 'inset 0 1px 0 rgba(255,255,255,0.35), 0 6px 18px -6px rgba(var(--accent-rgb), 0.5)'
                        : 'none',
                    }}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/cards"
                className="hidden md:flex px-4 py-2 rounded-full font-semibold text-xs items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap text-white"
                style={{
                  background: 'linear-gradient(135deg, var(--accent) 0%, #6366f1 100%)',
                  border: '1px solid rgba(255,255,255,0.26)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.38), 0 10px 24px -8px rgba(var(--accent-rgb), 0.55)',
                }}
              >
                <Sparkles size={13} />
                Launch Studio
              </Link>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full transition-all duration-200 hover:scale-105"
                style={{
                  border: '1px solid var(--glass-border)',
                  boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                  backgroundColor: 'var(--glass-bg)',
                  color: 'var(--text-primary)',
                }}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              {/* Auth section */}
              {isLoggedIn ? (
                <div className="hidden md:flex items-center gap-2">
                  <div
                    className="flex items-center gap-2 px-2.5 py-1 rounded-full"
                    style={{
                      border: '1px solid var(--glass-border)',
                      backgroundColor: 'var(--glass-bg)',
                      boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                    }}
                  >
                    {(user as any)?.avatarUrl ? (
                      <img
                        src={(user as any).avatarUrl}
                        alt={user?.name || ''}
                        className="w-6 h-6 rounded-full"
                        style={{ border: '1px solid var(--glass-border-strong)' }}
                      />
                    ) : (
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-semibold text-white"
                        style={{ background: 'linear-gradient(135deg, var(--purple), var(--accent))' }}
                      >
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                    <span className="font-mono text-[11px] hidden 2xl:block" style={{ color: 'var(--text-secondary)' }}>
                      {(user as any)?.login || user?.name}
                    </span>
                  </div>
                  <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="p-2 rounded-full transition-all duration-200 hover:scale-105"
                    style={{
                      border: '1px solid var(--glass-border)',
                      backgroundColor: 'var(--glass-bg)',
                      color: 'var(--text-secondary)',
                      boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                    }}
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut size={14} />
                  </button>
                </div>
              ) : (
                <Link
                  href="/sign-in"
                  className="hidden md:flex px-3.5 py-1.5 rounded-full font-medium text-xs items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--glass-bg)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                  }}
                >
                  <LogIn size={13} />
                  Sign In
                </Link>
              )}

              {/* GitHub link */}
              <a
                href="https://github.com/Crystal-Studio-Labs"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full transition-all duration-200 hidden sm:flex hover:scale-105"
                style={{
                  border: '1px solid var(--glass-border)',
                  backgroundColor: 'var(--glass-bg)',
                  color: 'var(--text-primary)',
                  boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                }}
                aria-label="GitHub"
              >
                <Github size={15} />
              </a>

              {/* Mobile / compact menu hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded-full transition-all duration-200"
                style={{
                  border: '1px solid var(--glass-border)',
                  backgroundColor: 'var(--glass-bg)',
                  color: 'var(--text-primary)',
                  boxShadow: 'inset 0 1px 0 var(--glass-highlight)',
                }}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X size={15} /> : <Menu size={15} />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile / Tablet Floating Glass Drawer */}
        {mobileOpen && (
          <div
            className="xl:hidden max-w-7xl mx-auto mt-2.5 p-3 grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-3xl pointer-events-auto"
            style={{
              background: 'var(--glass-bg-elevated)',
              backdropFilter: 'blur(26px) saturate(190%)',
              WebkitBackdropFilter: 'blur(26px) saturate(190%)',
              border: '1px solid var(--glass-border)',
              boxShadow: 'inset 0 1px 0 var(--glass-highlight-strong), var(--glass-shadow)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2.5 rounded-2xl font-medium text-xs transition-all"
                  style={{
                    color: active ? '#ffffff' : 'var(--text-primary)',
                    background: active
                      ? 'linear-gradient(135deg, var(--accent) 0%, #6366f1 100%)'
                      : 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: active
                      ? 'inset 0 1px 0 rgba(255,255,255,0.32)'
                      : 'inset 0 1px 0 var(--glass-highlight)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    {link.icon}
                    {link.label}
                  </span>
                </Link>
              );
            })}

            {/* Mobile auth */}
            {isLoggedIn ? (
              <div
                className="col-span-2 sm:col-span-3 flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
                style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
              >
                <div className="flex items-center gap-2">
                  {(user as any)?.avatarUrl ? (
                    <img src={(user as any).avatarUrl} alt="" className="w-6 h-6 rounded-full" />
                  ) : (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg, var(--purple), var(--accent))' }}
                    >
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    {(user as any)?.login || user?.name}
                  </span>
                </div>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: '/' });
                    setMobileOpen(false);
                  }}
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link
                href="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 sm:col-span-3 block px-3.5 py-2.5 rounded-2xl font-medium text-xs text-center"
                style={{
                  backgroundColor: 'var(--glass-bg)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <span className="flex items-center justify-center gap-2">
                  <LogIn size={14} /> Sign In with GitHub
                </span>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Floating macOS-style Apple Liquid Glass Dock */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden md:flex pointer-events-auto">
        <Dock
          items={dockItems}
          position="bottom"
          theme={theme === 'light' ? 'light' : 'dark'}
          baseItemSize={44}
          magnification={64}
          distance={140}
          panelHeight={62}
          gap={8}
          roundness={22}
          tiles
          showLabels
          showIndicators
          accentColor={theme === 'light' ? '#2563eb' : '#38bdf8'}
          style={{
            border: '1px solid var(--glass-border)',
            boxShadow: 'inset 0 1px 0 var(--glass-highlight-strong), var(--glass-shadow)',
            backdropFilter: 'blur(26px) saturate(190%)',
            WebkitBackdropFilter: 'blur(26px) saturate(190%)',
          }}
        />
      </div>
    </>
  );
};
