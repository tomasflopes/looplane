export function solve(value: unknown) {
  return String(
    (value as string[]).reduce(
      (total, shot) => total + (shot === "X" ? 0 : Number(shot)),
      0,
    ),
  );
}
