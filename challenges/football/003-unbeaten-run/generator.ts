import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const results = Array.from({ length: rng.nextInt(900, 1200) }, () =>
    rng.pick(["W", "W", "W", "D", "D", "L"]),
  ).join("");
  return { value: results, display: results };
}
