'use client';
import { useEffect } from 'react';

export default function Reveal() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;
    const watcher = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        watcher.unobserve(entry.target);
      }
    }, {threshold:0.13});
    for (const node of document.querySelectorAll('[data-reveal]')) watcher.observe(node);
    return () => watcher.disconnect();
  }, []);
  return null;
}
