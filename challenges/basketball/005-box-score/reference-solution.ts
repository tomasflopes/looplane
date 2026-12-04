const firstMax = (values: number[]) =>
  values.reduce((best, v, i) => (v > values[best] ? i : best), 0);

export function solve(value: unknown) {
  const grid = value as number[][];
  const playerTotals = grid.map((row) => row.reduce((a, b) => a + b, 0));
  const gameTotals = grid[0].map((_, g) =>
    grid.reduce((total, row) => total + row[g], 0),
  );
  return `${firstMax(playerTotals) + 1} ${firstMax(gameTotals) + 1}`;
}
