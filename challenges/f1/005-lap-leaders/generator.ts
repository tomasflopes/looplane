import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const drivers = 20;
  const laps = rng.nextInt(50, 70);
  const grid = matrix(rng, drivers, laps, 80000, 89999);
  return {
    value: grid,
    display: `${drivers} ${laps}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
