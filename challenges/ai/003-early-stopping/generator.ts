import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const patience = rng.nextInt(4, 9);
  const minDelta = rng.nextInt(2, 8);
  const epochs = rng.nextInt(300, 500);
  const plateau = rng.nextInt(Math.floor(epochs / 3), epochs - 40);
  let base = rng.nextInt(2500, 3500);
  const losses = Array.from({ length: epochs }, (_, i) => {
    base += i < plateau ? -rng.nextInt(4, 12) : rng.nextInt(0, 3);
    return Math.max(1, base + rng.nextInt(0, 10));
  });
  const shown = losses.map((l) => (l / 1000).toFixed(3));
  const delta = (minDelta / 1000).toFixed(3);
  return {
    value: { patience, minDelta: delta, losses: shown },
    display: `${patience} ${delta}\n${epochs}\n${shown.join(" ")}`,
  };
}
