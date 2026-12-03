export function solve(value: unknown) {
  let load = 0;
  let peak = 0;
  for (const change of value as number[]) {
    load += change;
    peak = Math.max(peak, load);
  }
  return String(peak);
}
