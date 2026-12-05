import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Environment } from '@/data/environments';

export function PageLead({ label, title, children, extra }: { label: string; title: string; children: ReactNode; extra?: ReactNode }) {
  return <section className="night page-lead">
    <div className="frame page-lead-inner"><div><p className="eyebrow">{label}</p><h1>{title}</h1></div><div className="lead-aside"><p>{children}</p>{extra}</div></div>
  </section>;
}

export function Photo({ scene, className = '', priority = false }: { scene: Environment; className?: string; priority?: boolean }) {
  return <Image fill src={scene.image} alt={scene.alt} className={className} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} sizes="(max-width: 740px) 100vw, 62vw" style={{objectPosition:scene.position}} />;
}
