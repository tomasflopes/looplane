import type { DeterministicRng } from "@/lib/rng";

const CAPACITY = 90;

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(400, 800);
  const changes: number[] = [];
  let load = 0;
  for (let i = 0; i < count; i++) {
    const change = rng.nextInt(
      -Math.min(load, 25),
      Math.min(25, CAPACITY - load),
    );
    load += change;
    changes.push(change);
  }
  return { value: changes, display: `${changes.length}\n${changes.join(" ")}` };
}
