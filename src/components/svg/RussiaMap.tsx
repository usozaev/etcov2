import { useId, useRef } from 'react';
import { cityPoints, MAP_H, MAP_W, russiaDots, russiaOutline } from '../../data/russiaMap';
import { gsap, useGSAP } from '../../lib/gsap';
import './RussiaMap.css';

export type MapCity = { key: string; label: string };

type Props = {
  cities: MapCity[];
  /** выделенный город (наведение в списке/на карте) */
  focus?: string | null;
  onFocus?: (key: string | null) => void;
  onSelect?: (key: string) => void;
  /** откуда тянутся маршруты */
  origin?: string;
  className?: string;
};

/** С какой стороны от точки подпись: соседние города на Урале и в Поволжье расходятся */
const LABEL_SIDE: Record<string, 'right' | 'left' | 'below'> = { samara: 'left', shifa: 'below' };

/** Дуга от офиса к объекту: контрольная точка приподнята над серединой отрезка */
function arc([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const d = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1} ${y1}Q${mx} ${my - d * 0.32} ${x2} ${y2}`;
}

/**
 * Точечная карта России. При появлении: волна точек расходится от Москвы,
 * прорисовываются маршруты к объектам, появляются метки.
 */
export default function RussiaMap({ cities, focus = null, onFocus, onSelect, origin = 'moscow', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const maskId = `wave-${useId().replace(/:/g, '')}`;
  const o = cityPoints[origin];

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%' } });
      tl.fromTo(`#${maskId} circle`, { attr: { r: 0 } }, { attr: { r: 1150 }, duration: 2.6, ease: 'power2.inOut' })
        .fromTo('.rmap__outline', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.3)
        .fromTo('.rmap__origin', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.1)
        .fromTo('.rmap__arc', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 0.9)
        .fromTo(
          '.rmap__pin',
          { scale: 0, transformOrigin: '50% 50%' },
          { scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(3)' },
          1.5,
        )
        .fromTo('.rmap__label', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 1.8);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`rmap ${focus ? 'has-focus' : ''} ${className}`}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label="Карта объектов компании">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <circle cx={o[0]} cy={o[1]} r="0" fill="#fff" />
          </mask>
        </defs>

        <path className="rmap__outline" d={russiaOutline} />
        <g className="rmap__dots" mask={`url(#${maskId})`}>
          {russiaDots.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
          ))}
        </g>

        {cities.map((c) => (
          <path key={`arc-${c.key}`} className={`rmap__arc ${focus === c.key ? 'is-focus' : ''}`} d={arc(o, cityPoints[c.key])} />
        ))}

        <rect className="rmap__origin" x={o[0] - 5} y={o[1] - 5} width="10" height="10" />

        {cities.map((c) => {
          const [x, y] = cityPoints[c.key];
          return (
            <g
              key={c.key}
              className={`rmap__pin ${focus === c.key ? 'is-focus' : ''}`}
              onMouseEnter={() => onFocus?.(c.key)}
              onMouseLeave={() => onFocus?.(null)}
              onClick={() => onSelect?.(c.key)}
              style={{ cursor: onSelect ? 'pointer' : undefined }}
            >
              <circle className="rmap__pulse" cx={x} cy={y} r="7" />
              <circle className="rmap__dot" cx={x} cy={y} r="6" />
              <circle cx={x} cy={y} r="18" fill="transparent" />
            </g>
          );
        })}
      </svg>

      {/* подписи — HTML поверх SVG, чтобы шрифт был сайта */}
      {cities.map((c) => {
        const [x, y] = cityPoints[c.key];
        return (
          <span
            key={`l-${c.key}`}
            className={`rmap__label rmap__label--${LABEL_SIDE[c.key] ?? 'right'} ${focus === c.key ? 'is-focus' : ''}`}
            style={{ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` }}
          >
            {c.label}
          </span>
        );
      })}
    </div>
  );
}
