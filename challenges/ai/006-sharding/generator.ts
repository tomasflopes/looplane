import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const gpus = rng.nextInt(5, 40);
  const files = Array.from({ length: rng.nextInt(300, 500) }, () =>
    rng.boolean(0.05)
      ? rng.nextInt(1_000_000_000, 900_000_000_000)
      : rng.nextInt(1_000_000, 90_000_000_000),
  );
  return {
    value: { gpus, files },
    display: `${files.length} ${gpus}\n${files.join(" ")}`,
  };
}
