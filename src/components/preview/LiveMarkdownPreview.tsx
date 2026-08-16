import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check, Eye, Code } from 'lucide-react';

interface LiveMarkdownPreviewProps {
  markdown: string;
}

export const LiveMarkdownPreview: React.FC<LiveMarkdownPreviewProps> = ({ markdown }) => {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'visual' | 'code'>('visual');

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', borderLeft: '1px solid var(--border-color)', background: 'var(--bg-primary)' }}>
      {/* Tab Controls Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setTab('visual')}
            style={{
              background: tab === 'visual' ? 'var(--bg-card)' : 'transparent',
              color: tab === 'visual' ? 'var(--accent-cyan)' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: tab === 'visual' ? 'var(--accent-cyan)' : 'transparent',
              padding: '6px 14px',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Eye size={14} /> Rendered Preview
          </button>
          <button
            onClick={() => setTab('code')}
            style={{
              background: tab === 'code' ? 'var(--bg-card)' : 'transparent',
              color: tab === 'code' ? 'var(--accent-purple)' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: tab === 'code' ? 'var(--accent-purple)' : 'transparent',
              padding: '6px 14px',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Code size={14} /> Markdown Code
          </button>
        </div>

        <button className="btn-secondary" onClick={handleCopy} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
          {copied ? <Check size={14} color="var(--accent-green)" /> : <Copy size={14} />}
          {copied ? 'Copied to Clipboard!' : 'Copy Markdown'}
        </button>
      </div>

      {/* Pane Content */}
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {tab === 'visual' ? (
          <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-secondary)', maxWidth: '900px', margin: '0 auto', boxShadow: 'var(--shadow-lg)' }}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h1 style={{ fontSize: '1.8rem', fontWeight: 800, borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '16px', color: 'var(--text-primary)' }}>{children}</h1>,
                h2: ({ children }) => <h2 style={{ fontSize: '1.4rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginTop: '24px', marginBottom: '14px', color: 'var(--text-primary)' }}>{children}</h2>,
                h3: ({ children }) => <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '18px', marginBottom: '10px', color: 'var(--accent-cyan)' }}>{children}</h3>,
                p: ({ children }) => <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '14px' }}>{children}</p>,
                ul: ({ children }) => <ul style={{ paddingLeft: '20px', marginBottom: '16px', color: 'var(--text-secondary)' }}>{children}</ul>,
                li: ({ children }) => <li style={{ marginBottom: '6px', fontSize: '0.95rem' }}>{children}</li>,
                blockquote: ({ children }) => <blockquote style={{ borderLeft: '4px solid var(--accent-purple)', paddingLeft: '16px', fontStyle: 'italic', color: 'var(--text-muted)', margin: '16px 0' }}>{children}</blockquote>,
                img: ({ src, alt }) => <img src={src} alt={alt} style={{ maxWidth: '100%', height: 'auto', display: 'inline-block', margin: '6px 4px' }} />,
                code: ({ children }) => <code style={{ background: 'var(--bg-card)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-cyan)' }}>{children}</code>,
                hr: () => <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '24px 0' }} />,
              }}
            >
              {markdown}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '20px', background: 'var(--bg-card)', maxWidth: '900px', margin: '0 auto' }}>
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: '1.6', color: 'var(--accent-cyan)', whiteSpace: 'pre-wrap', wordBreak: 'break-word', margin: 0 }}>
              {markdown}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
