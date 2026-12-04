import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const capacity = rng.nextInt(30, 60);
  const count = rng.nextInt(400, 700);
  const stops: number[][] = [];
  let load = 0;
  for (let i = 0; i < count; i++) {
    const off = rng.nextInt(0, load);
    const waiting = rng.nextInt(0, 20);
    stops.push([waiting, off]);
    load = Math.min(capacity, load - off + waiting);
  }
  return {
    value: { capacity, stops },
    display: `${capacity}\n${count}\n${stops.map((s) => s.join(" ")).join("\n")}`,
  };
}
