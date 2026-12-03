export function solve(value: unknown) {
  const stops = value as number[];
  let best = 0;
  for (let i = 1; i < stops.length; i++) if (stops[i] > stops[best]) best = i;
  return String(best + 1);
}
