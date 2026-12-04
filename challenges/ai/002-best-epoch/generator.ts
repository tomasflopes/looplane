import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const epochs = rng.nextInt(300, 500);
  const turn = rng.nextInt(
    Math.floor(epochs / 3),
    Math.floor((epochs * 2) / 3),
  );
  let train = rng.nextInt(1500, 2500);
  // Validation loss falls while the model learns, then rises once it overfits.
  const val = Array.from({ length: epochs }, (_, i) => {
    const trend =
      i < turn
        ? 150 - Math.floor((i * 100) / turn)
        : 50 + Math.floor((i - turn) / 6);
    return trend + rng.nextInt(0, 6);
  });
  const trains = val.map(
    () => (train = Math.max(10, train - rng.nextInt(0, 9))),
  );
  // Make several epochs share the best validation loss.
  const best = Math.min(...val);
  for (let k = rng.nextInt(1, 3); k > 0; k--) {
    const i = rng.nextInt(Math.floor(turn / 2), epochs - 1);
    val[i] = best;
    if (rng.boolean(0.4)) trains[i] = trains[val.indexOf(best)];
  }
  const lines = val.map(
    (v, i) => `${(trains[i] / 1000).toFixed(3)} ${(v / 100).toFixed(2)}`,
  );
  return { value: lines, display: `${epochs}\n${lines.join("\n")}` };
}
