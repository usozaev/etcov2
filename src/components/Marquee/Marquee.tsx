import { useRef, type ReactNode } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import { useLenis } from '../../providers/SmoothScroll';
import './Marquee.css';

type Props = {
  children: ReactNode;
  /** Скорость в % ширины трека за секунду */
  speed?: number;
  reverse?: boolean;
  className?: string;
};

/** Бегущая строка: ускоряется от скорости скролла и меняет направление вместе с ним */
export default function Marquee({ children, speed = 4, reverse = false, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current!;
      const track = root.querySelector('.marquee__track')!;
      let paused = false;
      const pause = () => (paused = true);
      const play = () => (paused = false);
      root.addEventListener('mouseenter', pause);
      root.addEventListener('mouseleave', play);
      const wrap = gsap.utils.wrap(-50, 0);
      let x = 0;
      let dir = reverse ? -1 : 1;

      const tick = (_t: number, dt: number) => {
        if (paused) return;
        if (lenis && lenis.direction) dir = (reverse ? -1 : 1) * lenis.direction;
        const boost = 1 + Math.min(Math.abs(lenis?.velocity ?? 0) * 0.15, 6);
        x = wrap(x - (speed * boost * dir * dt) / 1000);
        gsap.set(track, { xPercent: x });
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        root.removeEventListener('mouseenter', pause);
        root.removeEventListener('mouseleave', play);
      };
    },
    { scope: ref, dependencies: [lenis] },
  );

  return (
    <div ref={ref} className={`marquee ${className}`}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
