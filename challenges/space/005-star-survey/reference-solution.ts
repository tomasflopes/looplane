export function solve(value: unknown) {
  const lines = value as string[];
  const [rows, cols] = lines[0].split(" ").map(Number);
  const prefix = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cols + 1).fill(0),
  );
  for (let r = 1; r <= rows; r++) {
    const row = lines[r].split(" ").map(Number);
    for (let c = 1; c <= cols; c++)
      prefix[r][c] =
        row[c - 1] + prefix[r - 1][c] + prefix[r][c - 1] - prefix[r - 1][c - 1];
  }
  const q = Number(lines[rows + 1]);
  let total = 0;
  let largest = 0;
  for (let i = 0; i < q; i++) {
    const [r1, c1, r2, c2] = lines[rows + 2 + i].split(" ").map(Number);
    const sum =
      prefix[r2][c2] -
      prefix[r1 - 1][c2] -
      prefix[r2][c1 - 1] +
      prefix[r1 - 1][c1 - 1];
    total += sum;
    largest = Math.max(largest, sum);
  }
  return `${total} ${largest}`;
}
