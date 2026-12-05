import type { DeterministicRng } from "@/lib/rng";

// An experience total between 10^15 and 10^18.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(1_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const a = rng.nextInt(1, 4);
  const b = rng.nextInt(0, 100);
  const n = rng.nextInt(300, 400);
  const players = Array.from({ length: n }, () => String(huge(rng)));
  const lines = [`${a} ${b}`, String(n), players.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
