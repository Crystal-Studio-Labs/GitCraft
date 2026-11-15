'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Play, Pause, RotateCcw, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const DEMO_STREAM = ["# 👋 Hi, I'm a Developer\n\n", "### Full-Stack Engineer\n\n", "---\n\n", "🔭 Currently working on: Next-gen developer tools\n", "🌱 Learning: Rust, WebAssembly, Edge Computing\n", "💬 Ask me about: TypeScript, React, System Design\n\n", "---\n\n", "## 🛠️ Tech Stack\n\n", "<p align=\"left\">\n", "  <img src=\"https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\" />\n", "  <img src=\"https://img.shields.io/badge/React-61DAFB?style=for-the-badge\" />\n", "</p>\n\n", "---\n\n", "> \"Code is poetry.\"\n\n", "<div align=\"center\"><sub>Built with GitCraft</sub></div>\n"];

export default function ReadmeAgentPage() {
  const [username, setUsername] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [paused, setPaused] = useState(false);
  const [content, setContent] = useState('');
  const [copied, setCopied] = useState(false);
  const idx = useRef(0);
  const interval = useRef<NodeJS.Timeout | null>(null);

  const startStream = () => { if (!username.trim()) return; setContent(''); idx.current = 0; setStreaming(true); setPaused(false); };

  useEffect(() => {
    if (streaming && !paused) {
      interval.current = setInterval(() => { if (idx.current < DEMO_STREAM.length) { setContent((p) => p + DEMO_STREAM[idx.current]); idx.current++; } else { clearInterval(interval.current!); setStreaming(false); } }, 100);
    } else if (interval.current) clearInterval(interval.current);
    return () => { if (interval.current) clearInterval(interval.current); };
  }, [streaming, paused]);

  const handleCopy = () => { navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><Bot size={12} /> Live README Agent</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">Watch Your README <span style={{ color: 'var(--accent)' }}>Come to Life</span></h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Watch GitCraft draft, refine, and stream a polished GitHub README in real time.</p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-20">
        <div className="p-6 mb-6 flex flex-col sm:flex-row gap-3" style={card}>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} disabled={streaming} className="flex-1" placeholder="GitHub username" />
          <div className="flex gap-2">
            {!streaming ? (
              <button onClick={startStream} disabled={!username.trim()} className="btn-primary px-6"><Play size={14} /> Start Agent</button>
            ) : (
              <>
                <button onClick={() => setPaused(!paused)} className="flex items-center gap-2" style={{ padding: '10px 16px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', fontFamily: 'Archivo Narrow', fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase' }}>{paused ? <Play size={14} /> : <Pause size={14} />} {paused ? 'Resume' : 'Pause'}</button>
                <button onClick={() => { setStreaming(false); setPaused(false); }} className="flex items-center gap-2" style={{ padding: '10px 16px', backgroundColor: 'var(--pink)', color: 'var(--text-inverse)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', fontFamily: 'Archivo Narrow', fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase' }}><RotateCcw size={14} /> Stop</button>
              </>
            )}
            {content && !streaming && <button onClick={handleCopy} className="flex items-center gap-2" style={{ padding: '10px 16px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', fontFamily: 'Archivo Narrow', fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase' }}>{copied ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}</button>}
          </div>
        </div>

        <div className="p-6" style={card}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black font-archivo text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>Agent Output {streaming && !paused && <span style={{ color: 'var(--success)' }}>● LIVE</span>}</h3>
            <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{content.length} chars</span>
          </div>
          <div className="p-4 font-mono text-xs whitespace-pre-wrap min-h-[400px] max-h-[600px] overflow-y-auto" style={{ backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)', color: 'var(--accent)' }}>
            {content}{streaming && !paused && <span className="inline-block w-2 h-4 animate-pulse ml-0.5" style={{ backgroundColor: 'var(--success)' }} />}
          </div>
        </div>
      </div>
    </div>
  );
}
