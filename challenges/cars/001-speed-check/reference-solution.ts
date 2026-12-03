export function solve(value: unknown) {
  const { limit, speeds } = value as { limit: number; speeds: number[] };
  return String(speeds.filter((speed) => speed > limit).length);
}
