import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const range = rng.nextInt(200, 400);
  const count = rng.nextInt(300, 500);
  const maxGap = Math.floor(range / 2);
  const stranded = rng.boolean(0.25) ? rng.nextInt(1, count - 1) : -1;
  const stations: number[] = [];
  let position = 0;
  for (let i = 0; i < count; i++) {
    position +=
      i === stranded
        ? rng.nextInt(range + 1, range + 40)
        : rng.nextInt(5, maxGap);
    stations.push(position);
  }
  const length = position + rng.nextInt(5, maxGap);
  for (let i = stations.length - 1; i > 0; i--) {
    const j = rng.nextInt(0, i);
    [stations[i], stations[j]] = [stations[j], stations[i]];
  }
  return {
    value: { length, range, stations },
    display: `${length} ${range}\n${stations.length}\n${stations.join(" ")}`,
  };
}
