export function solve(value: unknown) {
  const lines = value as string[];
  const [rows, cols] = lines[0].split(" ").map(Number);
  const grid = lines.slice(1, rows + 1).map((l) => l.split(" ").map(Number));
  const best = Array.from({ length: rows }, () =>
    new Array<number>(cols).fill(-1),
  );
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] < 0) continue;
      if (r === 0 && c === 0) {
        best[r][c] = grid[r][c];
        continue;
      }
      const from = Math.max(
        r > 0 ? best[r - 1][c] : -1,
        c > 0 ? best[r][c - 1] : -1,
      );
      if (from >= 0) best[r][c] = from + grid[r][c];
    }
  return String(best[rows - 1][cols - 1]);
}
