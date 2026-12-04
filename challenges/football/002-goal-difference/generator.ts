import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const scores = Array.from(
    { length: rng.nextInt(400, 600) },
    () =>
      `${rng.pick([0, 0, 1, 1, 1, 2, 2, 3, 4, 5])}-${rng.pick([0, 0, 1, 1, 1, 2, 2, 3, 4])}`,
  );
  return { value: scores, display: `${scores.length}\n${scores.join(" ")}` };
}
