import { business } from '@/data/business';

export default function OperatingHours() {
  return <section className="operating-hours" aria-label="Horário de funcionamento">
    <strong>Horário de funcionamento</strong>
    <dl>{business.hours.map(({ days, time }) => <div key={days}>
      <dt>{days}</dt>
      <dd>{time}</dd>
    </div>)}</dl>
  </section>;
}
