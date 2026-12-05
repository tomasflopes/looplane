export function solve(value: unknown) {
  const counts: Record<string, number> = { A: 0, C: 0, G: 0, T: 0 };
  for (const base of (value as string[])[0]) counts[base]++;
  return `${counts.A} ${counts.C} ${counts.G} ${counts.T}`;
}
