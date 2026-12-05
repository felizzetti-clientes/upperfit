import Image from 'next/image';
import type { ReactNode } from 'react';

type IconName = 'whatsapp' | 'instagram' | 'mail' | 'pin' | 'arrow' | 'external' | 'check' | 'menu' | 'close';
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L4 20l1-3.8a8.5 8.5 0 1 1 15.5-4.5Z"/><path fill="currentColor" stroke="none" d="M10 7.4c-.3-.6-.6-.5-1-.5-.6 0-1.4.9-1.4 2.1 0 1.4 1 2.8 1.4 3.2.6.9 2.4 2.9 4.9 3.6 1.2.4 2.1.2 2.6-.2.5-.4.8-1.2.7-1.5-.1-.2-.4-.3-.8-.5l-1.6-.7c-.3-.1-.5 0-.7.3l-.6.7c-.2.2-.4.1-.6 0-1.4-.5-2.5-1.5-3.2-2.7-.2-.3 0-.5.2-.7l.5-.6c.1-.2.1-.4 0-.6Z"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.6 6.5h.01" strokeWidth="2.8"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    pin: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    external: <path d="M7 17 17 7M8 7h9v9"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    menu: <path d="M4 9h16M4 15h16"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export function Logo({ priority = false }: { priority?: boolean }) {
  return <a href="/" className="brand" aria-label="Upper Fit Academia · Início"><Image src="/assets/logo.webp" alt="Upper Fit Academia" width={400} height={248} loading={priority ? 'eager' : 'lazy'} /></a>;
}
export function Cta({ href, children, kind = 'primary', icon = 'arrow' }: { href: string; children: ReactNode; kind?: 'primary' | 'line' | 'text'; icon?: IconName }) {
  const className = 'cta cta-' + kind;
  const content = <><span>{children}</span><Icon name={icon} size={20} /></>;
  return <a className={className} href={href}>{content}</a>;
}


