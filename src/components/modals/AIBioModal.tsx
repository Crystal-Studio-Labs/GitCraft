import React, { useState } from 'react';
import { Sparkles, X, Loader2, Check } from 'lucide-react';

interface AIBioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBio: (newBio: string) => void;
  currentTechStack: string[];
}

export const AIBioModal: React.FC<AIBioModalProps> = ({
  isOpen,
  onClose,
  onApplyBio,
  currentTechStack,
}) => {
  const [role, setRole] = useState('Full-Stack Software Engineer');
  const [tone, setTone] = useState<'professional' | 'casual' | 'playful' | 'hacker'>('professional');
  const [apiKey, setApiKey] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedBio, setGeneratedBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    setGeneratedBio('');
    
    try {
      const res = await fetch('/api/ai/bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          tone,
          techStack: currentTechStack,
          customPrompt,
          userApiKey: apiKey,
        }),
      });

      const data = await res.json();
      if (data.bio) {
        setGeneratedBio(data.bio);
      } else {
        setGeneratedBio('👋 Hi there! I am a passionate developer focused on building modern web applications and contributing to open-source software.');
      }
    } catch (err) {
      setGeneratedBio('👋 Hi there! I am a passionate developer focused on building modern web applications and contributing to open-source software.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (generatedBio) {
      onApplyBio(generatedBio);
      setApplied(true);
      setTimeout(() => {
        setApplied(false);
        onClose();
      }, 1000);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={22} color="var(--accent-purple)" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              Gemini AI Bio Generator
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Target Role / Title</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Backend Engineer, AI Researcher, Frontend Craftsman"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Bio Tone & Style</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {(['professional', 'casual', 'playful', 'hacker'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  style={{
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: tone === t ? 'var(--accent-purple)' : 'var(--border-color)',
                    background: tone === t ? 'rgba(168, 85, 247, 0.15)' : 'var(--bg-card)',
                    color: tone === t ? 'var(--accent-purple)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Gemini API Key (Optional)</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your Gemini API key or use server default"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        {/* Generated Result */}
        {generatedBio && (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: '6px' }}>Generated Bio Preview:</label>
            <div className="glass-panel" style={{ padding: '14px', background: 'var(--bg-card)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: '1.5', whiteSpace: 'pre-wrap', maxHeight: '180px', overflowY: 'auto' }}>
              {generatedBio}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button className="btn-secondary" onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
            {loading ? 'Generating...' : 'Generate with Gemini'}
          </button>
          
          {generatedBio && (
            <button className="btn-primary" onClick={handleApply}>
              {applied ? <Check size={16} /> : null}
              {applied ? 'Applied!' : 'Apply to Profile'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
