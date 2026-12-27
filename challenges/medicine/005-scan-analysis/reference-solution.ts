export function solve(value: unknown) {
  const { threshold, grid } = value as { threshold: number; grid: number[][] };
  const cell = (r: number, c: number) => grid[r]?.[c];
  let hot = 0;
  let edge = 0;
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[r].length; c++) {
      const v = grid[r][c];
      if (v < threshold) continue;
      let peak = true;
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++) {
          const n = cell(r + dr, c + dc);
          if ((dr || dc) && n !== undefined && n >= v) peak = false;
        }
      if (peak) hot++;
      const sides = [
        cell(r - 1, c),
        cell(r + 1, c),
        cell(r, c - 1),
        cell(r, c + 1),
      ];
      if (sides.some((n) => n !== undefined && n < threshold)) edge++;
    }
  return String(hot * edge);
}
