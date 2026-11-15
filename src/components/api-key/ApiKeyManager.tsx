'use client';

import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Save, Trash2, Check } from 'lucide-react';

const GEMINI_KEY_STORAGE = 'gitcraft_gemini_api_key';

export function useGeminiApiKey() {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(GEMINI_KEY_STORAGE);
    if (stored) setApiKey(stored);
  }, []);

  const saveKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem(GEMINI_KEY_STORAGE, key);
  };

  const removeKey = () => {
    setApiKey('');
    localStorage.removeItem(GEMINI_KEY_STORAGE);
  };

  return { apiKey, saveKey, removeKey, hasKey: !!apiKey };
}

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const { apiKey, saveKey, removeKey } = useGeminiApiKey();
  const [inputKey, setInputKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) setInputKey(apiKey);
  }, [isOpen, apiKey]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveKey(inputKey.trim());
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1500);
  };

  const handleRemove = () => {
    removeKey();
    setInputKey('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[1000] p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6"
        style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-lg)', backgroundColor: 'var(--bg-card)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6" style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '12px' }}>
          <div className="flex items-center gap-2">
            <Key size={20} style={{ color: 'var(--accent)' }} />
            <h2 className="font-black font-archivo text-lg uppercase tracking-wider">Gemini API Key</h2>
          </div>
          <button onClick={onClose} className="text-lg" style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
        </div>

        <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
          Your key is stored locally in your browser. It never touches any server.
        </p>

        <div className="mb-4">
          <label className="block text-xs font-black font-archivo uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>API Key</label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="AIza..."
                className="w-full pr-10"
                style={{ padding: '10px 40px 10px 14px' }}
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={handleSave} className="btn-primary flex-1 justify-center text-xs" disabled={!inputKey.trim()}>
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Key</>}
          </button>
          {apiKey && (
            <button onClick={handleRemove} className="flex items-center gap-1 text-xs" style={{ padding: '10px 16px', backgroundColor: 'var(--danger-light)', color: 'var(--danger)', border: '2px solid var(--border-color)', fontFamily: 'Archivo Narrow', fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}>
              <Trash2 size={14} /> Remove
            </button>
          )}
        </div>

        <p className="text-[10px] font-mono mt-4" style={{ color: 'var(--text-muted)' }}>
          🔒 Get your key at{' '}
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
            aistudio.google.com
          </a>
        </p>
      </div>
    </div>
  );
}
