import type { DeterministicRng } from "@/lib/rng";

// A position up to 10^18, far too far to walk to one letter at a time.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(1, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const motif = Array.from({ length: rng.nextInt(5, 12) }, () =>
    rng.pick([..."ACGT"]),
  ).join("");
  const q = rng.nextInt(100, 150);
  const queries = Array.from({ length: q }, () => {
    const right = huge(rng);
    const left = 1n + (huge(rng) % right);
    return `${left} ${right}`;
  });
  const lines = [motif, String(q), ...queries];
  return { value: lines, display: lines.join("\n") };
}
