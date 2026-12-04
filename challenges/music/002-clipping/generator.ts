import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const limit = rng.nextInt(20, 30) * 1000;
  const samples: number[] = [];
  const count = rng.nextInt(600, 900);
  while (samples.length < count) {
    if (rng.boolean(0.08)) {
      // A loud burst: several samples in a row near or past the limit.
      for (let i = rng.nextInt(1, 8); i > 0; i--) {
        const size = rng.nextInt(limit - 500, limit + 3000);
        samples.push(rng.boolean(0.5) ? size : -size);
      }
    } else {
      samples.push(rng.nextInt(-limit + 1, limit - 1));
    }
  }
  return {
    value: { limit, samples },
    display: `${limit}\n${samples.length}\n${samples.join(" ")}`,
  };
}
