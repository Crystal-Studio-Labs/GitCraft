'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Key, Eye, EyeOff, Save, Trash2, Check, Cpu, Server, Sparkles, Shield } from 'lucide-react';
import {
  AIProvider,
  AIConfig,
  DEFAULT_PROVIDER_SETTINGS,
  getAIConfig,
  saveAIConfig,
  clearAIConfig,
} from '@/lib/aiClient';

export function useAIConfig() {
  const [config, setConfig] = useState<AIConfig>(() => ({
    provider: 'gemini',
    apiKey: '',
    baseUrl: DEFAULT_PROVIDER_SETTINGS.gemini.defaultBaseUrl,
    model: DEFAULT_PROVIDER_SETTINGS.gemini.defaultModel,
  }));

  useEffect(() => {
    setConfig(getAIConfig());
  }, []);

  const updateConfig = useCallback((next: AIConfig) => {
    saveAIConfig(next);
    setConfig(getAIConfig());
  }, []);

  const resetConfig = useCallback(() => {
    clearAIConfig();
    setConfig(getAIConfig());
  }, []);

  const hasKey = config.provider === 'ollama' || Boolean(config.apiKey.trim());

  return { config, updateConfig, resetConfig, hasKey };
}

/**
 * Backwards-compatible hook for existing consumers.
 */
export function useGeminiApiKey() {
  const { config, updateConfig, resetConfig, hasKey } = useAIConfig();

  const saveKey = (key: string) => {
    updateConfig({ ...config, apiKey: key });
  };

  const removeKey = () => {
    resetConfig();
  };

  return { apiKey: config.apiKey, saveKey, removeKey, hasKey, config };
}

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROVIDERS: Array<{ id: AIProvider; short: string; icon: React.ReactNode }> = [
  { id: 'gemini', short: 'Gemini', icon: <Sparkles size={13} /> },
  { id: 'openai', short: 'OpenAI', icon: <Cpu size={13} /> },
  { id: 'anthropic', short: 'Anthropic', icon: <Shield size={13} /> },
  { id: 'ollama', short: 'Ollama', icon: <Server size={13} /> },
];

export function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const { config, updateConfig, resetConfig } = useAIConfig();
  const [provider, setProvider] = useState<AIProvider>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [model, setModel] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const current = getAIConfig();
      setProvider(current.provider);
      setApiKey(current.apiKey);
      setBaseUrl(current.baseUrl);
      setModel(current.model);
      setSaved(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const meta = DEFAULT_PROVIDER_SETTINGS[provider];

  const handleProviderChange = (next: AIProvider) => {
    const nextMeta = DEFAULT_PROVIDER_SETTINGS[next];
    setProvider(next);
    setBaseUrl(nextMeta.defaultBaseUrl);
    setModel(nextMeta.defaultModel);
    if (next === config.provider) {
      setApiKey(config.apiKey);
    } else {
      setApiKey('');
    }
  };

  const handleSave = () => {
    updateConfig({
      provider,
      apiKey: apiKey.trim(),
      baseUrl: baseUrl.trim() || meta.defaultBaseUrl,
      model: model.trim() || meta.defaultModel,
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 900);
  };

  const handleRemove = () => {
    resetConfig();
    setApiKey('');
    setProvider('gemini');
    setBaseUrl(DEFAULT_PROVIDER_SETTINGS.gemini.defaultBaseUrl);
    setModel(DEFAULT_PROVIDER_SETTINGS.gemini.defaultModel);
    onClose();
  };

  const canSave = !meta.requiresKey || apiKey.trim().length > 0;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[1000] p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.58)', backdropFilter: 'blur(14px)' }}
      onClick={onClose}
    >
      <div
        className="glass-card rounded-3xl w-full max-w-lg p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between mb-5 pb-4"
          style={{ borderBottom: '1px solid var(--border-light)' }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--accent-light)',
                border: '1px solid var(--border-light)',
              }}
            >
              <Key size={16} style={{ color: 'var(--accent)' }} />
            </span>
            <div>
              <h2
                className="font-semibold text-lg tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                AI Provider Settings
              </h2>
              <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                BYOK &amp; Local-First
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close AI settings"
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all"
            style={{
              color: 'var(--text-muted)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
          Keys stay strictly inside your browser&apos;s{' '}
          <code className="font-mono" style={{ color: 'var(--accent)' }}>
            localStorage
          </code>{' '}
          and never touch any external backend.
        </p>

        {/* Provider Selector */}
        <div className="mb-4">
          <label
            className="block text-[11px] font-medium tracking-wide mb-2"
            style={{ color: 'var(--text-muted)' }}
          >
            Provider
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PROVIDERS.map((p) => {
              const active = provider === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleProviderChange(p.id)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-all"
                  style={{
                    color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    cursor: 'pointer',
                  }}
                >
                  {p.icon}
                  {p.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* API Key */}
        <div className="mb-4">
          <label
            className="block text-[11px] font-medium tracking-wide mb-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            API Key {meta.requiresKey ? '(Required)' : '(Optional for Local Ollama)'}
          </label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={meta.keyPlaceholder}
              className="w-full rounded-xl font-mono text-xs transition-all focus:outline-none"
              style={{
                padding: '10px 42px 10px 14px',
                border: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              aria-label={showKey ? 'Hide key' : 'Show key'}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        {/* Model & Base URL Overrides */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div>
            <label
              className="block text-[11px] font-medium tracking-wide mb-1.5"
              style={{ color: 'var(--text-muted)' }}
            >
              Model Override
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={meta.defaultModel}
              className="w-full rounded-xl font-mono text-xs focus:outline-none"
              style={{
                padding: '10px 14px',
                border: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
          <div>
            <label
              className="block text-[11px] font-medium tracking-wide mb-1.5"
              style={{ color: 'var(--text-muted)' }}
            >
              Base URL Override
            </label>
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder={meta.defaultBaseUrl}
              className="w-full rounded-xl font-mono text-xs focus:outline-none"
              style={{
                padding: '10px 14px',
                border: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={handleSave}
            className="btn-primary flex-1 justify-center text-xs rounded-full"
            disabled={!canSave}
            style={{ opacity: canSave ? 1 : 0.5 }}
          >
            {saved ? (
              <>
                <Check size={14} /> Saved!
              </>
            ) : (
              <>
                <Save size={14} /> Save {meta.label}
              </>
            )}
          </button>
          {(config.apiKey || config.provider !== 'gemini') && (
            <button
              type="button"
              onClick={handleRemove}
              className="flex items-center gap-1.5 text-xs font-medium rounded-full px-4 py-2.5 transition-all"
              style={{
                backgroundColor: 'var(--danger-light)',
                color: 'var(--danger)',
                border: '1px solid var(--border-light)',
                cursor: 'pointer',
              }}
            >
              <Trash2 size={14} /> Reset
            </button>
          )}
        </div>

        <p className="text-[11px] font-mono mt-5" style={{ color: 'var(--text-muted)' }}>
          {provider === 'gemini' && (
            <>
              Get a free Gemini key at{' '}
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)' }}
              >
                aistudio.google.com
              </a>
            </>
          )}
          {provider === 'openai' && (
            <>Works with OpenAI, Groq, OpenRouter, Together, or any OpenAI-compatible endpoint.</>
          )}
          {provider === 'anthropic' && (
            <>Direct browser access enabled. Get your key at console.anthropic.com.</>
          )}
          {provider === 'ollama' && (
            <>
              Run Ollama locally with{' '}
              <code style={{ color: 'var(--accent)' }}>OLLAMA_ORIGINS=&quot;*&quot; ollama serve</code>.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
