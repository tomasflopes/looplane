export function solve(value: unknown) {
  const grid = value as number[][];
  const total = new Array<number>(grid.length).fill(0);
  const led = new Array<number>(grid.length).fill(0);
  let previous = -1;
  let changes = 0;
  for (let lap = 0; lap < grid[0].length; lap++) {
    let leader = 0;
    for (let d = 0; d < grid.length; d++) {
      total[d] += grid[d][lap];
      if (total[d] < total[leader]) leader = d;
    }
    if (previous !== -1 && leader !== previous) changes++;
    previous = leader;
    led[leader]++;
  }
  let most = 0;
  for (let d = 1; d < led.length; d++) if (led[d] > led[most]) most = d;
  return String(100 * changes + most + 1);
}
