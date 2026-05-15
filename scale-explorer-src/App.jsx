import { useState, useCallback, useMemo, useRef } from "react";
import Piano from "./components/Piano";
import CircleOfFifths from "./components/CircleOfFifths";
import ScaleCard from "./components/ScaleCard";
import NoteSelector from "./components/NoteSelector";
import FilterBar from "./components/FilterBar";
import ScaleDetail from "./components/ScaleDetail";
import { ALL_SCALES, REGIONS, MOODS } from "./data/scales";
import { semitones } from "./utils/music";
import { useAudio } from "./hooks/useAudio";
import "./App.css";

export default function App() {
  const [root, setRoot] = useState(0);
  const [useFlat, setUseFlat] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState(new Set());
  const [region, setRegion] = useState("すべて");
  const [mood, setMood] = useState("すべて");
  const [pickedScale, setPickedScale] = useState(null);
  const audio = useAudio();

  const toggleNote = useCallback((n) => {
    setSelectedNotes((prev) => {
      const s = new Set(prev);
      s.has(n) ? s.delete(n) : s.add(n);
      return s;
    });
  }, []);

  const matchedScales = useMemo(() => {
    return ALL_SCALES.filter((sc) => {
      if (region !== "すべて" && sc.region !== region) return false;
      if (mood !== "すべて" && !sc.mood.includes(mood)) return false;
      if (selectedNotes.size === 0) return true;
      const notes = semitones(sc.intervals).map((v) => (v + root) % 12);
      return [...selectedNotes].every((n) => notes.includes(n));
    });
  }, [selectedNotes, root, region, mood]);

  const activeScaleNotes = useMemo(() => {
    if (!pickedScale) return [];
    return semitones(pickedScale.intervals).map((v) => (v + root) % 12);
  }, [pickedScale, root]);

  const handlePickScale = useCallback(
    (sc) => setPickedScale((prev) => (prev === sc ? null : sc)),
    []
  );

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <h1 className="app-title">
            <span className="title-main">Scale</span>
            <span className="title-sub">Explorer</span>
          </h1>
          <p className="app-desc">
            音を選ぶだけで、世界中のスケールを発見する
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <NoteSelector
            root={root}
            setRoot={setRoot}
            useFlat={useFlat}
            setUseFlat={setUseFlat}
            selectedNotes={selectedNotes}
            toggleNote={toggleNote}
            clearNotes={() => setSelectedNotes(new Set())}
          />

          <FilterBar
            region={region}
            setRegion={setRegion}
            mood={mood}
            setMood={setMood}
          />

          <div className="match-header">
            <span className="match-label">マッチしたスケール</span>
            <span className="match-count">{matchedScales.length}</span>
          </div>

          <div className="scale-list">
            {matchedScales.length === 0 ? (
              <div className="no-result">条件に合うスケールがありません</div>
            ) : (
              matchedScales.map((sc, i) => (
                <ScaleCard
                  key={i}
                  scale={sc}
                  root={root}
                  useFlat={useFlat}
                  active={pickedScale === sc}
                  onClick={() => handlePickScale(sc)}
                />
              ))
            )}
          </div>
        </div>

        <div className="right-panel">
          {pickedScale ? (
            <ScaleDetail
              scale={pickedScale}
              root={root}
              useFlat={useFlat}
              activeNotes={activeScaleNotes}
              audio={audio}
              onClose={() => setPickedScale(null)}
            />
          ) : (
            <div className="detail-empty">
              <div className="empty-icon">♩</div>
              <p>左のリストからスケールを選ぶと<br />詳細が表示されます</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
