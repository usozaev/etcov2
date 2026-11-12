import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../../components/Icons';
import RevealText from '../../components/RevealText/RevealText';
import { projects } from '../../data/projects';
import { gsap, useGSAP } from '../../lib/gsap';
import './Terms.css';

const MAX = 22.5;
const SCALE = [0, 5, 10, 15, 20];
const sorted = [...projects].sort((a, b) => b.term - a.term);
const years = (n: number) => {
  const whole = Math.floor(n);
  if (whole !== n) return 'года';
  const d = n % 10;
  const dd = n % 100;
  if (d === 1 && dd !== 11) return 'год';
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return 'года';
  return 'лет';
};

/** Проекты по сроку концессии: длина полосы — срок, внутри — рендер объекта */
export default function Terms() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const st = { trigger: '.terms__rows', start: 'top 80%' };
      gsap.fromTo(
        '.terms__bar',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', stagger: 0.09, scrollTrigger: st },
      );
      gsap.fromTo('.terms__bar img', { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out', stagger: 0.09, scrollTrigger: st });
      gsap.from('.terms__name', { opacity: 0, x: -20, duration: 0.9, stagger: 0.09, scrollTrigger: st });
      gsap.from('.terms__scale span', { opacity: 0, duration: 0.6, stagger: 0.06, scrollTrigger: st });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="section tone-paper terms" data-section="Сроки">
      <div className="container section-head">
        <RevealText as="h2" className="t-h2" text="Сроки концессий" />
        <p>Длина полосы — срок соглашения. Все полосы начинаются с одной точки, календарные даты здесь не показаны.</p>
      </div>

      <div className="container">
        <div className="terms__scale" aria-hidden>
          {SCALE.map((y) => (
            <span key={y} style={{ left: `${(y / MAX) * 100}%` }}>
              {y === 0 ? '0' : `${y} лет`}
            </span>
          ))}
        </div>

        <div className="terms__rows">
          {sorted.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="terms__row">
              <span className="terms__name">
                <b>{p.title}</b>
                <small>{p.region}</small>
              </span>
              <span className="terms__track">
                <span className="terms__bar" style={{ width: `${(p.term / MAX) * 100}%` }}>
                  <img src={p.cover} alt="" loading="lazy" />
                  <em>
                    {String(p.term).replace('.', ',')} {years(p.term)}
                  </em>
                </span>
              </span>
            </Link>
          ))}
        </div>

        <Link to="/projects" className="btn terms__more">
          Все проекты <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
