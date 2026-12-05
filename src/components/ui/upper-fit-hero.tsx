import { business } from '@/data/business';
import { Cta } from '@/components/brand';
import HeroWordmark from './hero-wordmark';
import HeroBanners from './hero-banners';

// Adapts the opening and reveal structure of Clevision's Forge Hardware Hero.
export default function UpperFitHero() {
  return <section className="night home-feature" aria-labelledby="home-title">
    <div className="frame feature-inner">
      <div className="feature-copy">
        <p className="eyebrow">Upper Fit Academia · América, Joinville</p>
        <h1 id="home-title">Mais do que <em>musculação.</em></h1>
        <p className="feature-description">No bairro América, a Upper Fit reúne musculação, aulas coletivas, lutas e spinning no mesmo endereço.</p>
        <div className="actions">
          <Cta href="/planos/">Conhecer planos</Cta>
          <Cta href={business.whatsapp} kind="line" icon="whatsapp">Falar pelo WhatsApp</Cta>
        </div>
      </div>
    </div>
    <HeroBanners />
    <HeroWordmark />
  </section>;
}
