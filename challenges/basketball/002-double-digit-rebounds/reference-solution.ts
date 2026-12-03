export function solve(value: unknown) {
  return String((value as number[]).filter((r) => r >= 10).length);
}
