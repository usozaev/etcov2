import { useRef, useState } from 'react';
import { ScrollTrigger, useGSAP } from '../../lib/gsap';
import './SectionRail.css';

/**
 * Индикатор раздела у левого края: название текущей секции и прогресс страницы.
 * Читает секции с атрибутом data-section внутри родителя.
 */
export default function SectionRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [pos, setPos] = useState({ i: 0, n: 0 });

  useGSAP(
    () => {
      const root = ref.current!.closest('main') ?? document;
      const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-section]'));
      sections.forEach((s, i) => {
        ScrollTrigger.create({
          trigger: s,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (!self.isActive) return;
            setName(s.dataset.section ?? '');
            setPos({ i: i + 1, n: sections.length });
          },
        });
      });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => ref.current?.style.setProperty('--p', String(self.progress)),
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="rail" aria-hidden>
      <span className="rail__line">
        <span />
      </span>
      <span key={name} className="rail__name">
        {pos.n > 0 && `${pos.i}/${pos.n} · `}
        {name}
      </span>
    </div>
  );
}
