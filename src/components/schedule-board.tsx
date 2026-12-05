'use client';
import { useEffect, useRef, useState } from 'react';
import { days, schedules } from '@/data/schedule';

const keys = ['coletivas', 'lutas', 'spinning'] as const;

export default function ScheduleBoard() {
  const [group, setGroup] = useState(0);
  const [day, setDay] = useState('');
  const [mode, setMode] = useState('');
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const groupKey = new URLSearchParams(window.location.search).get('grupo');
    const index = keys.findIndex(key => key === groupKey);
    if (index >= 0) setGroup(index);
  }, []);

  function selectGroup(index: number) {
    setGroup(index);
    setMode('');
  }

  const [, slots] = schedules[group];
  const activities = [...new Set(slots.flatMap(([, ...names]) => names).filter((name): name is string => Boolean(name)))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const lessons = days.map((label, index) => ({
    label,
    items: slots.flatMap(([time, ...names]) => {
      const name = names[index];
      return name && (!mode || mode === name) ? [{time,name}] : [];
    }),
  })).filter(({label,items}) => items.length && (!day || label === day));
  const count = lessons.reduce((total, {items}) => total + items.length, 0);

  return <section className="frame section schedule-board" aria-label="Programação de aulas">
    <div className="schedule-tabs" role="tablist" aria-label="Categorias de aulas">
      {schedules.map(([label], index) => <button type="button" role="tab" id={'tab-' + index} aria-controls="schedule-panel"
        aria-selected={group === index} tabIndex={group === index ? 0 : -1} key={label}
        ref={node => {tabs.current[index] = node;}} onClick={() => selectGroup(index)}
        onKeyDown={event => {
          const last = schedules.length - 1;
          const next = event.key === 'ArrowRight' ? (index + 1) % schedules.length :
            event.key === 'ArrowLeft' ? (index + last) % schedules.length : event.key === 'Home' ? 0 : event.key === 'End' ? last : undefined;
          if (next === undefined) return;
          event.preventDefault();
          selectGroup(next);
          tabs.current[next]?.focus();
        }}>{label}</button>)}
    </div>
    <div id="schedule-panel" role="tabpanel" aria-labelledby={'tab-' + group} tabIndex={0}>
      <div className="schedule-tools">
        <div className="schedule-count" role="status">{count} {count === 1 ? 'horário encontrado' : 'horários encontrados'}</div>
        <label>Dia da semana <select value={day} onChange={event => setDay(event.target.value)}>
          <option value="">Todos os dias</option>{days.map(label => <option key={label}>{label}</option>)}
        </select></label>
        <label>Modalidade <select value={mode} onChange={event => setMode(event.target.value)}>
          <option value="">Todas as modalidades</option>{activities.map(activity => <option key={activity}>{activity}</option>)}
        </select></label>
      </div>
      {count === 0 && <p className="schedule-empty">Nenhuma aula para essa combinação de dia e modalidade.</p>}
      <div className="schedule-days" key={group}>{lessons.map(({label,items}) => <section key={label} className="schedule-day">
        <h2>{label}</h2>
        <ul>{items.map(({time,name}) => <li key={time}><time dateTime={time}>{time}</time><span>{name}</span></li>)}</ul>
      </section>)}</div>
    </div>
  </section>;
}
