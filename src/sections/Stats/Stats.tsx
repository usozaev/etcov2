import { useRef } from 'react';
import Counter from '../../components/Counter/Counter';
import LineIcon from '../../components/svg/LineIcon';
import { stats } from '../../data/site';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import './Stats.css';

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const st = { trigger: ref.current, start: 'top 85%' };
      gsap.fromTo('.stats__line', { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut', stagger: 0.1, scrollTrigger: st });
      gsap.fromTo(
        '.stats .line-icon .draw',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut', stagger: 0.06, scrollTrigger: st },
      );
      // стрелка часов идёт всегда
      if (!prefersReducedMotion()) gsap.to('.line-icon--time path:last-child', { rotation: 360, svgOrigin: '24 24', duration: 12, ease: 'none', repeat: -1 });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="container stats">
      {stats.map((s) => (
        <div className="stats__item" key={s.label}>
          <span className="stats__line" />
          <LineIcon name={s.icon} size={40} />
          <div className="stats__value">
            <Counter value={s.value} />
            {s.suffix}
            <span className="stats__unit"> {s.unit}</span>
          </div>
          <p className="t-small t-dim">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
