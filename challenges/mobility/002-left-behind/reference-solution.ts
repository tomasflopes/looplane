export function solve(value: unknown) {
  const { capacity, stops } = value as { capacity: number; stops: number[][] };
  let load = 0;
  let left = 0;
  for (const [waiting, off] of stops) {
    load -= off;
    const boarding = Math.min(waiting, capacity - load);
    load += boarding;
    left += waiting - boarding;
  }
  return String(left);
}
