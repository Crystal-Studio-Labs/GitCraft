'use client';

import React, { useState } from 'react';
import { FileText, Loader2, Copy, Check, Download, Sparkles } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';

export default function ReadmeGeneratorPage() {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('Full-Stack Developer');
  const [themeId, setThemeId] = useState('default');
  const [generating, setGenerating] = useState(false);
  const [readme, setReadme] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 2000));
    setReadme(`# 👋 Hi, I'm ${username}\n\n### ${role}\n\n---\n\n🔭 Currently working on: Open-source developer tools\n🌱 Learning: Edge computing and distributed systems\n💬 Ask me about: Full-stack development, system design\n\n---\n\n## 🛠️ Tech Stack\n\n<p align="left">\n  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />\n  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />\n  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />\n</p>\n\n---\n\n## 📊 GitHub Stats\n\n<p align="center">\n  <img src="https://github-readme-stats.vercel.app/api?username=${username}&theme=dracula" />\n</p>\n\n---\n\n> "Simplicity is the ultimate sophistication."\n\n<div align="center"><sub>Built with GitCraft</sub></div>`);
    setGenerating(false);
  };

  const handleCopy = () => { navigator.clipboard.writeText(readme); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleDownload = () => { const b = new Blob([readme], { type: 'text/markdown' }); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = 'README.md'; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(u); };

  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><FileText size={12} /> README Generator</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">AI <span style={{ color: 'var(--accent)' }}>README</span> Generator</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Create a stunning GitHub profile README in seconds.</p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6" style={card}>
            <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-6" style={{ color: 'var(--accent)' }}>Configure</h3>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div><label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>GitHub Username</label><input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="octocat" /></div>
              <div><label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Your Role</label><input type="text" value={role} onChange={(e) => setRole(e.target.value)} /></div>
              <div>
                <label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Theme</label>
                <div className="flex flex-wrap gap-2">{THEMES.slice(0, 6).map((t) => <button key={t.id} type="button" onClick={() => setThemeId(t.id)} style={{ padding: '6px 12px', fontSize: '0.65rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: themeId === t.id ? 'var(--text-inverse)' : 'var(--text-muted)', backgroundColor: themeId === t.id ? 'var(--accent)' : 'var(--bg-primary)', border: '2px solid var(--border-color)', boxShadow: themeId === t.id ? 'var(--shadow-sm)' : 'none', cursor: 'pointer' }}>{t.name.split(' ')[0]}</button>)}</div>
              </div>
              <button type="submit" disabled={generating || !username.trim()} className="btn-primary w-full justify-center" style={{ opacity: generating ? 0.5 : 1 }}>
                {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />} {generating ? 'Generating...' : 'Generate README'}
              </button>
            </form>
          </div>

          <div className="p-6" style={card}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Output</h3>
              {readme && <div className="flex gap-2">
                <button onClick={handleCopy} className="flex items-center gap-1" style={{ padding: '4px 8px', fontSize: '0.6rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>{copied ? <Check size={10} style={{ color: 'var(--success)' }} /> : <Copy size={10} />} {copied ? 'Copied' : 'Copy'}</button>
                <button onClick={handleDownload} className="flex items-center gap-1" style={{ padding: '4px 8px', fontSize: '0.6rem', fontWeight: 900, fontFamily: 'Archivo Narrow', textTransform: 'uppercase', color: 'var(--text-inverse)', backgroundColor: 'var(--accent)', border: '1px solid var(--border-color)' }}><Download size={10} /> Download</button>
              </div>}
            </div>
            {readme ? (
              <div className="p-4 font-mono text-[11px] whitespace-pre-wrap overflow-y-auto max-h-[600px] select-all" style={{ color: 'var(--accent)', backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)' }}>{readme}</div>
            ) : (
              <div className="p-12 text-center" style={{ border: '2px dashed var(--border-light)' }}><FileText size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} /><p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>Enter username and click Generate</p></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
