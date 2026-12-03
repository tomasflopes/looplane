import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const laps = integerRange(rng, 600, 900, 78000, 99999);
  return { value: laps, display: `${laps.length}\n${laps.join(" ")}` };
}
