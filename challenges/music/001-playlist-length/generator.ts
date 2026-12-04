import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const tracks = integerRange(rng, 300, 500, 120, 420);
  return { value: tracks, display: `${tracks.length}\n${tracks.join(" ")}` };
}
