export function solve(value: unknown) {
  const grid = value as number[][];
  const wins = new Array<number>(grid.length).fill(0);
  for (let lap = 0; lap < grid[0].length; lap++) {
    let leader = 0;
    for (let driver = 1; driver < grid.length; driver++)
      if (grid[driver][lap] < grid[leader][lap]) leader = driver;
    wins[leader]++;
  }
  let best = 0;
  for (let driver = 1; driver < wins.length; driver++)
    if (wins[driver] > wins[best]) best = driver;
  return String(best + 1);
}
