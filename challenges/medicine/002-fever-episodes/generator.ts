import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(500, 800);
  let tenths = rng.nextInt(362, 372);
  const readings: number[] = [];
  for (let i = 0; i < count; i++) {
    tenths = Math.max(355, Math.min(405, tenths + rng.nextInt(-4, 4)));
    readings.push(tenths);
  }
  const shown = readings.map((t) => `${Math.floor(t / 10)}.${t % 10}`);
  return { value: readings, display: `${count}\n${shown.join(" ")}` };
}
