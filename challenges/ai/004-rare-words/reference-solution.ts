export function solve(value: unknown) {
  const counts = new Map<string, number>();
  for (const word of (value as string).split(" "))
    counts.set(word, (counts.get(word) ?? 0) + 1);
  return String([...counts.values()].filter((count) => count === 1).length);
}
