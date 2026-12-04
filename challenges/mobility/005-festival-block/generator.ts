import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const size = rng.nextInt(3, 6);
  const rows = rng.nextInt(40, 60);
  const cols = rng.nextInt(50, 80);
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () =>
      rng.boolean(0.04) ? -1 : rng.nextInt(0, 99),
    ),
  );
  return {
    value: { size, grid },
    display: `${size}\n${rows} ${cols}\n${grid.map((row) => row.join(" ")).join("\n")}`,
  };
}
