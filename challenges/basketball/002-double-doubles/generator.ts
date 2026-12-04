import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const games = Array.from({ length: rng.nextInt(300, 500) }, () => {
    const rare = () =>
      rng.boolean(0.01) ? rng.nextInt(10, 11) : rng.nextInt(0, 5);
    return [
      rng.nextInt(0, 40),
      rng.nextInt(0, 16),
      rng.nextInt(0, 14),
      rare(),
      rare(),
    ].join(" ");
  });
  return { value: games, display: `${games.length}\n${games.join("\n")}` };
}
