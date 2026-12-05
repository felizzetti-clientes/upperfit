import { pageMetadata } from '@/data/seo';
import { business } from '@/data/business';
import { Cta } from '@/components/brand';
import { PageLead } from '@/components/editorial';
import ScheduleBoard from '@/components/schedule-board';

export const metadata = pageMetadata('/aulas/', 'Aulas e modalidades', 'Consulte os horários de coletivas, lutas e spinning na Upper Fit Academia. Filtre por dia e modalidade.');

export default function Classes() {
  return <>
    <PageLead label="Grade de horários" title="Aulas e modalidades">Encontre os horários de coletivas, lutas e spinning. Escolha a categoria e filtre a grade por dia ou modalidade.</PageLead>
    <ScheduleBoard />
    <div className="frame bottom-band ruled"><div><h2>Dúvidas sobre as aulas?</h2><p>Converse com a recepção para confirmar a programação.</p></div><Cta kind="line" href={business.whatsapp} icon="whatsapp">Falar com a recepção</Cta></div>
  </>;
}

