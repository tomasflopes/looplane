import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const dna = characters(rng, 3 * rng.nextInt(700, 1000), "ACGT");
  return { value: dna, display: dna };
}
