import { useRef } from "react";
import { ROOT_HZ } from "../utils/music";

export function useAudio() {
  const ctxRef = useRef(null);

  function getCtx() {
    if (!ctxRef.current)
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  }

  function tone(freq, t, dur, type = "triangle") {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.16, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  function playScale(semis, rootNote) {
    const ctx = getCtx();
    const hz = ROOT_HZ[rootNote];
    semis.forEach((s, i) => {
      tone(hz * Math.pow(2, s / 12), ctx.currentTime + i * 0.22, 0.32);
    });
  }

  function playDescend(semis, rootNote) {
    const ctx = getCtx();
    const hz = ROOT_HZ[rootNote];
    [...semis].reverse().forEach((s, i) => {
      tone(hz * Math.pow(2, s / 12), ctx.currentTime + i * 0.22, 0.32);
    });
  }

  function playChord(semis, rootNote) {
    const ctx = getCtx();
    const hz = ROOT_HZ[rootNote];
    const chordDegrees = [0, 2, 4];
    chordDegrees.forEach((deg, i) => {
      if (semis[deg] !== undefined) {
        tone(hz * Math.pow(2, semis[deg] / 12), ctx.currentTime + i * 0.04, 1.4);
      }
    });
  }

  function playNote(semitone, rootNote) {
    const ctx = getCtx();
    const hz = ROOT_HZ[rootNote] * Math.pow(2, semitone / 12);
    tone(hz, ctx.currentTime, 0.5);
  }

  return { playScale, playDescend, playChord, playNote };
}
