import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const matches = Array.from({ length: rng.nextInt(300, 500) }, () => {
    const side = rng.boolean(0.5) ? "H" : "A";
    return `${side}${rng.nextInt(0, 4)}-${rng.nextInt(0, 4)}`;
  });
  return { value: matches, display: `${matches.length}\n${matches.join(" ")}` };
}
