import type { DeterministicRng } from "@/lib/rng";

// A number between 10^14 and 10^15: too big to count up to one by one, but
// small enough for the answer to fit in 64 bits.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(100_000, 999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

export function generate(rng: DeterministicRng) {
  const t = huge(rng);
  const lines = Array.from({ length: rng.nextInt(300, 400) }, () => {
    const every = rng.nextInt(1, 60);
    const firstBus = rng.nextInt(0, every - 1);
    // Some lines are retired before minute T.
    const end = rng.boolean(0.3) ? huge(rng) % t : t + huge(rng);
    return `${every} ${firstBus} ${end < BigInt(firstBus) ? BigInt(firstBus) : end}`;
  });
  return {
    value: { minute: String(t), lines },
    display: `${t}\n${lines.join("\n")}`,
  };
}
