import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const genes = rng.nextInt(30, 50);
  const samples = rng.nextInt(20, 30);
  const grid = Array.from({ length: genes }, () => {
    const base = rng.nextInt(5, 60);
    return Array.from({ length: samples }, () =>
      rng.boolean(0.05) ? base * rng.nextInt(2, 6) : base + rng.nextInt(0, 20),
    );
  });
  const lines = [`${genes} ${samples}`, ...grid.map((row) => row.join(" "))];
  return { value: lines, display: lines.join("\n") };
}
