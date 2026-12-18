'use client';

import React from 'react';
import Plasma from '@/components/ui/Plasma';
import { useTheme } from '@/components/theme/ThemeProvider';

export const PlasmaAmbientBackdrop: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background: isLight
          ? 'radial-gradient(circle at 50% 0%, #ffffff 0%, #eef2f9 75%)'
          : 'radial-gradient(circle at 50% 0%, #0d0e14 0%, #030407 72%)',
      }}
    >
      {/* Controlled Satin Plasma */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.35) 75%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.35) 75%, transparent 100%)',
        }}
      >
        <Plasma
          color={isLight ? '#6366f1' : '#8b5cf6'}
          speed={0.4}
          direction="pingpong"
          scale={1.25}
          twist={0.8}
          wave={0.85}
          softness={1.45}
          shine={0.35}
          brightness={isLight ? 0.65 : 0.55}
          grain={0.03}
          quality={0.6}
          mouseInteractive
          opacity={isLight ? 0.14 : 0.28}
          lightMode={isLight}
        />
      </div>

      {/* Subtle Crystal Studio Labs Radial Grid */}
      <div className="liquid-grid-overlay" />
    </div>
  );
};
