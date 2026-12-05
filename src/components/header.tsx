'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { business, navigation } from '@/data/business';
import { Icon, Logo } from './brand';

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname().replace(/\/$/, '') || '/';
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      button.current?.focus();
    }
  }}>
    <div className="frame header-inner">
      <Logo priority />
      <nav id="primary-nav" aria-label="Navegação principal" data-open={open}>
        {navigation.map(({href, label}) => <a key={href} href={href} onClick={() => setOpen(false)}
          aria-current={path === (href.replace(/\/$/, '') || '/') ? 'page' : undefined}>{label}</a>)}
      </nav>
      <a className="header-wa" aria-label="WhatsApp" href={business.whatsapp}><Icon name="whatsapp" /><span>WhatsApp</span></a>
      <button ref={button} className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        <span>{open ? 'Fechar' : 'Menu'}</span><Icon name={open ? 'close' : 'menu'} />
      </button>
    </div>
  </header>;
}


