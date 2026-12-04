import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const results = Array.from({ length: rng.nextInt(300, 500) }, () => {
    if (rng.boolean(0.08)) return "DNF";
    const position = rng.nextInt(1, 20);
    return rng.boolean(0.1) ? `${position}F` : String(position);
  });
  return { value: results, display: `${results.length}\n${results.join(" ")}` };
}
