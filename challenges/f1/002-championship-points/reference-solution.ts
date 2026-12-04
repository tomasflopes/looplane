const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export function solve(value: unknown) {
  let total = 0;
  for (const result of value as string[]) {
    if (result === "DNF") continue;
    const fastest = result.endsWith("F");
    const position = Number(fastest ? result.slice(0, -1) : result);
    if (position <= 10) total += POINTS[position - 1] + (fastest ? 1 : 0);
  }
  return String(total);
}
