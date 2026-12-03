export function solve(value: unknown) {
  const { stint, laps } = value as { stint: number; laps: number[] };
  let window = 0;
  for (let i = 0; i < stint; i++) window += laps[i];
  let best = window;
  for (let i = stint; i < laps.length; i++) {
    window += laps[i] - laps[i - stint];
    best = Math.min(best, window);
  }
  return String(best);
}
