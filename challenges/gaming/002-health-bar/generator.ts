import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(400, 600);
  const events = Array.from({ length: n }, () =>
    rng.boolean(0.6) ? `D ${rng.nextInt(1, 60)}` : `H ${rng.nextInt(1, 40)}`,
  );
  const lines = [String(n), ...events];
  return { value: lines, display: lines.join("\n") };
}
