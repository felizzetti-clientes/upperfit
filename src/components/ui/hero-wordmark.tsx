import type { CSSProperties } from 'react';

// Strike and particle timings adapted from Clevision's ForgeSplash.
const letters = [...'UPPERFIT'];
const firstStrike = 0.3;
const strikeEvery = 0.21;
const strike = 0.42;
const emberAt = firstStrike + letters.length * strikeEvery + 0.06;
const emberImpact = emberAt + 0.48;
const handoff = emberImpact + 0.5;
const impactAt = (index: number) => firstStrike + index * strikeEvery + strike * 0.35;
const seconds = (value: number) => value.toFixed(3) + 's';

function seeded(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function Sparks({ seed, count }: { seed: number; count: number }) {
  return <span className="hero-spark-origin">{Array.from({ length: count }, (_, index) => {
    const angle = -Math.PI * (0.1 + 0.8 * seeded(seed * 31 + index));
    const speed = 50 + 90 * seeded(seed * 17 + index * 3);
    const x = Math.cos(angle) * speed;
    const y = Math.sin(angle) * speed;
    const fall = 30 + 50 * seeded(seed * 7 + index * 11);
    const style = {
      '--spark-x': x.toFixed(1) + 'px',
      '--spark-y': y.toFixed(1) + 'px',
      '--spark-fall': fall.toFixed(1) + 'px',
      '--spark-duration': seconds(0.55 + 0.35 * seeded(seed * 13 + index * 5)),
      '--spark-size': (2 + 2.5 * seeded(seed * 5 + index)).toFixed(1) + 'px',
    } as CSSProperties;
    return <i className="hero-spark" key={index} style={style} />;
  })}</span>;
}

export default function HeroWordmark() {
  const jolt = [...letters.map((_, index) => impactAt(index)), emberImpact]
    .map(time => 'hero-impact-jolt .16s ease ' + seconds(time)).join(', ');
  const style = {'--hero-handoff': seconds(handoff), '--hero-flight': '1.12s'} as CSSProperties;
  return <div className="hero-opening" aria-hidden="true" style={style}>
    <span className="hero-heat" />
    <div className="hero-flight">
      <div className="hero-wordmark" style={{'--hero-jolts': jolt} as CSSProperties}>
        <span className="hero-anvil" />
        {letters.map((letter, index) => <span className={index === 5 ? 'hero-strike hero-strike-fit' : 'hero-strike'}
          key={index} style={{
            '--strike-at': seconds(firstStrike + index * strikeEvery),
            '--impact-at': seconds(impactAt(index)),
          } as CSSProperties}>
          <span className="hero-glyph">{letter}</span>
          <span className="hero-flash" />
          <Sparks seed={index + 1} count={9} />
        </span>)}
        <span className="hero-strike" style={{'--strike-at': seconds(emberAt), '--impact-at': seconds(emberImpact)} as CSSProperties}>
          <span className="hero-ember" />
          <Sparks seed={99} count={18} />
        </span>
      </div>
    </div>
  </div>;
}
