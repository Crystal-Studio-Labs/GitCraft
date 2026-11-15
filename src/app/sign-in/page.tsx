'use client';

import React from 'react';
import { signIn } from 'next-auth/react';
import { Github, Terminal, ArrowRight, Shield, Sparkles, Palette } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: 'var(--accent)', border: '3px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}
          >
            <span className="font-black font-archivo text-xl" style={{ color: 'var(--text-inverse)' }}>GC</span>
          </div>
          <h1 className="text-2xl font-black font-archivo uppercase tracking-wider mb-2">Welcome to GitCraft</h1>
          <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>Sign in to access the full studio experience</p>
        </div>

        <div className="p-8" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-lg)', backgroundColor: 'var(--bg-card)' }}>
          <button
            onClick={() => signIn('github', { callbackUrl: '/cards' })}
            className="w-full px-6 py-4 font-black font-archivo text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all"
            style={{ backgroundColor: '#24292e', color: '#ffffff', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-brutal)' }}
          >
            <Github size={20} /> Sign in with GitHub <ArrowRight size={16} />
          </button>

          <p className="text-center text-[11px] font-mono mt-4" style={{ color: 'var(--text-muted)' }}>
            Sign in to save your work, export READMEs, and download SVG cards.
            <br />You can browse the studio without signing in.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: <Palette size={16} />, label: 'Themes' },
            { icon: <Sparkles size={16} />, label: 'AI Tools' },
            { icon: <Shield size={16} />, label: 'Secure' },
          ].map((f, i) => (
            <div key={i} className="p-3 text-center" style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}>
              <div className="mb-1 flex justify-center" style={{ color: 'var(--accent)' }}>{f.icon}</div>
              <p className="text-[9px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>{f.label}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-[10px] font-mono mt-6" style={{ color: 'var(--text-muted)' }}>
          By signing in, you agree to our terms. We only access your public profile.
        </p>
      </motion.div>
    </div>
  );
}
