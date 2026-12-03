import { matrix } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const players = 12;
  const games = rng.nextInt(40, 60);
  const grid = matrix(rng, players, games, 0, 35);
  return {
    value: grid,
    display: `${players} ${games}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
