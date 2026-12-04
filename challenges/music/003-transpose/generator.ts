import type { DeterministicRng } from "@/lib/rng";

const NAMES = [
  ["C"],
  ["C#", "Db"],
  ["D"],
  ["D#", "Eb"],
  ["E"],
  ["F"],
  ["F#", "Gb"],
  ["G"],
  ["G#", "Ab"],
  ["A"],
  ["A#", "Bb"],
  ["B"],
];

export function generate(rng: DeterministicRng) {
  let shift = rng.nextInt(-15, 15);
  if (shift === 0) shift = 5;
  const notes = Array.from({ length: rng.nextInt(300, 450) }, () =>
    rng.pick(rng.pick(NAMES)),
  );
  return {
    value: { shift, notes: notes.join(" ") },
    display: `${shift}\n${notes.join(" ")}`,
  };
}
