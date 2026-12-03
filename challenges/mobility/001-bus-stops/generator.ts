import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const stops = integerRange(rng, 500, 900, 0, 35);
  return { value: stops, display: `${stops.length}\n${stops.join(" ")}` };
}
