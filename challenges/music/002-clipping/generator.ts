import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const samples = Array.from({ length: rng.nextInt(600, 900) }, () =>
    rng.boolean(0.15) ? rng.nextInt(-40000, 40000) : rng.nextInt(-32000, 32000),
  );
  return { value: samples, display: `${samples.length}\n${samples.join(" ")}` };
}
