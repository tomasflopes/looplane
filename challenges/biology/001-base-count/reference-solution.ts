export function solve(value: unknown) {
  const counts: Record<string, number> = { A: 0, C: 0, G: 0, T: 0 };
  for (const base of (value as string[])[0]) counts[base]++;
  return String(counts.A + 2 * counts.C + 3 * counts.G + 4 * counts.T);
}
