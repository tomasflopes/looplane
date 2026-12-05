export function solve(value: unknown) {
  const lines = value as string[];
  const [genes, samples] = lines[0].split(" ").map(Number);
  const grid = lines.slice(1, genes + 1).map((l) => l.split(" ").map(Number));
  const wins = new Array<number>(genes).fill(0);
  for (let s = 0; s < samples; s++) {
    let best = 0;
    for (let g = 1; g < genes; g++) if (grid[g][s] > grid[best][s]) best = g;
    wins[best]++;
  }
  let distinct = 0;
  let top = 0;
  for (let g = 0; g < genes; g++) {
    if (wins[g] > 0) distinct++;
    if (wins[g] > wins[top]) top = g;
  }
  let outliers = 0;
  for (let g = 0; g < genes; g++) {
    const sum = grid[g].reduce((a, b) => a + b, 0);
    for (const value of grid[g]) if (value * samples > 2 * sum) outliers++;
  }
  return `${distinct} ${top + 1} ${outliers}`;
}
