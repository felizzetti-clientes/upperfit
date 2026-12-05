import type { Metadata } from 'next';
import { business } from './business';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    ...(path !== '/' ? {title} : {}),
    description,
    alternates: {canonical: path},
    openGraph: {
      type: 'website', locale: 'pt_BR', siteName: business.name, url: path,
      title: path === '/' ? business.name : title + ' | ' + business.name,
      description, images: [{url:'/assets/circulacao.webp', alt:'Áreas comuns da Upper Fit Academia'}],
    },
  };
}
