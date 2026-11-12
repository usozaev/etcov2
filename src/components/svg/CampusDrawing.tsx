import { memo } from 'react';

/**
 * Линейный «чертёж» кампуса: корпуса, башня, крытая галерея, деревья, кран и размерные линии.
 * Классы групп (d-structure, d-grid, d-nature, d-dims) нужны, чтобы рисовать слои по очереди.
 */
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

const GROUND = 520;

function CampusDrawing({ className = '' }: { className?: string }) {
  // корпус A: сетка фасада
  const A = { x: 90, y: 250, w: 300, h: GROUND - 250 };
  // башня B
  const B = { x: 440, y: 92, w: 150, h: GROUND - 92 };
  // низкий корпус C с аркой
  const C = { x: 650, y: 362, w: 360, h: GROUND - 362 };

  const trees: [number, number][] = [
    [40, 26],
    [412, 18],
    [622, 22],
    [1040, 28],
    [1096, 20],
  ];

  return (
    <svg className={`campus ${className}`} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <g className="d-structure">
        <path className="draw" d={`M0 ${GROUND}H1200`} />
        <path className="draw" d={`M${A.x} ${GROUND}V${A.y}H${A.x + A.w}V${GROUND}`} />
        <path className="draw" d={`M${B.x} ${GROUND}V${B.y}H${B.x + B.w}V${GROUND}`} />
        <path className="draw" d={`M${B.x - 10} ${B.y}H${B.x + B.w + 10}`} />
        <path className="draw" d={`M${C.x} ${GROUND}V${C.y}H${C.x + C.w}V${GROUND}`} />
        <path className="draw" d={`M${C.x - 16} ${C.y}Q${C.x + C.w / 2} ${C.y - 70} ${C.x + C.w + 16} ${C.y}`} />
        {/* переход между корпусом и башней */}
        <path className="draw" d={`M${A.x + A.w} 330H${B.x}M${A.x + A.w} 348H${B.x}`} />
      </g>

      <g className="d-grid">
        {range(8).map((i) => (
          <path key={`af${i}`} className="draw" d={`M${A.x} ${A.y + 30 * (i + 1)}H${A.x + A.w}`} />
        ))}
        {range(7).map((i) => (
          <path key={`av${i}`} className="draw" d={`M${A.x + 37.5 * (i + 1)} ${A.y}V${GROUND}`} />
        ))}
        {range(15).map((i) => (
          <path key={`bf${i}`} className="draw" d={`M${B.x} ${B.y + 28 * (i + 1)}H${B.x + B.w}`} />
        ))}
        {range(3).map((i) => (
          <path key={`bv${i}`} className="draw" d={`M${B.x + 37.5 * (i + 1)} ${B.y}V${GROUND}`} />
        ))}
        {range(7).map((i) => (
          <path key={`cv${i}`} className="draw" d={`M${C.x + 45 * (i + 1)} ${C.y}V${GROUND}`} />
        ))}
        <path className="draw" d={`M${C.x} ${C.y + 60}H${C.x + C.w}`} />
      </g>

      <g className="d-nature">
        {trees.map(([x, r]) => (
          <g key={x}>
            <path className="draw" d={`M${x} ${GROUND}V${GROUND - r - 10}`} />
            <path className="draw" d={circle(x, GROUND - r * 1.6 - 10, r)} />
          </g>
        ))}
        {/* кран */}
        <path className="draw" d={`M1146 ${GROUND}V118`} />
        <path className="draw" d="M1070 138H1196M1146 118L1070 138M1146 118L1196 138" />
        <path className="draw" d="M1176 138V232M1170 232h12l-6 9z" />
      </g>

      <g className="d-dims">
        <path className="draw" d={`M${A.x} 222H${A.x + A.w}M${A.x} 214V230M${A.x + A.w} 214V230`} />
        <path className="draw" d={`M${B.x + B.w + 30} ${B.y}V${GROUND}M${B.x + B.w + 22} ${B.y}H${B.x + B.w + 38}M${B.x + B.w + 22} ${GROUND}H${B.x + B.w + 38}`} />
        <path className="draw" d={`M${C.x} ${GROUND + 26}H${C.x + C.w}M${C.x} ${GROUND + 18}V${GROUND + 34}M${C.x + C.w} ${GROUND + 18}V${GROUND + 34}`} />
      </g>
    </svg>
  );
}

export default memo(CampusDrawing);
