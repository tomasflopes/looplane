import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const rows = rng.nextInt(40, 60);
  const cols = rng.nextInt(50, 70);
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () =>
      rng.boolean(0.12) ? -1 : rng.nextInt(0, 99),
    ),
  );
  // Clear one right-and-down route so that the exit can be reached most of the time.
  let r = 0;
  let c = 0;
  grid[0][0] = 0;
  while (r < rows - 1 || c < cols - 1) {
    if (r === rows - 1) c++;
    else if (c === cols - 1) r++;
    else if (rng.boolean()) c++;
    else r++;
    if (grid[r][c] < 0) grid[r][c] = rng.nextInt(0, 99);
  }
  const lines = [`${rows} ${cols}`, ...grid.map((row) => row.join(" "))];
  return { value: lines, display: lines.join("\n") };
}
