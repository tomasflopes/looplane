import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const hex = (n: number) => n.toString(16).toUpperCase().padStart(2, "0");
const checksum = (values: number[]) =>
  values.reduce((total, v) => total + v, 0) % 256;

export function generate(rng: DeterministicRng) {
  const rows = rng.nextInt(25, 35);
  const cols = rng.nextInt(30, 40);
  // The original value is a factor of the answer, so it can't be 0.
  const data = matrix(rng, rows, cols, 1, 255);
  const rowSums = data.map(checksum);
  const colSums = data[0].map((_, c) => checksum(data.map((row) => row[c])));
  const r = rng.nextInt(0, rows - 1);
  const c = rng.nextInt(0, cols - 1);
  data[r][c] = (data[r][c] + rng.nextInt(1, 255)) % 256;
  const lines = data.map((row, i) => [...row, rowSums[i]].map(hex).join(" "));
  return {
    value: { data, rowSums, colSums },
    display: `${lines.join("\n")}\n${colSums.map(hex).join(" ")}`,
  };
}
