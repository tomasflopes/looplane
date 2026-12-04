import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const teams = rng.nextInt(18, 24);
  const strength = Array.from({ length: teams }, () => rng.nextInt(0, 2));
  const goals = Array.from({ length: teams }, (_, i) =>
    Array.from({ length: teams }, (_, j) =>
      i === j
        ? 0
        : Math.min(6, rng.nextInt(0, 2) + rng.nextInt(0, strength[i])),
    ),
  );
  return {
    value: goals,
    display: `${teams}\n${goals.map((row) => row.join(" ")).join("\n")}`,
  };
}
