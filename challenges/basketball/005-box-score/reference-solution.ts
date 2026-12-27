export function solve(value: unknown) {
  const { minGames, grid } = value as { minGames: number; grid: number[][] };
  let bestPlayer = 0;
  let bestTotal = 0;
  let bestPlayed = 0;
  let streak = 0;
  grid.forEach((row, p) => {
    let total = 0;
    let played = 0;
    let run = 0;
    for (const points of row) {
      if (points < 0) continue;
      total += points;
      played++;
      run = points >= 20 ? run + 1 : 0;
      streak = Math.max(streak, run);
    }
    if (
      played >= minGames &&
      (bestPlayer === 0 || total * bestPlayed > bestTotal * played)
    ) {
      bestPlayer = p + 1;
      bestTotal = total;
      bestPlayed = played;
    }
  });
  let bestGame = 0;
  let bestGameTotal = -1;
  for (let g = 0; g < grid[0].length; g++) {
    let total = 0;
    for (const row of grid) if (row[g] > 0) total += row[g];
    if (total > bestGameTotal) {
      bestGame = g + 1;
      bestGameTotal = total;
    }
  }
  return String(bestPlayer * bestGame * streak);
}
