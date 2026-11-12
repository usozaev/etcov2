import { useRef } from 'react';
import RevealText from '../../components/RevealText/RevealText';
import LineIcon from '../../components/svg/LineIcon';
import { services } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import './Services.css';

/** Направления работы: иконки прорисовываются при появлении и заново — при наведении */
export default function Services() {
  const ref = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.svc__card').forEach((card, i) => {
        const st = { trigger: card, start: 'top 88%' };
        gsap.fromTo(card.querySelectorAll('.draw'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.2, stagger: 0.12, delay: (i % 3) * 0.12, ease: 'power2.inOut', scrollTrigger: st });
        gsap.from(card.querySelectorAll('.svc__text > *'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, delay: (i % 3) * 0.12 + 0.2, scrollTrigger: st });
      });
      gsap.fromTo('.svc__grid', { '--grid-line': 0 }, { '--grid-line': 1, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.svc__grid', start: 'top 85%' } });
    },
    { scope: ref },
  );

  const redraw = contextSafe((e: React.MouseEvent<HTMLElement>) => {
    const paths = e.currentTarget.querySelectorAll('.draw');
    gsap.fromTo(paths, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.8, stagger: 0.06, ease: 'power2.out', overwrite: true });
  });

  return (
    <section ref={ref} className="section tone-concrete svc" data-section="Направления">
      <div className="container section-head">
        <RevealText as="h2" className="t-h2" text="Чем мы занимаемся" />
        <p>Берём на себя весь цикл: от финансовой модели до обслуживания готового объекта.</p>
      </div>

      <div className="container svc__grid">
        {services.map((s) => (
          <article className="svc__card" key={s.title} onMouseEnter={redraw}>
            <LineIcon name={s.icon} size={56} />
            <div className="svc__text">
              <h3 className="t-h3">{s.title}</h3>
              <p className="t-dim">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
