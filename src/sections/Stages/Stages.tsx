import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import RevealText from '../../components/RevealText/RevealText';
import { stages } from '../../data/site';
import { EASE_OUT, gsap, useGSAP } from '../../lib/gsap';
import './Stages.css';

const N = stages.length;
const pos = (i: number) => `${(i / (N - 1)) * 100}%`;

/**
 * Этапы концессии. На десктопе секция закрепляется, линия прорисовывается скроллом,
 * узлы загораются по очереди, описание этапа сменяется. На мобильном — обычный список.
 */
export default function Stages() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set('.stg__line', { drawSVG: '0%' });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: '+=220%',
              pin: true,
              scrub: 0.6,
              onUpdate: (self) => setActive(Math.min(N - 1, Math.floor(self.progress * N * 0.999))),
            },
          })
          .to('.stg__line', { drawSVG: '100%', ease: 'none', duration: 1 })
          .to('.stg__node', { scale: 1.6, backgroundColor: '#c8962b', borderColor: '#c8962b', stagger: 1 / (N - 1), duration: 0.05 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="tone-dark stg" data-section="Этапы">
      <div className="container stg__inner">
        <div className="stg__head">
          <RevealText as="h2" className="t-h2" text="Как устроен проект" />
          <p className="t-dim">Шесть этапов — от идеи до передачи объекта государству.</p>
        </div>

        {/* десктоп: линия и смена описаний */}
        <div className="stg__track" aria-hidden>
          <svg viewBox="0 -20 1000 40" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="1000" y2="0" className="stg__base" />
            <line x1="0" y1="0" x2="1000" y2="0" className="stg__line" />
          </svg>
          {stages.map((s, i) => (
            <span key={s.title} className="stg__node" style={{ left: pos(i) }} />
          ))}
          <div className="stg__labels">
            {stages.map((s, i) => (
              <span key={s.title} className={i <= active ? 'is-on' : ''} style={{ left: pos(i) }}>
                {s.title}
              </span>
            ))}
          </div>
        </div>

        <div className="stg__detail">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <span className="stg__step t-small">
                Этап {active + 1} из {N}
              </span>
              <h3 className="t-h2">{stages[active].title}</h3>
              <p className="t-lead t-dim">{stages[active].text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* мобильный: список */}
        <ol className="stg__list">
          {stages.map((s, i) => (
            <li key={s.title}>
              <span className="t-small t-dim">Этап {i + 1}</span>
              <h3 className="t-h3">{s.title}</h3>
              <p className="t-dim">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
