import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const threshold = rng.nextInt(5, 7);
  const rows = rng.nextInt(30, 45);
  const cols = rng.nextInt(40, 60);
  const grid = matrix(rng, rows, cols, 0, 9);
  return {
    value: { threshold, grid },
    display: `${threshold}\n${rows} ${cols}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
