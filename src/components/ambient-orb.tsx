'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const Orb = dynamic(() => import('./effects/Orb'), {ssr:false});

export default function AmbientOrb() {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const query = matchMedia('(min-width: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => {
      setMounted(false);
      if (query.matches && !document.hidden) observer.observe(element);
      else observer.unobserve(element);
    };
    const observer = new IntersectionObserver(([entry]) => setMounted(entry.isIntersecting && query.matches && !document.hidden), {rootMargin:'40px'});
    query.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      observer.disconnect();
      query.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return <div ref={host} aria-hidden="true" className="ambient-orb">
    <div className="orb-fallback" />
    {mounted && <Orb colors={['#057dbd','#20c4ff','#101b42']} backgroundColor="#0a1020" size={1.03} speed={0.31} glow={0.68} bleed={0.55}
      wobble={0.3} highlight={0.75} trail={0.46} tiltY={-16} tiltX={20} hoverIntensity={0.23} rotateOnHover={false}
      clickPulse={false} intro={false} opacity={0.92} dpr={1} style={{}} />}
  </div>;
}
