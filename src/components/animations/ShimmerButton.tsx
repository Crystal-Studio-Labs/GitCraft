'use client';

import React from 'react';

interface ShimmerButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  shimmerColor?: string;
}

export function ShimmerButton({ children, onClick, className = '', shimmerColor }: ShimmerButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
      style={{
        position: 'relative',
        border: 'var(--border-brutal)',
        boxShadow: 'var(--shadow-brutal)',
        cursor: 'pointer',
      }}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute inset-0 z-0"
        style={{
          background: `linear-gradient(110deg, transparent 25%, ${shimmerColor || 'var(--accent-rgb)'} 37%, transparent 63%)`,
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite linear',
          opacity: 0.15,
        }}
      />
      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </button>
  );
}
