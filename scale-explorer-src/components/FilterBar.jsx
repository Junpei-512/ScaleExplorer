import { REGIONS, MOODS } from "../data/scales";

export default function FilterBar({ region, setRegion, mood, setMood }) {
  return (
    <div className="panel filter-bar">
      <div className="filter-group">
        <span className="filter-label">地域</span>
        <div className="filter-pills">
          {REGIONS.map((r) => (
            <button
              key={r}
              className={`pill region-pill ${region === r ? "active" : ""}`}
              onClick={() => setRegion(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <span className="filter-label">ムード</span>
        <div className="filter-pills">
          {MOODS.map((m) => (
            <button
              key={m}
              className={`pill mood-pill ${mood === m ? "active" : ""}`}
              onClick={() => setMood(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
