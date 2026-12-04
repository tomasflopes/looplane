const SHARPS = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];
const LETTERS = [0, 2, 4, 5, 7, 9, 11]; // C D E F G A B

export function solve(value: unknown) {
  const { shift, notes } = value as { shift: number; notes: string };
  return notes
    .split(" ")
    .map((note) => {
      let pitch = LETTERS["CDEFGAB".indexOf(note[0])];
      if (note[1] === "#") pitch++;
      if (note[1] === "b") pitch--;
      return SHARPS[(((pitch + shift) % 12) + 12) % 12];
    })
    .join(" ");
}
