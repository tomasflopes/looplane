import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(600, 900);
  const amounts = Array.from({ length: n }, () =>
    rng.boolean(0.55) ? rng.nextInt(100, 90000) : -rng.nextInt(100, 60000),
  );
  const lines = [String(n), amounts.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
