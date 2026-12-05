import { pageMetadata } from '@/data/seo';
import { business } from '@/data/business';
import { Cta, Icon } from '@/components/brand';
import { PageLead } from '@/components/editorial';
import ContactForm from '@/components/contact-form';
import OperatingHours from '@/components/operating-hours';

export const metadata = pageMetadata('/contato/', 'Contato e localização', 'Fale com a Upper Fit Academia por WhatsApp, Instagram ou e-mail e veja a localização em Joinville.');

const channels = [
  {label:'WhatsApp', value:business.phone, href:business.whatsapp, icon:'whatsapp'},
  {label:'Instagram', value:business.instagramLabel, href:business.instagram, icon:'instagram'},
  {label:'E-mail', value:business.email, href:'mailto:' + business.email, icon:'mail'},
  {label:'Localização', value:business.city, href:'#localizacao', icon:'pin'},
] as const;

export default function Contact() {
  return <>
    <PageLead label="Contato" title="Fale com a Upper Fit" extra={<Cta href={business.whatsapp} icon="whatsapp">Conversar no WhatsApp</Cta>}>Tire dúvidas sobre aulas e planos ou combine uma visita com a recepção.</PageLead>
    <section className="frame section contact-layout" aria-label="Canais e formulário de contato">
      <div className="channel-list"><h2>Canais de atendimento</h2><ul>{channels.map(({label,value,href,icon}) => <li key={label}>
        <a href={href}><span className="channel-icon"><Icon name={icon} size={24}/></span><span><strong>{label}</strong><span>{value}</span></span><Icon name="external" size={17}/></a>
      </li>)}</ul>
      <OperatingHours />
      </div>
      <ContactForm whatsapp={business.whatsapp} endpoint={business.contactEndpoint} />
    </section>
    <section className="night map-section" id="localizacao"><div className="frame map-layout section">
      <div><p className="eyebrow">Localização</p><h2>Como chegar</h2><p>{business.name}<br />{business.city}</p><Cta href={business.map} kind="line" icon="pin">Abrir no Google Maps</Cta></div>
      <iframe title="Mapa da Upper Fit Academia" loading="lazy" src={business.embed} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    </div></section>
  </>;
}

