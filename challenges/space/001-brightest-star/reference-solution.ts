export function solve(value: unknown) {
  const stars = (value as string[])[0].split(" ").map(Number);
  let best = 0;
  for (let i = 1; i < stars.length; i++) if (stars[i] > stars[best]) best = i;
  return String(stars[best] * (best + 1));
}
