export function solve(value: unknown) {
  const grid = (value as string[]).map((l) => l.split(" ").map(Number));
  const assets = grid.length;
  const days = grid[0].length;
  let bestAsset = 0;
  let bestProfit = -1;
  for (let a = 0; a < assets; a++) {
    let low = grid[a][0];
    let profit = 0;
    for (let d = 1; d < days; d++) {
      profit = Math.max(profit, grid[a][d] - low);
      low = Math.min(low, grid[a][d]);
    }
    if (profit > bestProfit) {
      bestProfit = profit;
      bestAsset = a + 1;
    }
  }
  let peakDay = 0;
  let peakValue = -1;
  for (let d = 0; d < days; d++) {
    let total = 0;
    for (let a = 0; a < assets; a++) total += grid[a][d];
    if (total > peakValue) {
      peakValue = total;
      peakDay = d + 1;
    }
  }
  return String(bestAsset * bestProfit * peakDay);
}
