import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const kernel = matrix(rng, 3, 3, -2, 2);
  const rows = rng.nextInt(25, 35);
  const cols = rng.nextInt(30, 40);
  const image = matrix(rng, rows, cols, 0, 9);
  const show = (grid: number[][]) =>
    grid.map((row) => row.join(" ")).join("\n");
  return {
    value: { kernel, image },
    display: `${show(kernel)}\n${rows} ${cols}\n${show(image)}`,
  };
}
