import { integerRange } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const scores = integerRange(rng, 300, 400, 60, 150);
  return { value: scores, display: `${scores.length}\n${scores.join(" ")}` };
}
