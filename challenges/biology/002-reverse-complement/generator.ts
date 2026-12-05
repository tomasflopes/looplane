import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(1000, 1500);
  const strand = Array.from({ length: n }, () => rng.pick([..."ACGT"])).join(
    "",
  );
  return { value: [strand], display: strand };
}
