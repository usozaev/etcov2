/** Линейные иконки 48×48. Все штрихи — отдельные path, чтобы DrawSVG рисовал их по очереди. */
const ICONS = {
  area: ['M10 14h28v24H10z', 'M10 9v-3M38 9v-3M10 7.5h28', 'M43 14h3M43 38h3M44.5 14v24', 'M16 20l16 12'],
  people: [
    'M11 17a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    'M6 40c0-7 5-11 11-11s11 4 11 11',
    'M28 15a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',
    'M31 27c6 0 11 4 11 11',
  ],
  money: [
    'M10 13c0-2.2 6.3-4 14-4s14 1.8 14 4-6.3 4-14 4-14-1.8-14-4z',
    'M10 13v8c0 2.2 6.3 4 14 4s14-1.8 14-4v-8',
    'M10 21v8c0 2.2 6.3 4 14 4s14-1.8 14-4v-8',
    'M10 29v7c0 2.2 6.3 4 14 4s14-1.8 14-4v-7',
  ],
  time: ['M6 24a18 18 0 1 0 36 0a18 18 0 1 0 -36 0', 'M24 9v3M24 36v3M9 24h3M36 24h3', 'M24 24l7 5'],
  invest: ['M6 41h36', 'M12 41v-9M20 41v-14M28 41v-19M36 41v-25', 'M9 25l10-8 6 4 13-11', 'M33 10h5v5'],
  study: ['M12 6h16l8 8v28H12z', 'M28 6v8h8', 'M17 21h13M17 27h9', 'M28 34a5 5 0 1 0 10 0a5 5 0 1 0 -10 0', 'M36.6 37.6l4.4 4.4'],
  bank: ['M6 17L24 7l18 10z', 'M11 21v14M19 21v14M29 21v14M37 21v14', 'M8 38h32', 'M6 42h36'],
  compass: ['M21 9a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M23 12L12 42M25 12l11 30', 'M16 32h16', 'M24 3v3'],
  build: ['M6 42h36', 'M10 42V22h14v20', 'M14 27h6M14 32h6M14 37h6', 'M32 42V8', 'M24 10h18', 'M32 8l-7 2', 'M40 10v9', 'M38 19h4l-2 3z'],
  gear: [
    'M17 24a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',
    'M24 6v6M24 36v6M6 24h6M36 24h6',
    'M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2',
  ],
  arrow: ['M8 24h32', 'M30 14l10 10-10 10'],
} as const;

export type IconName = keyof typeof ICONS;

export default function LineIcon({ name, size = 48, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={`line-icon line-icon--${name} ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      {ICONS[name].map((d, i) => (
        <path key={i} className="draw" d={d} />
      ))}
    </svg>
  );
}
