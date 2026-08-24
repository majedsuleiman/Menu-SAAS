import { useState } from 'react';

export default function LineChart({ data, height = 220, color = '#059669', showAxis = true }) {
  const [hover, setHover] = useState(null);

  if (!data || data.length === 0) return null;

  const w = 640;
  const h = height;
  const padL = showAxis ? 36 : 8;
  const padR = 8;
  const padT = 12;
  const padB = showAxis ? 26 : 8;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(0, Math.min(...values));
  const range = max - min || 1;

  const step = innerW / Math.max(data.length - 1, 1);
  const points = data.map((d, i) => ({
    x: padL + i * step,
    y: padT + innerH - ((d.value - min) / range) * innerH,
    ...d
  }));

  const pathD = points.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${padT + innerH} L ${points[0].x} ${padT + innerH} Z`;

  const yTicks = 4;
  const ticks = Array.from({ length: yTicks + 1 }, (_, i) => {
    const value = min + ((max - min) * i) / yTicks;
    const y = padT + innerH - ((value - min) / range) * innerH;
    return { value: Math.round(value), y };
  });

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        preserveAspectRatio="none"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`lc-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {showAxis &&
          ticks.map((t, i) => (
            <g key={i}>
              <line x1={padL} x2={w - padR} y1={t.y} y2={t.y} stroke="#e3e6e5" strokeDasharray="3 4" />
              <text x={padL - 6} y={t.y + 3} fontSize="10" fill="#a0a8a5" textAnchor="end">
                {t.value}
              </text>
            </g>
          ))}

        <path d={areaD} fill={`url(#lc-${color.replace('#', '')})`} />
        <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={hover === i ? 4 : 2.5}
              fill="white"
              stroke={color}
              strokeWidth="2"
            />
            <rect
              x={p.x - step / 2}
              y={padT}
              width={step}
              height={innerH}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
            />
          </g>
        ))}

        {showAxis &&
          points.map((p, i) => {
            const showEvery = Math.max(1, Math.floor(points.length / 8));
            if (i % showEvery !== 0 && i !== points.length - 1) return null;
            return (
              <text key={i} x={p.x} y={h - 8} fontSize="10" fill="#a0a8a5" textAnchor="middle">
                {p.label}
              </text>
            );
          })}

        {hover !== null && (
          <g pointerEvents="none">
            <line
              x1={points[hover].x}
              x2={points[hover].x}
              y1={padT}
              y2={padT + innerH}
              stroke={color}
              strokeOpacity="0.3"
              strokeDasharray="3 3"
            />
          </g>
        )}
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-lg bg-ink-900 text-white text-xs px-2.5 py-1.5 shadow-soft-md"
          style={{ left: `${(points[hover].x / w) * 100}%`, top: `${(points[hover].y / h) * 100}%` }}
        >
          <div className="font-semibold">{points[hover].value.toLocaleString()}</div>
          <div className="text-white/70 text-[10px]">{points[hover].label}</div>
        </div>
      )}
    </div>
  );
}
