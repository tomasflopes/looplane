import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const range = rng.nextInt(200, 400);
  const count = rng.nextInt(300, 500);
  const maxGap = Math.floor(range / 2);
  const stations: number[] = [];
  let position = 0;
  for (let i = 0; i < count; i++) {
    position += rng.nextInt(5, maxGap);
    stations.push(position);
  }
  const length = position + rng.nextInt(5, maxGap);
  return {
    value: { length, range, stations },
    display: `${length} ${range}\n${stations.length}\n${stations.join(" ")}`,
  };
}
