export function solve(value: unknown) {
  const counts = new Map<string, number>();
  for (const colour of value as string[])
    counts.set(colour, (counts.get(colour) ?? 0) + 1);
  let best = "";
  let bestCount = 0;
  for (const [colour, count] of counts)
    if (count > bestCount || (count === bestCount && colour < best)) {
      best = colour;
      bestCount = count;
    }
  return best;
}
