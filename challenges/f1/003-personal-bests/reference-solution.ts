export function solve(value: unknown) {
  let best = Infinity;
  let count = 0;
  for (const lap of value as number[])
    if (lap < best) {
      best = lap;
      count++;
    }
  return String(count);
}
