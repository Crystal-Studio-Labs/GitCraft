import React from 'react';
import { X, Download, Copy, Check, FileCode, BadgeCheck } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  markdown: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, markdown }) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '550px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BadgeCheck size={22} color="var(--accent-cyan)" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              Export Profile Kit
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          <div className="glass-panel" style={{ padding: '14px', background: 'var(--bg-card)' }}>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem', color: 'var(--accent-cyan)' }}>1. Create GitHub Profile Repository</h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Go to GitHub and create a new public repository named exactly after your GitHub username (e.g. <code>username/username</code>).
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '14px', background: 'var(--bg-card)' }}>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem', color: 'var(--accent-purple)' }}>2. Paste README.md</h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Download or copy your generated Markdown code and commit it as <code>README.md</code> in your profile repository.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button className="btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={16} color="var(--accent-green)" /> : <Copy size={16} />}
            {copied ? 'Copied Code!' : 'Copy Raw Code'}
          </button>
          <button className="btn-primary" onClick={handleDownload}>
            <FileCode size={16} /> Download README.md
          </button>
        </div>
      </div>
    </div>
  );
};
