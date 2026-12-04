import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const floors = rng.nextInt(15, 25);
  const spaces = rng.nextInt(30, 50);
  const grid = Array.from({ length: floors }, () =>
    Array.from({ length: spaces }, () => (rng.boolean(0.4) ? 1 : 0)),
  );
  const vans = Array.from({ length: rng.nextInt(150, 300) }, () =>
    rng.nextInt(1, 4),
  );
  return {
    value: { grid, vans },
    display: `${floors} ${spaces}\n${grid.map((row) => row.join(" ")).join("\n")}\n${vans.length}\n${vans.join(" ")}`,
  };
}
