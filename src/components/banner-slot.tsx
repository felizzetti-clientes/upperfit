import type { ReactNode } from 'react';

export default function BannerSlot({ children }: { children?: ReactNode }) {
  return <div className="banner-slot" data-banner-slot aria-hidden={children ? undefined : true}>{children}</div>;
}
