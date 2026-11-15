'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Sparkles, Cpu, Terminal, Lightbulb, Palette, BookOpen, Loader2, LogIn, Settings } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';
import { ApiKeyModal, useGeminiApiKey } from '@/components/api-key/ApiKeyManager';

export default function AIProfileLabPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { apiKey, hasKey } = useGeminiApiKey();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);

  const handleAnalyze = async () => {
    const login = (session?.user as any)?.login;
    if (!login) return;
    setAnalyzing(true);
    setResult(null);

    try {
      // Fetch real GitHub data
      const userRes = await fetch(`https://api.github.com/users/${login}`);
      const userData = await userRes.json();

      const reposRes = await fetch(`https://api.github.com/users/${login}/repos?per_page=100&sort=updated`);
      const repos = await reposRes.json();

      const totalStars = repos.reduce((sum: number, r: any) => sum + (r.stargazers_count || 0), 0);
      const langMap: Record<string, number> = {};
      for (const repo of repos.slice(0, 10)) {
        try {
          const langRes = await fetch(`https://api.github.com/repos/${login}/${repo.name}/languages`);
          const langs = await langRes.json();
          Object.entries(langs).forEach(([lang, bytes]: [string, any]) => {
            langMap[lang] = (langMap[lang] || 0) + bytes;
          });
        } catch {}
      }

      const topLangs = Object.entries(langMap).sort(([, a], [, b]) => b - a).slice(0, 5).map(([name]) => name);
      const topRepo = repos.sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)[0];

      // Use Gemini if key available
      let positioning = '';
      let improvements: string[] = [];
      let portfolioStories: string[] = [];

      if (hasKey && apiKey) {
        try {
          const prompt = `Analyze this GitHub profile and provide:
1. Positioning analysis (2-3 sentences)
2. 5 specific improvement suggestions
3. 3 portfolio story ideas

Profile data:
- Username: ${login}
- Name: ${userData.name || login}
- Bio: ${userData.bio || 'None'}
- Public repos: ${userData.public_repos}
- Followers: ${userData.followers}
- Following: ${userData.following}
- Top languages: ${topLangs.join(', ')}
- Total stars earned: ${totalStars}
- Top repo: ${topRepo?.name} (${topRepo?.stargazers_count} stars)
- Account created: ${userData.created_at}

Return as JSON: { "positioning": "...", "improvements": ["..."], "portfolioStories": ["..."] }`;

          const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
          });

          const geminiData = await geminiRes.json();
          const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            positioning = parsed.positioning || '';
            improvements = parsed.improvements || [];
            portfolioStories = parsed.portfolioStories || [];
          }
        } catch {}
      }

      // Fallback if no key or Gemini failed
      if (!positioning) {
        positioning = `${login} has ${userData.public_repos} public repositories with ${totalStars} total stars and ${userData.followers} followers. Top languages: ${topLangs.join(', ')}. ${topRepo ? `Their most starred repo is ${topRepo.name} with ${topRepo.stargazers_count} stars.` : ''}`;
        improvements = [
          userData.bio ? 'Update your bio to be more specific about your focus areas' : 'Add a compelling bio to your GitHub profile',
          'Pin your top 6 repositories with descriptions',
          'Add a profile README with tech stack badges',
          'Include contribution activity and streak stats',
          'Add social links and contact information',
        ];
        portfolioStories = [
          `Highlight the technical decisions behind ${topRepo?.name || 'your top project'}`,
          'Show the progression of your skills through repository evolution',
          'Document the impact of your open-source contributions',
        ];
      }

      const recommendedThemes = topLangs.includes('Python') ? ['emerald', 'dracula'] :
        topLangs.includes('TypeScript') || topLangs.includes('JavaScript') ? ['cyberpunk', 'tokyo-night'] :
        ['dracula', 'nord'];

      setResult({
        username: login,
        name: userData.name || login,
        bio: userData.bio,
        repos: userData.public_repos,
        followers: userData.followers,
        stars: totalStars,
        topLangs,
        strengths: [
          `${userData.public_repos} public repositories`,
          `${totalStars} stars earned`,
          `${userData.followers} followers`,
          `Active in ${topLangs.slice(0, 3).join(', ')}`,
        ],
        improvements,
        recommendedThemes,
        positioning,
        portfolioStories,
        usedGemini: hasKey && !!apiKey,
      });
    } catch (err) {
      setResult({ error: 'Failed to fetch GitHub data' });
    }
    setAnalyzing(false);
  };

  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}><Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent)' }} /></div>;

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
          <Cpu size={48} className="mx-auto mb-6" style={{ color: 'var(--accent)' }} />
          <h1 className="text-3xl font-black font-archivo uppercase mb-4">AI Lab Requires Login</h1>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Sign in with GitHub to analyze your profile with AI-powered insights.</p>
          <button onClick={() => router.push('/sign-in')} className="btn-primary px-8 py-3"><LogIn size={16} /> Sign In with GitHub</button>
        </motion.div>
      </div>
    );
  }

  const card = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <ApiKeyModal isOpen={showApiKeyModal} onClose={() => setShowApiKeyModal(false)} />
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}><Sparkles size={12} /> AI Profile Lab</div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">Analyze & <span style={{ color: 'var(--accent)' }}>Optimize</span> Your Profile</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Analyzing <span style={{ color: 'var(--accent)' }}>@{(session.user as any)?.login}</span>&apos;s GitHub profile with {hasKey ? 'Gemini AI' : 'built-in analysis'}.</p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-20">
        <div className="p-6 mb-8 flex flex-col sm:flex-row gap-3 items-center" style={card}>
          <div className="flex-1">
            <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
              Analyzing: <span style={{ color: 'var(--accent)' }}>@{(session.user as any)?.login}</span>
              {!hasKey && <span className="ml-2 text-[10px]" style={{ color: 'var(--warning)' }}>(Add Gemini key for AI-powered analysis)</span>}
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAnalyze} disabled={analyzing} className="btn-primary px-6" style={{ opacity: analyzing ? 0.5 : 1 }}>
              {analyzing ? <Loader2 size={14} className="animate-spin" /> : <Cpu size={14} />}
              {analyzing ? 'Analyzing...' : 'Analyze Profile'}
            </button>
            <button onClick={() => setShowApiKeyModal(true)} className="flex items-center gap-1" style={{ padding: '10px 12px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <Settings size={14} />
            </button>
          </div>
        </div>

        {result && !result.error && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Profile Overview */}
            <div className="p-6" style={card}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black" style={{ border: '3px solid var(--accent)', color: 'var(--accent)', backgroundColor: 'var(--accent-light)' }}>
                  {result.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-black font-archivo uppercase">{result.name}</h2>
                  <p className="text-sm font-mono" style={{ color: 'var(--accent)' }}>@{result.username}</p>
                  {result.bio && <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{result.bio}</p>}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[{ val: result.repos, label: 'Repos' }, { val: result.stars, label: 'Stars' }, { val: result.followers, label: 'Followers' }].map((s, i) => (
                  <div key={i} className="p-3" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                    <p className="text-xl font-black font-archivo" style={{ color: 'var(--accent)' }}>{s.val}</p>
                    <p className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                  </div>
                ))}
              </div>
              {result.usedGemini && <p className="text-[10px] font-mono mt-3 text-center" style={{ color: 'var(--success)' }}>✦ Powered by Gemini AI</p>}
            </div>

            {/* Analysis Sections */}
            {[{ title: 'Profile Strengths', icon: <Lightbulb size={16} />, color: 'var(--success)', items: result.strengths }, { title: 'Suggested Improvements', icon: <Terminal size={16} />, color: 'var(--warning)', items: result.improvements }, { title: 'Portfolio Story Ideas', icon: <Sparkles size={16} />, color: 'var(--pink)', items: result.portfolioStories }].map((section, i) => (
              <div key={i} className="p-6" style={card}>
                <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: section.color }}>{section.icon} {section.title}</h3>
                <ul className="space-y-2">{section.items.map((s: string, j: number) => <li key={j} className="flex items-start gap-2 text-sm font-mono" style={{ color: 'var(--text-secondary)' }}><span style={{ color: section.color }}>+</span> {s}</li>)}</ul>
              </div>
            ))}

            <div className="p-6" style={card}>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--purple)' }}><BookOpen size={16} /> Positioning Analysis</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{result.positioning}</p>
            </div>

            <div className="p-6" style={card}>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}><Palette size={16} /> Recommended Themes</h3>
              <div className="flex flex-wrap gap-3">
                {result.recommendedThemes.map((id: string) => { const t = THEMES.find((x) => x.id === id); if (!t) return null; return <div key={id} className="px-4 py-3 flex items-center gap-3" style={{ border: '2px solid var(--border-color)', backgroundColor: t.bgColor }}><div className="w-4 h-4" style={{ backgroundColor: t.accentCyan, border: '1px solid var(--border-color)' }} /><span className="font-archivo text-xs font-black uppercase" style={{ color: t.primaryText }}>{t.name}</span></div>; })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
