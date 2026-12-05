import { pageMetadata } from '@/data/seo';
import { business } from '@/data/business';
import { comparisonRows, conventional, evo, special, type Plan } from '@/data/plans';
import { Cta } from '@/components/brand';
import SpotlightComparisonTable from '@/components/ui/spotlight-comparison-table';
import { PageLead } from '@/components/editorial';
import PlanPixel from '@/components/plan-pixel';
import Reveal from '@/components/reveal';

export const metadata = pageMetadata('/planos/', 'Planos', 'Compare Basic, Em Dupla, Mensal, Upper e as opções Teen, Sênior e Família.');

function Contract({plan}: {plan:Plan}) {
  return evo[plan.id] ? <Cta href={evo[plan.id]!}>Contratar {plan.name}</Cta> :
    <button type="button" className="contract-disabled" aria-label={'Contratar plano ' + plan.name + ' · indisponível online'} disabled>Contratar online <span aria-hidden="true">·</span> indisponível</button>;
}

export default function Plans() {
  return <>
    <PageLead label="Planos" title="Compare nossos planos" extra={<Cta href={business.whatsapp} icon="whatsapp" kind="line">Consultar valores</Cta>}>Escolha entre opções individuais, em dupla, por faixa etária ou em família.</PageLead>
    <section className="frame section" aria-labelledby="convencionais">
      <h2 className="plans-heading" id="convencionais">Planos convencionais</h2>
      <SpotlightComparisonTable plans={conventional.map(plan => ({...plan, href:evo[plan.id]}))} rows={comparisonRows} />
    </section>
    <section className="night special-plans"><div className="frame section">
      <div className="section-intro"><div><p className="eyebrow">Teen, Sênior e Família</p><h2>Planos especiais</h2></div><p>Consulte a disponibilidade das opções por faixa etária e da oferta de inauguração.</p></div>
      <div className="special-layout">{special.map(plan => <PlanPixel key={plan.id} className={'plan-pixel-special plan-pixel-' + plan.id}>
      <article className={'special-plan special-' + plan.id} data-reveal>
        <div><h3>{plan.name}</h3><p>{plan.description}</p></div>
        <p className="price price-special">{plan.terms}</p><Contract plan={plan} />
      </article></PlanPixel>)}</div>
    </div></section>
    <div id="horarios" className="frame bottom-band"><div><p className="eyebrow">Grade de horários</p><h2>Veja a programação de aulas</h2></div><Cta href="/aulas/" kind="line">Consultar horários</Cta></div>
    <Reveal />
  </>;
}


