import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const matches = Array.from({ length: rng.nextInt(300, 400) }, () => {
    const home = rng.nextInt(0, 30);
    const away = rng.boolean(0.15) ? rng.nextInt(0, 30) : rng.nextInt(0, home);
    return `${home}-${away}`;
  });
  return { value: matches, display: `${matches.length}\n${matches.join(" ")}` };
}
