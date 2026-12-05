import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(600, 900);
  const stars = Array.from({ length: n }, () => rng.nextInt(1, 100000));
  const lines = [String(n), stars.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
