import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const patience = rng.nextInt(4, 8);
  const epochs = rng.nextInt(300, 500);
  const plateau = rng.nextInt(Math.floor(epochs / 3), epochs - 40);
  const losses = Array.from({ length: epochs }, (_, i) => {
    const trend =
      i < plateau
        ? 900 - Math.floor((i * 600) / plateau)
        : 300 + Math.floor((i - plateau) / 3);
    return trend + rng.nextInt(0, 12);
  });
  return {
    value: { patience, losses },
    display: `${patience}\n${losses.length}\n${losses.join(" ")}`,
  };
}
