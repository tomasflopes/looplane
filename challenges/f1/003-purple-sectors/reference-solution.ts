export function solve(value: unknown) {
  const laps = value as number[][];
  const bestSector = [Infinity, Infinity, Infinity];
  let bestLap = Infinity;
  let pbLaps = 0;
  let purple = 0;
  for (const lap of laps) {
    const total = lap[0] + lap[1] + lap[2];
    if (total < bestLap) {
      bestLap = total;
      pbLaps++;
    }
    for (let s = 0; s < 3; s++)
      if (lap[s] < bestSector[s]) {
        bestSector[s] = lap[s];
        purple++;
      }
  }
  return String(pbLaps * purple);
}
