import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const size = rng.nextInt(2, 4);
  const floors = rng.nextInt(15, 25);
  const spaces = rng.nextInt(30, 50);
  const grid = Array.from({ length: floors }, () =>
    Array.from({ length: spaces }, () => (rng.boolean(0.55) ? 1 : 0)),
  );
  return {
    value: { size, grid },
    display: `${size}\n${floors} ${spaces}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
