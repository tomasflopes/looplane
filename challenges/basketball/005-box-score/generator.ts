import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const minGames = rng.nextInt(10, 15);
  const players = 12;
  const games = rng.nextInt(40, 60);
  const grid = Array.from({ length: players }, (_, p) => {
    // Two players are injured most of the season but score a lot when they play.
    const injured = p >= 10;
    const plays = injured
      ? rng.nextInt(5, 15) / 100
      : rng.nextInt(70, 98) / 100;
    const skill = injured ? rng.nextInt(20, 30) : rng.nextInt(4, 24);
    return Array.from({ length: games }, () =>
      rng.boolean(plays) ? Math.max(0, skill + rng.nextInt(-8, 10)) : -1,
    );
  });
  // Shuffle the rows so the injured players are not always last.
  for (let i = grid.length - 1; i > 0; i--) {
    const j = rng.nextInt(0, i);
    [grid[i], grid[j]] = [grid[j], grid[i]];
  }
  return {
    value: { minGames, grid },
    display: `${minGames}\n${players} ${games}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
