const STEPS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

export function solve(value: unknown) {
  const grid = value as number[][];
  let hotSpots = 0;
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[r].length; c++) {
      const hot = STEPS.every(([dr, dc]) => {
        const row = grid[r + dr];
        const neighbour = row?.[c + dc];
        return neighbour === undefined || grid[r][c] > neighbour;
      });
      if (hot) hotSpots++;
    }
  return String(hotSpots);
}
