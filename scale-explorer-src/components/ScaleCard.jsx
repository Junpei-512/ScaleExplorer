import { semitones, noteName } from "../utils/music";

export default function ScaleCard({ scale, root, useFlat, active, onClick }) {
  const notes = semitones(scale.intervals).map((v) => (v + root) % 12);

  return (
    <button
      className={`scale-card ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="scale-card-top">
        <div>
          <div className="scale-name">{scale.name}</div>
          <div className="scale-en">{scale.enName}</div>
        </div>
        <div className="scale-meta">
          <span className="region-tag">{scale.region}</span>
          <span className="note-count">{scale.intervals.length}音</span>
        </div>
      </div>
      <div className="scale-mood">{scale.mood}</div>
      <div className="scale-notes">
        {notes.map((n, i) => (
          <span
            key={i}
            className={`note-pip ${n === root % 12 ? "root" : ""}`}
          >
            {noteName(n, useFlat)}
          </span>
        ))}
      </div>
    </button>
  );
}
