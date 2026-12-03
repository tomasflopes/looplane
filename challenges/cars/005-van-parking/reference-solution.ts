export function solve(value: unknown) {
  const { size, grid } = value as { size: number; grid: number[][] };
  let placements = 0;
  for (const row of grid) {
    let run = 0;
    for (const space of row) {
      run = space === 0 ? run + 1 : 0;
      if (run >= size) placements++;
    }
  }
  return String(placements);
}
