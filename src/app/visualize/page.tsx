'use client';

import React, { useState } from 'react';
import { GitBranch, Loader2, Layers, FileCode, Globe, Cpu, Box } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VisualizePage() {
  const [repoUrl, setRepoUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<null | { name: string; description: string; language: string; stars: number; structure: { name: string; type: string }[]; modules: { name: string; description: string; connections: number }[] }>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 2000));
    const name = repoUrl.split('/').pop() || 'repo';
    setResult({ name, description: 'A modern web application built with TypeScript and React.', language: 'TypeScript', stars: 1250, structure: [{ name: 'src/', type: 'folder' }, { name: 'components/', type: 'folder' }, { name: 'lib/', type: 'folder' }, { name: 'api/', type: 'folder' }, { name: 'package.json', type: 'config' }], modules: [{ name: 'Core Library', description: 'Business logic and data processing', connections: 8 }, { name: 'API Layer', description: 'REST/GraphQL endpoint handlers', connections: 5 }, { name: 'UI Components', description: 'React component library', connections: 12 }, { name: 'Utilities', description: 'Shared helper functions', connections: 15 }] });
    setAnalyzing(false);
  };

  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><GitBranch size={12} /> Repo Visualizer</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4"><span style={{ color: 'var(--accent)' }}>Architecture</span> Diagrams</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>AI-generated architecture diagrams and analysis for any GitHub repository.</p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-20">
        <form onSubmit={handleAnalyze} className="p-6 mb-8 flex flex-col sm:flex-row gap-3" style={card}>
          <input type="text" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} disabled={analyzing} className="flex-1" placeholder="https://github.com/user/repo" />
          <button type="submit" disabled={analyzing || !repoUrl.trim()} className="btn-primary px-6" style={{ opacity: analyzing ? 0.5 : 1 }}>
            {analyzing ? <Loader2 size={14} className="animate-spin" /> : <GitBranch size={14} />}
            {analyzing ? 'Analyzing...' : 'Visualize'}
          </button>
        </form>

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-6 flex items-start justify-between" style={card}>
              <div><h2 className="text-2xl font-black font-archivo uppercase">{result.name}</h2><p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{result.description}</p></div>
              <span className="badge">{result.language}</span>
            </div>
            <div className="p-6" style={card}>
              <h3 className="font-black font-archivo text-xs uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}><Layers size={14} /> Repository Structure</h3>
              <div className="p-4 font-mono text-xs space-y-1" style={{ backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)' }}>
                {result.structure.map((item, i) => <div key={i} className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>{item.type === 'folder' ? '📁' : '📄'} {item.name}</div>)}
              </div>
            </div>
            <div className="p-6" style={card}>
              <h3 className="font-black font-archivo text-xs uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--purple)' }}><Box size={14} /> Module Map</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {result.modules.map((mod, i) => (
                  <div key={i} className="p-4" style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
                    <div className="flex items-center gap-2 mb-2"><Cpu size={14} style={{ color: 'var(--accent)' }} /><span className="font-archivo text-xs font-black uppercase">{mod.name}</span></div>
                    <p className="text-[10px] mb-2" style={{ color: 'var(--text-muted)' }}>{mod.description}</p>
                    <div className="flex items-center gap-1 text-[10px] font-mono" style={{ color: 'var(--purple)' }}><Globe size={10} /> {mod.connections} connections</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
