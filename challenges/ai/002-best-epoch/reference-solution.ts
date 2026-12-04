export function solve(value: unknown) {
  const losses = value as number[];
  let best = 0;
  for (let i = 1; i < losses.length; i++)
    if (losses[i] < losses[best]) best = i;
  return String(best + 1);
}
