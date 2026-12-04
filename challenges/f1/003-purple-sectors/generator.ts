import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const laps = rng.nextInt(300, 500);
  const base = [
    rng.nextInt(28000, 32000),
    rng.nextInt(33000, 37000),
    rng.nextInt(23000, 27000),
  ];
  const grid = Array.from({ length: laps }, (_, i) =>
    base.map((b) => b - Math.floor((i * 2500) / laps) + rng.nextInt(-900, 900)),
  );
  return {
    value: grid,
    display: `${laps}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
