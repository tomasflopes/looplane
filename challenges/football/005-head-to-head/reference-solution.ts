export function solve(value: unknown) {
  const goals = value as number[][];
  const points = new Array<number>(goals.length).fill(0);
  for (let i = 0; i < goals.length; i++)
    for (let j = i + 1; j < goals.length; j++) {
      if (goals[i][j] > goals[j][i]) points[i] += 3;
      else if (goals[i][j] < goals[j][i]) points[j] += 3;
      else {
        points[i]++;
        points[j]++;
      }
    }
  let best = 0;
  for (let t = 1; t < points.length; t++)
    if (points[t] > points[best]) best = t;
  return String(best + 1);
}
