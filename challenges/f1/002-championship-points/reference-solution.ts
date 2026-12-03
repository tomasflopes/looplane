const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export function solve(value: unknown) {
  return String(
    (value as number[]).reduce(
      (total, position) => total + (POINTS[position - 1] ?? 0),
      0,
    ),
  );
}
