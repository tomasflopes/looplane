import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const start = rng.nextInt(0, 50000);
  const n = rng.nextInt(400, 600);
  const moves = Array.from({ length: n }, () =>
    rng.boolean(0.5) ? rng.nextInt(100, 30000) : -rng.nextInt(100, 30000),
  );
  const lines = [String(start), String(n), moves.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
