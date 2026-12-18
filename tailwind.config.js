/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
    "./src/utils/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        surface: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          glass: 'var(--glass-bg)',
          elevated: 'var(--glass-bg-elevated)',
        },
        edge: {
          DEFAULT: 'var(--glass-border)',
          strong: 'var(--glass-border-strong)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          light: 'var(--accent-light)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        glass: '20px',
        'glass-lg': '28px',
        pill: '9999px',
      },
      backdropBlur: {
        glass: '24px',
        'glass-heavy': '32px',
      },
      boxShadow: {
        glass: 'inset 0 1px 0 var(--glass-highlight), var(--glass-shadow)',
        glassHover: 'inset 0 1px 0 var(--glass-highlight-strong), var(--glass-shadow-hover)',
        glow: '0 0 32px -4px rgba(var(--accent-rgb), 0.35)',
        soft: '0 12px 32px -8px rgba(0, 0, 0, 0.28)',
      },
      keyframes: {
        'glass-sheen': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'glass-sheen': 'glass-sheen 7s linear infinite',
      },
    },
  },
  plugins: [],
};
