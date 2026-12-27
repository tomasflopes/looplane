export function solve(value: unknown) {
  const lines = value as string[];
  const blank = lines.indexOf("");
  const grid = lines.slice(0, blank).map((l) => l.split(" ").map(Number));
  const rows = grid.length;
  const cols = grid[0].length;
  const prefix = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cols + 1).fill(0),
  );
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++)
      prefix[r][c] =
        grid[r - 1][c - 1] +
        prefix[r - 1][c] +
        prefix[r][c - 1] -
        prefix[r - 1][c - 1];
  }
  let total = 0;
  let largest = 0;
  for (const line of lines.slice(blank + 1)) {
    const [r1, c1, r2, c2] = line.split(" ").map(Number);
    const sum =
      prefix[r2][c2] -
      prefix[r1 - 1][c2] -
      prefix[r2][c1 - 1] +
      prefix[r1 - 1][c1 - 1];
    total += sum;
    largest = Math.max(largest, sum);
  }
  return String(total * largest);
}
