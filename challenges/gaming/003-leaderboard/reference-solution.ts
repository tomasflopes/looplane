export function solve(value: unknown) {
  const totals = new Map<string, number>();
  for (const line of (value as string[]).slice(1)) {
    const [name, score] = line.split(" ");
    totals.set(name, (totals.get(name) ?? 0) + Number(score));
  }
  const ranking = [...totals.entries()].sort(
    (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
  );
  return `${ranking[0][0]} ${ranking[0][1]} ${ranking.length}`;
}
