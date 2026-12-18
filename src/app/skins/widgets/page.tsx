'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutGrid,
  Layers,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import { SKIN_META, STYLE_META, SkinId, SvgMode, SvgStyle, WidgetKind } from '@/lib/svgSectionEngine';

interface BentoWidgetItem {
  id: WidgetKind;
  label: string;
  description: string;
  enabled: boolean;
  span: 1 | 2 | 3 | 4;
}

const INITIAL_WIDGETS: BentoWidgetItem[] = [
  { id: 'github-stats', label: 'GitHub Stats', description: 'Stars, forks, repositories & followers', enabled: true, span: 2 },
  { id: 'commit-streak', label: 'Commit Streak', description: '1-year total contributions & streaks', enabled: true, span: 2 },
  { id: 'languages', label: 'Top Languages', description: 'Animated language distribution bars', enabled: true, span: 4 },
];

export default function ProfileWidgetsPage() {
  const [usernameInput, setUsernameInput] = useState('torvalds');
  const [username, setUsername] = useState('torvalds');
  const [skin, setSkin] = useState<SkinId>('liquid-glass');
  const [style, setStyle] = useState<Exclude<SvgStyle, 'default'>>('aura');
  const [mode, setMode] = useState<SvgMode>('dark');
  const [dualMode, setDualMode] = useState(true);
  const [widgets, setWidgets] = useState<BentoWidgetItem[]>(INITIAL_WIDGETS);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const origin = useMemo(() => {
    if (typeof window !== 'undefined') return window.location.origin;
    return '';
  }, []);

  const buildSectionUrl = (section: string, targetMode: SvgMode, extra = '') =>
    `/api/section/${section}?username=${encodeURIComponent(username)}&skin=${skin}&style=${style}&mode=${targetMode}${extra}`;

  const renderEmbed = (section: string, alt: string, extra = '', widthAttr?: string) => {
    const darkSrc = `${origin}${buildSectionUrl(section, 'dark', extra)}`;
    const lightSrc = `${origin}${buildSectionUrl(section, 'light', extra)}`;
    const singleSrc = `${origin}${buildSectionUrl(section, mode, extra)}`;
    const wAttr = widthAttr ? ` width="${widthAttr}"` : '';
    if (dualMode) {
      return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${darkSrc}" />\n  <source media="(prefers-color-scheme: light)" srcset="${lightSrc}" />\n  <img alt="${alt}" src="${singleSrc}"${wAttr} />\n</picture>`;
    }
    return `![${alt}](${singleSrc})`;
  };

  const activeWidgets = widgets.filter((w) => w.enabled);

  const fullMarkdown = useMemo(() => {
    const lines = [
      `<div align="center">`,
      ``,
      renderEmbed('skin-hero', `${username} Hero Banner`, '', '100%'),
      ``,
      ...activeWidgets.map((w) =>
        renderEmbed('skin-widget', `${username} ${w.label}`, `&w=${w.id}&span=${w.span}`, w.span >= 4 ? '100%' : undefined)
      ),
      ``,
      `</div>`,
    ];
    return lines.join('\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, skin, style, mode, dualMode, origin, activeWidgets]);

  const fullHtml = useMemo(() => {
    const cells = activeWidgets.map((w) => {
      const pct = Math.round((w.span / 4) * 100);
      return `  <td width="${pct}%">\n    ${renderEmbed('skin-widget', w.label, `&w=${w.id}&span=${w.span}`, '100%').replace(/\n/g, '\n    ')}\n  </td>`;
    });
    return [
      `<p align="center">`,
      `  ${renderEmbed('skin-hero', `${username} Hero Banner`, '', '100%').replace(/\n/g, '\n  ')}`,
      `</p>`,
      `<table><tr>`,
      ...cells,
      `</tr></table>`,
    ].join('\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, skin, mode, dualMode, origin, activeWidgets]);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const moveWidget = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= widgets.length) return;
    const next = [...widgets];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setWidgets(next);
  };

  const toggleWidget = (id: WidgetKind) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)));
  };

  const setWidgetSpan = (id: WidgetKind, span: 1 | 2 | 3 | 4) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, span } : w)));
  };

  const handleApplyUser = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = usernameInput.trim().replace(/^@/, '');
    if (cleaned) setUsername(cleaned);
  };

  const spanClass: Record<number, string> = {
    1: 'md:col-span-1',
    2: 'md:col-span-2',
    3: 'md:col-span-3',
    4: 'md:col-span-4',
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
            <LayoutGrid className="w-3.5 h-3.5" />
            Profile Skins & Bento Grid Builder
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            GitCraft Bento Widgets
          </h1>
          <p className="text-sm sm:text-base opacity-75 max-w-2xl">
            Compose your GitHub profile hero, summary card, and responsive 1–4 column bento widgets
            with real GitHub stats and dual light/dark SVG embeds. Zero login required.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/skins/repo" className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm">
            <Layers className="w-4 h-4" />
            Repo Skins
          </Link>
          <button
            type="button"
            onClick={() => copyText(fullMarkdown, 'md')}
            className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            {copiedKey === 'md' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedKey === 'md' ? 'Copied Markdown!' : 'Copy Markdown'}
          </button>
          <button
            type="button"
            onClick={() => copyText(fullHtml, 'html')}
            className="btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            {copiedKey === 'html' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedKey === 'html' ? 'Copied HTML!' : 'Copy HTML Bento'}
          </button>
        </div>
      </motion.div>

      {/* Top Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleApplyUser} className="lg:col-span-4 glass-card rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider opacity-80">
            GitHub Profile
          </h2>
          <label className="block space-y-1">
            <span className="text-xs font-mono opacity-70">Username</span>
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="torvalds"
              className="w-full px-3 py-2.5 text-sm font-mono bg-black/20 border-2 border-current/25 rounded-md focus:outline-none focus:border-cyan-400"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {['torvalds', 'gaearon', 'sindresorhus', 'octocat'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => {
                  setUsernameInput(u);
                  setUsername(u);
                }}
                className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono hover:border-cyan-400/50"
              >
                @{u}
              </button>
            ))}
          </div>
          <button type="submit" className="btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh Previews
          </button>
        </form>

        <div className="lg:col-span-8 glass-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider opacity-80">
              Choose Skin & Mode
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
                className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-mono inline-flex items-center gap-1.5"
              >
                {mode === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                {mode.toUpperCase()}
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
            {SKIN_META.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSkin(s.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all ${
                  skin === s.id
                    ? 'border-cyan-400/60 bg-cyan-400/10 ring-1 ring-cyan-400/30'
                    : 'border-white/10 hover:border-white/25 bg-white/[0.02]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{s.name}</span>
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.accent }} />
                </div>
                <p className="text-[11px] opacity-70 mt-1">{s.tagline}</p>
              </button>
            ))}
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

      {/* Widget Reorder & Span Controls */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-mono font-semibold opacity-80">
          Bento Widgets Layout (Toggle, Reorder & Span 1–4 Columns)
        </h2>
        <div className="space-y-3">
          {widgets.map((w, idx) => (
            <div
              key={w.id}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                w.enabled ? 'border-white/15 bg-white/[0.03]' : 'border-white/5 opacity-55'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleWidget(w.id)}
                  className="glass-pill rounded-full p-2"
                  title={w.enabled ? 'Hide widget' : 'Show widget'}
                >
                  {w.enabled ? <Eye className="w-4 h-4 text-cyan-400" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <div>
                  <p className="text-sm font-bold">{w.label}</p>
                  <p className="text-xs opacity-70">{w.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-md border border-current/25 overflow-hidden">
                  {([1, 2, 3, 4] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setWidgetSpan(w.id, sp)}
                      className={`px-2.5 py-1 text-xs font-mono ${
                        w.span === sp ? 'bg-cyan-400 text-slate-950 font-bold' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {sp}c
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => moveWidget(idx, -1)}
                  disabled={idx === 0}
                  className="glass-pill rounded-full p-1.5 disabled:opacity-30"
                  title="Move up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveWidget(idx, 1)}
                  disabled={idx === widgets.length - 1}
                  className="glass-pill rounded-full p-1.5 disabled:opacity-30"
                  title="Move down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero + Card Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-semibold">Skin Hero Banner</h3>
            <a
              href={buildSectionUrl('skin-hero', mode)}
              target="_blank"
              rel="noreferrer"
              className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono inline-flex items-center gap-1"
            >
              <ExternalLink className="w-3 h-3" /> SVG
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={buildSectionUrl('skin-hero', mode)}
            alt={`${username} skin hero`}
            className="w-full h-auto rounded-md border border-current/20"
          />
        </div>
        <div className="lg:col-span-4 glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-semibold">Skin Profile Card</h3>
            <button
              type="button"
              onClick={() => copyText(renderEmbed('skin-card', `${username} Card`), 'card')}
              className="glass-pill rounded-full px-3 py-1 text-[11px] font-mono inline-flex items-center gap-1"
            >
              {copiedKey === 'card' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              Copy
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={buildSectionUrl('skin-card', mode)}
            alt={`${username} skin card`}
            className="w-full h-auto rounded-md border border-current/20"
          />
        </div>
      </div>

      {/* Live Bento Grid Preview */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-mono font-semibold">
          Live Bento Grid Preview (4-Column System)
        </h3>
        {activeWidgets.length === 0 ? (
          <p className="text-sm opacity-70 py-8 text-center">Enable at least one widget above to preview your Bento grid.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {activeWidgets.map((w) => {
              const src = buildSectionUrl('skin-widget', mode, `&w=${w.id}&span=${w.span}`);
              return (
                <div key={w.id} className={`${spanClass[w.span]} space-y-2`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${username} ${w.label}`}
                    className="w-full h-auto rounded-md border border-current/20"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
                    <span>{w.label} ({w.span} col)</span>
                    <button
                      type="button"
                      onClick={() => copyText(renderEmbed('skin-widget', w.label, `&w=${w.id}&span=${w.span}`), w.id)}
                      className="inline-flex items-center gap-1 hover:opacity-100"
                    >
                      {copiedKey === w.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      Copy
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Embed Snippet */}
      <div className="glass-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono font-semibold">
            Generated README Embed
          </h3>
          <button
            type="button"
            onClick={() => copyText(fullMarkdown, 'snippet')}
            className="glass-pill rounded-full px-3.5 py-1 text-xs font-mono inline-flex items-center gap-1.5"
          >
            {copiedKey === 'snippet' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === 'snippet' ? 'Copied!' : 'Copy Snippet'}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono overflow-x-auto rounded-md bg-black/30 border border-current/20 leading-relaxed">
          {fullMarkdown}
        </pre>
      </div>
    </div>
  );
}
