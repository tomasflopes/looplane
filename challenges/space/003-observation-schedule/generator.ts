import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(200, 300);
  const requests = Array.from({ length: n }, () => {
    const start = rng.nextInt(0, 1000);
    return `${start} ${start + rng.nextInt(1, 40)}`;
  });
  const lines = [String(n), ...requests];
  return { value: lines, display: lines.join("\n") };
}
