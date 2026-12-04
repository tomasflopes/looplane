export function solve(value: unknown) {
  const { patience, losses } = value as { patience: number; losses: number[] };
  let best = Infinity;
  let wait = 0;
  for (let i = 0; i < losses.length; i++) {
    if (losses[i] < best) {
      best = losses[i];
      wait = 0;
    } else if (++wait === patience) return String(i + 1);
  }
  return String(losses.length);
}
