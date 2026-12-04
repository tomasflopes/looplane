export function solve(value: unknown) {
  const { grid: original, vans } = value as {
    grid: number[][];
    vans: number[];
  };
  const grid = original.map((row) => [...row]);
  let turnedAway = 0;
  let last = [0, 0];
  for (const size of vans) {
    let placed = false;
    for (let f = 0; f < grid.length && !placed; f++) {
      let run = 0;
      for (let s = 0; s < grid[f].length; s++) {
        run = grid[f][s] === 0 ? run + 1 : 0;
        if (run === size) {
          for (let k = s - size + 1; k <= s; k++) grid[f][k] = 1;
          last = [f + 1, s - size + 2];
          placed = true;
          break;
        }
      }
    }
    if (!placed) turnedAway++;
  }
  return `${turnedAway} ${last[0]} ${last[1]}`;
}
