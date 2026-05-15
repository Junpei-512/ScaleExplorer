import { NOTE_NAMES_SHARP } from "../utils/music";

const FIFTHS = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
const CX = 120, CY = 120, R = 90, r = 22;

export default function CircleOfFifths({ activeNotes, rootNote }) {
  const pts = activeNotes
    .filter((n) => FIFTHS.includes(n))
    .map((n) => {
      const i = FIFTHS.indexOf(n);
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      return `${CX + R * Math.cos(a)},${CY + R * Math.sin(a)}`;
    })
    .join(" ");

  return (
    <div className="circle-wrap">
      <svg viewBox="0 0 240 240" style={{ width: "100%", maxWidth: 240 }}>
        <circle cx={CX} cy={CY} r={R + r + 4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={0.5} />
        {activeNotes.length > 2 && pts && (
          <polygon
            points={pts}
            fill="rgba(45,212,160,0.12)"
            stroke="#2DD4A0"
            strokeWidth={1.5}
            fillRule="evenodd"
          />
        )}
        {FIFTHS.map((n, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const x = CX + R * Math.cos(a);
          const y = CY + R * Math.sin(a);
          const isRoot = n === rootNote % 12;
          const isActive = activeNotes.includes(n);
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={isRoot ? "#4F8EF7" : isActive ? "#2DD4A0" : "#ffffff"}
                stroke={isRoot ? "#2563EB" : isActive ? "#059669" : "#e2e8f0"}
                strokeWidth={isActive || isRoot ? 2 : 0.5}
              />
              <text
                x={x}
                y={y + 0.5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={12}
                fontWeight={isActive || isRoot ? 600 : 400}
                fill={isRoot || isActive ? "#fff" : "#64748b"}
              >
                {NOTE_NAMES_SHARP[n]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
