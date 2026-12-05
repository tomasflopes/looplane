import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const pattern = Array.from({ length: rng.nextInt(2, 4) }, () =>
    rng.pick([..."ACGT"]),
  ).join("");
  const n = rng.nextInt(1000, 1500);
  const strand = Array.from({ length: n }, () => rng.pick([..."ACGT"])).join(
    "",
  );
  const lines = [pattern, strand];
  return { value: lines, display: lines.join("\n") };
}
