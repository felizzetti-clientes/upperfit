'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

type Plan = { id: string; name: string; price: string; terms: string; badge?: string; href: string | null };
type Row = { id: string; label: string; values: (string | undefined)[] };

type Props = {
  plans: Plan[];
  rows: Row[];
  selectedPlanId?: string;
  onSelectedPlanChange?: (id: string) => void;
  differencesOnly?: boolean;
  onDifferencesOnlyChange?: (value: boolean) => void;
};

const differs = ({ values }: Row) => new Set(values.filter(value => value !== undefined)).size > 1;

export default function SpotlightComparisonTable({plans, rows, selectedPlanId, onSelectedPlanChange, differencesOnly, onDifferencesOnlyChange}: Props) {
  const [selection, setSelection] = useState<string>();
  const [filter, setFilter] = useState(false);
  const activeIndex = plans.findIndex(plan => plan.id === (selectedPlanId ?? selection));
  const active = plans[activeIndex]?.id;
  const visiblePlan = active ?? plans[0]?.id;
  const onlyDifferences = differencesOnly ?? filter;
  const shown = rows.filter(differs).length;
  const tableId = useId();
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef(onlyDifferences);

  function choose(id: string) {
    if (selectedPlanId === undefined) setSelection(id);
    onSelectedPlanChange?.(id);
  }

  function toggle() {
    if (differencesOnly === undefined) setFilter(!onlyDifferences);
    onDifferencesOnlyChange?.(!onlyDifferences);
  }

  // Adapted from DHxWhy's FLIP layout: measure before changing the rows' visibility.
  useLayoutEffect(() => {
    const viewport = stage.current;
    const table = viewport?.querySelector('table');
    if (!viewport || !table) return;
    const elements = [...table.querySelectorAll<HTMLTableRowElement>('[data-comparison-row]')];
    const changed = previous.current !== onlyDifferences;
    previous.current = onlyDifferences;
    const beforeHeight = table.offsetHeight;
    const before = elements.map(row => row.hidden ? null : row.getBoundingClientRect().top);
    elements.forEach(row => { row.hidden = onlyDifferences && row.dataset.differs !== 'true'; });
    if (!changed || matchMedia('(prefers-reduced-motion: reduce)').matches || !viewport.animate) return;
    const timing = {duration:380, easing:'cubic-bezier(.22,1,.36,1)'};
    const animations = [viewport.animate([{height:beforeHeight + 'px'},{height:table.offsetHeight + 'px'}],timing)];
    elements.forEach((row,index) => {
      if (row.hidden) return;
      const start = before[index];
      const delta = start === null ? 0 : start - row.getBoundingClientRect().top;
      if (start === null) animations.push(row.animate([{opacity:0,transform:'scaleY(.75)'},{opacity:1,transform:'scaleY(1)'}],timing));
      else if (Math.abs(delta) > .5) animations.push(row.animate([{transform:'translateY(' + delta + 'px)'},{transform:'translateY(0)'}],timing));
    });
    return () => animations.forEach(animation => animation.cancel());
  }, [onlyDifferences, rows]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cells = [...(stage.current?.querySelectorAll<HTMLElement>('[data-selected=true] .comparison-value') ?? [])]
      .filter(cell => cell.getClientRects().length > 0 && cell.textContent !== 'Não informado');
    const animations = cells.map((cell,index) => cell.animate?.(
      [{opacity:.48,transform:'translateY(3px) scale(.96)'},{opacity:1,transform:'none'}],
      {duration:280,delay:index * 45,easing:'ease-out',fill:'backwards'},
    ));
    return () => animations.forEach(animation => animation?.cancel());
  }, [active, onlyDifferences]);

  return <div className="spotlight-comparison" data-selected-plan={active ?? ''}>
    <div className="comparison-toolbar">
      <div><strong>Compare os planos</strong><p>Use os botões abaixo para destacar um plano.</p></div>
      <button className="comparison-switch" type="button" role="switch" aria-checked={onlyDifferences} aria-controls={tableId} onClick={toggle}>
        Mostrar apenas diferenças <span aria-hidden="true" />
      </button>
    </div>
    <div className="comparison-picker" role="radiogroup" aria-label="Plano em destaque">
      {plans.map((plan,index) => <button key={plan.id} type="button" role="radio" aria-checked={active === plan.id} tabIndex={visiblePlan === plan.id ? 0 : -1}
        onClick={() => choose(plan.id)} onKeyDown={event => {
          const delta = ['ArrowDown','ArrowRight'].includes(event.key) ? 1 : ['ArrowUp','ArrowLeft'].includes(event.key) ? -1 : 0;
          if (!delta && event.key !== 'Home' && event.key !== 'End') return;
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? plans.length - 1 : (index + delta + plans.length) % plans.length;
          choose(plans[next].id);
          event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
        }}>{plan.name}</button>)}
    </div>
    <p className="comparison-count" role="status">{onlyDifferences ? shown + ' de ' + rows.length + ' características com diferenças confirmadas' : rows.length + ' características para comparar'}</p>
    <div ref={stage} className="comparison-stage" style={{'--comparison-index':Math.max(0, activeIndex),'--comparison-count':plans.length} as CSSProperties}>
      <div aria-hidden="true" className="comparison-spotlight" />
      <table id={tableId} aria-label="Comparação dos planos convencionais">
        <thead><tr><th scope="col">Características</th>
          {plans.map(plan => <th className="comparison-plan-cell" data-selected={active === plan.id} data-visible={visiblePlan === plan.id} scope="col" key={plan.id}>
            <div className="comparison-badge-slot">{plan.badge && <span className="plan-stamp">{plan.badge}</span>}</div>
            <span className="comparison-plan-name">{plan.name}</span>
            <strong className="comparison-price">R$ {plan.price}</strong>
            {plan.terms && <span className="comparison-terms">{plan.terms}</span>}
            {plan.href ? <a className="comparison-contract" href={plan.href}>Contratar {plan.name}</a> :
              <button className="comparison-contract" type="button" disabled aria-label={'Contratação online indisponível para ' + plan.name}>Contratar</button>}
          </th>)}
        </tr></thead>
        <tbody>{rows.map(row => <tr key={row.id} data-comparison-row={row.id} data-differs={differs(row)}>
          <th scope="row">{row.label}</th>
          {plans.map((plan,index) => <td key={plan.id} className="comparison-plan-cell" data-selected={active === plan.id} data-visible={visiblePlan === plan.id}>
            <span className={'comparison-value' + (row.values[index] === undefined ? ' comparison-unknown' : '')}>{row.values[index] ?? 'Não informado'}</span>
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
    {!onlyDifferences && <p className="comparison-note">“Não informado” indica que o material da academia não confirma essa característica para o plano.</p>}
  </div>;
}
