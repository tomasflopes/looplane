import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const limit = rng.pick([50, 70, 90, 120]);
  const speeds = integerRange(rng, 600, 900, limit - 30, limit + 25);
  return {
    value: { limit, speeds },
    display: `${limit}\n${speeds.length}\n${speeds.join(" ")}`,
  };
}
