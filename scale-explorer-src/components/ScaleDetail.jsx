import { semitones, noteName } from "../utils/music";
import Piano from "./Piano";
import CircleOfFifths from "./CircleOfFifths";

export default function ScaleDetail({
  scale, root, useFlat, activeNotes, audio, onClose,
}) {
  const semi = semitones(scale.intervals);

  const DEGREE_LABELS = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ", "Ⅵ", "Ⅶ", "Ⅷ"];

  return (
    <div className="scale-detail">
      <div className="detail-header">
        <div>
          <h2 className="detail-title">{noteName(root, useFlat)} {scale.name}</h2>
          <p className="detail-en">{noteName(root, useFlat)} {scale.enName}</p>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="閉じる">
          ✕
        </button>
      </div>

      <div className="detail-tags">
        <span className="tag region">{scale.region}</span>
        <span className="tag mood">{scale.mood}</span>
        <span className="tag notes">{scale.intervals.length}音スケール</span>
      </div>

      <p className="detail-desc">{scale.desc}</p>

      <div className="detail-section">
        <h3 className="section-title">鍵盤</h3>
        <Piano
          activeNotes={activeNotes}
          rootNote={root}
          onClickNote={(pc) => {
            const s = (pc - root + 12) % 12;
            audio.playNote(s, root);
          }}
        />
      </div>

      <div className="detail-section">
        <h3 className="section-title">音階の音</h3>
        <div className="degree-grid">
          {activeNotes.map((n, i) => (
            <button
              key={i}
              className={`degree-btn ${n === root % 12 ? "root" : ""}`}
              onClick={() => audio.playNote((n - root + 12) % 12, root)}
            >
              <span className="degree-label">{DEGREE_LABELS[i] || ""}</span>
              <span className="degree-note">{noteName(n, useFlat)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="detail-section">
        <h3 className="section-title">音程列（半音数）</h3>
        <div className="interval-row">
          {scale.intervals.map((iv, i) => (
            <div key={i} className="interval-item">
              <span className="interval-num">{iv}</span>
              <span className="interval-arrow">→</span>
            </div>
          ))}
        </div>
      </div>

      <div className="play-controls">
        <button
          className="play-btn ascending"
          onClick={() => audio.playScale(semi, root)}
        >
          ▶ 上昇
        </button>
        <button
          className="play-btn descending"
          onClick={() => audio.playDescend(semi, root)}
        >
          ▼ 下降
        </button>
        <button
          className="play-btn chord"
          onClick={() => audio.playChord(semi, root)}
        >
          ♪ 和音
        </button>
      </div>

      <div className="detail-section">
        <h3 className="section-title">サークルオブフィフス</h3>
        <CircleOfFifths activeNotes={activeNotes} rootNote={root} />
      </div>
    </div>
  );
}
