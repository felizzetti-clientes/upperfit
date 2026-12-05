import { business, navigation } from '@/data/business';
import { Icon, Logo } from './brand';
import OperatingHours from './operating-hours';

export default function Footer() {
  return <footer className="site-footer">
    <div className="frame">
      <div className="footer-main">
        <div><Logo /><p>{business.city}</p></div>
        <nav aria-label="Navegação do rodapé">{navigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}</nav>
        <address>
          <a href={business.whatsapp}><Icon name="whatsapp" />{business.phone}</a>
          <a href={business.instagram}><Icon name="instagram" />{business.instagramLabel}</a>
          <a href={'mailto:' + business.email}><Icon name="mail" />{business.email}</a>
        </address>
      </div>
      <OperatingHours />
      <div className="footer-meta"><span>CNPJ {business.cnpj}{business.cref && ' · CREF PJ ' + business.cref}</span>
        <a href={business.studioUrl}>Desenvolvido por Felizzetti Studios</a></div>
    </div>
  </footer>;
}

