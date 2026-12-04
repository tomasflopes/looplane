import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const stint = rng.nextInt(3, 8);
  const count = rng.nextInt(500, 800);
  const laps: string[] = [];
  let untilPit = rng.nextInt(15, 40);
  while (laps.length < count) {
    if (untilPit-- === 0) {
      laps.push("P");
      untilPit = rng.nextInt(15, 40);
    } else laps.push(String(rng.nextInt(80000, 99999)));
  }
  return {
    value: { stint, laps },
    display: `${stint}\n${laps.length}\n${laps.join(" ")}`,
  };
}
