import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(1000, 1500);
  const loot = Array.from({ length: n }, () =>
    rng.pick([..."CCCCUUURREL"]),
  ).join("");
  return { value: [loot], display: loot };
}
