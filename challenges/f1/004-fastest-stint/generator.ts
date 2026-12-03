import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const stint = rng.nextInt(5, 15);
  const laps = integerRange(rng, 400, 700, 80000, 99999);
  return {
    value: { stint, laps },
    display: `${stint}\n${laps.length}\n${laps.join(" ")}`,
  };
}
