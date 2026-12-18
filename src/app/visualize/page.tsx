'use client';

import React, { useState } from 'react';
import {
  GitBranch,
  Loader2,
  Layers,
  FileCode,
  Folder,
  Copy,
  Check,
  Download,
  ExternalLink,
  Cpu,
  Star,
  GitFork,
  Code2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchRepoDetails, getLanguageColor, RepoDetails } from '@/lib/github';

interface ModuleGroup {
  name: string;
  key: string;
  fileCount: number;
  sampleFiles: string[];
  description: string;
}

function parseOwnerRepo(raw: string): { owner: string; repo: string } | null {
  const cleaned = raw.trim().replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length >= 2) {
    return { owner: parts[0], repo: parts[1] };
  }
  return null;
}

function describeGroup(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('api') || lower.includes('server') || lower.includes('route')) return 'Server endpoints & request handlers';
  if (lower.includes('component') || lower.includes('ui') || lower.includes('view')) return 'Reusable UI components & layout';
  if (lower.includes('lib') || lower.includes('core') || lower.includes('util')) return 'Shared utilities & core business logic';
  if (lower.includes('test') || lower.includes('spec') || lower.includes('__tests__')) return 'Automated test suites & fixtures';
  if (lower.includes('doc')) return 'Documentation & architecture guides';
  if (lower.includes('script') || lower.includes('bin') || lower.includes('tool')) return 'Build, CLI & automation scripts';
  if (lower.includes('style') || lower.includes('css') || lower.includes('asset') || lower.includes('public')) return 'Static assets & visual styling';
  if (lower === 'src' || lower === 'app' || lower === 'packages') return 'Primary application source tree';
  if (lower === '(root)') return 'Repository root manifests & config';
  return 'Source module directory';
}

function deriveModules(details: RepoDetails): ModuleGroup[] {
  const groups = new Map<string, string[]>();
  for (const item of details.tree) {
    if (item.type !== 'blob') continue;
    const parts = item.path.split('/');
    let key = '(root)';
    if (parts.length >= 2) {
      if ((parts[0] === 'src' || parts[0] === 'packages' || parts[0] === 'apps') && parts.length >= 3) {
        key = `${parts[0]}/${parts[1]}`;
      } else {
        key = parts[0];
      }
    }
    const list = groups.get(key) || [];
    list.push(item.path);
    groups.set(key, list);
  }

  return Array.from(groups.entries())
    .map(([name, files]) => ({
      name,
      key: name.replace(/[^a-zA-Z0-9]/g, '_'),
      fileCount: files.length,
      sampleFiles: files.slice(0, 6),
      description: describeGroup(name),
    }))
    .sort((a, b) => b.fileCount - a.fileCount)
    .slice(0, 12);
}

function buildMermaidDiagram(details: RepoDetails, modules: ModuleGroup[]): string {
  const safeRepo = details.repo.full_name.replace(/"/g, "'");
  const lines = [
    'flowchart LR',
    `  ROOT["${safeRepo}\\n(${details.repo.language || 'Multi-lang'})"]`,
  ];

  modules.slice(0, 8).forEach((mod, i) => {
    const id = `M${i}`;
    lines.push(`  ${id}["${mod.name}\\n${mod.fileCount} files"]`);
    lines.push(`  ROOT --> ${id}`);
  });

  const topLangs = Object.entries(details.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4);
  if (topLangs.length > 0) {
    lines.push('  subgraph STACK["Top Languages"]');
    topLangs.forEach(([lang], i) => {
      lines.push(`    L${i}["${lang}"]`);
    });
    lines.push('  end');
    lines.push('  ROOT -.-> STACK');
  }
  return lines.join('\n');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildArchitectureSvg(details: RepoDetails, modules: ModuleGroup[]): string {
  const visible = modules.slice(0, 8);
  const w = 960;
  const h = Math.max(420, 120 + visible.length * 44);
  const rootX = 80;
  const rootY = h / 2 - 36;
  const nodeX = 460;

  const nodes = visible
    .map((m, i) => {
      const y = 70 + i * ((h - 140) / Math.max(1, visible.length - 1 || 1)) - 18;
      const midX = (rootX + 240 + nodeX) / 2;
      const cy = y + 18;
      return `
        <path d="M ${rootX + 240} ${rootY + 36} C ${midX} ${rootY + 36}, ${midX} ${cy}, ${nodeX} ${cy}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-opacity="0.65"/>
        <rect x="${nodeX}" y="${y}" width="420" height="36" rx="6" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="${nodeX + 14}" y="${y + 22}" fill="#f9fafb" font-family="monospace" font-size="12" font-weight="700">${escapeXml(m.name)}</text>
        <text x="${nodeX + 406}" y="${y + 22}" text-anchor="end" fill="#c084fc" font-family="monospace" font-size="11">${m.fileCount} files</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="#0b0f19"/>
  <rect x="16" y="16" width="${w - 32}" height="${h - 32}" rx="10" fill="none" stroke="#374151" stroke-width="2"/>
  <text x="36" y="46" fill="#38bdf8" font-family="Arial Black, sans-serif" font-size="14" font-weight="900">ARCHITECTURE MAP • ${escapeXml(details.repo.full_name.toUpperCase())}</text>
  ${nodes}
  <rect x="${rootX}" y="${rootY}" width="240" height="72" rx="8" fill="#1f2937" stroke="#c084fc" stroke-width="2.5"/>
  <text x="${rootX + 120}" y="${rootY + 31}" text-anchor="middle" fill="#f9fafb" font-family="Arial Black, sans-serif" font-size="13" font-weight="900">${escapeXml(details.repo.name)}</text>
  <text x="${rootX + 120}" y="${rootY + 52}" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="11">${escapeXml(details.repo.language || 'Repository')} • ★ ${details.repo.stargazers_count.toLocaleString()}</text>
</svg>`;
}

export default function VisualizePage() {
  const [repoUrl, setRepoUrl] = useState('vercel/next.js');
  const [analyzing, setAnalyzing] = useState(false);
  const [details, setDetails] = useState<RepoDetails | null>(null);
  const [modules, setModules] = useState<ModuleGroup[]>([]);
  const [mermaid, setMermaid] = useState('');
  const [error, setError] = useState('');
  const [copiedMermaid, setCopiedMermaid] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseOwnerRepo(repoUrl);
    if (!parsed) {
      setError('Enter a valid GitHub repo URL or owner/repo (e.g. facebook/react).');
      return;
    }

    setAnalyzing(true);
    setError('');
    setDetails(null);

    try {
      const data = await fetchRepoDetails(parsed.owner, parsed.repo);
      const derived = deriveModules(data);
      setDetails(data);
      setModules(derived);
      setMermaid(buildMermaidDiagram(data, derived));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to inspect repository.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleCopyMermaid = () => {
    navigator.clipboard.writeText(`\`\`\`mermaid\n${mermaid}\n\`\`\``);
    setCopiedMermaid(true);
    setTimeout(() => setCopiedMermaid(false), 1800);
  };

  const handleDownloadMarkdown = () => {
    if (!details) return;
    const md = `# Architecture Map: ${details.repo.full_name}\n\n${details.repo.description || ''}\n\n\`\`\`mermaid\n${mermaid}\n\`\`\`\n\n## Modules\n${modules.map((m) => `- **${m.name}** (${m.fileCount} files) — ${m.description}`).join('\n')}\n`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${details.repo.name}-architecture.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSvg = () => {
    if (!details) return;
    const svg = buildArchitectureSvg(details, modules);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${details.repo.name}-architecture.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const langTotal = details
    ? Object.values(details.languages).reduce((sum, n) => sum + n, 0)
    : 0;
  const topLanguages = details
    ? Object.entries(details.languages)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 6)
        .map(([name, bytes]) => ({
          name,
          pct: langTotal > 0 ? Math.round((bytes / langTotal) * 1000) / 10 : 0,
          color: getLanguageColor(name),
        }))
    : [];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)' }}>
            <GitBranch size={12} /> Repo Visualizer
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Live <span style={{ color: 'var(--accent)' }}>Architecture</span> Diagrams
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Inspect any public GitHub repository&apos;s real file tree, module groups, language breakdown, and exportable Mermaid.js + SVG diagrams.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-24">
        <form onSubmit={handleAnalyze} className="glass-card p-5 mb-8 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              disabled={analyzing}
              className="flex-1"
              placeholder="owner/repo or https://github.com/owner/repo"
            />
            <button type="submit" disabled={analyzing || !repoUrl.trim()} className="btn-primary px-6" style={{ opacity: analyzing ? 0.6 : 1 }}>
              {analyzing ? <Loader2 size={14} className="animate-spin" /> : <GitBranch size={14} />}
              {analyzing ? 'Scanning Tree...' : 'Visualize'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 items-center text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>Try:</span>
            {['expressjs/express', 'facebook/react', 'tailwindlabs/tailwindcss'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setRepoUrl(sample)}
                className="underline hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                {sample}
              </button>
            ))}
          </div>
          {error && (
            <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
              {error}
            </div>
          )}
        </form>

        {details && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-panel p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <a
                  href={details.repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-2xl font-bold tracking-tight inline-flex items-center gap-2 hover:underline"
                >
                  {details.repo.full_name} <ExternalLink size={16} style={{ color: 'var(--accent)' }} />
                </a>
                <p className="text-sm mt-1 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
                  {details.repo.description || 'No description provided.'}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-wrap text-xs font-mono">
                <span className="glass-pill px-3 py-1 inline-flex items-center gap-1" style={{ color: 'var(--warning)' }}>
                  <Star size={12} /> {details.repo.stargazers_count.toLocaleString()}
                </span>
                <span className="glass-pill px-3 py-1 inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                  <GitFork size={12} /> {details.repo.forks_count.toLocaleString()}
                </span>
                <span className="glass-pill px-3 py-1 inline-flex items-center gap-1" style={{ color: 'var(--purple)' }}>
                  <Layers size={12} /> {details.tree.length} nodes
                </span>
              </div>
            </div>

            {topLanguages.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="font-semibold text-xs uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                  <Code2 size={14} /> Language Footprint
                </h3>
                <div className="w-full h-3 rounded-sm overflow-hidden flex mb-3" style={{ border: '1px solid var(--border-color)' }}>
                  {topLanguages.map((l) => (
                    <div key={l.name} style={{ width: `${l.pct}%`, backgroundColor: l.color }} title={`${l.name}: ${l.pct}%`} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-mono">
                  {topLanguages.map((l) => (
                    <span key={l.name} className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                      {l.name} <span style={{ color: 'var(--text-muted)' }}>{l.pct}%</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h3 className="font-semibold text-xs uppercase tracking-widest flex items-center gap-2" style={{ color: 'var(--purple)' }}>
                  <Cpu size={14} /> Mermaid.js Architecture Code
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button type="button" onClick={handleCopyMermaid} className="btn-secondary text-[11px] px-3 py-1.5">
                    {copiedMermaid ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                    {copiedMermaid ? 'Copied' : 'Copy Mermaid'}
                  </button>
                  <button type="button" onClick={handleDownloadMarkdown} className="btn-secondary text-[11px] px-3 py-1.5">
                    <Download size={12} /> .md
                  </button>
                  <button type="button" onClick={handleDownloadSvg} className="btn-primary text-[11px] px-3 py-1.5">
                    <Download size={12} /> Export SVG
                  </button>
                </div>
              </div>
              <pre
                className="p-4 font-mono text-xs overflow-x-auto rounded-2xl"
                style={{ backgroundColor: 'var(--bg-code)', border: '1px solid var(--border-light)', color: 'var(--accent)' }}
              >
                {mermaid}
              </pre>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-xs uppercase tracking-widest mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                <Layers size={14} /> Interactive Module Map ({modules.length} groups)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="p-4 rounded-2xl flex flex-col gap-2"
                    style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-xs font-black uppercase inline-flex items-center gap-1.5 truncate">
                        <Folder size={13} style={{ color: 'var(--accent)' }} /> {mod.name}
                      </span>
                      <span className="text-[10px] font-mono shrink-0" style={{ color: 'var(--purple)' }}>
                        {mod.fileCount} files
                      </span>
                    </div>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{mod.description}</p>
                    <div className="space-y-1 pt-2" style={{ borderTop: '1px solid var(--border-light)' }}>
                      {mod.sampleFiles.map((filePath) => (
                        <a
                          key={filePath}
                          href={`https://github.com/${details.repo.full_name}/blob/${details.repo.default_branch}/${filePath}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-[10px] font-mono truncate hover:underline"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <FileCode size={10} style={{ color: 'var(--accent)' }} /> {filePath}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {details.truncatedTree && (
                <p className="text-[10px] font-mono mt-4" style={{ color: 'var(--warning)' }}>
                  Note: GitHub truncated this very large tree response; showing the returned sample of {details.tree.length} nodes.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
