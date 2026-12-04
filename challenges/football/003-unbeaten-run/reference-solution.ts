export function solve(value: unknown) {
  let current = 0;
  let best = 0;
  for (const r of value as string) {
    current = r === "L" ? 0 : current + 1;
    best = Math.max(best, current);
  }
  return String(best);
}
