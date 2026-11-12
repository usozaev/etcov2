import { useRef } from 'react';
import { lifecycle } from '../../data/site';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

const C = 200;
const R = 150;
const GAP = 9; // градусы между дугами

const pt = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const arcPath = (from: number, to: number) => {
  const [x1, y1] = pt(from);
  const [x2, y2] = pt(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

/**
 * Схема BOT: четыре дуги — создание, владение, эксплуатация, передача.
 * Дуги рисуются при появлении, по кругу бесконечно идёт точка — «объект в работе».
 */
export default function Lifecycle() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%' } })
        .fromTo('.lc__arc', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, stagger: 0.35, ease: 'power2.inOut' })
        .fromTo('.lc__tick', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.35, ease: 'back.out(3)' }, 0.6)
        .fromTo('.lc__label', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.35 }, 0.5)
        .fromTo('.lc__center > *', { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.8 }, 1.2)
        .fromTo('.lc__runner', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.6);

      if (prefersReducedMotion()) return;
      gsap.to('.lc__runner', {
        motionPath: { path: '.lc__orbit', align: '.lc__orbit', alignOrigin: [0.5, 0.5] },
        duration: 18,
        ease: 'none',
        repeat: -1,
      });
    },
    { scope: ref },
  );

  const quarters = lifecycle.map((label, i) => ({ label, from: i * 90 + GAP / 2, to: (i + 1) * 90 - GAP / 2, mid: i * 90 + 45 }));

  return (
    <div ref={ref} className="lc">
      <svg viewBox="0 0 400 400" aria-hidden>
        <circle cx={C} cy={C} r={R - 26} fill="none" stroke="var(--line)" strokeDasharray="2 6" />
        <path className="lc__orbit" d={`M${C} ${C - R}A${R} ${R} 0 1 1 ${C - 0.01} ${C - R}`} fill="none" stroke="none" />
        {quarters.map((q) => {
          const [tx, ty] = pt(q.to);
          return (
            <g key={q.label}>
              <path className="lc__arc draw" d={arcPath(q.from, q.to)} />
              <circle className="lc__tick" cx={tx} cy={ty} r="3.5" fill="var(--ochre)" />
            </g>
          );
        })}
        <circle className="lc__runner" r="6" fill="var(--ochre)" />
      </svg>

      {quarters.map((q, i) => {
        const [x, y] = pt(q.mid, R + 34);
        return (
          <span key={q.label} className={`lc__label lc__label--${i}`} style={{ left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%` }}>
            {q.label}
          </span>
        );
      })}

      <div className="lc__center">
        <span className="lc__value">12–22,5</span>
        <span className="t-small t-dim">лет — срок наших концессий</span>
      </div>
    </div>
  );
}
