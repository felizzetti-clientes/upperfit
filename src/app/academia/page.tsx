import { pageMetadata } from '@/data/seo';
import Gallery from '@/components/gallery';
import TrainingGallery from '@/components/training-gallery';
import { PageLead } from '@/components/editorial';
import { Cta } from '@/components/brand';

export const metadata = pageMetadata('/academia/', 'Academia', 'Veja fotos da área de musculação, do cardio, da recepção e dos espaços comuns da Upper Fit em Joinville.');

export default function Academy() {
  return <>
    <PageLead label="A academia" title="Conheça nossos ambientes">Selecione um ambiente para ver sua foto e descrição. Você também pode ampliar a imagem em destaque.</PageLead>
    <section className="frame section" aria-labelledby="areas-comuns"><h2 className="areas-heading" id="areas-comuns">Áreas comuns</h2><Gallery /></section>
    <TrainingGallery />
    <section className="night"><div className="frame bottom-band"><div><p className="eyebrow">Localização</p><h2>Venha conhecer a Upper Fit</h2></div><Cta href="/contato/#localizacao" icon="pin">Ver localização</Cta></div></section>
  </>;
}

