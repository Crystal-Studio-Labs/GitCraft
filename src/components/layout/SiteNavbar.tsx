'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Menu, X, Sparkles, Terminal, Palette, User, Wand2, LayoutGrid, Github, LogOut, LogIn, Sun, Moon, FileText } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: <Terminal size={14} /> },
  { href: '/cards', label: 'Card Studio', icon: <LayoutGrid size={14} /> },
  { href: '/themes', label: 'Themes', icon: <Palette size={14} /> },
  { href: '/avatar', label: 'Avatar', icon: <User size={14} /> },
  { href: '/ai', label: 'AI Lab', icon: <Sparkles size={14} /> },
  { href: '/wrapped', label: 'Wrapped', icon: <Wand2 size={14} /> },
  { href: '/templates', label: 'Templates', icon: <FileText size={14} /> },
];

export const SiteNavbar: React.FC = () => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const user = session?.user;
  const isLoggedIn = !!user;

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm"
      style={{
        borderBottom: '2px solid var(--border-color)',
        backgroundColor: 'var(--bg-nav)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-14">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div
            className="w-9 h-9 flex items-center justify-center"
            style={{
              backgroundColor: 'var(--accent)',
              border: '2px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <span className="font-black font-archivo text-sm" style={{ color: 'var(--text-inverse)' }}>GC</span>
          </div>
          <span
            className="font-black font-archivo text-lg uppercase tracking-wider hidden sm:block"
            style={{ color: 'var(--text-primary)' }}
          >
            GitCraft
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 font-black font-archivo text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-all"
              style={{
                color: isActive(link.href) ? 'var(--text-inverse)' : 'var(--text-muted)',
                backgroundColor: isActive(link.href) ? 'var(--accent)' : 'transparent',
                border: isActive(link.href) ? '2px solid var(--border-color)' : '2px solid transparent',
                boxShadow: isActive(link.href) ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Link
            href="/cards"
            className="hidden md:flex px-4 py-1.5 font-black font-archivo text-[11px] uppercase tracking-wider items-center gap-2 transition-all"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--text-inverse)',
              border: '2px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Sparkles size={12} />
            Launch Studio
          </Link>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 transition-all"
            style={{
              border: '2px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-muted)',
            }}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Auth section */}
          {isLoggedIn ? (
            <div className="hidden md:flex items-center gap-2">
              <div
                className="flex items-center gap-2 px-3 py-1"
                style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-card)', boxShadow: 'var(--shadow-sm)' }}
              >
                {(user as any)?.avatarUrl ? (
                  <img src={(user as any).avatarUrl} alt={user?.name || ''} className="w-6 h-6" style={{ border: '1px solid var(--border-color)' }} />
                ) : (
                  <div
                    className="w-6 h-6 flex items-center justify-center text-[8px] font-bold"
                    style={{ backgroundColor: 'var(--purple)', color: 'var(--text-inverse)', border: '1px solid var(--border-color)' }}
                  >
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="font-mono text-[10px] hidden xl:block" style={{ color: 'var(--text-secondary)' }}>
                  {(user as any)?.login || user?.name}
                </span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="p-2 transition-all"
                style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              className="hidden md:flex px-4 py-1.5 font-black font-archivo text-[11px] uppercase tracking-wider items-center gap-2 transition-all"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-muted)',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <LogIn size={12} />
              Sign In
            </Link>
          )}

          {/* GitHub link */}
          <a
            href="https://github.com/Crystal-Studio-Labs"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 transition-all hidden sm:flex"
            style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
          >
            <Github size={16} />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 transition-all"
            style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden p-4 space-y-2"
          style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 font-black font-archivo text-xs uppercase tracking-wider transition-all"
              style={{
                color: isActive(link.href) ? 'var(--text-inverse)' : 'var(--text-muted)',
                backgroundColor: isActive(link.href) ? 'var(--accent)' : 'var(--bg-card)',
                border: '2px solid var(--border-color)',
                boxShadow: isActive(link.href) ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <span className="flex items-center gap-2">
                {link.icon}
                {link.label}
              </span>
            </Link>
          ))}

          {/* Mobile auth */}
          {isLoggedIn ? (
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ backgroundColor: 'var(--bg-card)', border: '2px solid var(--border-color)' }}
            >
              <div className="flex items-center gap-2">
                {(user as any)?.avatarUrl ? (
                  <img src={(user as any).avatarUrl} alt="" className="w-6 h-6" style={{ border: '1px solid var(--border-color)' }} />
                ) : (
                  <div
                    className="w-6 h-6 flex items-center justify-center text-[8px] font-bold"
                    style={{ backgroundColor: 'var(--purple)', color: 'var(--text-inverse)', border: '1px solid var(--border-color)' }}
                  >
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="font-mono text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                  {(user as any)?.login || user?.name}
                </span>
              </div>
              <button
                onClick={() => { signOut({ callbackUrl: '/' }); setMobileOpen(false); }}
                style={{ color: 'var(--text-muted)' }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 font-black font-archivo text-xs uppercase tracking-wider text-center"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-muted)',
                border: '2px solid var(--border-color)',
              }}
            >
              <span className="flex items-center justify-center gap-2">
                <LogIn size={14} /> Sign In with GitHub
              </span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
