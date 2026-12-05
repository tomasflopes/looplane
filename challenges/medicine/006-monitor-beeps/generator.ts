import type { DeterministicRng } from "@/lib/rng";

// A number between 10^17 and 10^18, too big to count up to one by one.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(100_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const t = huge(rng);
  const patients = Array.from({ length: rng.nextInt(300, 400) }, () => {
    const a = rng.nextInt(2, 40) * rng.pick([10, 15, 20, 25, 30]);
    const b = rng.nextInt(2, 40) * rng.pick([10, 15, 20, 25, 30]);
    return `${a} ${b}`;
  });
  return {
    value: { duration: String(t), patients },
    display: `${t}\n${patients.length}\n${patients.join("\n")}`,
  };
}
