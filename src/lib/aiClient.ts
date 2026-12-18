/**
 * GitCraft Unified BYOK + Local Ollama AI Client
 * Browser-safe adapter supporting: 'gemini' | 'openai' | 'anthropic' | 'ollama'.
 * Reads configuration from localStorage (`gitcraft_ai_config`) with backwards compatibility
 * for `gitcraft_gemini_api_key`.
 */

export type AIProvider = 'gemini' | 'openai' | 'anthropic' | 'ollama';

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface AIRequestOptions {
  provider?: AIProvider;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
  signal?: AbortSignal;
  /** Optional deterministic fallback text returned if no API key/provider is configured or call fails. */
  fallback?: string | (() => string);
}

export const AI_CONFIG_STORAGE_KEY = 'gitcraft_ai_config';
export const LEGACY_GEMINI_KEY_STORAGE = 'gitcraft_gemini_api_key';

export const DEFAULT_PROVIDER_SETTINGS: Record<
  AIProvider,
  { label: string; defaultBaseUrl: string; defaultModel: string; keyPlaceholder: string; requiresKey: boolean }
> = {
  gemini: {
    label: 'Google Gemini',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-2.0-flash',
    keyPlaceholder: 'AIza...',
    requiresKey: true,
  },
  openai: {
    label: 'OpenAI-Compatible',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    keyPlaceholder: 'sk-...',
    requiresKey: true,
  },
  anthropic: {
    label: 'Anthropic Claude',
    defaultBaseUrl: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-3-5-sonnet-latest',
    keyPlaceholder: 'sk-ant-...',
    requiresKey: true,
  },
  ollama: {
    label: 'Local Ollama',
    defaultBaseUrl: 'http://localhost:11434',
    defaultModel: 'llama3.2',
    keyPlaceholder: 'Optional (local)',
    requiresKey: false,
  },
};

export function getAIConfig(): AIConfig {
  const defaults: AIConfig = {
    provider: 'gemini',
    apiKey: '',
    baseUrl: DEFAULT_PROVIDER_SETTINGS.gemini.defaultBaseUrl,
    model: DEFAULT_PROVIDER_SETTINGS.gemini.defaultModel,
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(AI_CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AIConfig>;
      const provider: AIProvider =
        parsed.provider && parsed.provider in DEFAULT_PROVIDER_SETTINGS
          ? parsed.provider
          : 'gemini';
      const meta = DEFAULT_PROVIDER_SETTINGS[provider];
      return {
        provider,
        apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
        baseUrl:
          typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim()
            ? parsed.baseUrl.trim().replace(/\/+$/, '')
            : meta.defaultBaseUrl,
        model:
          typeof parsed.model === 'string' && parsed.model.trim()
            ? parsed.model.trim()
            : meta.defaultModel,
      };
    }

    // Backwards compatibility with legacy Gemini-only storage key
    const legacyKey = window.localStorage.getItem(LEGACY_GEMINI_KEY_STORAGE);
    if (legacyKey && legacyKey.trim()) {
      return {
        ...defaults,
        provider: 'gemini',
        apiKey: legacyKey.trim(),
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return defaults;
}

export function saveAIConfig(config: AIConfig): void {
  if (typeof window === 'undefined') return;
  const meta = DEFAULT_PROVIDER_SETTINGS[config.provider];
  const normalized: AIConfig = {
    provider: config.provider,
    apiKey: config.apiKey.trim(),
    baseUrl: (config.baseUrl.trim() || meta.defaultBaseUrl).replace(/\/+$/, ''),
    model: config.model.trim() || meta.defaultModel,
  };
  window.localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(normalized));
  if (normalized.provider === 'gemini') {
    if (normalized.apiKey) {
      window.localStorage.setItem(LEGACY_GEMINI_KEY_STORAGE, normalized.apiKey);
    } else {
      window.localStorage.removeItem(LEGACY_GEMINI_KEY_STORAGE);
    }
  }
}

export function clearAIConfig(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(AI_CONFIG_STORAGE_KEY);
  window.localStorage.removeItem(LEGACY_GEMINI_KEY_STORAGE);
}

export function hasAIConfigured(options?: AIRequestOptions): boolean {
  const cfg = resolveConfig(options);
  if (cfg.provider === 'ollama') return true;
  return Boolean(cfg.apiKey);
}

function resolveConfig(options?: AIRequestOptions): AIConfig {
  const stored = getAIConfig();
  const provider = options?.provider || stored.provider;
  const meta = DEFAULT_PROVIDER_SETTINGS[provider];
  const useStoredDefaults = provider === stored.provider;

  return {
    provider,
    apiKey: (options?.apiKey ?? (useStoredDefaults ? stored.apiKey : '')).trim(),
    baseUrl: (
      options?.baseUrl ||
      (useStoredDefaults ? stored.baseUrl : '') ||
      meta.defaultBaseUrl
    ).replace(/\/+$/, ''),
    model:
      options?.model ||
      (useStoredDefaults ? stored.model : '') ||
      meta.defaultModel,
  };
}

function resolveFallback(fallback?: string | (() => string)): string | null {
  if (typeof fallback === 'function') return fallback();
  if (typeof fallback === 'string') return fallback;
  return null;
}

/**
 * Generate a complete AI response using the configured provider (Gemini / OpenAI / Anthropic / Ollama).
 * If `options.fallback` is supplied and no key is configured or the request fails, returns the fallback string.
 */
export async function generateAIResponse(
  prompt: string,
  options?: AIRequestOptions
): Promise<string> {
  const cfg = resolveConfig(options);
  const meta = DEFAULT_PROVIDER_SETTINGS[cfg.provider];

  if (meta.requiresKey && !cfg.apiKey) {
    const fb = resolveFallback(options?.fallback);
    if (fb !== null) return fb;
    throw new Error(`No API key configured for ${meta.label}. Open AI Settings to add your key or switch to Local Ollama.`);
  }

  try {
    switch (cfg.provider) {
      case 'gemini':
        return await callGemini(prompt, cfg, options);
      case 'openai':
        return await callOpenAI(prompt, cfg, options);
      case 'anthropic':
        return await callAnthropic(prompt, cfg, options);
      case 'ollama':
        return await callOllama(prompt, cfg, options);
    }
  } catch (err) {
    if (options?.signal?.aborted) throw err;
    const fb = resolveFallback(options?.fallback);
    if (fb !== null) return fb;
    throw err;
  }
}

/**
 * Stream an AI response chunk-by-chunk using fetch + ReadableStream SSE/NDJSON parsing.
 * If `options.fallback` is supplied and no key is configured or the request fails,
 * smoothly streams the fallback text word-by-word so UX remains responsive.
 */
export async function streamAIResponse(
  prompt: string,
  onChunk: (chunk: string) => void,
  options?: AIRequestOptions
): Promise<string> {
  const cfg = resolveConfig(options);
  const meta = DEFAULT_PROVIDER_SETTINGS[cfg.provider];

  if (meta.requiresKey && !cfg.apiKey) {
    const fb = resolveFallback(options?.fallback);
    if (fb !== null) {
      return streamDeterministicText(fb, onChunk, options?.signal);
    }
    throw new Error(`No API key configured for ${meta.label}. Open AI Settings to add your key or switch to Local Ollama.`);
  }

  try {
    switch (cfg.provider) {
      case 'gemini':
        return await streamGemini(prompt, cfg, onChunk, options);
      case 'openai':
        return await streamOpenAI(prompt, cfg, onChunk, options);
      case 'anthropic':
        return await streamAnthropic(prompt, cfg, onChunk, options);
      case 'ollama':
        return await streamOllama(prompt, cfg, onChunk, options);
    }
  } catch (err) {
    if (options?.signal?.aborted) throw err;
    const fb = resolveFallback(options?.fallback);
    if (fb !== null) {
      return streamDeterministicText(fb, onChunk, options?.signal);
    }
    throw err;
  }
}

export async function streamDeterministicText(
  text: string,
  onChunk: (chunk: string) => void,
  signal?: AbortSignal,
  delayMs: number = 14
): Promise<string> {
  const tokens = text.match(/\S+\s*|\n+/g) || [text];
  let full = '';
  for (const token of tokens) {
    if (signal?.aborted) break;
    full += token;
    onChunk(token);
    if (delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return full;
}

// ---------- Provider implementations ----------

async function callGemini(
  prompt: string,
  cfg: AIConfig,
  options?: AIRequestOptions
): Promise<string> {
  const url = `${cfg.baseUrl}/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
  const body: Record<string, unknown> = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: options?.temperature ?? 0.7,
      maxOutputTokens: options?.maxTokens ?? 2048,
    },
  };
  if (options?.systemPrompt) {
    body.systemInstruction = { parts: [{ text: options.systemPrompt }] };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text || '')
      .join('') || '';
  return text;
}

async function callOpenAI(
  prompt: string,
  cfg: AIConfig,
  options?: AIRequestOptions
): Promise<string> {
  const messages: Array<{ role: string; content: string }> = [];
  if (options?.systemPrompt) {
    messages.push({ role: 'system', content: options.systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify({
      model: cfg.model,
      messages,
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxTokens ?? 2048,
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`OpenAI API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content || '';
}

async function callAnthropic(
  prompt: string,
  cfg: AIConfig,
  options?: AIRequestOptions
): Promise<string> {
  const res = await fetch(`${cfg.baseUrl}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': cfg.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: cfg.model,
      max_tokens: options?.maxTokens ?? 2048,
      temperature: options?.temperature ?? 0.7,
      ...(options?.systemPrompt ? { system: options.systemPrompt } : {}),
      messages: [{ role: 'user', content: prompt }],
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Anthropic API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return (
    data?.content
      ?.map((c: { text?: string }) => c.text || '')
      .join('') || ''
  );
}

async function callOllama(
  prompt: string,
  cfg: AIConfig,
  options?: AIRequestOptions
): Promise<string> {
  const res = await fetch(`${cfg.baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: cfg.model,
      prompt,
      system: options?.systemPrompt,
      stream: false,
      options: {
        temperature: options?.temperature ?? 0.7,
      },
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Ollama API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return data?.response || '';
}

// ---------- Streaming helpers (SSE & NDJSON) ----------

async function consumeStreamLines(
  res: Response,
  onLine: (line: string) => void,
  signal?: AbortSignal
): Promise<void> {
  if (!res.body) return;
  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  try {
    while (true) {
      if (signal?.aborted) {
        await reader.cancel().catch(() => {});
        break;
      }
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        onLine(line);
      }
    }
    if (buffer.trim()) {
      onLine(buffer);
    }
  } finally {
    reader.releaseLock();
  }
}

async function streamGemini(
  prompt: string,
  cfg: AIConfig,
  onChunk: (chunk: string) => void,
  options?: AIRequestOptions
): Promise<string> {
  const url = `${cfg.baseUrl}/models/${encodeURIComponent(cfg.model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(cfg.apiKey)}`;
  const body: Record<string, unknown> = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: options?.temperature ?? 0.7,
      maxOutputTokens: options?.maxTokens ?? 2048,
    },
  };
  if (options?.systemPrompt) {
    body.systemInstruction = { parts: [{ text: options.systemPrompt }] };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini stream error (${res.status}): ${errText.slice(0, 200)}`);
  }

  let full = '';
  await consumeStreamLines(
    res,
    (line) => {
      if (!line.startsWith('data:')) return;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') return;
      try {
        const json = JSON.parse(payload);
        const text =
          json?.candidates?.[0]?.content?.parts
            ?.map((p: { text?: string }) => p.text || '')
            .join('') || '';
        if (text) {
          full += text;
          onChunk(text);
        }
      } catch {
        // Ignore partial/keepalive JSON
      }
    },
    options?.signal
  );
  return full;
}

async function streamOpenAI(
  prompt: string,
  cfg: AIConfig,
  onChunk: (chunk: string) => void,
  options?: AIRequestOptions
): Promise<string> {
  const messages: Array<{ role: string; content: string }> = [];
  if (options?.systemPrompt) {
    messages.push({ role: 'system', content: options.systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify({
      model: cfg.model,
      messages,
      stream: true,
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxTokens ?? 2048,
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`OpenAI stream error (${res.status}): ${errText.slice(0, 200)}`);
  }

  let full = '';
  await consumeStreamLines(
    res,
    (line) => {
      if (!line.startsWith('data:')) return;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') return;
      try {
        const json = JSON.parse(payload);
        const delta = json?.choices?.[0]?.delta?.content || '';
        if (delta) {
          full += delta;
          onChunk(delta);
        }
      } catch {
        // Ignore malformed SSE line
      }
    },
    options?.signal
  );
  return full;
}

async function streamAnthropic(
  prompt: string,
  cfg: AIConfig,
  onChunk: (chunk: string) => void,
  options?: AIRequestOptions
): Promise<string> {
  const res = await fetch(`${cfg.baseUrl}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': cfg.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: cfg.model,
      max_tokens: options?.maxTokens ?? 2048,
      temperature: options?.temperature ?? 0.7,
      stream: true,
      ...(options?.systemPrompt ? { system: options.systemPrompt } : {}),
      messages: [{ role: 'user', content: prompt }],
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Anthropic stream error (${res.status}): ${errText.slice(0, 200)}`);
  }

  let full = '';
  await consumeStreamLines(
    res,
    (line) => {
      if (!line.startsWith('data:')) return;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') return;
      try {
        const json = JSON.parse(payload);
        if (json?.type === 'content_block_delta' && json?.delta?.text) {
          const text = json.delta.text as string;
          full += text;
          onChunk(text);
        }
      } catch {
        // Ignore malformed SSE line
      }
    },
    options?.signal
  );
  return full;
}

async function streamOllama(
  prompt: string,
  cfg: AIConfig,
  onChunk: (chunk: string) => void,
  options?: AIRequestOptions
): Promise<string> {
  const res = await fetch(`${cfg.baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: cfg.model,
      prompt,
      system: options?.systemPrompt,
      stream: true,
      options: {
        temperature: options?.temperature ?? 0.7,
      },
    }),
    signal: options?.signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Ollama stream error (${res.status}): ${errText.slice(0, 200)}`);
  }

  let full = '';
  await consumeStreamLines(
    res,
    (line) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      try {
        const json = JSON.parse(trimmed);
        if (json?.response) {
          const text = json.response as string;
          full += text;
          onChunk(text);
        }
      } catch {
        // Ignore non-JSON lines
      }
    },
    options?.signal
  );
  return full;
}
