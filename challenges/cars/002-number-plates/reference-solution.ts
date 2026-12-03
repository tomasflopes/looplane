export function solve(value: unknown) {
  return String(
    (value as string[]).filter((plate) => plate.includes("7")).length,
  );
}
