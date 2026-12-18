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
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: 'var(--accent)', boxShadow: '0 12px 32px rgba(56,189,248,0.28)' }}
          >
            <span className="font-bold text-xl" style={{ color: 'var(--text-inverse)' }}>GC</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Welcome to GitCraft</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Sign in to save preferences and sync your workspace</p>
        </div>

        <div className="glass-panel rounded-3xl p-8">
          <button
            onClick={() => signIn('github', { callbackUrl: '/cards' })}
            className="w-full px-6 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-3 transition-all hover:opacity-95"
            style={{ backgroundColor: '#1f2937', color: '#ffffff', border: '1px solid rgba(255,255,255,0.18)' }}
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
            <div key={i} className="glass-card rounded-2xl p-3 text-center">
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
