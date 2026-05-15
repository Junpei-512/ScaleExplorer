import { noteName, NOTE_NAMES_SHARP } from "../utils/music";

export default function NoteSelector({
  root, setRoot, useFlat, setUseFlat,
  selectedNotes, toggleNote, clearNotes,
}) {
  return (
    <div className="panel note-selector">
      <div className="panel-header">
        <h2 className="panel-title">ルート音</h2>
        <div className="flat-toggle">
          <button
            className={`toggle-btn ${!useFlat ? "active" : ""}`}
            onClick={() => setUseFlat(false)}
          >♯</button>
          <button
            className={`toggle-btn ${useFlat ? "active" : ""}`}
            onClick={() => setUseFlat(true)}
          >♭</button>
        </div>
      </div>
      <div className="note-grid">
        {NOTE_NAMES_SHARP.map((_, i) => (
          <button
            key={i}
            className={`note-btn root-btn ${root === i ? "active" : ""}`}
            onClick={() => setRoot(i)}
          >
            {noteName(i, useFlat)}
          </button>
        ))}
      </div>

      <div className="panel-header" style={{ marginTop: "1rem" }}>
        <h2 className="panel-title">含めたい音を選ぶ</h2>
        {selectedNotes.size > 0 && (
          <button className="clear-btn" onClick={clearNotes}>
            クリア
          </button>
        )}
      </div>
      <div className="note-grid">
        {NOTE_NAMES_SHARP.map((_, i) => (
          <button
            key={i}
            className={`note-btn filter-btn ${selectedNotes.has(i) ? "active" : ""}`}
            onClick={() => toggleNote(i)}
          >
            {noteName(i, useFlat)}
          </button>
        ))}
      </div>
      {selectedNotes.size > 0 && (
        <p className="note-hint">
          {selectedNotes.size}音選択中 — この音を含むスケールを表示
        </p>
      )}
    </div>
  );
}
