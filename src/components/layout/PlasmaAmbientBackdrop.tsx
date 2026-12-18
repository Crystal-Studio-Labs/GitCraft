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
    >
      <Plasma
        color={isLight ? '#007aff' : '#38bdf8'}
        speed={0.45}
        direction="pingpong"
        scale={1.15}
        twist={0.85}
        wave={0.9}
        softness={1.25}
        shine={0.55}
        brightness={isLight ? 0.85 : 0.75}
        grain={0.04}
        quality={0.65}
        mouseInteractive
        opacity={isLight ? 0.24 : 0.42}
        lightMode={isLight}
      />
    </div>
  );
};
