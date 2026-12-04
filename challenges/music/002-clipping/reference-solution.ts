export function solve(value: unknown) {
  return String(
    (value as number[]).filter((s) => s > 32767 || s < -32768).length,
  );
}
