import { WHITE_ORDER, BLACK_OFFSET, NOTE_NAMES_SHARP } from "../utils/music";

const KW = 30, KH = 80, BW = 19, BH = 50;

export default function Piano({ activeNotes, rootNote, onClickNote }) {
  const whites = [];
  for (let o = 0; o < 2; o++) {
    WHITE_ORDER.forEach((n) => whites.push({ n: n + o * 12, pc: n }));
  }

  const bmap = {};
  let wi = 0;
  for (let o = 0; o < 2; o++) {
    BLACK_OFFSET.forEach((bpc, i) => {
      if (bpc !== null) bmap[bpc + o * 12] = (wi + 1) * KW - BW / 2;
      if (i < WHITE_ORDER.length) wi++;
    });
  }

  const W = whites.length * KW;

  return (
    <div className="piano-wrap">
      <svg
        viewBox={`0 0 ${W} ${KH + 14}`}
        style={{ width: "100%", display: "block" }}
      >
        {whites.map((w, i) => {
          const isRoot = w.pc === rootNote % 12;
          const isActive = activeNotes.includes(w.pc);
          return (
            <rect
              key={i}
              x={i * KW + 1}
              y={1}
              width={KW - 2}
              height={KH}
              rx={4}
              fill={isRoot ? "#4F8EF7" : isActive ? "#2DD4A0" : "#ffffff"}
              stroke={isActive || isRoot ? "transparent" : "#e2e8f0"}
              strokeWidth={0.5}
              style={{ cursor: onClickNote ? "pointer" : "default" }}
              onClick={() => onClickNote && onClickNote(w.pc)}
            />
          );
        })}
        {Object.entries(bmap).map(([m, x]) => {
          const pc = parseInt(m) % 12;
          const isRoot = pc === rootNote % 12;
          const isActive = activeNotes.includes(pc);
          return (
            <rect
              key={m}
              x={x}
              y={1}
              width={BW}
              height={BH}
              rx={3}
              fill={isRoot ? "#2563EB" : isActive ? "#059669" : "#1e293b"}
              style={{ cursor: onClickNote ? "pointer" : "default" }}
              onClick={() => onClickNote && onClickNote(pc)}
            />
          );
        })}
        {whites.map((w, i) => {
          const isRoot = w.pc === rootNote % 12;
          const isActive = activeNotes.includes(w.pc);
          if (!isActive && !isRoot) return null;
          return (
            <text
              key={"t" + i}
              x={i * KW + KW / 2}
              y={KH + 11}
              textAnchor="middle"
              fontSize={9}
              fontWeight={500}
              fill={isRoot ? "#2563EB" : "#059669"}
            >
              {NOTE_NAMES_SHARP[w.pc]}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
