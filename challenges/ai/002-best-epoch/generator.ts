import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const epochs = rng.nextInt(300, 500);
  const turn = rng.nextInt(
    Math.floor(epochs / 3),
    Math.floor((epochs * 2) / 3),
  );
  // Loss falls while the model learns, then creeps up once it overfits.
  const losses = Array.from({ length: epochs }, (_, i) => {
    const trend =
      i < turn
        ? 900 - Math.floor((i * 600) / turn)
        : 300 + Math.floor((i - turn) / 4);
    return trend + rng.nextInt(0, 60);
  });
  return { value: losses, display: `${losses.length}\n${losses.join(" ")}` };
}
