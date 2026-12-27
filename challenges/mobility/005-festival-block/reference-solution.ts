export function solve(value: unknown) {
  const { size, grid } = value as { size: number; grid: number[][] };
  let best = -1;
  let at = [0, 0];
  for (let r = 0; r + size <= grid.length; r++)
    for (let c = 0; c + size <= grid[0].length; c++) {
      let sum = 0;
      let blocked = false;
      for (let i = 0; i < size && !blocked; i++)
        for (let j = 0; j < size; j++) {
          if (grid[r + i][c + j] < 0) {
            blocked = true;
            break;
          }
          sum += grid[r + i][c + j];
        }
      if (!blocked && sum > best) {
        best = sum;
        at = [r + 1, c + 1];
      }
    }
  return String(best * (100 * at[0] + at[1]));
}
