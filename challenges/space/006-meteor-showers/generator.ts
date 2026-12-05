import type { DeterministicRng } from "@/lib/rng";

// A number between 10^16 and 10^18, far too big to count up to one by one.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(10_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(80, 120);
  const rows = Array.from(
    { length: n },
    () =>
      `${huge(rng)} ${rng.nextInt(2, 60)} ${rng.nextInt(2, 60)} ${rng.nextInt(2, 60)}`,
  );
  const lines = [String(n), ...rows];
  return { value: lines, display: lines.join("\n") };
}
