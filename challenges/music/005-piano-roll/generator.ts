import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const pitches = rng.nextInt(12, 24);
  const steps = rng.nextInt(60, 90);
  const grid = Array.from({ length: pitches }, () => {
    const row: number[] = [];
    let on = rng.boolean(0.3);
    while (row.length < steps) {
      const length = on
        ? rng.nextInt(1, rng.boolean(0.04) ? 40 : 6)
        : rng.nextInt(1, 10);
      for (let i = 0; i < length && row.length < steps; i++) {
        if (!on) row.push(0);
        else if (i === 0) row.push(rng.boolean(0.4) ? 2 : 1);
        else row.push(rng.boolean(0.12) ? 2 : 1);
      }
      on = !on;
    }
    return row;
  });
  return {
    value: grid,
    display: `${pitches} ${steps}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
