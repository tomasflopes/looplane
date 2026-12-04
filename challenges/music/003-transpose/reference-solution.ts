const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function solve(value: unknown) {
  const { shift, melody } = value as { shift: number; melody: string[] };
  return melody
    .map((note) => NOTES[(NOTES.indexOf(note) + shift) % 12])
    .join(" ");
}
