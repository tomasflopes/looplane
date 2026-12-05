import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(1000, 1500);
  const reference = Array.from({ length: n }, () => rng.pick([..."ACGT"]));
  const sample = reference.map((base) =>
    rng.boolean(0.06) ? rng.pick([..."ACGT"].filter((b) => b !== base)) : base,
  );
  const lines = [reference.join(""), sample.join("")];
  return { value: lines, display: lines.join("\n") };
}
