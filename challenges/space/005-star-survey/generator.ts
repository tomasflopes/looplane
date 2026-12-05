import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const rows = rng.nextInt(40, 60);
  const cols = rng.nextInt(50, 80);
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => rng.nextInt(0, 99)).join(" "),
  );
  const q = rng.nextInt(200, 300);
  const queries = Array.from({ length: q }, () => {
    const r1 = rng.nextInt(1, rows);
    const r2 = rng.nextInt(r1, rows);
    const c1 = rng.nextInt(1, cols);
    const c2 = rng.nextInt(c1, cols);
    return `${r1} ${c1} ${r2} ${c2}`;
  });
  const lines = [`${rows} ${cols}`, ...grid, String(q), ...queries];
  return { value: lines, display: lines.join("\n") };
}
