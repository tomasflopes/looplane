export function solve(value: unknown) {
  const goals = value as number[][];
  const n = goals.length;
  const points = Array<number>(n).fill(0);
  const scored = Array<number>(n).fill(0);
  const conceded = Array<number>(n).fill(0);
  const draws = Array<number>(n).fill(0);
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const a = goals[i][j];
      const b = goals[j][i];
      scored[i] += a;
      conceded[i] += b;
      scored[j] += b;
      conceded[j] += a;
      if (a > b) points[i] += 3;
      else if (b > a) points[j] += 3;
      else {
        points[i]++;
        points[j]++;
        draws[i]++;
        draws[j]++;
      }
    }
  let best = 0;
  for (let t = 1; t < n; t++) {
    const diff = scored[t] - conceded[t] - (scored[best] - conceded[best]);
    if (
      points[t] > points[best] ||
      (points[t] === points[best] &&
        (diff > 0 || (diff === 0 && scored[t] > scored[best])))
    )
      best = t;
  }
  return String(10000 * (best + 1) + 100 * points[best] + draws[best]);
}
