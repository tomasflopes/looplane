const worth: Record<string, number> = { C: 1, U: 5, R: 20, E: 100, L: 500 };

export function solve(value: unknown) {
  let total = 0;
  for (const item of (value as string[])[0]) total += worth[item];
  return String(total);
}
