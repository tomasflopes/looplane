import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const positions = integerRange(rng, 300, 500, 1, 20);
  return {
    value: positions,
    display: `${positions.length}\n${positions.join(" ")}`,
  };
}
