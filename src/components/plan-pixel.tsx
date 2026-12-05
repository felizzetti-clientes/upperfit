'use client';
import type { ReactNode } from 'react';
import PixelCard from './effects/PixelCard';

export default function PlanPixel({children, className = '', light = false}: {children: ReactNode; className?: string; light?: boolean}) {
  const colors = light ? ['#0074b8','#00aeef','#1b5594'] : ['#25c2fc','#76d9ff','#1b5594'];
  return <PixelCard className={`plan-pixel ${className}`} variant="blue" colors={colors} theme={light ? 'light' : 'dark'}
    glowColor={light ? '#0074b8' : '#118ee6'} gap={13} speed={16} pixelSize={1.8} origin="pointer" revealDuration={500}
    spotlight={0.32} glow={0.24} opacity={0.48} fade={0.66} radius={0} clickPulse={false} intro={false} noFocus={false} style={{}}>{children}</PixelCard>;
}

