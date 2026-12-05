import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const limit = rng.nextInt(80, 120);
  const n = rng.nextInt(400, 600);
  const masses = Array.from({ length: n }, () => rng.nextInt(5, limit));
  const lines = [String(limit), String(n), masses.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
