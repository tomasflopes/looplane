export function solve(value: unknown) {
  const stars = (value as string[])[1].split(" ").map(Number);
  let best = 0;
  for (let i = 1; i < stars.length; i++) if (stars[i] > stars[best]) best = i;
  return `${stars[best]} ${best + 1}`;
}
