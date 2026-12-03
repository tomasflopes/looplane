export function solve(value: unknown) {
  const grid = value as number[][];
  let best = -Infinity;
  for (let r = 0; r + 1 < grid.length; r++)
    for (let c = 0; c + 1 < grid[r].length; c++)
      best = Math.max(
        best,
        grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1],
      );
  return String(best);
}
