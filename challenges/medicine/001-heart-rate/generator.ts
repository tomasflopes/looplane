import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const readings = integerRange(rng, 600, 900, 45, 130);
  return {
    value: readings,
    display: `${readings.length}\n${readings.join(" ")}`,
  };
}
