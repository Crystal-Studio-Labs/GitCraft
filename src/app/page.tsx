'use client';

import React, { useState, useEffect } from 'react';
import { INITIAL_PROFILE } from '@/lib/defaultProfile';
import { ProfileConfig } from '@/types/profile';
import { generateProfileMarkdown } from '@/lib/markdownGenerator';
import { Navbar } from '@/components/layout/Navbar';
import { BlockEditor } from '@/components/editor/BlockEditor';
import { LiveMarkdownPreview } from '@/components/preview/LiveMarkdownPreview';
import { AIBioModal } from '@/components/modals/AIBioModal';
import { ExportModal } from '@/components/modals/ExportModal';

export default function StudioPage() {
  const [profile, setProfile] = useState<ProfileConfig>(INITIAL_PROFILE);
  const [activeView, setActiveView] = useState<'split' | 'editor' | 'preview'>('split');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [markdown, setMarkdown] = useState('');

  // Synchronize Markdown string whenever profile changes
  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://gitcraft.dev';
    setMarkdown(generateProfileMarkdown(profile, origin));
  }, [profile]);

  // Handle theme changes
  const handleThemeChange = (themeId: string) => {
    setProfile((prev) => ({ ...prev, theme: themeId }));
    document.documentElement.setAttribute('data-theme', themeId);
  };

  const handleApplyAIBio = (newBio: string) => {
    setProfile((prev) => ({
      ...prev,
      bio: { ...prev.bio, content: newBio },
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Top Navbar */}
      <Navbar
        currentTheme={profile.theme}
        onThemeChange={handleThemeChange}
        onOpenAIModal={() => setIsAIModalOpen(true)}
        onCopyMarkdown={() => {
          navigator.clipboard.writeText(markdown);
          alert('Markdown copied to clipboard!');
        }}
        onExportModal={() => setIsExportModalOpen(true)}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main Split-Pane Workspace */}
      <main style={{ flex: 1, display: 'grid', gridTemplateColumns: activeView === 'split' ? '1fr 1.2fr' : '1fr', height: 'calc(100vh - 65px)', overflow: 'hidden' }}>
        {(activeView === 'split' || activeView === 'editor') && (
          <div style={{ height: '100%', overflowY: 'auto', background: 'var(--bg-secondary)' }}>
            <BlockEditor config={profile} onChange={setProfile} />
          </div>
        )}

        {(activeView === 'split' || activeView === 'preview') && (
          <div style={{ height: '100%', overflowY: 'auto' }}>
            <LiveMarkdownPreview markdown={markdown} />
          </div>
        )}
      </main>

      {/* Modals */}
      <AIBioModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onApplyBio={handleApplyAIBio}
        currentTechStack={profile.techStack.items.map((i) => i.name)}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        markdown={markdown}
      />
    </div>
  );
}
