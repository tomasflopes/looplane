import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const drivers = 20;
  const laps = rng.nextInt(50, 70);
  const pace = Array.from({ length: drivers }, () => rng.nextInt(80000, 80600));
  const grid = pace.map((p) =>
    Array.from({ length: laps }, () => p + rng.nextInt(-1500, 1500)),
  );
  return {
    value: grid,
    display: `${drivers} ${laps}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
