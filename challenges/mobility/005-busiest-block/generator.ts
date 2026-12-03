import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const rows = rng.nextInt(30, 45);
  const cols = rng.nextInt(40, 60);
  const grid = matrix(rng, rows, cols, 0, 99);
  return {
    value: grid,
    display: `${rows} ${cols}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
