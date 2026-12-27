import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  // A sum just below zero leaves both zeros and positive values after ReLU.
  let kernel = matrix(rng, 3, 3, -2, 2);
  const sum = () => kernel.flat().reduce((a, b) => a + b, 0);
  while (sum() < -4 || sum() > 0) kernel = matrix(rng, 3, 3, -2, 2);
  const rows = rng.nextInt(25, 35);
  const cols = rng.nextInt(30, 40);
  const image = matrix(rng, rows, cols, 0, 9);
  const show = (grid: number[][]) =>
    grid.map((row) => row.join(" ")).join("\n");
  return {
    value: { kernel, image },
    display: `${show(kernel)}\n\n${show(image)}`,
  };
}
