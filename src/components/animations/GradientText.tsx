'use client';

import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
}

export function GradientText({ children, className = '', colors }: GradientTextProps) {
  const gradientColors = colors?.join(', ') || 'var(--accent), var(--purple), var(--pink), var(--accent)';

  return (
    <span
      className={className}
      style={{
        background: `linear-gradient(135deg, ${gradientColors})`,
        backgroundSize: '300% 300%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'gradientShift 4s ease infinite',
      }}
    >
      {children}
      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </span>
  );
}
