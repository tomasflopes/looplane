export function solve(value: unknown) {
  const totals = new Map<string, number>();
  for (const line of value as string[]) {
    const [name, score] = line.split(" ");
    totals.set(name, (totals.get(name) ?? 0) + Number(score));
  }
  return String(Math.max(...totals.values()) * totals.size);
}
