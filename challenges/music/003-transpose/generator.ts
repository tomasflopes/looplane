import type { DeterministicRng } from "@/lib/rng";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function generate(rng: DeterministicRng) {
  const shift = rng.nextInt(1, 11);
  const melody = Array.from({ length: rng.nextInt(300, 400) }, () =>
    rng.pick(NOTES),
  );
  return {
    value: { shift, melody },
    display: `${shift}\n${melody.length}\n${melody.join(" ")}`,
  };
}
