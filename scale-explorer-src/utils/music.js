export const NOTE_NAMES_SHARP = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
export const NOTE_NAMES_FLAT  = ["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"];

export function noteName(n, flat = false) {
  return (flat ? NOTE_NAMES_FLAT : NOTE_NAMES_SHARP)[n % 12];
}

export function semitones(intervals) {
  const s = [0];
  let c = 0;
  for (const iv of intervals) { c += iv; s.push(c); }
  return s;
}

export const ROOT_HZ = {
  0: 261.63, 1: 277.18, 2: 293.66, 3: 311.13,
  4: 329.63, 5: 349.23, 6: 369.99, 7: 392.00,
  8: 415.30, 9: 440.00, 10: 466.16, 11: 493.88,
};

export const WHITE_ORDER = [0, 2, 4, 5, 7, 9, 11];
export const BLACK_OFFSET = [1, 3, null, 6, 8, 10, null];
