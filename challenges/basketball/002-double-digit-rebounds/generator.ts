import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const rebounds = integerRange(rng, 500, 800, 0, 18);
  return {
    value: rebounds,
    display: `${rebounds.length}\n${rebounds.join(" ")}`,
  };
}
