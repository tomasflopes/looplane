export function solve(value: unknown) {
  const grid = value as number[][];
  let notes = 0;
  for (const row of grid)
    row.forEach((cell, t) => {
      if (cell === 1 && (t === 0 || row[t - 1] === 0)) notes++;
    });
  let busiest = 0;
  let most = -1;
  for (let t = 0; t < grid[0].length; t++) {
    const sounding = grid.reduce((total, row) => total + row[t], 0);
    if (sounding > most) {
      most = sounding;
      busiest = t;
    }
  }
  return `${notes} ${busiest + 1}`;
}
