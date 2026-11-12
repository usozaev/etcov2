import { useRef } from 'react';
import RevealText from '../../components/RevealText/RevealText';
import { gallery } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import './Gallery.css';

/**
 * Лента рендеров. На десктопе секция закрепляется и лента едет вбок,
 * кадры внутри рамок смещаются с параллаксом. На мобильном — свайп.
 */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
        const track = ref.current!.querySelector<HTMLElement>('.gal__track')!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const move = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to('.gal__bar span', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        });

        gsap.utils.toArray<HTMLElement>('.gal__item').forEach((item) => {
          gsap.fromTo(
            item.querySelector('img'),
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              scrollTrigger: { trigger: item, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="tone-paper gal" data-section="Галерея">
      <div className="gal__track">
        <div className="gal__intro">
          <RevealText as="h2" className="t-h2" text="Объекты в деталях" />
          <p className="t-dim">Архитектурные концепции наших кампусов и лагерей.</p>
        </div>
        {gallery.map((g, i) => (
          <figure className={`gal__item gal__item--${i % 3}`} key={g.src}>
            <div className="gal__frame">
              <img src={g.src} alt={g.caption} loading="lazy" />
            </div>
            <figcaption className="t-small t-dim">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="gal__bar container" aria-hidden>
        <span />
      </div>
    </section>
  );
}
