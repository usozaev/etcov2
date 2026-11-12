import { useRef } from 'react';
import { heroSlides } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { LogoMark } from '../svg/Logo';
import './Preloader.css';

const preload = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

type Props = {
  /** Шторка начала уходить — пора запускать анимации страницы */
  onReveal: () => void;
  /** Прелоадер полностью ушёл — можно размонтировать */
  onDone: () => void;
};

/** Короткий прелоадер: знак рисуется линией, пока грузятся шрифт и первый кадр */
export default function Preloader({ onReveal, onDone }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      let alive = true;
      const loaded = Promise.race([
        Promise.all([preload(heroSlides[0].src), document.fonts?.ready]),
        new Promise((r) => setTimeout(r, 4000)),
      ]);

      const tl = gsap.timeline();
      tl.fromTo('.logo-mark__frame', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut' })
        .fromTo('.logo-mark__e', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, ease: 'power2.out' }, 0.5)
        .fromTo('.logo-mark__bar', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4, ease: 'power2.out' }, 0.95)
        .fromTo('.preloader__name', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, 0.8)
        .addPause('>', () => {
          loaded.then(() => {
            if (alive) tl.resume();
          });
        })
        .to('.preloader__inner', { opacity: 0, y: -16, duration: 0.45, ease: 'power2.in' })
        .add(onReveal)
        .to(ref.current, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '<')
        .add(onDone);

      return () => {
        alive = false;
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="preloader tone-dark">
      <div className="preloader__inner">
        <LogoMark size={64} />
        <span className="preloader__name">Эталонные концессии</span>
      </div>
    </div>
  );
}
