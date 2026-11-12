import { useEffect, useRef, useState } from 'react';
import RevealText from '../../components/RevealText/RevealText';
import CampusDrawing from '../../components/svg/CampusDrawing';
import { heroSlides } from '../../data/site';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import { useAppReady } from '../../providers/AppReady';
import './Hero.css';

const SLIDE_MS = 6000;

/**
 * Первый экран — одна постановочная сцена: чертёж кампуса прорисовывается линиями,
 * затем шторкой открывается рендер. Дальше рендеры сменяют друг друга сами.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useAppReady();
  const [revealed, setRevealed] = useState(false);
  // светлый — пока на экране чертёж, тёмный — когда открыт рендер
  const [tone, setTone] = useState<'light' | 'dark'>('light');
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      gsap.set('.hero__media', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.hero__meta', { autoAlpha: 0, y: 16 });
      if (!ready) return;

      if (prefersReducedMotion()) {
        gsap.set('.hero__media', { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set('.hero__meta', { autoAlpha: 1, y: 0 });
        gsap.set('.hero__drawing', { autoAlpha: 0 });
        setTone('dark');
        setRevealed(true);
        return;
      }

      gsap
        .timeline({ onComplete: () => setRevealed(true) })
        .fromTo('.hero__drawing .d-structure .draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, stagger: 0.06, ease: 'power2.inOut' })
        .fromTo('.hero__drawing .d-grid .draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.008, ease: 'power1.out' }, 0.6)
        .fromTo('.hero__drawing .d-nature .draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, stagger: 0.05 }, 0.9)
        .fromTo('.hero__drawing .d-dims .draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.1 }, 1.3)
        .add(() => setTone('dark'), 2.15)
        .to('.hero__media', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, 2.1)
        .fromTo('.hero__media img', { scale: 1.18 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 2.1)
        .to('.hero__drawing', { color: '#fff', opacity: 0.3, duration: 1.2 }, 2.4)
        .to('.hero__drawing', { opacity: 0, duration: 1.2 }, 3.6)
        .to('.hero__meta', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out' }, 3.1);
    },
    { scope: ref, dependencies: [ready], revertOnUpdate: true },
  );

  // параллакс при уходе героя
  useGSAP(
    () => {
      const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero__media-inner', { yPercent: 18, ease: 'none', scrollTrigger: st });
      gsap.to('.hero__content', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: st });
    },
    { scope: ref },
  );

  // автосмена рендеров после вступления
  useEffect(() => {
    if (!revealed || paused || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setIndex((i) => {
        setPrev(i);
        return (i + 1) % heroSlides.length;
      });
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [revealed, paused]);

  return (
    <section ref={ref} className="hero tone-paper" data-tone={tone} data-section="Главная">
      <div className="hero__drawing container">
        <CampusDrawing />
      </div>

      <div className="hero__media">
        <div className="hero__media-inner">
          {heroSlides.map((s, i) => (
            <div
              key={s.src}
              className={`hero__slide ${i === index ? 'is-active' : ''} ${i === prev ? 'is-prev' : ''} ${prev === null ? 'no-wipe' : ''}`}
            >
              {/* React 18 не знает fetchPriority — передаём атрибут как есть */}
              <img src={s.src} alt={s.caption} loading={i === 0 ? 'eager' : 'lazy'} {...{ fetchpriority: i === 0 ? 'high' : 'auto' }} />
            </div>
          ))}
        </div>
        <div className="hero__shade" />
      </div>

      <div className="hero__content container">
        <RevealText
          as="h1"
          trigger="ready"
          delay={2.6}
          className="t-display hero__title"
          text={'Кампусы и детские лагеря\nпо модели концессии'}
        />

        <div className="hero__row">
          <p className="hero__meta hero__lead">
            Инвестируем, строим и эксплуатируем объекты социальной инфраструктуры в шести регионах России.
          </p>

          <div className="hero__meta hero__counter">
            <div className={`hero__progress ${paused ? 'is-paused' : ''}`}>
              {heroSlides.map((s, i) => (
                <button
                  key={s.src}
                  className={`hero__tick ${i === index ? 'is-active' : ''}`}
                  aria-label={s.caption}
                  onClick={() => {
                    setPrev(index);
                    setIndex(i);
                  }}
                >
                  <span style={{ animationDuration: `${SLIDE_MS}ms` }} key={`${i}-${index}`} />
                </button>
              ))}
            </div>
            <div className="hero__caption-row">
              <span className="t-small hero__caption" aria-live="polite">
                {heroSlides[index].caption}
              </span>
              <button className="hero__pause t-small ulink" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
                {paused ? 'Продолжить' : 'Пауза'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
