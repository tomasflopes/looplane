export function solve(value: unknown) {
  return String(
    (value as number[]).filter((code) => code === 401 || code === 403).length,
  );
}
