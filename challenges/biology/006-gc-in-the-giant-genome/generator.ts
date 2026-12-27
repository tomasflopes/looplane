import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

// A position up to 10^18, far too far to walk to one letter at a time.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(1, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  // Without a G or a C every answer would be 0.
  let motif = "";
  while (!/[GC]/.test(motif))
    motif = characters(rng, rng.nextInt(5, 12), "ACGT");
  const q = rng.nextInt(100, 150);
  const queries = Array.from({ length: q }, () => {
    const right = huge(rng);
    const left = 1n + (huge(rng) % right);
    return `${left} ${right}`;
  });
  const lines = [motif, ...queries];
  return { value: lines, display: lines.join("\n") };
}
