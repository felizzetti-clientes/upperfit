import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource-variable/figtree';
import { business } from '@/data/business';
import Header from '@/components/header';
import Footer from '@/components/footer';
import './globals.css';

const description = 'Musculação, coletivas, lutas e spinning na Upper Fit Academia em Joinville. Conheça a estrutura, os planos e a grade de aulas.';

export const metadata: Metadata = {
  metadataBase: new URL(business.origin),
  title: { default: 'Upper Fit Academia | Joinville, SC', template: '%s | Upper Fit Academia' },
  description,
  icons: {icon:'/assets/symbol.webp'},
  openGraph: {type:'website',locale:'pt_BR',siteName:business.name,title:business.name,description,images:['/assets/circulacao.webp']},
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    '@context':'https://schema.org','@type':'ExerciseGym',name:business.name,url:business.origin,
    telephone:business.phone,email:business.email,taxID:business.cnpj,hasMap:business.map,
    sameAs:[business.instagram],areaServed:{'@type':'City',name:'Joinville'},image:business.origin + '/assets/circulacao.webp',
  };
  return <html lang="pt-BR"><body>
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <Header />
    <main id="conteudo">{children}</main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g, '\\u003c')}} />
  </body></html>;
}
