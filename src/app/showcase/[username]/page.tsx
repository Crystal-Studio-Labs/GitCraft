'use client';

import React from 'react';
import { Star, GitCommit, Users, ArrowLeft } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const SHOWCASE: Record<string, { name: string; bio: string; theme: string; location: string; repos: number; stars: number; followers: number; topLangs: { name: string; pct: number }[] }> = {
  octocat: { name: 'The Octocat', bio: 'GitHub mascot and friendly feline.', theme: 'default', location: 'San Francisco, CA', repos: 8, stars: 0, followers: 9500, topLangs: [{ name: 'Ruby', pct: 80 }, { name: 'JavaScript', pct: 15 }] },
  torvalds: { name: 'Linus Torvalds', bio: 'Creator of Linux and Git.', theme: 'emerald', location: 'Portland, OR', repos: 7, stars: 180000, followers: 200000, topLangs: [{ name: 'C', pct: 70 }, { name: 'Shell', pct: 20 }] },
  gaearon: { name: 'Dan Abramov', bio: 'Working on @reactjs.', theme: 'dracula', location: 'London, UK', repos: 500, stars: 80000, followers: 110000, topLangs: [{ name: 'JavaScript', pct: 60 }, { name: 'TypeScript', pct: 25 }] },
};

export default function ShowcasePage() {
  const params = useParams();
  const username = params?.username as string;
  const p = SHOWCASE[username];

  if (!p) return <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}><div className="text-center"><h1 className="text-4xl font-black font-archivo uppercase mb-4">Not Found</h1><Link href="/" className="text-sm font-mono" style={{ color: 'var(--accent)' }}>← Back Home</Link></div></div>;

  const theme = THEMES.find((t) => t.id === p.theme) || THEMES[0];

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.bgColor, color: theme.primaryText }}>
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-mono" style={{ color: theme.accentCyan }}><ArrowLeft size={12} /> Back</Link>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ border: `3px solid ${theme.borderColor}`, backgroundColor: theme.cardBg, boxShadow: '6px 6px 0px rgba(0,0,0,0.3)' }}>
            <div className="p-8 text-center" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
              <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black" style={{ border: `3px solid ${theme.accentCyan}`, color: theme.accentCyan, backgroundColor: theme.bgColor }}>{username.slice(0, 2).toUpperCase()}</div>
              <h1 className="text-3xl font-black font-archivo uppercase">{p.name}</h1>
              <p className="text-sm font-mono mt-2" style={{ color: theme.accentCyan }}>@{username}</p>
              <p className="text-xs mt-3 max-w-lg mx-auto opacity-70">{p.bio}</p>
              <p className="text-[10px] font-mono mt-2" style={{ color: theme.accentPurple }}>📍 {p.location}</p>
            </div>
            <div className="grid grid-cols-3" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
              {[{ icon: <Star size={16} />, val: p.stars > 1000 ? `${(p.stars / 1000).toFixed(0)}k` : p.stars, label: 'Stars' }, { icon: <GitCommit size={16} />, val: p.repos, label: 'Repos' }, { icon: <Users size={16} />, val: p.followers > 1000 ? `${(p.followers / 1000).toFixed(0)}k` : p.followers, label: 'Followers' }].map((s, i) => (
                <div key={i} className="p-5 text-center" style={{ borderRight: i < 2 ? `1px solid ${theme.borderColor}` : 'none' }}>
                  <div className="mx-auto mb-1" style={{ color: theme.accentCyan }}>{s.icon}</div>
                  <p className="text-xl font-black font-archivo">{s.val}</p>
                  <p className="text-[9px] font-mono" style={{ color: theme.accentPurple }}>{s.label}</p>
                </div>
              ))}
            </div>
            <div className="p-6">
              <h3 className="font-black font-archivo text-xs uppercase tracking-wider mb-4" style={{ color: theme.accentCyan }}>Top Languages</h3>
              <div className="space-y-3">
                {p.topLangs.map((l) => (
                  <div key={l.name}>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>{l.name}</span><span style={{ color: theme.accentPurple }}>{l.pct}%</span></div>
                    <div className="w-full h-2" style={{ border: `1px solid ${theme.borderColor}`, backgroundColor: theme.bgColor }}><div className="h-full" style={{ width: `${l.pct}%`, backgroundColor: theme.accentCyan }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
