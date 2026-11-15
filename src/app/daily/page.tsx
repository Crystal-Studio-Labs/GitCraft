'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Calendar, Download, Sparkles, RefreshCw, Code, Coffee, Rocket, Loader2, LogIn } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';

export default function DailyDevCardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [summary, setSummary] = useState('');
  const [themeId, setThemeId] = useState('default');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const username = (session?.user as any)?.login || '';

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1500));
    if (!summary) setSummary(`Built a new feature for the authentication system. Refactored the middleware layer. Open-sourced a utility library. Reviewed 3 PRs.`);
    setGenerated(true);
    setGenerating(false);
  };

  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}><Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent)' }} /></div>;

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
          <Calendar size={48} className="mx-auto mb-6" style={{ color: 'var(--accent)' }} />
          <h1 className="text-3xl font-black font-archivo uppercase mb-4">Daily Dev Card Requires Login</h1>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Sign in with GitHub to generate your daily developer card.</p>
          <button onClick={() => router.push('/sign-in')} className="btn-primary px-8 py-3"><LogIn size={16} /> Sign In with GitHub</button>
        </motion.div>
      </div>
    );
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><Calendar size={12} /> Daily Dev Card</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">Share What You <span style={{ color: 'var(--accent)' }}>Built Today</span></h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Generate a shareable daily dev card for #BuildInPublic.</p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleGenerate} className="p-6 space-y-4" style={card}>
            <div>
              <label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Logged in as</label>
              <p className="text-sm font-mono font-bold" style={{ color: 'var(--accent)' }}>@{username}</p>
            </div>
            <div><label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>What did you build today?</label><textarea rows={5} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Describe your coding activities..." className="resize-none" /></div>
            <div>
              <label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Theme</label>
              <div className="flex flex-wrap gap-2">
                {THEMES.slice(0, 6).map((t) => (
                  <button key={t.id} type="button" onClick={() => setThemeId(t.id)} style={{ padding: '6px 12px', fontSize: '0.65rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: themeId === t.id ? 'var(--text-inverse)' : 'var(--text-muted)', backgroundColor: themeId === t.id ? 'var(--accent)' : 'var(--bg-primary)', border: '2px solid var(--border-color)', boxShadow: themeId === t.id ? 'var(--shadow-sm)' : 'none', cursor: 'pointer' }}>{t.name.split(' ')[0]}</button>
                ))}
              </div>
            </div>
            <button type="submit" disabled={generating} className="btn-primary w-full justify-center" style={{ opacity: generating ? 0.5 : 1 }}>
              {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {generating ? 'Generating...' : 'Generate Daily Card'}
            </button>
          </form>

          <div className="flex flex-col items-center">
            <h3 className="font-black font-archivo text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--text-muted)' }}>Live Preview</h3>
            {generated ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full" style={{ backgroundColor: theme.bgColor, border: '3px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
                <div className="p-5 flex items-center justify-between" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold" style={{ borderColor: theme.borderColor, color: theme.accentCyan, backgroundColor: theme.cardBg, border: `2px solid ${theme.borderColor}` }}>{username.slice(0, 2).toUpperCase()}</div>
                    <div><p className="text-sm font-bold" style={{ color: theme.primaryText }}>@{username}</p><p className="text-[10px] font-mono" style={{ color: theme.accentCyan }}>Daily Dev Card</p></div>
                  </div>
                  <p className="text-[9px] font-mono uppercase" style={{ color: theme.accentPurple }}>{today}</p>
                </div>
                <div className="p-5">
                  <p className="text-xs leading-relaxed mb-4" style={{ color: theme.primaryText }}>{summary}</p>
                  <div className="grid grid-cols-3 gap-3 pt-3" style={{ borderTop: `1px solid ${theme.borderColor}` }}>
                    {[{ icon: <Code size={14} />, label: '4 commits' }, { icon: <Coffee size={14} />, label: '6h coding' }, { icon: <Rocket size={14} />, label: '2 PRs' }].map((s, i) => (
                      <div key={i} className="text-center"><div className="mx-auto mb-1" style={{ color: theme.accentCyan }}>{s.icon}</div><p className="text-[10px] font-mono" style={{ color: theme.primaryText }}>{s.label}</p></div>
                    ))}
                  </div>
                </div>
                <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: `1px solid ${theme.borderColor}` }}>
                  <p className="text-[9px] font-mono" style={{ color: theme.accentPurple }}>#BuildInPublic</p>
                  <p className="text-[9px] font-mono" style={{ color: theme.accentCyan }}>GitCraft</p>
                </div>
              </motion.div>
            ) : (
              <div className="w-full p-12 text-center" style={{ border: '2px dashed var(--border-light)' }}><Calendar size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} /><p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>Fill in the form and generate your card</p></div>
            )}
            {generated && (
              <div className="flex gap-3 mt-4">
                <button onClick={() => { setGenerated(false); setSummary(''); }} className="flex items-center gap-1" style={{ padding: '6px 12px', fontSize: '0.65rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}><RefreshCw size={10} /> New</button>
                <button className="btn-primary text-[10px] px-3 py-1.5"><Download size={10} /> Download</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
