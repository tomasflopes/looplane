import type { DeterministicRng } from "@/lib/rng";

// A number between 10^17 and 10^18, too big to count up to one by one.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(100_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const first = rng.nextInt(100_000, 130_000);
  const laps = Array.from({ length: rng.nextInt(300, 500) }, () =>
    rng.nextInt(80_000, 100_000),
  );
  const duration = String(huge(rng));
  return {
    value: { first, duration, laps },
    display: `${first} ${duration}\n${laps.length}\n${laps.join(" ")}`,
  };
}
