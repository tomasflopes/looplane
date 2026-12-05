import type { DeterministicRng } from "@/lib/rng";

// A number of months between 10^16 and 10^18.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(10_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(80, 120);
  const rows = Array.from(
    { length: n },
    () =>
      `${rng.nextInt(1000, 1000000)} ${rng.nextInt(0, 1000000)} ${huge(rng)}`,
  );
  const lines = [String(n), ...rows];
  return { value: lines, display: lines.join("\n") };
}
