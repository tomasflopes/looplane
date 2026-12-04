const POINTS: Record<string, number> = { W: 3, D: 1, L: 0 };

export function solve(value: unknown) {
  return String(
    [...(value as string)].reduce((total, r) => total + POINTS[r], 0),
  );
}
