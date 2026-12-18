'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Moon,
  RefreshCw,
  Sun,
  Terminal,
} from 'lucide-react';
import { SKIN_META, STYLE_META, SkinId, SvgMode, SvgStyle } from '@/lib/svgSectionEngine';

function cleanRepoInput(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/github\.com\//i, '')
    .replace(/\.git$/i, '')
    .replace(/^\/+|\/+$/g, '');
}

export default function RepoSkinsPage() {
  const [repoInput, setRepoInput] = useState('expressjs/express');
  const [appliedRepo, setAppliedRepo] = useState('expressjs/express');
  const [username, setUsername] = useState('expressjs');
  const [skin, setSkin] = useState<SkinId>('blueprint-cad');
  const [style, setStyle] = useState<Exclude<SvgStyle, 'default'>>('aura');
  const [mode, setMode] = useState<SvgMode>('dark');
  const [dualMode, setDualMode] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const origin = useMemo(() => {
    if (typeof window !== 'undefined') return window.location.origin;
    return '';
  }, []);

  const buildUrl = (section: string, targetMode: SvgMode, extra = '') => {
    const owner = appliedRepo.split('/')[0] || username || 'octocat';
    return `/api/section/${section}?username=${encodeURIComponent(owner)}&repo=${encodeURIComponent(appliedRepo)}&skin=${skin}&style=${style}&mode=${targetMode}${extra}`;
  };

  const fullUrl = (path: string) => `${origin}${path}`;

  const renderEmbed = (section: string, alt: string, extra = '') => {
    const darkSrc = fullUrl(buildUrl(section, 'dark', extra));
    const lightSrc = fullUrl(buildUrl(section, 'light', extra));
    const singleSrc = fullUrl(buildUrl(section, mode, extra));
    if (dualMode) {
      return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${darkSrc}" />\n  <source media="(prefers-color-scheme: light)" srcset="${lightSrc}" />\n  <img alt="${alt}" src="${singleSrc}" width="100%" />\n</picture>`;
    }
    return `![${alt}](${singleSrc})`;
  };

  const fullMarkdown = useMemo(() => {
    const lines = [
      `<div align="center">`,
      ``,
      renderEmbed('skin-repo-hero', `${appliedRepo} Hero`),
      ``,
      renderEmbed('skin-repo-install', `${appliedRepo} Install`),
      ``,
      renderEmbed('skin-repo-feat', `${appliedRepo} Feature 1`, '&i=0'),
      renderEmbed('skin-repo-feat', `${appliedRepo} Feature 2`, '&i=1'),
      renderEmbed('skin-repo-feat', `${appliedRepo} Feature 3`, '&i=2'),
      renderEmbed('skin-repo-feat', `${appliedRepo} Feature 4`, '&i=3'),
      ``,
      renderEmbed('skin-repo-arch', `${appliedRepo} Architecture`),
      ``,
      `</div>`,
    ];
    return lines.join('\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedRepo, skin, style, mode, dualMode, origin, username]);

  const fullHtml = useMemo(() => {
    const featImgs = [0, 1, 2, 3]
      .map(
        (i) =>
          `    <td>${renderEmbed('skin-repo-feat', `Feature ${i + 1}`, `&i=${i}`).replace(/\n/g, '\n    ')}</td>`
      );
    return [
      `<p align="center">`,
      `  ${renderEmbed('skin-repo-hero', `${appliedRepo} Hero`).replace(/\n/g, '\n  ')}`,
      `</p>`,
      `<p align="center">`,
      `  ${renderEmbed('skin-repo-install', `${appliedRepo} Install`).replace(/\n/g, '\n  ')}`,
      `</p>`,
      `<table>`,
      `  <tr>`,
      featImgs[0],
      featImgs[1],
      `  </tr>`,
      `  <tr>`,
      featImgs[2],
      featImgs[3],
      `  </tr>`,
      `</table>`,
      `<p align="center">`,
      `  ${renderEmbed('skin-repo-arch', `${appliedRepo} Architecture`).replace(/\n/g, '\n  ')}`,
      `</p>`,
    ].join('\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedRepo, skin, mode, dualMode, origin, username]);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = cleanRepoInput(repoInput);
    if (!cleaned) return;
    if (cleaned.includes('/')) {
      setAppliedRepo(cleaned);
      setUsername(cleaned.split('/')[0]);
    } else {
      const owner = username.trim() || 'octocat';
      setAppliedRepo(`${owner}/${cleaned}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 glass-pill rounded-full px-3.5 py-1 text-xs font-mono text-cyan-400">
            <Layers className="w-3.5 h-3.5" />
            Repository README Skins • Live SVG
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            GitCraft Repo Skins
          </h1>
          <p className="text-sm sm:text-base opacity-75 max-w-2xl">
            Turn any public GitHub repository into a cohesive README kit with live Hero, Install,
            4 Feature cards, and an Architecture map. Zero login required.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/skins/widgets" className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm">
            <Code2 className="w-4 h-4" />
            Profile Bento Widgets
          </Link>
          <button
            type="button"
            onClick={() => copyText(fullMarkdown, 'md')}
            className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            {copiedKey === 'md' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedKey === 'md' ? 'Copied Markdown!' : 'Copy Full Markdown'}
          </button>
          <button
            type="button"
            onClick={() => copyText(fullHtml, 'html')}
            className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            {copiedKey === 'html' ? <Check className="w-4 h-4" /> : <Terminal className="w-4 h-4" />}
            {copiedKey === 'html' ? 'Copied HTML!' : 'Copy HTML Table'}
          </button>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleApply} className="lg:col-span-5 glass-card rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider opacity-80">
            Target Repository
          </h2>
          <div className="space-y-3">
            <label className="block space-y-1">
              <span className="text-xs font-mono opacity-70">owner/repo or GitHub URL</span>
              <input
                type="text"
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                placeholder="vercel/next.js"
                className="w-full px-3 py-2.5 text-sm font-mono bg-black/20 border-2 border-current/25 rounded-md focus:outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-mono opacity-70">Fallback username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="octocat"
                className="w-full px-3 py-2 text-sm font-mono bg-black/20 border-2 border-current/25 rounded-md focus:outline-none focus:border-cyan-400"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {['expressjs/express', 'facebook/react', 'tailwindlabs/tailwindcss', 'shadcn-ui/ui'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setRepoInput(preset);
                    setAppliedRepo(preset);
                    setUsername(preset.split('/')[0]);
                  }}
                  className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono hover:border-cyan-400/50 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
            <button type="submit" className="btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Generate Skin Kit
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 glass-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider opacity-80">
              Visual Skin & Mode
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
                className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-mono inline-flex items-center gap-1.5"
              >
                {mode === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                Preview: {mode.toUpperCase()}
              </button>
              <label className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-mono inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dualMode}
                  onChange={(e) => setDualMode(e.target.checked)}
                  className="accent-cyan-400"
                />
                &lt;picture&gt; Dual-Mode
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SKIN_META.map((s) => {
              const active = skin === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSkin(s.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-all ${
                    active
                      ? 'border-cyan-400/60 bg-cyan-400/10 ring-1 ring-cyan-400/30'
                      : 'border-white/10 hover:border-white/25 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{s.name}</span>
                    <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: s.accent }} />
                  </div>
                  <p className="text-[11px] opacity-70 mt-1">{s.tagline}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-2 space-y-2">
            <p className="text-xs font-mono opacity-70">Animation Style ({STYLE_META.length})</p>
            <div className="flex flex-wrap gap-2">
              {STYLE_META.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStyle(st.id)}
                  className={`glass-pill rounded-full px-3 py-1 text-xs font-mono transition-all ${
                    style === st.id ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-300' : 'opacity-75 hover:opacity-100'
                  }`}
                  title={st.tagline}
                >
                  {st.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div className="space-y-6">
        <PreviewCard
          title="01 / Repository Hero Banner"
          src={buildUrl('skin-repo-hero', mode)}
          onCopy={() => copyText(renderEmbed('skin-repo-hero', `${appliedRepo} Hero`), 'hero')}
          copied={copiedKey === 'hero'}
        />

        <PreviewCard
          title="02 / Auto-Detected Install Strip"
          src={buildUrl('skin-repo-install', mode)}
          onCopy={() => copyText(renderEmbed('skin-repo-install', `${appliedRepo} Install`), 'install')}
          copied={copiedKey === 'install'}
        />

        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider">
              03 / Feature Cards (4× Live Derived)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => {
              const src = buildUrl('skin-repo-feat', mode, `&i=${i}`);
              return (
                <div key={i} className="space-y-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${appliedRepo} feature ${i + 1}`}
                    className="w-full h-auto rounded-md border border-current/20"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <a
                      href={src}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-mono opacity-70 hover:opacity-100 inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" /> SVG
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(renderEmbed('skin-repo-feat', `Feature ${i + 1}`, `&i=${i}`), `f-${i}`)}
                      className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono inline-flex items-center gap-1"
                    >
                      {copiedKey === `f-${i}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      Copy
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <PreviewCard
          title="04 / Repository Architecture Map"
          src={buildUrl('skin-repo-arch', mode)}
          onCopy={() => copyText(renderEmbed('skin-repo-arch', `${appliedRepo} Architecture`), 'arch')}
          copied={copiedKey === 'arch'}
        />
      </div>

      {/* Embed Code Box */}
      <div className="glass-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono font-semibold">
            Generated README Embed ({dualMode ? '<picture> Dual-Mode' : `Single ${mode.toUpperCase()}`})
          </h3>
          <button
            type="button"
            onClick={() => copyText(fullMarkdown, 'codebox')}
            className="glass-pill rounded-full px-3.5 py-1 text-xs font-mono inline-flex items-center gap-1.5"
          >
            {copiedKey === 'codebox' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === 'codebox' ? 'Copied!' : 'Copy Snippet'}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono overflow-x-auto rounded-md bg-black/30 border border-current/20 leading-relaxed">
          {fullMarkdown}
        </pre>
      </div>
    </div>
  );
}

function PreviewCard({
  title,
  src,
  onCopy,
  copied,
}: {
  title: string;
  src: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-mono font-semibold">{title}</h3>
        <div className="flex items-center gap-2">
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono inline-flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3" /> Open SVG
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono inline-flex items-center gap-1"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Copy Embed'}
          </button>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={title} className="w-full h-auto rounded-md border border-current/15" />
    </motion.div>
  );
}
